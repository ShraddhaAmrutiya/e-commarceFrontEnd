import { FC, useState } from "react";
import { motion, useTransform, useMotionValueEvent } from "framer-motion";
import { useResinScroll } from "../../hooks/useResinScroll";
import { useReducedEffects } from "../../hooks/useReducedEffects";

/**
 * Scroll-progress liquid indicator.
 * Desktop: slim glass tube fixed on the right edge.
 * Mobile: thin bar fixed at the bottom.
 * Liquid rises with page scroll progress with a gentle wave and gold meniscus.
 */
const ResinLevelIndicator: FC = () => {
  const reduced = useReducedEffects();
  const { smoothProgress, scrollY } = useResinScroll();
  const [pctNum, setPctNum] = useState(0);

  useMotionValueEvent(smoothProgress, "change", (v) => {
    const n = Math.round(v * 100);
    setPctNum((prev) => (prev === n ? prev : n));
  });

  const fillWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const fillY = useTransform(smoothProgress, [0, 1], [120, 0]);
  const fillH = useTransform(smoothProgress, [0, 1], [0, 120]);

  // gentle surface wave (phase tied to scroll position)
  const wavePhase = useTransform(scrollY, (y) => y / 18);
  const waveD = useTransform([smoothProgress, wavePhase], ([p, phase]: number[]) => {
    const level = 120 - (p as number) * 112; // y position inside 120-high tube
    const ph = (phase as number) || 0;
    const a = reduced ? 0 : 2.5; // amplitude
    const y1 = level + Math.sin(ph) * a;
    const y2 = level + Math.sin(ph + 1.2) * a * 0.8;
    const y3 = level + Math.sin(ph + 2.4) * a;
    return `M 0 ${y1} C 8 ${y2} 16 ${y3} 24 ${y1} L 24 120 L 0 120 Z`;
  });

  const meniscusY = useTransform(smoothProgress, [0, 1], [118, 8]);
  const bubble1Y = useTransform(smoothProgress, [0, 1], [110, 40]);
  const bubble2Y = useTransform(smoothProgress, [0, 1], [115, 70]);

  return (
    <>
      {/* Desktop: vertical glass tube on right */}
      <div className="hidden md:flex fixed right-4 lg:right-6 top-1/2 -translate-y-1/2 z-[40] pointer-events-none flex-col items-center gap-2">
        <span className="text-[9px] tracking-[0.2em] uppercase text-brand-muted/70 font-medium" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          resin
        </span>
        <div
          className="relative w-6 h-44 rounded-full overflow-hidden border border-[var(--border)] shadow-glass"
          style={{ background: "rgba(247,244,238,0.35)", backdropFilter: "blur(8px)" }}
        >
          {/* glass highlight */}
          <div className="absolute inset-y-1 left-[3px] w-[3px] rounded-full bg-white/40 z-20" />

          {/* liquid fill */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 24 120" preserveAspectRatio="none">
            <defs>
              <linearGradient id="tube-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2BB5AA" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#0F5B57" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0F5B57" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="tube-meniscus" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E3C275" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#C9A24B" stopOpacity="0.0" />
              </linearGradient>
              <clipPath id="tube-clip">
                <rect x="0" y="0" width="24" height="120" rx="12" />
              </clipPath>
            </defs>
            <g clipPath="url(#tube-clip)">
              {/* base fill rect driven by progress */}
              <motion.rect x="0" width="24" y={fillY} height={fillH} fill="url(#tube-fill)" />
              {/* wave surface */}
              <motion.path d={waveD} fill="#2BB5AA" opacity={0.55} />
              {/* gold meniscus highlight */}
              <motion.ellipse cx="12" cy={meniscusY} rx="10" ry={reduced ? 1.5 : 2.5} fill="url(#tube-meniscus)" opacity={0.9} />
              {/* tiny bubbles */}
              {!reduced && (
                <>
                  <motion.circle cx="8" cy={bubble1Y} r="1.2" fill="rgba(234,243,241,0.35)" />
                  <motion.circle cx="15" cy={bubble2Y} r="0.8" fill="rgba(234,243,241,0.3)" />
                </>
              )}
            </g>
          </svg>

          {/* tick marks */}
          <div className="absolute inset-0 flex flex-col justify-between py-3 px-[2px] pointer-events-none">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="w-1.5 h-px bg-[rgba(16,35,33,0.18)] dark:bg-[rgba(234,243,241,0.18)] ml-auto mr-[2px]" />
            ))}
          </div>
        </div>

        <div className="text-[10px] font-semibold text-brand-muted tabular-nums w-8 text-center">
          <span>{pctNum}</span>
          <span className="text-[8px]">%</span>
        </div>
      </div>

      {/* Mobile: thin bar at bottom */}
      <div className="md:hidden fixed left-0 right-0 bottom-0 z-[40] pointer-events-none">
        <div className="h-[3px] w-full bg-[rgba(16,35,33,0.08)] dark:bg-[rgba(234,243,241,0.08)]">
          <motion.div
            className="h-full relative"
            style={{
              width: fillWidth,
              background: "linear-gradient(90deg, #0F5B57 0%, #2BB5AA 45%, #C9A24B 80%, #E3C275 100%)",
            }}
          >
            {/* meniscus dot */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#E3C275] shadow-[0_0_6px_rgba(227,194,117,0.9)]" />
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ResinLevelIndicator;
