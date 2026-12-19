import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SurfaceCardProps = {
  children: ReactNode;
  className?: string;
};

export function SurfaceCard({ children, className }: SurfaceCardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-card p-6 sm:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
