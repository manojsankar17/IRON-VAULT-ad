"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { siteConfig } from "@/content/site";
import { useNavState } from "@/hooks/use-nav-state";
import { cn } from "@/lib/cn";

const SECTION_IDS = siteConfig.nav.map((item) => item.href.slice(1));

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { activeHref, scrolled } = useNavState(SECTION_IDS);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        data-scrolled={scrolled ? "true" : "false"}
        className="fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-out-expo"
      >
        <Container className="flex h-20 items-center justify-between gap-4">
          <a
            href="#home"
            aria-label="IRONVAULT — back to top"
            className="inline-flex shrink-0 items-center rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
          >
            <span className="inline-flex origin-left scale-90 sm:scale-100">
              <IronVaultLogo />
            </span>
          </a>

          <button
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="hidden xl:flex size-7 shrink-0 p-2 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime transition-colors duration-200 hover:bg-lime/20"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-x-5 xl:flex 2xl:gap-x-7"
          >
            {siteConfig.nav.map((item) => {
              const isActive = activeHref === item.href;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative py-2 font-body text-[0.66rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime 2xl:text-[0.7rem] 2xl:tracking-[0.16em]",
                    isActive ? "text-foreground" : "text-muted",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-lime transition-transform duration-300 ease-out-expo",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-50",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <DemoBadge />
            <div className="hidden xl:block">
              <ButtonLink href="#membership" size="lg">
                Join Now
              </ButtonLink>
            </div>
          </div>
        </Container>
      </header>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        triggerRef={triggerRef}
        activeHref={activeHref}
      />
    </>
  );
}
