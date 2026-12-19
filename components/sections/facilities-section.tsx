"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function FacilitiesSection() {
  return (
    <Section
      id="facilities"
      tone="default"
      className="border-y border-border"
    >
      <Container>
        <SectionHeading
          titleId="facilities-title"
          title="The Vault Standard"
          description="A compact foundation of color, type, surfaces and interaction states. Lime is a signal, not a wash. Typography carries the confidence."
        />
      </Container>
    </Section>
  );
}
