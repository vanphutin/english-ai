import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = "" }: CardProps) => (
  <div
    className={`rounded-2xl bg-white/60 dark:bg-white/10 backdrop-blur-md border border-white/20 p-6 shadow-lg hover:shadow-xl transition-all ${className}`}
  >
    {children}
  </div>
);
