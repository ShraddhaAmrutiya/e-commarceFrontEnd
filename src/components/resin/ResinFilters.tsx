import { FC } from "react";
import { useReducedEffects } from "../../hooks/useReducedEffects";

/**
 * Global SVG filter defs for resin effects.
 * Render once in the app (e.g. in App.tsx). Hidden from layout.
 */
const ResinFilters: FC = () => {
  const reduced = useReducedEffects();

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden", pointerEvents: "none" }}
    >
      <defs>
        {/* Gooey merge: blur + color matrix sharpens alpha to create blob merging */}
        <filter id="resin-gooey" x="-20%" y="-20%" width="140%" height="160%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
            result="goo"
          />
          <feBlend in="SourceGraphic" in2="goo" />
        </filter>

        {/* Stronger goo for small drips */}
        <filter id="resin-gooey-strong" x="-30%" y="-30%" width="160%" height="180%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>

        {/* Liquid displacement: turbulence + displacement map */}
        <filter id="resin-liquid" x="-10%" y="-10%" width="120%" height="130%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={reduced ? "0.012 0.018" : "0.012 0.018"}
            numOctaves={2}
            seed={2}
            result="turbulence"
          >
            {!reduced && (
              <animate
                attributeName="baseFrequency"
                dur="14s"
                values="0.010 0.016;0.014 0.022;0.010 0.016"
                repeatCount="indefinite"
              />
            )}
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="turbulence"
            scale={reduced ? 6 : 14}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Soft glass highlight gradient */}
        <linearGradient id="resin-stream-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2BB5AA" stopOpacity="0.0" />
          <stop offset="15%" stopColor="#2BB5AA" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#0F5B57" stopOpacity="0.85" />
          <stop offset="85%" stopColor="#C9A24B" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#E3C275" stopOpacity="0.0" />
        </linearGradient>

        <linearGradient id="resin-gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C9A24B" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#E3C275" stopOpacity="1" />
          <stop offset="100%" stopColor="#C9A24B" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="resin-teal-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2BB5AA" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0F5B57" stopOpacity="0.95" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default ResinFilters;
