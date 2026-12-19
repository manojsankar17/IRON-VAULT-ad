"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function TrainingProgramsSection() {
  const programs = [
    { id: "strength", name: "Strength Training", description: "Basic compound movements for raw power" },
    { id: "personal", name: "Personal Training", description: "Customized coaching with a dedicated trainer" },
    { id: "functional", name: "Functional Fitness", description: "Movement patterns for real-world strength" },
    { id: "weight", name: "Weight Management", description: "Structured nutrition and training approach" },
    { id: "hiit", name: "HIIT Training", description: "High-intensity intervals for conditioning" },
    { id: "mobility", name: "Mobility & Conditioning", description: "Flexibility and joint health for longevity" },
  ];

  return (
    <Section
      id="programs"
      tone="default"
      className="border-y border-border"
    >
      <Container>
        <SectionHeading
          titleId="programs-title"
          title="Training Programs"
          description="Six training programs, each with a demo enquiry path."
        />
        <ol className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3">
          {programs.map((program) => (
            <li key={program.id} className="border-b border-border pb-6">
              <h3 className="type-title mt-3 text-foreground">{program.name}</h3>
              <p className="type-body mt-2 text-muted">{program.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
