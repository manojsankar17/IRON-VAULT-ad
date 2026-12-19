"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { DemoBadge } from "@/components/ui/demo-badge";

export function TestimonialsSection() {
  return (
    <Section
      id="testimonials"
      tone="default"
      className="border-y border-border"
    >
      <Container className="relative z-10">
        <IronVaultLogo showTagline className="mx-auto mb-16 display-block" />
        <SectionHeading
          eyebrow="BUILT ON CONSISTENCY."
          titleId="testimonials-title"
          title="Built on Consistency"
          description="Fictional demonstration testimonials. All quotes are illustrative only."
        />
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Testimonial 1 */}
          <div
            className="border border-border/50 rounded-card bg-card p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
          >
            <blockquote className="type-body text-muted mb-4">
              &quot;The environment makes it easier to stay focused and consistent with my training.&quot;
            </blockquote>
            <div className="flex items-center gap-3 pt-4 border-t border-border/50">
              <div className="h-10 w-10 rounded-full bg-background/50 flex items-center justify-center shrink-0">initials</div>
              <div>
                <p className="type-title font-bold text-foreground">Arjun K.</p>
                <p className="type-label text-lite">Demo Member</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div
            className="border border-border/50 rounded-card bg-card p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
          >
            <blockquote className="type-body text-muted mb-4">
              &quot;I like the variety of training areas and the clean, organized atmosphere.&quot;
            </blockquote>
            <div className="flex items-center gap-3 pt-4 border-t border-border/50">
              <div className="h-10 w-10 rounded-full bg-background/50 flex items-center justify-center shrink-0">initials</div>
              <div>
                <p className="type-title font-bold text-foreground">Rahul M.</p>
                <p className="type-label text-lite">Demo Member</p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div
            className="border border-border/50 rounded-card bg-card p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
          >
            <blockquote className="type-body text-muted mb-4">
              &quot;Having a structured routine has helped me stay committed to my fitness goals.&quot;
            </blockquote>
            <div className="flex items-center gap-3 pt-4 border-t border-border/50">
              <div className="h-10 w-10 rounded-full bg-background/50 flex items-center justify-center shrink-0">initials</div>
              <div>
                <p className="type-title font-bold text-foreground">Karthik S.</p>
                <p className="type-label text-lite">Demo Member</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <DemoBadge />
          <p className="type-small mt-3 text-muted">
            Fictional demonstration content — these are not verified customer reviews.
          </p>
        </div>
      </Container>
    </Section>
  );
}