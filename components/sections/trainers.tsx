"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { DemoBadge } from "@/components/ui/demo-badge";
import { cn } from "@/lib/cn";

export function TrainersSection() {
  return (
    <Section
      id="trainers"
      tone="default"
      className="border-y border-border"
    >
      <Container className="relative z-10">
        <IronVaultLogo showTagline className="mx-auto mb-16 display-block" />
        <SectionHeading
          eyebrow="MEET YOUR TRAINING TEAM."
          titleId="trainers-title"
          title={
            <>
              <span className="type-display text-foreground">MEET YOUR</span>
              <br />
              <span className="type-display text-lime">TRAINING TEAM</span>
            </>
          }
          description="Fictional demonstration trainer profiles. All trainer imagery is illustrative only."
        />
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Trainer 1: Alex Morgan */}
          <div className="group border border-border/50 rounded-card bg-card p-6 sm:p-8 transition-all duration-300 group-hover:border-lime/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-[2px] bg-background/50 flex items-center justify-center shrink-0">
              </div>
              <div>
                <h3 className="type-title font-bold text-foreground">ALEX MORGAN</h3>
                <p className="type-label text-lite mt-1">Strength Training</p>
              </div>
            </div>
            <p className="type-body text-muted group-hover:text-lite transition-colors duration-300">
              Focused on helping members develop consistent strength-training habits.
            </p>
          </div>

          {/* Trainer 2: Ryan Carter */}
          <div className="group border border-border/50 rounded-card bg-card p-6 sm:p-8 transition-all duration-300 group-hover:border-lime/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-[2px] bg-background/50 flex items-center justify-center shrink-0">
              </div>
              <div>
                <h3 className="type-title font-bold text-foreground">RYAN CARTER</h3>
                <p className="type-label text-lite mt-1">Functional Fitness</p>
              </div>
            </div>
            <p className="type-body text-muted group-hover:text-lite transition-colors duration-300">
              Passionate about movement, conditioning and functional workouts.
            </p>
          </div>

          {/* Trainer 3: Daniel Brooks */}
          <div className="group border border-border/50 rounded-card bg-card p-6 sm:p-8 transition-all duration-300 group-hover:border-lime/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-[2px] bg-background/50 flex items-center justify-center shrink-0">
              </div>
              <div>
                <h3 className="type-title font-bold text-foreground">DANIEL BROOKS</h3>
                <p className="type-label text-lite mt-1">Personal Training</p>
              </div>
            </div>
            <p className="type-body text-muted group-hover:text-lite transition-colors duration-300">
              Focused on structured workouts and individual fitness goals.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <DemoBadge />
          <p className="type-small mt-3 text-muted">
            Fictional demonstration content — no real qualifications or achievements claimed.
          </p>
        </div>
      </Container>
    </Section>
  );
}