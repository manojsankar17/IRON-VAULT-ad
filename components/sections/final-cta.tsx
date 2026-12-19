"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { ButtonLink } from "@/components/ui/button-link";

export function FinalCTASection() {
  return (
    <Section
      id="final-cta"
      tone="surface"
      className="border-y border-border"
    >
      <Container className="relative z-10">
        <IronVaultLogo showTagline className="mx-auto mb-16 display-block" />
        <SectionHeading
          titleId="final-cta-title"
          title="YOUR NEXT CHAPTER STARTS HERE."
          description="Build consistency. Develop strength. Make every session count."
        />
        <div className="mt-14 text-center">
          <ButtonLink
            href="#contact"
            size="lg"
            className="w-full max-w-[460px] py-4 rounded-[2px] bg-lime text-background font-body font-semibold uppercase tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-200 ease-out-expo hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
          >
            START YOUR JOURNEY
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}