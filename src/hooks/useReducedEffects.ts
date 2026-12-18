import { useEffect, useState } from "react";

/**
 * Returns true when visual effects should be reduced/simplified.
 * True if: prefers-reduced-motion is set OR device is low-power
 * (navigator.hardwareConcurrency <= 4 OR viewport width < 640).
 */
export function useReducedEffects(): boolean {
  const getInitial = () => {
    if (typeof window === "undefined") return true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowPower =
      (typeof navigator !== "undefined" && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
      window.innerWidth < 640;
    return reducedMotion || lowPower;
  };

  const [reduced, setReduced] = useState<boolean>(getInitial);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compute = () => {
      const reducedMotion = mql.matches;
      const lowPower =
        (typeof navigator !== "undefined" && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
        window.innerWidth < 640;
      setReduced(reducedMotion || lowPower);
    };

    compute();
    const onChange = () => compute();
    mql.addEventListener?.("change", onChange);
    window.addEventListener("resize", onChange);
    return () => {
      mql.removeEventListener?.("change", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, []);

  return reduced;
}
