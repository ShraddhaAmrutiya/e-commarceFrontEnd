import { FC, useEffect, useRef, useCallback } from "react";
import { useTransform, useMotionValueEvent } from "framer-motion";
import { Hand } from "lucide-react";
import { useResinScroll } from "../../hooks/useResinScroll";
import { useReducedEffects } from "../../hooks/useReducedEffects";

interface Blob {
  baseAngle: number; // radians around center
  baseR: number;     // base radius from center
  r: number;         // blob radius
  color: string;
  x: number; y: number;
  vx: number; vy: number;
}

/**
 * Canvas metaball "pigment mixing" scene.
 * Scroll progress controls stirring angle (separate -> marbled swirl).
 * Pointer drag acts as a stirring stick pushing blobs + leaving a fading trail.
 * Pauses off-screen & when tab hidden. Caps DPR at 1.5.
 */
const ResinMixer: FC<{ className?: string; compact?: boolean }> = ({ className = "", compact = false }) => {
  const reduced = useReducedEffects();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const visibleRef = useRef(true);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: -9999, y: -9999, down: false, active: false });
  const trailRef = useRef<{ x: number; y: number; life: number }[]>([]);
  const blobsRef = useRef<Blob[]>([]);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const interactedRef = useRef(false);
  const hintRef = useRef<HTMLDivElement>(null);

  const { smoothProgress } = useResinScroll({ target: containerRef as any, offset: ["start end", "end start"] });

  // map section progress to a stir amount 0..1 (mostly mixed near middle)
  const stir = useTransform(smoothProgress, [0.05, 0.35, 0.65, 0.95], [0, 1, 1, 0.15]);
  useMotionValueEvent(stir, "change", (v) => { progressRef.current = v; });

  const initBlobs = useCallback((w: number, h: number) => {
    const cx = w / 2;
    const cy = h / 2;
    const scale = Math.min(w, h) / 420;
    const defs = [
      { baseAngle: 0, baseR: 120, r: 78, color: "#0F5B57" },   // deep teal
      { baseAngle: Math.PI * 0.66, baseR: 130, r: 72, color: "#2BB5AA" }, // teal
      { baseAngle: Math.PI * 1.33, baseR: 125, r: 74, color: "#C9A24B" }, // gold
      { baseAngle: Math.PI * 0.33, baseR: 90, r: 58, color: "#E3C275" },  // light gold
      { baseAngle: Math.PI * 1.0, baseR: 100, r: 62, color: "#F7F4EE" },  // pearl
    ];
    blobsRef.current = defs.map((d) => ({
      ...d,
      baseR: d.baseR * scale,
      r: d.r * scale,
      x: cx + Math.cos(d.baseAngle) * d.baseR * scale,
      y: cy + Math.sin(d.baseAngle) * d.baseR * scale,
      vx: 0,
      vy: 0,
    }));
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");

    const drawStaticFrame = () => {
      if (!ctx) return;
      const { w, h, dpr } = sizeRef.current;
      if (w === 0 || h === 0) return;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const base = ctx.createLinearGradient(0, 0, w, h);
      base.addColorStop(0, "#F3EEE6");
      base.addColorStop(1, "#EAE3D6");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      const cx = w / 2; const cy = h / 2;
      const colors = ["#0F5B57", "#2BB5AA", "#C9A24B", "#E3C275", "#F7F4EE"];
      ctx.filter = "blur(20px)";
      colors.forEach((col, i) => {
        const ang = (i / colors.length) * Math.PI * 2;
        const x = cx + Math.cos(ang) * Math.min(w, h) * 0.12;
        const y = cy + Math.sin(ang) * Math.min(w, h) * 0.1;
        const g = ctx.createRadialGradient(x, y, 10, x, y, Math.min(w, h) * 0.28);
        g.addColorStop(0, col);
        g.addColorStop(0.7, col);
        g.addColorStop(1, "rgba(247,244,238,0)");
        ctx.fillStyle = g;
        ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.arc(x, y, Math.min(w, h) * 0.28, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
      // gloss
      const gloss = ctx.createRadialGradient(w * 0.35, h * 0.3, 10, w * 0.35, h * 0.3, w * 0.45);
      gloss.addColorStop(0, "rgba(255,255,255,0.25)");
      gloss.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gloss;
      ctx.fillRect(0, 0, w, h);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.floor(rect.width);
      const h = Math.floor(rect.height);
      if (w <= 0 || h <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      sizeRef.current = { w, h, dpr };
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      initBlobs(w, h);
      if (reduced) drawStaticFrame();
    };
    // size after layout
    resize();
    requestAnimationFrame(() => resize());
    const ro = new ResizeObserver(() => resize());
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => { visibleRef.current = entries[0]?.isIntersecting ?? true; },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVis = () => { /* handled in loop */ };
    document.addEventListener("visibilitychange", onVis);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
      pointerRef.current.active = true;
      if (pointerRef.current.down || !compact) {
        trailRef.current.push({ x: pointerRef.current.x, y: pointerRef.current.y, life: 1 });
        if (trailRef.current.length > 40) trailRef.current.shift();
        if (!interactedRef.current && pointerRef.current.down) {
          interactedRef.current = true;
          if (hintRef.current) hintRef.current.style.opacity = "0";
        }
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      pointerRef.current.down = true;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      interactedRef.current = true;
      if (hintRef.current) hintRef.current.style.opacity = "0";
    };
    const onPointerUp = () => { pointerRef.current.down = false; };
    const onPointerLeave = () => { pointerRef.current.active = false; pointerRef.current.down = false; };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const draw = (t: number) => {
      rafRef.current = requestAnimationFrame(draw);
      if (!ctx) return;
      if (document.visibilityState === "hidden" || !visibleRef.current) return;

      const { w, h, dpr } = sizeRef.current;
      if (w === 0 || h === 0) return;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // background subtle bowl
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.05, w * 0.5, h * 0.5, w * 0.55);
      bg.addColorStop(0, "rgba(247,244,238,0.55)");
      bg.addColorStop(1, "rgba(247,244,238,0.0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const p = progressRef.current; // 0..1
      const time = t * 0.001;

      // Target positions: separated when p=0, swirling/mixed when p=1
      const blobs = blobsRef.current;
      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i];
        const separateR = b.baseR;
        const mixedR = b.baseR * (0.25 + 0.15 * Math.sin(i * 1.7));
        const stirAngle = time * (0.35 + i * 0.05) + p * Math.PI * 2.2;
        const baseAngle = b.baseAngle + stirAngle * p;
        const radius = separateR * (1 - p) + mixedR * p;
        let tx = cx + Math.cos(baseAngle) * radius;
        let ty = cy + Math.sin(baseAngle) * radius * 0.85;

        // swirl offset for marbling
        tx += Math.sin(time * 0.8 + i) * 18 * p;
        ty += Math.cos(time * 0.7 + i * 1.3) * 14 * p;

        // pointer stirring
        const px = pointerRef.current.x;
        const py = pointerRef.current.y;
        const dx = b.x - px;
        const dy = b.y - py;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const influence = Math.max(0, 140 - dist) / 140;
        if (pointerRef.current.active && influence > 0) {
          const push = (pointerRef.current.down ? 22 : 10) * influence;
          tx += (dx / dist) * push;
          ty += (dy / dist) * push;
        }

        // ease toward target
        b.vx += (tx - b.x) * 0.025;
        b.vy += (ty - b.y) * 0.025;
        b.vx *= 0.86;
        b.vy *= 0.86;
        b.x += b.vx;
        b.y += b.vy;
      }

      // Base wash so the canvas is never blank
      const base = ctx.createLinearGradient(0, 0, w, h);
      base.addColorStop(0, "#F3EEE6");
      base.addColorStop(1, "#EAE3D6");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // Draw soft pigment blobs (blurred for marbled merge)
      ctx.save();
      ctx.filter = "blur(22px)";
      for (const b of blobs) {
        const grad = ctx.createRadialGradient(b.x - b.r * 0.2, b.y - b.r * 0.2, b.r * 0.05, b.x, b.y, b.r);
        grad.addColorStop(0, b.color);
        grad.addColorStop(0.7, b.color);
        grad.addColorStop(1, "rgba(247,244,238,0)");
        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Second pass: smaller inner blobs for richer mixing detail
      ctx.save();
      ctx.filter = "blur(10px)";
      for (const b of blobs) {
        ctx.fillStyle = b.color;
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.arc(b.x + b.r * 0.12, b.y - b.r * 0.1, b.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // soft color wash overlay for marbled feel
      ctx.save();
      ctx.globalCompositeOperation = "soft-light";
      const wash = ctx.createLinearGradient(0, 0, w, h);
      wash.addColorStop(0, "rgba(43,181,170,0.18)");
      wash.addColorStop(0.5, "rgba(201,162,75,0.14)");
      wash.addColorStop(1, "rgba(15,91,87,0.16)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      // Gloss highlight
      const gloss = ctx.createRadialGradient(w * 0.35, h * 0.3, 10, w * 0.35, h * 0.3, w * 0.45);
      gloss.addColorStop(0, "rgba(255,255,255,0.25)");
      gloss.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gloss;
      ctx.fillRect(0, 0, w, h);

      // Stir trail
      const trail = trailRef.current;
      if (trail.length > 1) {
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < trail.length; i++) {
          const a = trail[i - 1];
          const b = trail[i];
          ctx.strokeStyle = `rgba(227,194,117,${b.life * 0.35})`;
          ctx.lineWidth = 2 + b.life * 4;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          b.life *= 0.94;
        }
        trailRef.current = trail.filter((pt) => pt.life > 0.03);
        ctx.restore();
      }

      // pointer indicator
      if (pointerRef.current.active) {
        ctx.save();
        ctx.strokeStyle = "rgba(201,162,75,0.55)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(pointerRef.current.x, pointerRef.current.y, 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    };

    if (!reduced) {
      rafRef.current = requestAnimationFrame(draw);
    } else {
      // draw one static frame (and resize handler will redraw on size changes)
      drawStaticFrame();
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduced, initBlobs, compact]);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="glass-card overflow-hidden !p-0 relative">
        <canvas
          ref={canvasRef}
          className="block w-full touch-none"
          style={{ height: compact ? 320 : 420, cursor: reduced ? "default" : "crosshair" }}
        />
        {/* vignette */}
        <div className="absolute inset-0 pointer-events-none rounded-[24px]" style={{ boxShadow: "inset 0 0 80px rgba(16,35,33,0.10)" }} />
        {/* caption */}
        {!reduced && (
          <div
            ref={hintRef}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-brand-text bg-[rgba(247,244,238,0.78)] border border-[var(--border)] backdrop-blur-sm transition-opacity duration-700 pointer-events-none"
          >
            <Hand size={16} className="text-brand-accent" />
            <span>Stir the colours</span>
          </div>
        )}
      </div>
      <p className="text-center mt-3 text-xs text-brand-muted">
        Scroll to swirl • Drag to stir
      </p>
    </div>
  );
};

export default ResinMixer;
