"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { DemoBadge } from "@/components/ui/demo-badge";

export function OffersSection() {
  return (
    <Section
      id="special-offers"
      tone="default"
      className="border-y border-border"
    >
      <Container className="relative z-10">
        <IronVaultLogo showTagline className="mx-auto mb-16 display-block" />
        <SectionHeading
          eyebrow="A STRONGER START BEGINS HERE."
          titleId="offers-title"
          title="A Stronger Start Begins Here"
          description="Find a membership option that matches your training routine."
        />
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Offer 01: New Member Offer */}
          <div
            className="border border-border/50 rounded-card bg-card p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
          >
            <div className="mb-4">
              <p className="type-label text-lime mb-2">OFFER 01</p>
              <p className="type-display text-2xl font-bold text-lime">NEW MEMBER OFFER</p>
            </div>
            <p className="type-body text-muted mb-6">
              Start your fitness journey with a demonstration introductory membership offer. Experience the IRONVAULT environment and begin your training with purpose.
            </p>
            <ButtonLink
              href="#contact"
              size="lg"
              className="w-full py-3 rounded-[2px] border border-lime bg-lime/10 text-lime font-body font-semibold uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-lime/20"
            >
              Enquire Now
            </ButtonLink>
          </div>

          {/* Offer 02: Friendly Fitness */}
          <div
            className="border border-border/50 rounded-card bg-card p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
          >
            <div className="mb-4">
              <p className="type-label text-lime mb-2">OFFER 02</p>
              <p className="type-display text-2xl font-bold text-lime">FRIENDLY FITNESS</p>
            </div>
            <p className="type-body text-muted mb-6">
              Bring a training partner and explore the benefits of working towards your fitness goals together. Share the journey and motivate each other.
            </p>
            <ButtonLink
              href="#contact"
              size="lg"
              className="w-full py-3 rounded-[2px] border border-lime bg-lime/10 text-lime font-body font-semibold uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-lime/20"
            >
              Enquire Now
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 text-center">
          <DemoBadge />
          <p className="type-small mt-3 text-muted">
            Fictional demonstration content — no real discounts or limited-time availability claimed.
          </p>
        </div>
      </Container>
    </Section>
  );
}