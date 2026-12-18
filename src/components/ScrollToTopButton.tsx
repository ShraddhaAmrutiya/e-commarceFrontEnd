import React, { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";

const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isVisible && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="group w-12 h-12 rounded-full bg-[var(--surface-solid)] border border-[var(--border)] text-brand-primary shadow-glass hover:shadow-gold hover:border-[var(--accent)] transition-all duration-300 flex items-center justify-center hover:-translate-y-0.5"
        >
          <ChevronUp size={22} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}
    </div>
  );
};

export default ScrollToTopButton;
