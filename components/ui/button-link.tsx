import type { ComponentProps } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonLinkVariant = "primary" | "secondary" | "ghost";
type ButtonLinkSize = "md" | "lg";

const baseClassName =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border px-6 text-center font-body text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-200 ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime motion-safe:active:translate-y-px";

const variantClassNames: Record<ButtonLinkVariant, string> = {
  primary:
    "border-lime bg-lime text-background hover:border-lime-hover hover:bg-lime-hover",
  secondary:
    "border-border-strong bg-transparent text-foreground hover:border-lime hover:text-lime",
  ghost:
    "border-transparent bg-transparent text-muted hover:text-foreground",
};

const sizeClassNames: Record<ButtonLinkSize, string> = {
  md: "h-12 px-6",
  lg: "h-14 px-8",
};

export type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonLinkVariant;
  size?: ButtonLinkSize;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        baseClassName,
        variantClassNames[variant],
        sizeClassNames[size],
        className,
      )}
      {...props}
    />
  );
}
