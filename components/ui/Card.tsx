import type { ElementType, ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  label?: string;
}

export function Card({
  children,
  className = "",
  as: Tag = "div",
  label,
}: CardProps) {
  return (
    <Tag
      aria-label={label}
      className={`rounded-3xl border border-white/15 bg-white/10 shadow-[0_20px_50px_rgba(2,6,23,0.35)] backdrop-blur-xl ${className}`}
    >
      {children}
    </Tag>
  );
}
