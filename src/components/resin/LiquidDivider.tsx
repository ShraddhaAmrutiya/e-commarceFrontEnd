import { FC, useRef } from "react";
import { motion, useTransform, useSpring } from "framer-motion";
import { useReducedEffects } from "../../hooks/useReducedEffects";
import { useScroll } from "framer-motion";

type Tone = "pearl" | "teal" | "gold" | "bg" | "bgAlt";

interface LiquidDividerProps {
  /** Color of the section above */
  from: Tone;
  /** Color of the section below */
  to: Tone;
  /** Flip vertically */
  flip?: boolean;
  className?: string;
}

const tones: Record<Tone, string> = {
  pearl: "#F7F4EE",
  teal: "#0F5B57",
  gold: "#C9A24B",
  bg: "var(--bg)",
  bgAlt: "var(--bg-alt)",
};

/**
 * Full-width SVG liquid wave divider between sections.
 * Wave amplitude/phase animate with the divider's scroll progress
 * (rises as next section enters, settles when visible).
 * Two layered paths (teal and gold) at different speeds for depth.
 */
const LiquidDivider: FC<LiquidDividerProps> = ({ from, to, flip = false, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedEffects();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 30, restDelta: 0.001 });

  // Amplitude rises as section approaches center then settles
  const amp1 = useTransform(p, [0, 0.35, 0.5, 0.65, 1], [6, 28, 18, 10, 4]);
  const amp2 = useTransform(p, [0, 0.35, 0.5, 0.65, 1], [4, 20, 12, 7, 3]);
  const phase = useTransform(p, [0, 1], [0, Math.PI * 1.2]);

  const d1 = useTransform([amp1, phase], ([a, ph]: number[]) => {
    const A = a as number;
    const P = ph as number;
    // Base wave across 1440 width, height 120
    const y = 55;
    return `M0,0 L1440,0 L1440,${y + Math.sin(P + 2.2) * A}
      C1200,${y + Math.sin(P + 1.8) * A} 1080,${y + Math.sin(P + 1.2) * A * 1.1} 960,${y + Math.sin(P + 0.9) * A}
      C840,${y + Math.sin(P + 0.5) * A * 0.9} 720,${y + Math.sin(P + 0.1) * A * 1.1} 600,${y + Math.sin(P - 0.2) * A}
      C480,${y + Math.sin(P - 0.6) * A * 0.9} 360,${y + Math.sin(P - 1.0) * A * 1.05} 240,${y + Math.sin(P - 1.4) * A}
      C120,${y + Math.sin(P - 1.8) * A * 0.9} 60,${y + Math.sin(P - 2.0) * A} 0,${y + Math.sin(P - 2.2) * A}
      Z`;
  });

  const d2 = useTransform([amp2, phase], ([a, ph]: number[]) => {
    const A = a as number;
    const P = (ph as number) + 0.8; // different phase/speed feel
    const y = 68;
    return `M0,0 L1440,0 L1440,${y + Math.sin(P + 2.0) * A}
      C1200,${y + Math.sin(P + 1.6) * A * 1.1} 1080,${y + Math.sin(P + 1.0) * A} 960,${y + Math.sin(P + 0.7) * A * 0.9}
      C840,${y + Math.sin(P + 0.3) * A * 1.1} 720,${y + Math.sin(P - 0.1) * A} 600,${y + Math.sin(P - 0.4) * A * 0.9}
      C480,${y + Math.sin(P - 0.8) * A * 1.1} 360,${y + Math.sin(P - 1.2) * A} 240,${y + Math.sin(P - 1.6) * A * 0.9}
      C120,${y + Math.sin(P - 1.9) * A} 60,${y + Math.sin(P - 2.1) * A} 0,${y + Math.sin(P - 2.3) * A}
      Z`;
  });

  const fromColor = tones[from];
  const toColor = tones[to];

  // Static fallback
  const staticD1 =
    "M0,0 L1440,0 L1440,55 C1200,75 1080,35 960,55 C840,75 720,35 600,55 C480,75 360,35 240,55 C120,75 60,45 0,55 Z";
  const staticD2 =
    "M0,0 L1440,0 L1440,72 C1200,86 1080,58 960,72 C840,86 720,58 600,72 C480,86 360,58 240,72 C120,86 60,64 0,72 Z";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none ${className}`}
      style={{ background: toColor, transform: flip ? "scaleY(-1)" : undefined }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block w-full h-[56px] sm:h-[80px] md:h-[100px]"
      >
        {/* main wave: from-color fills top, waves down to reveal to-color */}
        {reduced ? (
          <path d={staticD1} fill={fromColor} />
        ) : (
          <motion.path d={d1} fill={fromColor} />
        )}
        {/* teal depth layer (translucent, slightly lower) */}
        {reduced ? (
          <path d={staticD2} fill="#0F5B57" fillOpacity="0.10" />
        ) : (
          <motion.path d={d2} fill="#0F5B57" fillOpacity="0.10" />
        )}
        {/* gold sheen layer */}
        {reduced ? (
          <path d={staticD2} fill="#C9A24B" fillOpacity="0.10" />
        ) : (
          <motion.path d={d2} fill="#C9A24B" fillOpacity="0.10" />
        )}
        {/* gloss line */}
        {reduced ? (
          <path d={staticD2} fill="none" stroke="#E3C275" strokeOpacity="0.30" strokeWidth="1.2" />
        ) : (
          <motion.path d={d2} fill="none" stroke="#E3C275" strokeOpacity="0.30" strokeWidth="1.2" />
        )}
      </svg>
    </div>
  );
};

export default LiquidDivider;
