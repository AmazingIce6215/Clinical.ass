/**
 * Cheap, free protection for API routes.
 *
 * - A per-IP fixed-window rate limit kept in memory. Each server instance keeps
 *   its own counts, so this is a speed bump rather than a hard quota, but it
 *   stops a single script from draining the free AI and email allowances.
 * - A same-origin check: browsers always send an Origin header on POST, so a
 *   request from another website is refused. Server-side scripts that omit the
 *   header still meet the rate limit.
 */
import { NextResponse } from "next/server";

export type GuardBucket = "ai" | "ai-heavy" | "email" | "light";

const LIMITS: Record<GuardBucket, { limit: number; windowMs: number }> = {
  // Chat-style AI calls: a busy student clicks a lot, a script clicks more.
  ai: { limit: 30, windowMs: 60_000 },
  // Expensive generations (whole cases, images, question sets).
  "ai-heavy": { limit: 8, windowMs: 60_000 },
  // Anything that sends an email or writes a report.
  email: { limit: 5, windowMs: 10 * 60_000 },
  light: { limit: 60, windowMs: 60_000 },
};

type Window = { count: number; resetAt: number };
const windows = new Map<string, Window>();
let lastSweep = 0;

function sweep(now: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, w] of windows) if (w.resetAt <= now) windows.delete(key);
}

export function clientIp(request: Request): string {
  const h = request.headers;
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim() || "unknown";
  return h.get("x-real-ip")?.trim() || "unknown";
}

export interface RateResult {
  ok: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function takeToken(
  key: string,
  limit: number,
  windowMs: number,
  now: number = Date.now(),
): RateResult {
  sweep(now);
  let w = windows.get(key);
  if (!w || w.resetAt <= now) {
    w = { count: 0, resetAt: now + windowMs };
    windows.set(key, w);
  }
  w.count += 1;
  const ok = w.count <= limit;
  return {
    ok,
    remaining: Math.max(0, limit - w.count),
    retryAfterSeconds: ok ? 0 : Math.ceil((w.resetAt - now) / 1000),
  };
}

/** Test helper. */
export function resetRateLimits() {
  windows.clear();
  lastSweep = 0;
}

const EXTRA_ORIGINS = ["capacitor://localhost", "http://localhost", "https://localhost"];

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  if (EXTRA_ORIGINS.includes(origin)) return true;
  try {
    const originHost = new URL(origin).host;
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
    if (host && originHost === host) return true;
    const site = process.env.NEXT_PUBLIC_SITE_URL;
    if (site && new URL(site).host === originHost) return true;
  } catch {
    return false;
  }
  return false;
}

/**
 * Returns a response to send back when the request should be refused,
 * or null when the route may carry on.
 */
export function guardRequest(request: Request, bucket: GuardBucket, route: string): NextResponse | null {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "This request is not allowed." }, { status: 403 });
  }
  const { limit, windowMs } = LIMITS[bucket];
  const result = takeToken(`${route}:${clientIp(request)}`, limit, windowMs);
  if (!result.ok) {
    return NextResponse.json(
      { error: "Too many requests. Wait a minute and try again." },
      { status: 429, headers: { "Retry-After": String(result.retryAfterSeconds) } },
    );
  }
  return null;
}
