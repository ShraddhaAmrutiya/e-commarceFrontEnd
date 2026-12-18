import { RefObject } from "react";
import { useScroll, useSpring, useVelocity, MotionValue } from "framer-motion";

export type ResinScrollOffset = NonNullable<NonNullable<Parameters<typeof useScroll>[0]>["offset"]>;

interface UseResinScrollOptions {
  /** Optional target element for section-local progress. Omit for page scroll. */
  target?: RefObject<HTMLElement>;
  /** Scroll offset used when target is provided. */
  offset?: ResinScrollOffset;
}

export interface ResinScrollValues {
  /** Raw scroll progress 0..1 */
  scrollYProgress: MotionValue<number>;
  /** Smoothed progress 0..1 (spring) */
  smoothProgress: MotionValue<number>;
  /** Raw scrollY in px */
  scrollY: MotionValue<number>;
  /** Smoothed scroll velocity */
  velocity: MotionValue<number>;
  /** Raw scroll velocity */
  rawVelocity: MotionValue<number>;
}

/**
 * Wraps framer-motion useScroll + useSpring for smooth progress 0..1.
 * Pass a target ref to track a specific section; omit for page-level scroll.
 */
export function useResinScroll(options: UseResinScrollOptions = {}): ResinScrollValues {
  const { target, offset = ["start end", "end start"] } = options;

  const { scrollYProgress, scrollY } = useScroll(
    target
      ? { target, offset }
      : undefined
  );

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.0005,
  });

  const rawVelocity = useVelocity(scrollY);
  const velocity = useSpring(rawVelocity, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return { scrollYProgress, smoothProgress, scrollY, velocity, rawVelocity };
}
