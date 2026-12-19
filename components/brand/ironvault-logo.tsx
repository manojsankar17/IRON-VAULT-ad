import { cn } from "@/lib/cn";

type IronVaultLogoProps = {
  variant?: "dark" | "light";
  showTagline?: boolean;
  markOnly?: boolean;
  className?: string;
  markClassName?: string;
};

export function IronVaultLogo({
  variant = "dark",
  showTagline = false,
  markOnly = false,
  className,
  markClassName,
}: IronVaultLogoProps) {
  const frameClass = variant === "dark" ? "text-lime" : "text-background";
  const wordClass = variant === "dark" ? "text-foreground" : "text-background";
  const accentClass = variant === "dark" ? "text-lime" : "text-background";
  const taglineClass = variant === "dark" ? "text-muted" : "text-background/65";
  const vClass = variant === "dark" ? "text-foreground" : "text-background";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={cn("h-10 w-10 shrink-0", markClassName)}
      >
        <path
          d="M6 2h52l4 4v52l-4 4H6l-4-4V6z"
          stroke="currentColor"
          strokeWidth="2"
          className={frameClass}
        />
        <rect
          x="15"
          y="17"
          width="9"
          height="30"
          fill="currentColor"
          className={frameClass}
        />
        <path
          d="M28 17h9l5 14 5-14h9L44 48h-8L28 17Z"
          fill="currentColor"
          className={vClass}
        />
      </svg>

      {markOnly ? (
        <span className="sr-only">IRONVAULT</span>
      ) : (
        <span className="flex flex-col">
          <span
            aria-hidden="true"
            className={cn(
              "font-display text-[1.15rem] font-extrabold leading-none tracking-[0.04em]",
              wordClass,
            )}
          >
            IRON<span className={accentClass}>VAULT</span>
          </span>
          {showTagline ? (
            <span
              aria-hidden="true"
              className={cn(
                "mt-1.5 font-body text-[0.6rem] font-semibold tracking-[0.24em]",
                taglineClass,
              )}
            >
              BUILD YOUR LEGACY.
            </span>
          ) : null}
          <span className="sr-only">
            IRONVAULT{showTagline ? " — Build Your Legacy." : ""}
          </span>
        </span>
      )}
    </span>
  );
}
