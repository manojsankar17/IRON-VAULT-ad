import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type IconButtonProps = ComponentPropsWithoutRef<"button"> & {
  label: string;
};

export function IconButton({
  label,
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-[2px] border border-border-strong text-foreground transition-colors duration-200 hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
