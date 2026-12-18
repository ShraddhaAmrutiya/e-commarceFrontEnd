import { FC, useEffect, useState } from "react";
import { motion, useTransform, useSpring } from "framer-motion";
import { useResinScroll } from "../../hooks/useResinScroll";
import { useReducedEffects } from "../../hooks/useReducedEffects";

/**
 * Fixed glossy resin stream that reacts to scroll velocity.
 * Falls from top; length/thickness increase with scroll speed.
 * Retracts into a drip when scrolling stops. Uses gooey filter for drop-merge.
 */
const ResinPourStream: FC = () => {
  const reduced = useReducedEffects();
  const { velocity, scrollY } = useResinScroll();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // velocity is px/s (can be negative). Map magnitude to stream size.
  const speed = useTransform(velocity, (v) => Math.min(Math.abs(v) / 1800, 1));
  const smoothSpeed = useSpring(speed, { stiffness: 90, damping: 20, restDelta: 0.001 });

  const height = useTransform(smoothSpeed, [0, 1], [44, 300]);
  const width = useTransform(smoothSpeed, [0, 1], [5, 11]);
  const opacity = useTransform(smoothSpeed, [0, 0.05, 1], [0.32, 0.55, 0.82]);
  const dropY = useTransform(height, (h) => h - 2);
  const dropScale = useTransform(smoothSpeed, [0, 1], [0.85, 1.35]);
  const glowOpacity = useTransform(smoothSpeed, [0, 1], [0.1, 0.32]);

  // gentle side wobble tied to scroll position, amplitude tied to speed
  const wobbleX = useTransform([scrollY, smoothSpeed], ([y, s]: number[]) => {
    const amp = 1.5 + (s as number) * 5;
    return 30 + Math.sin((y as number) / 55) * amp;
  });
  const wobbleX2 = useTransform([scrollY, smoothSpeed], ([y, s]: number[]) => {
    const amp = 1 + (s as number) * 3.5;
    return 30 + Math.sin((y as number) / 55 + 0.8) * amp;
  });

  // Derived motion values (all top-level to satisfy hooks rules)
  const rectX = useTransform([wobbleX, width], ([x, w]: number[]) => (x as number) - (w as number) / 2);
  const rectRx = useTransform(width, (w) => w / 2);
  const highlightX = useTransform(wobbleX2, (x) => (x as number) - 1);
  const highlightH = useTransform(height, (h) => Math.max(0, (h as number) - 10));
  const highlightOpacity = useTransform(smoothSpeed, [0, 1], [0.25, 0.55]);
  const bulgeCx = useTransform([wobbleX, scrollY, smoothSpeed], ([x, y, s]: number[]) => (x as number) + Math.sin((y as number) / 35) * (s as number) * 2);
  const bulgeCy = useTransform(height, (h) => (h as number) * 0.45);
  const bulgeRx = useTransform(width, (w) => (w as number) * 0.9);
  const bulgeRy = useTransform(width, (w) => (w as number) * 1.6);
  const bulgeOpacity = useTransform(smoothSpeed, [0, 1], [0.0, 0.35]);
  const dropRx = useTransform(dropScale, (s) => 5.5 * (s as number));
  const dropRy = useTransform(dropScale, (s) => 7.5 * (s as number));
  const dropOpacity = useTransform(smoothSpeed, [0, 1], [0.65, 0.95]);
  const drip2Y = useTransform([dropY, smoothSpeed], ([y, s]: number[]) => (y as number) + 10 + (s as number) * 8);
  const drip2Rx = useTransform(dropScale, (s) => 3.2 * (s as number));
  const drip2Ry = useTransform(dropScale, (s) => 4.2 * (s as number));
  const drip2Opacity = useTransform(smoothSpeed, [0, 0.3, 1], [0, 0.2, 0.75]);
  const tipX = useTransform(wobbleX, (x) => (x as number) - 1.5);
  const tipY = useTransform(dropY, (y) => (y as number) - 2);
  const tipOpacity = useTransform(smoothSpeed, [0, 1], [0.35, 0.7]);

  if (reduced) {
    // Static, subtle decorative drip
    return (
      <div aria-hidden="true" className="fixed top-0 left-[12%] z-[5] pointer-events-none">
        <svg width="20" height="90" viewBox="0 0 20 90" fill="none">
          <path d="M10 0 C10 0 11 30 11 55 C11 68 14 72 10 82 C6 72 9 68 9 55 C9 30 10 0 10 0 Z" fill="url(#resin-stream-gradient)" opacity="0.45" />
          <ellipse cx="10" cy="82" rx="4" ry="5" fill="url(#resin-gold-gradient)" opacity="0.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-[10%] sm:left-[14%] z-[5] pointer-events-none"
      style={{ display: hidden ? "none" : "block" }}
    >
      <motion.svg width="60" height="420" viewBox="0 0 60 420" fill="none" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="pour-stream" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2BB5AA" stopOpacity="0.0" />
            <stop offset="10%" stopColor="#2BB5AA" stopOpacity="0.8" />
            <stop offset="55%" stopColor="#0F5B57" stopOpacity="0.9" />
            <stop offset="85%" stopColor="#C9A24B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E3C275" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="pour-highlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* glow */}
        <motion.ellipse cx={wobbleX} cy={dropY} rx={18} ry={24} fill="#2BB5AA" style={{ opacity: glowOpacity, filter: "blur(10px)" }} />

        <g style={{ filter: "url(#resin-gooey)" }}>
          {/* main stream */}
          <motion.rect x={rectX} y={0} width={width} rx={rectRx} height={height} fill="url(#pour-stream)" style={{ opacity }} />
          {/* highlight streak */}
          <motion.rect x={highlightX} y={4} width={2} rx={1} height={highlightH} fill="url(#pour-highlight)" style={{ opacity: highlightOpacity }} />

          {/* wobble bulge */}
          <motion.ellipse cx={bulgeCx} cy={bulgeCy} rx={bulgeRx} ry={bulgeRy} fill="#2BB5AA" style={{ opacity: bulgeOpacity }} />

          {/* drop at tip */}
          <motion.ellipse cx={wobbleX} cy={dropY} rx={dropRx} ry={dropRy} fill="url(#resin-gold-gradient)" style={{ opacity: dropOpacity }} />
          {/* tiny secondary drip for merge feel */}
          <motion.ellipse cx={wobbleX} cy={drip2Y} rx={drip2Rx} ry={drip2Ry} fill="#E3C275" style={{ opacity: drip2Opacity }} />
        </g>

        {/* tip shine */}
        <motion.ellipse cx={tipX} cy={tipY} rx={1.6} ry={2.4} fill="#FFFFFF" style={{ opacity: tipOpacity }} />
      </motion.svg>
    </div>
  );
};

export default ResinPourStream;
