"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <Section
      id="about"
      tone="default"
      className="border-y border-border"
    >
      <Container>
        <SectionHeading
          eyebrow="MORE THAN A GYM. A STANDARD."
          titleId="about-title"
          title={
            <>
              Built for discipline.
              <br />
              Tuned for strength.
            </>
          }
          description="IRONVAULT is a fictional premium fitness club demonstration website. All business details, trainers, testimonials, prices, offers and the location are fictional demo content."
        />
      </Container>
    </Section>
  );
}
