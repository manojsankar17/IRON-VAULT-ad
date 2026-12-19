"use client";

import type { RefObject } from "react";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { DemoBadge } from "@/components/ui/demo-badge";
import { IconButton } from "@/components/ui/icon-button";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  activeHref: string;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MobileNav({
  open,
  onClose,
  triggerRef,
  activeHref,
}: MobileNavProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) {
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) => element.getClientRects().length > 0,
      );

    const focusFrame = window.requestAnimationFrame(() => {
      getFocusable()[0]?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusable = getFocusable();
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (!dialog.contains(activeElement)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open, onClose, triggerRef]);

  const handleNavigate = () => {
    // Release the scroll lock before the browser handles the anchor jump.
    document.body.style.overflow = "";
    onClose();
  };

  return (
    <div id="mobile-navigation" className="xl:hidden">
      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[70]">
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
              onClick={onClose}
            />

            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="absolute inset-y-0 right-0 flex w-[min(100vw-2.5rem,25rem)] flex-col border-l border-border bg-surface shadow-[-24px_0_60px_rgb(0_0_0/0.55)]"
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                ease: EASE_OUT_EXPO,
              }}
            >
              <div className="flex h-20 shrink-0 items-center justify-between border-b border-border px-6">
                <span className="inline-flex items-center">
                  <IronVaultLogo />
                </span>
                <IconButton label="Close navigation menu" onClick={onClose}>
                  <X aria-hidden="true" className="size-5" />
                </IconButton>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-8">
                <nav aria-label="Mobile navigation">
                  <ul>
                    {siteConfig.nav.map((item, index) => {
                      const isActive = activeHref === item.href;

                      return (
                        <motion.li
                          key={item.href}
                          initial={
                            reduceMotion ? false : { opacity: 0, x: 18 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.32,
                            delay: reduceMotion ? 0 : 0.08 + index * 0.035,
                            ease: EASE_OUT_EXPO,
                          }}
                          className="border-b border-border/80"
                        >
                          <a
                            href={item.href}
                            aria-current={isActive ? "location" : undefined}
                            onClick={handleNavigate}
                            className={cn(
                              "group flex min-h-14 items-center gap-3 py-3 font-display text-[1.35rem] font-bold uppercase leading-none tracking-[0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
                              isActive
                                ? "text-lime"
                                : "text-foreground hover:text-lime",
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-px transition-[width,background-color] duration-200",
                                isActive
                                  ? "w-6 bg-lime"
                                  : "w-3 bg-border-strong group-hover:w-5 group-hover:bg-lime",
                              )}
                            />
                            {item.label}
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              <div className="shrink-0 border-t border-border p-6">
                <DemoBadge />
                <ButtonLink
                  href="#membership"
                  onClick={handleNavigate}
                  className="mt-5 w-full"
                >
                  Join Now
                  <ArrowRight aria-hidden="true" className="size-4" />
                </ButtonLink>
                <p className="type-small mt-4 text-muted">
                  Fictional demo — no real bookings, payments or data collection.
                </p>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
