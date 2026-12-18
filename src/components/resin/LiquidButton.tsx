import { ButtonHTMLAttributes, FC, useRef, useState, MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "primary" | "outline";
  href?: string;
  target?: string;
  rel?: string;
}

/**
 * Button with a small liquid blob that expands from cursor position on hover.
 * Uses gooey filter. Falls back to plain button when reduced motion.
 */
const LiquidButton: FC<Props> = ({ variant = "gold", className = "", children, href, ...rest }) => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  const base =
    variant === "gold" ? "btn-gold" : variant === "primary" ? "btn-primary" : "btn-outline";

  const inner = (
    <>
      {!reduced && (
        <span className="absolute inset-0 overflow-hidden rounded-full pointer-events-none" style={{ filter: "url(#resin-gooey)" }}>
          <motion.span
            className="absolute rounded-full"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              width: 20,
              height: 20,
              x: "-50%",
              y: "-50%",
              background: variant === "gold" ? "rgba(255,255,255,0.45)" : "rgba(227,194,117,0.45)",
            }}
            animate={{ scale: hovered ? 7.5 : 0, opacity: hovered ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
          />
          <motion.span
            className="absolute rounded-full"
            style={{
              left: `${pos.x + 8}%`,
              top: `${pos.y + 10}%`,
              width: 12,
              height: 12,
              x: "-50%",
              y: "-50%",
              background: variant === "gold" ? "rgba(255,255,255,0.35)" : "rgba(227,194,117,0.35)",
            }}
            animate={{ scale: hovered ? 5 : 0, opacity: hovered ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 20, delay: 0.02 }}
          />
        </span>
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  const common = {
    ref: ref as any,
    onMouseMove: onMove,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    className: `${base} relative overflow-hidden ${className}`,
  };

  if (href) {
    return (
      <a href={href} {...(common as any)} target={rest.target} rel={rest.rel}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" {...(common as any)} {...rest}>
      {inner}
    </button>
  );
};

export default LiquidButton;
