import { siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";

type DemoNoticeProps = {
  compact?: boolean;
  className?: string;
};

export function DemoNotice({ compact = false, className }: DemoNoticeProps) {
  return (
    <p
      className={cn(
        "border-l-2 border-lime/70 pl-4 font-body text-[0.8rem] leading-6 text-muted",
        compact ? "max-w-3xl" : "max-w-4xl",
        className,
      )}
    >
      {compact ? siteConfig.demo.shortNotice : siteConfig.demo.notice}
    </p>
  );
}
