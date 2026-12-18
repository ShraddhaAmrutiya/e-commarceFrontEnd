import { FC, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedEffects } from "../../hooks/useReducedEffects";

/**
 * First-visit-per-session resin loader.
 * A drop falls, splashes, and fills the Aaraksha logo.
 */
const ResinPageLoader: FC = () => {
  const reduced = useReducedEffects();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem("aaraksha_loader_seen");
    if (!seen) {
      setShow(true);
      sessionStorage.setItem("aaraksha_loader_seen", "1");
    }
  }, []);

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), reduced ? 700 : 2200);
    return () => clearTimeout(t);
  }, [show, reduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          aria-label="Loading Aaraksha"
          role="status"
        >
          <div className="relative flex flex-col items-center">
            {/* drop */}
            {!reduced && (
              <motion.div
                className="absolute -top-24 w-5 h-7 rounded-full"
                style={{ background: "linear-gradient(180deg,#2BB5AA,#0F5B57)" }}
                initial={{ y: -120, scaleY: 1, opacity: 0.9 }}
                animate={{ y: [ -120, 70, 60 ], scaleY: [1, 1.3, 0.7], opacity: [0.9, 1, 0] }}
                transition={{ duration: 0.8, times: [0, 0.75, 1], ease: "easeIn" }}
              />
            )}

            {/* splash ripples */}
            {!reduced && (
              <>
                <motion.div
                  className="absolute top-[52%] w-20 h-5 rounded-[50%] border border-brand-primary/40"
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: [0.2, 2.2], opacity: [0, 0.7, 0] }}
                  transition={{ duration: 0.9, delay: 0.7, ease: "easeOut" }}
                />
                <motion.div
                  className="absolute top-[52%] w-20 h-5 rounded-[50%] border border-brand-accent/40"
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: [0.2, 1.6], opacity: [0, 0.6, 0] }}
                  transition={{ duration: 0.8, delay: 0.82, ease: "easeOut" }}
                />
              </>
            )}

            {/* logo reveal */}
            <motion.div
              className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[var(--border)] shadow-glass bg-[var(--surface-solid)]"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: reduced ? 0.25 : 0.6, delay: reduced ? 0 : 0.75, ease: "easeOut" }}
            >
              <img src="/logo1.jpg" alt="Aaraksha" className="w-full h-full object-cover" />
              {/* liquid fill overlay */}
              {!reduced && (
                <motion.div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgba(43,181,170,0.0), rgba(15,91,87,0.55))" }}
                  initial={{ y: "100%" }}
                  animate={{ y: ["100%", "0%", "100%"] }}
                  transition={{ duration: 1.1, delay: 0.75, times: [0, 0.45, 1], ease: "easeInOut" }}
                />
              )}
              {/* shine */}
              {!reduced && (
                <motion.div
                  className="absolute inset-y-0 -left-10 w-10"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)", skewX: -18 }}
                  initial={{ x: 0, opacity: 0 }}
                  animate={{ x: 180, opacity: [0, 1, 0] }}
                  transition={{ duration: 0.7, delay: 1.25 }}
                />
              )}
            </motion.div>

            <motion.p
              className="mt-5 font-playfair text-2xl text-brand-text"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: reduced ? 0.1 : 1.0 }}
            >
              Aaraksha
            </motion.p>
            <motion.p
              className="mt-1 text-[10px] tracking-[0.28em] uppercase text-brand-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: reduced ? 0.15 : 1.15 }}
            >
              Resin Art
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResinPageLoader;
