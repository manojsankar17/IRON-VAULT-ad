import { siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";

type DemoBadgeProps = {
  className?: string;
};

export function DemoBadge({ className }: DemoBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-3 py-1.5 font-body text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-lime",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-lime shadow-[0_0_10px_var(--iv-lime)]"
      />
      {siteConfig.demo.label}
      <span className="sr-only"> — {siteConfig.demo.badgeLabel}</span>
    </span>
  );
}
