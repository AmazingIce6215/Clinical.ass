"use client";

import { useEffect, useRef } from "react";
import type { TopicGraph } from "@/lib/content/topic-graph";

interface Props {
  graph: TopicGraph;
  selected: number | null;
  /** Indices to light up with the selection (its neighbours). */
  lit: Set<number>;
  /** Changes whenever the globe should turn to face the selection. */
  focusKey: number;
  onSelect: (index: number | null) => void;
}

interface Palette {
  bg: string;
  mesh: string;
  link: string;
  written: string;
  coming: string;
  hub: string;
  ink: string;
  muted: string;
  ring: string;
  font: string;
}

function readPalette(el: HTMLElement): Palette {
  const css = getComputedStyle(el);
  const v = (name: string) => css.getPropertyValue(name).trim() || "#888";
  return {
    bg: v("--surface"),
    mesh: v("--border"),
    link: v("--muted"),
    written: v("--accent"),
    coming: v("--muted"),
    hub: v("--brand"),
    ink: v("--foreground"),
    muted: v("--muted"),
    ring: v("--sunrise-3"),
    font: getComputedStyle(document.body).fontFamily || "system-ui, sans-serif",
  };
}

const TAU = Math.PI * 2;

function shortestAngle(from: number, to: number) {
  let d = (to - from) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}

/**
 * A slowly turning globe of topics drawn on a canvas. Drag to turn it, pinch or
 * scroll to zoom, tap a point to select it. No libraries: a few hundred points
 * and lines projected by hand stay smooth on phones.
 */
export function TopicGlobe({ graph, selected, lit, focusKey, onSelect }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const live = useRef({ selected, lit, onSelect });
  useEffect(() => {
    live.current = { selected, lit, onSelect };
  }, [selected, lit, onSelect]);
  const view = useRef({ yaw: 0.6, pitch: -0.25, vYaw: 0, vPitch: 0, zoom: 1, target: null as null | { yaw: number; pitch: number }, idleSince: 0 });

  // Turn to face the selected node.
  useEffect(() => {
    if (selected === null) return;
    const n = graph.nodes[selected];
    const yaw = Math.atan2(-n.x, n.z);
    const pitch = Math.atan2(n.y, Math.hypot(n.x, n.z));
    view.current.target = { yaw, pitch };
    view.current.vYaw = 0;
    view.current.vPitch = 0;
  }, [focusKey, selected, graph]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let palette = readPalette(canvas);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let running = true;
    const projected = new Float32Array(graph.nodes.length * 4); // sx, sy, depth (-1..1), scale

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const themeWatch = new MutationObserver(() => (palette = readPalette(canvas)));
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => (palette = readPalette(canvas));
    media.addEventListener("change", onScheme);

    // Pointer handling: one finger turns, two fingers zoom, a short press selects.
    const pointers = new Map<number, { x: number; y: number }>();
    let downAt: { x: number; y: number; t: number } | null = null;
    let pinchStart = 0;
    let zoomStart = 1;
    const radius = () => Math.min(width, height) * 0.4 * view.current.zoom;

    const pick = (px: number, py: number) => {
      let best = -1;
      let bestD = 22 * 22;
      for (let i = 0; i < graph.nodes.length; i++) {
        if (projected[i * 4 + 2] < -0.05) continue;
        const dx = projected[i * 4] - px;
        const dy = projected[i * 4 + 1] - py;
        const d = dx * dx + dy * dy;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      return best;
    };

    const onDown = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      view.current.target = null;
      view.current.vYaw = 0;
      view.current.vPitch = 0;
      if (pointers.size === 1) downAt = { x: e.clientX, y: e.clientY, t: performance.now() };
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
        zoomStart = view.current.zoom;
        downAt = null;
      }
    };
    const onMove = (e: PointerEvent) => {
      const prev = pointers.get(e.pointerId);
      if (!prev) return;
      const cur = { x: e.clientX, y: e.clientY };
      pointers.set(e.pointerId, cur);
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchStart > 0) view.current.zoom = Math.min(2.6, Math.max(0.7, (zoomStart * d) / pinchStart));
        return;
      }
      const r = radius();
      const dYaw = (cur.x - prev.x) / r;
      const dPitch = (cur.y - prev.y) / r;
      view.current.yaw += dYaw;
      view.current.pitch = Math.max(-1.4, Math.min(1.4, view.current.pitch + dPitch));
      view.current.vYaw = dYaw;
      view.current.vPitch = dPitch;
      view.current.idleSince = performance.now();
    };
    const onUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (downAt && pointers.size === 0) {
        const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y);
        if (moved < 8 && performance.now() - downAt.t < 600) {
          const rect = canvas.getBoundingClientRect();
          const hit = pick(e.clientX - rect.left, e.clientY - rect.top);
          live.current.onSelect(hit >= 0 ? hit : null);
          view.current.vYaw = 0;
          view.current.vPitch = 0;
        }
      }
      downAt = null;
      view.current.idleSince = performance.now();
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      view.current.zoom = Math.min(2.6, Math.max(0.7, view.current.zoom * Math.exp(-e.deltaY * 0.0015)));
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    // A light wireframe: a few latitude and longitude rings.
    const mesh: Array<Array<[number, number, number]>> = [];
    for (let lat = -60; lat <= 60; lat += 30) {
      const ring: Array<[number, number, number]> = [];
      const y = Math.sin((lat * Math.PI) / 180);
      const r = Math.cos((lat * Math.PI) / 180);
      for (let k = 0; k <= 48; k++) ring.push([Math.cos((k / 48) * TAU) * r, y, Math.sin((k / 48) * TAU) * r]);
      mesh.push(ring);
    }
    for (let lon = 0; lon < 180; lon += 30) {
      const ring: Array<[number, number, number]> = [];
      const a = (lon * Math.PI) / 180;
      for (let k = 0; k <= 48; k++) {
        const t = (k / 48) * TAU;
        ring.push([Math.cos(t) * Math.cos(a), Math.sin(t), Math.cos(t) * Math.sin(a)]);
      }
      mesh.push(ring);
    }

    // Each link follows the globe's surface as a great-circle arc, lifted a
    // little in the middle, so links read as threads over the sphere.
    const SEG = 10;
    const arcs = new Float32Array(graph.links.length * (SEG + 1) * 3);
    graph.links.forEach(([a, b], li) => {
      const A = graph.nodes[a];
      const B = graph.nodes[b];
      const dot = Math.max(-1, Math.min(1, A.x * B.x + A.y * B.y + A.z * B.z));
      const omega = Math.acos(dot);
      const sinO = Math.sin(omega) || 1;
      for (let k = 0; k <= SEG; k++) {
        const t = k / SEG;
        const wa = omega < 1e-4 ? 1 - t : Math.sin((1 - t) * omega) / sinO;
        const wb = omega < 1e-4 ? t : Math.sin(t * omega) / sinO;
        const lift = 1 + 0.1 * omega * Math.sin(Math.PI * t);
        const o = (li * (SEG + 1) + k) * 3;
        arcs[o] = (A.x * wa + B.x * wb) * lift;
        arcs[o + 1] = (A.y * wa + B.y * wb) * lift;
        arcs[o + 2] = (A.z * wa + B.z * wb) * lift;
      }
    });
    const arcProj = new Float32Array(graph.links.length * (SEG + 1) * 4);

    const draw = (now: number) => {
      if (!running) return;
      frame = requestAnimationFrame(draw);
      const v = view.current;

      if (v.target) {
        const dy = shortestAngle(v.yaw, v.target.yaw);
        const dp = v.target.pitch - v.pitch;
        const step = reduceMotion ? 1 : 0.12;
        v.yaw += dy * step;
        v.pitch += dp * step;
        if (Math.abs(dy) < 0.002 && Math.abs(dp) < 0.002) v.target = null;
      } else if (pointers.size === 0) {
        v.yaw += v.vYaw;
        v.pitch = Math.max(-1.4, Math.min(1.4, v.pitch + v.vPitch));
        v.vYaw *= 0.94;
        v.vPitch *= 0.94;
        if (!reduceMotion && now - v.idleSince > 2500 && live.current.selected === null) v.yaw += 0.0012;
      }

      const cy = Math.cos(v.yaw);
      const sy = Math.sin(v.yaw);
      const cp = Math.cos(v.pitch);
      const sp = Math.sin(v.pitch);
      const R = radius();
      const ox = width / 2;
      const oy = height / 2;
      const project = (x: number, y: number, z: number, out: Float32Array, o: number) => {
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const s = 3.2 / (3.2 - z2);
        out[o] = ox + x1 * R * s;
        out[o + 1] = oy - y2 * R * s;
        out[o + 2] = z2;
        out[o + 3] = s;
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Globe body and wireframe.
      const tmp = new Float32Array(4);
      ctx.lineWidth = 1;
      ctx.strokeStyle = palette.mesh;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      for (const ring of mesh) {
        let pen = false;
        for (const [x, y, z] of ring) {
          project(x, y, z, tmp, 0);
          if (tmp[2] < 0) {
            pen = false;
            continue;
          }
          if (pen) ctx.lineTo(tmp[0], tmp[1]);
          else ctx.moveTo(tmp[0], tmp[1]);
          pen = true;
        }
      }
      ctx.stroke();

      for (let i = 0; i < graph.nodes.length; i++) {
        const n = graph.nodes[i];
        project(n.x, n.y, n.z, projected, i * 4);
      }

      const sel = live.current.selected;
      const litSet = live.current.lit;

      // Links, batched into back and front so there are only a few strokes.
      for (let li = 0; li < graph.links.length; li++) {
        for (let k = 0; k <= SEG; k++) {
          const o = (li * (SEG + 1) + k) * 3;
          project(arcs[o], arcs[o + 1], arcs[o + 2], arcProj, (li * (SEG + 1) + k) * 4);
        }
      }
      const traceArc = (li: number) => {
        const base = li * (SEG + 1) * 4;
        ctx.moveTo(arcProj[base], arcProj[base + 1]);
        for (let k = 1; k <= SEG; k++) ctx.lineTo(arcProj[base + k * 4], arcProj[base + k * 4 + 1]);
      };
      const midDepth = (li: number) => arcProj[(li * (SEG + 1) + SEG / 2) * 4 + 2];
      for (const front of [false, true]) {
        ctx.beginPath();
        for (let li = 0; li < graph.links.length; li++) {
          const [a, b] = graph.links[li];
          if (sel !== null && (a === sel || b === sel)) continue;
          if (midDepth(li) > 0 !== front) continue;
          traceArc(li);
        }
        ctx.strokeStyle = palette.link;
        const alpha = front ? 0.2 : 0.05;
        ctx.globalAlpha = sel !== null ? alpha * 0.45 : alpha;
        ctx.stroke();
      }

      if (sel !== null) {
        ctx.beginPath();
        for (let li = 0; li < graph.links.length; li++) {
          const [a, b] = graph.links[li];
          if (a === sel || b === sel) traceArc(li);
        }
        ctx.strokeStyle = palette.hub;
        ctx.globalAlpha = 0.8;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.lineWidth = 1;
      }

      // Points, back to front.
      const order = Array.from(graph.nodes.keys()).sort((a, b) => projected[a * 4 + 2] - projected[b * 4 + 2]);
      for (const i of order) {
        const n = graph.nodes[i];
        const sx = projected[i * 4];
        const syy = projected[i * 4 + 1];
        const depth = projected[i * 4 + 2];
        const s = projected[i * 4 + 3];
        const base = n.kind === "specialty" ? 5 : n.core ? 3 : 2.2;
        const r = base * s * Math.sqrt(v.zoom) * (1 + Math.min(n.degree, 12) * 0.03);
        const dim = sel !== null && i !== sel && !litSet.has(i);
        let alpha = 0.25 + 0.75 * ((depth + 1) / 2);
        if (dim) alpha *= 0.35;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = n.kind === "specialty" ? palette.hub : n.written ? palette.written : palette.coming;
        ctx.beginPath();
        ctx.arc(sx, syy, r, 0, TAU);
        if (n.kind === "topic" && !n.written) {
          ctx.strokeStyle = palette.coming;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.fill();
        }
        if (i === sel) {
          ctx.globalAlpha = 1;
          ctx.strokeStyle = palette.ink;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sx, syy, r + 4, 0, TAU);
          ctx.stroke();
          ctx.lineWidth = 1;
        }
      }

      // Labels: specialties facing us, and the selection with its neighbours.
      ctx.textBaseline = "middle";
      for (const i of order) {
        const n = graph.nodes[i];
        const depth = projected[i * 4 + 2];
        const isSel = i === sel;
        const isLit = sel !== null && litSet.has(i);
        const showHub = n.kind === "specialty" && depth > 0.35 && (sel === null || isLit || isSel);
        const showTopic = isSel || (isLit && depth > 0) || (v.zoom > 1.7 && depth > 0.75 && n.kind === "topic");
        if (!showHub && !showTopic) continue;
        const sx = projected[i * 4];
        const syy = projected[i * 4 + 1];
        ctx.font = `${n.kind === "specialty" || isSel ? 600 : 400} ${isSel ? 14 : 12}px ${palette.font}`;
        const text = n.label.length > 34 ? `${n.label.slice(0, 32)}…` : n.label;
        const tw = ctx.measureText(text).width;
        const lx = Math.min(Math.max(sx + 9, 4), width - tw - 8);
        ctx.globalAlpha = isSel ? 0.96 : 0.82;
        ctx.fillStyle = palette.bg;
        ctx.fillRect(lx - 4, syy - 9, tw + 8, 18);
        ctx.globalAlpha = isSel ? 1 : Math.max(0.55, (depth + 1) / 2);
        ctx.fillStyle = n.kind === "specialty" ? palette.hub : palette.ink;
        ctx.fillText(text, lx, syy);
      }
      ctx.globalAlpha = 1;
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else if (!running) {
        running = true;
        frame = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      themeWatch.disconnect();
      media.removeEventListener("change", onScheme);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("wheel", onWheel);
    };
  }, [graph]);

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full touch-none select-none"
      role="img"
      aria-label="Globe of medical topics. Drag to turn, tap a point to see its links. A list of the same topics is below."
    />
  );
}
