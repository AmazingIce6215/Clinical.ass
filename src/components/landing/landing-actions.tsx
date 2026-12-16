"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";

/** Where a first-time visitor lands: five questions, no sign-up. */
export const FIRST_RUN_HREF = "/practice/session?count=5&first=1";

export function LandingActions({ compact = false, inverted = false }: { compact?: boolean; inverted?: boolean }) {
  const router = useRouter();
  const { session, ready, goAnonymous } = useAuth();

  const start = () => {
    if (!session) {
      goAnonymous();
      router.push(FIRST_RUN_HREF);
    } else {
      router.push("/dashboard");
    }
  };

  if (compact) {
    return session ? (
      <Link href="/dashboard" className="inline-flex min-h-11 items-center gap-2 rounded-[6px] bg-accent px-4 text-sm font-semibold text-accent-foreground">
        Continue
      </Link>
    ) : (
      <Link href="/sign-in" className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-foreground">Sign in</Link>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <button
        type="button"
        onClick={start}
        disabled={!ready}
        className={cn(
          "inline-flex min-h-14 items-center justify-center gap-2 rounded-[6px] px-7 text-base font-bold transition-colors disabled:opacity-60",
          inverted ? "bg-white text-accent" : "bg-accent text-accent-foreground hover:bg-[color-mix(in_srgb,var(--accent)_88%,black)]",
        )}
      >
        {session ? "Continue where you left off" : "Start the 5 questions"}
      </button>
      {!session ? (
        <p className={cn("text-sm", inverted ? "text-white/70" : "text-muted")}>
          Have an account?{" "}
          <Link href="/sign-in" className={cn("font-semibold underline underline-offset-4", inverted ? "text-white" : "text-foreground")}>
            Sign in
          </Link>
        </p>
      ) : null}
    </div>
  );
}
