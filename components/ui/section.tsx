import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionTone = "default" | "surface" | "card";

type SectionProps = {
  id?: string;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
};

const toneClassNames: Record<SectionTone, string> = {
  default: "bg-background",
  surface: "bg-surface",
  card: "bg-card",
};

export function Section({
  id,
  tone = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 sm:py-24 lg:py-32",
        toneClassNames[tone],
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
