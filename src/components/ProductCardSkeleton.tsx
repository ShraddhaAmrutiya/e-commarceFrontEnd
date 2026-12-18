import { FC } from "react";

const ProductCardSkeleton: FC = () => {
  return (
    <div className="glass-card h-full overflow-hidden animate-pulse">
      <div className="p-3 pb-0">
        <div className="aspect-square w-full bg-[rgba(16,35,33,0.08)] dark:bg-[rgba(234,243,241,0.08)] wavy-mask" />
      </div>
      <div className="p-5 sm:p-6 space-y-3">
        <div className="h-5 bg-[rgba(16,35,33,0.08)] dark:bg-[rgba(234,243,241,0.08)] rounded-md w-4/5" />
        <div className="h-4 bg-[rgba(16,35,33,0.06)] dark:bg-[rgba(234,243,241,0.06)] rounded-md w-full" />
        <div className="h-4 bg-[rgba(16,35,33,0.06)] dark:bg-[rgba(234,243,241,0.06)] rounded-md w-2/3" />
        <div className="pt-4 mt-4 border-t border-[var(--border)] flex gap-3">
          <div className="h-10 bg-[rgba(16,35,33,0.08)] dark:bg-[rgba(234,243,241,0.08)] rounded-full flex-1" />
          <div className="h-10 w-10 bg-[rgba(16,35,33,0.08)] dark:bg-[rgba(234,243,241,0.08)] rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
