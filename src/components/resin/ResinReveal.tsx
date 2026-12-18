import { FC, PropsWithChildren, useMemo } from "react";
import { motion } from "framer-motion";
import { useReducedEffects } from "../../hooks/useReducedEffects";

interface ResinRevealProps extends PropsWithChildren {
  className?: string;
  /** delay in seconds for staggering */
  delay?: number;
  /** where the "drop" originates (css percentages) */
  origin?: string;
}

/**
 * Reveals children with an organic blobby clip-path that expands like resin spreading,
 * then plays a one-time glossy shine sweep (the "cure" moment).
 * Uses whileInView once. Respects reduced-effects.
 */
const ResinReveal: FC<ResinRevealProps> = ({ children, className = "", delay = 0, origin = "50% 45%" }) => {
  const reduced = useReducedEffects();

  const clipStart = useMemo(
    () =>
      "polygon(50% 42%,58% 44%,62% 52%,58% 60%,50% 62%,42% 60%,38% 52%,42% 44%)",
    []
  );
  const clipMid =
    "polygon(50% 10%,72% 16%,90% 35%,94% 58%,84% 82%,60% 94%,38% 92%,16% 80%,8% 58%,14% 34%,30% 16%)";
  const clipEnd = "polygon(-10% -10%,110% -10%,110% 110%,-10% 110%)";

  if (reduced) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`relative ${className}`}
      style={{ transformOrigin: origin }}
      initial={{ clipPath: clipStart, opacity: 0.85, scale: 0.985 }}
      whileInView={{ clipPath: [clipStart, clipMid, clipEnd], opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.05, ease: "easeOut", delay, times: [0, 0.55, 1] }}
    >
      {children}
      {/* glossy cure sweep */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        initial={{ x: "-130%", opacity: 0 }}
        whileInView={{ x: "160%", opacity: [0, 0.55, 0] }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: "easeOut", delay: delay + 0.55 }}
        style={{
          background:
            "linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.10) 35%, rgba(255,255,255,0.55) 50%, rgba(227,194,117,0.25) 58%, transparent 75%)",
          skewX: -18,
        }}
      />
    </motion.div>
  );
};

export default ResinReveal;
