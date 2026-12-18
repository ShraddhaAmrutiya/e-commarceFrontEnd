import { FC } from "react";
import { motion } from "framer-motion";
import { useReducedEffects } from "../../hooks/useReducedEffects";

const drips = [
  { left: "8%", h: 18, delay: 0 },
  { left: "18%", h: 28, delay: 1.2 },
  { left: "32%", h: 14, delay: 0.6 },
  { left: "46%", h: 34, delay: 2.1 },
  { left: "58%", h: 20, delay: 0.9 },
  { left: "71%", h: 30, delay: 1.7 },
  { left: "84%", h: 16, delay: 0.3 },
];

/**
 * Subtle resin drip border for the top edge of the footer.
 * Drips hang and slowly bob; a drop occasionally falls (looped).
 */
const ResinDripEdge: FC = () => {
  const reduced = useReducedEffects();

  return (
    <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-12 overflow-visible pointer-events-none">
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute -top-px left-0 w-full h-10">
        <path d="M0,0 L1200,0 L1200,8 Q1100,12 1000,8 T800,9 T600,8 T400,9 T200,8 T0,10 Z" fill="rgba(201,162,75,0.18)" />
        <path d="M0,0 L1200,0 L1200,4 Q1050,7 900,4 T600,5 T300,4 T0,6 Z" fill="rgba(15,91,87,0.08)" />
      </svg>
      {drips.map((d, i) => (
        <motion.span
          key={i}
          className="absolute top-1"
          style={{ left: d.left }}
          animate={reduced ? undefined : { y: [0, 3, 0] }}
          transition={reduced ? undefined : { duration: 4.5 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: d.delay }}
        >
          <svg width="14" height={d.h + 16} viewBox={`0 0 14 ${d.h + 16}`} fill="none">
            <path
              d={`M7 0 C7 0 9 ${d.h * 0.4} 9 ${d.h * 0.75} C9 ${d.h + 4} 10 ${d.h + 6} 7 ${d.h + 10} C4 ${d.h + 6} 5 ${d.h + 4} 5 ${d.h * 0.75} C5 ${d.h * 0.4} 7 0 7 0 Z`}
              fill="url(#resin-gold-gradient)"
              opacity="0.55"
            />
            <ellipse cx="6" cy={d.h + 6} rx="1.2" ry="1.8" fill="white" opacity="0.45" />
          </svg>
        </motion.span>
      ))}
      {/* occasional falling drop */}
      {!reduced && (
        <motion.span
          className="absolute top-2 left-[46%] w-1.5 h-2 rounded-full bg-brand-accent/60"
          animate={{ y: [0, 38], opacity: [0, 0.8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeIn", repeatDelay: 5.5 }}
        />
      )}
    </div>
  );
};

export default ResinDripEdge;
