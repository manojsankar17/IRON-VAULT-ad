import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  titleId?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-4xl", className)}>
      {eyebrow ? (
        <p className="type-label mb-5 text-lime">{eyebrow}</p>
      ) : null}
      <h2 id={titleId} className="type-heading text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="type-lead mt-6 max-w-2xl text-muted">{description}</p>
      ) : null}
    </div>
  );
}
