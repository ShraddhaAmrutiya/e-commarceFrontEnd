import { FC, ReactNode } from "react";

interface SectionHeadingProps {
  kicker?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

const SectionHeading: FC<SectionHeadingProps> = ({
  kicker,
  title,
  description,
  align = "center",
  className = "",
}) => {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {kicker && <span className="section-kicker mb-5">{kicker}</span>}
      <h2 className="section-title text-3xl sm:text-4xl md:text-5xl leading-tight mt-2">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base sm:text-lg text-brand-muted leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
