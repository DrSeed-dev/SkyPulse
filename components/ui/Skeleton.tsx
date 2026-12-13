interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-3xl border border-white/10 bg-white/10 ${className}`}
      aria-hidden="true"
    />
  );
}
