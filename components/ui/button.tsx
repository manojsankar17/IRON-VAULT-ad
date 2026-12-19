import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

const baseClassName =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border px-6 text-center font-body text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-200 ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime disabled:pointer-events-none disabled:opacity-50 motion-safe:active:translate-y-px";

const variantClassNames: Record<ButtonVariant, string> = {
  primary:
    "border-lime bg-lime text-background hover:border-lime-hover hover:bg-lime-hover",
  secondary:
    "border-border-strong bg-transparent text-foreground hover:border-lime hover:text-lime",
  ghost:
    "border-transparent bg-transparent text-muted hover:text-foreground",
};

const sizeClassNames: Record<ButtonSize, string> = {
  md: "h-12 px-6",
  lg: "h-14 px-8",
};

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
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
