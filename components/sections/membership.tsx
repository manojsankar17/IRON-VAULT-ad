"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { DemoBadge } from "@/components/ui/demo-badge";

export function MembershipSection() {
  return (
    <Section
      id="membership"
      tone="default"
      className="border-y border-border"
    >
      <Container className="relative z-10">
        <IronVaultLogo showTagline className="mx-auto mb-16 display-block" />
        <SectionHeading
          eyebrow="CHOOSE YOUR COMMITMENT."
          titleId="membership-title"
          title="Choose Your Commitment"
          description="Find a membership option that matches your training routine."
        />
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Starter Plan */}
          <div
            className="border border-border/50 rounded-card bg-card p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
          >
            <div className="mb-4">
              <p className="type-label text-lime mb-2">STARTER</p>
              <p className="type-display text-4xl font-extrabold text-lime">₹999 <span className="text-[0.8rem] font-normal text-muted">/month</span></p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="type-body text-muted">
                Gym access
              </li>
              <li className="type-body text-muted">
                Standard equipment access
              </li>
              <li className="type-body text-muted">
                General workout area
              </li>
              <li className="type-body text-muted">
                Basic member support
              </li>
            </ul>
            <ButtonLink
              href="#contact"
              size="lg"
              className="w-full py-3 rounded-[2px] border border-lime bg-lime/10 text-lime font-body font-semibold uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-lime/20"
            >
              Choose Plan
            </ButtonLink>
          </div>

          {/* Pro Plan - visually prominent */}
          <div
            className="border border-lime/30 rounded-card bg-lime/5 p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
            style={{ borderColor: "rgb(183 243 74 / 0.3)" }}
          >
            <p className="type-label text-lime mb-2">PRO</p>
            <p className="type-display text-4xl font-extrabold text-background">₹1,799 <span className="text-[0.8rem] font-normal text-muted">/month</span></p>
            <p className="type-label text-lite/60 mt-4 font-semibold uppercase tracking-[0.16em] bg-card p-inline-block rounded border border-border/30 inline-block">
              Most Popular
            </p>
            <ul className="space-y-3 mb-6">
              <li className="type-body text-muted">
                Everything in Starter
              </li>
              <li className="type-body text-muted">
                Functional training access
              </li>
              <li className="type-body text-muted">
                Group training sessions
              </li>
              <li className="type-body text-muted">
                Extended training support
              </li>
            </ul>
            <ButtonLink
              href="#contact"
              size="lg"
              className="w-full py-3 rounded-[2px] border border-lime bg-lime text-background font-body font-semibold uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-lime-hover"
            >
              Choose Plan
            </ButtonLink>
          </div>

          {/* ELITE Plan */}
          <div
            className="border border-border/50 rounded-card bg-card p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
          >
            <div className="mb-4">
              <p className="type-label text-lime mb-2">ELITE</p>
              <p className="type-display text-4xl font-extrabold text-lime">₹2,999 <span className="text-[0.8rem] font-normal text-muted">/month</span></p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="type-body text-muted">
                Everything in Pro
              </li>
              <li className="type-body text-muted">
                Personal training consultation
              </li>
              <li className="type-body text-muted">
                Priority session scheduling
              </li>
              <li className="type-body text-muted">
                Additional training guidance
              </li>
            </ul>
            <ButtonLink
              href="#contact"
              size="lg"
              className="w-full py-3 rounded-[2px] border border-lime bg-lime/10 text-lime font-body font-semibold uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-lime/20"
            >
              Choose Plan
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 text-center">
          <DemoBadge />
          <p className="type-small mt-3 text-muted">
            Fictional demonstration pricing — no real payments accepted.
          </p>
        </div>
      </Container>
    </Section>
  );
}