import { Container } from "@/components/ui/container";
import { DemoNotice } from "@/components/ui/demo-notice";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { AboutSection } from "@/components/sections/about-section";
import { FacilitiesSection } from "@/components/sections/facilities-section";
import { TrainingProgramsSection } from "@/components/sections/training-programs-section";

type UpcomingSection = {
  readonly id: string;
  readonly label: string;
  readonly phase: string;
  readonly note: string;
};

const upcomingSections = [
  {
    id: "about",
    label: "About",
    phase: "Phase 3",
    note: "Brand story, training philosophy and illustrative demo statistics.",
  },
  {
    id: "facilities",
    label: "Facilities",
    phase: "Phase 3",
    note: "Six fictional training zones presented with local imagery.",
  },
  {
    id: "programs",
    label: "Programs",
    phase: "Phase 3",
    note: "Six training programs, each with a demo enquiry path.",
  },
  {
    id: "trainers",
    label: "Trainers",
    phase: "Phase 4",
    note: "Alex Morgan, Ryan Carter and Daniel Brooks — fictional demonstration profiles.",
  },
  {
    id: "membership",
    label: "Membership",
    phase: "Phase 4",
    note: "STARTER ₹999, PRO ₹1,799 and ELITE ₹2,999 — fictional demo pricing only.",
  },
  {
    id: "gallery",
    label: "Gallery",
    phase: "Phase 5",
    note: "Editorial image grid with an accessible keyboard lightbox.",
  },
  {
    id: "contact",
    label: "Contact",
    phase: "Phase 6",
    note: "Fictional Chennai location details, opening hours and a frontend-only demo form.",
  },
];

export function PhasePreview() {
  return (
    <Section
      aria-labelledby="preview-title"
      className="border-t border-border bg-background"
    >
      <Container>
        <SectionHeading
          eyebrow="Phase 2 / Interim build preview"
          titleId="preview-title"
          title={
            <>
              THE VAULT IS
              <br />
              TAKING SHAPE.
            </>
          }
          description="Navigation and the cinematic hero are complete. Each destination below is a labelled anchor for the approved roadmap; full sections arrive in the coming phases."
        />
        <DemoNotice className="mt-8" />

        <ol className="mt-14 border-b border-border">
          {upcomingSections.map((item) => (
            <li key={item.id}>
              <span className="type-label w-fit rounded-full border border-border-strong px-3 py-1.5 text-muted">{item.phase}</span>
              <a
                href={`/#${item.id}`}
                className="type-label text-lime underline underline-offset-2"
              >
                {item.label}
              </a>
              <p className="type-small mt-1 text-muted">{item.note}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
