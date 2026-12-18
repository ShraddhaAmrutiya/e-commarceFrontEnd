import { FC, ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

const GlassCard: FC<GlassCardProps> = ({ children, className = "", hover = true }) => {
  return (
    <div
      className={`glass-card ${hover ? "transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
