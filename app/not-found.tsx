import { Metadata } from "next";
import { Container } from "@/components/ui/container";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "IRONVAULT | Page Not Found",
  description:
    "IRONVAULT is a fictional premium fitness club demonstration website. All business details, trainers, testimonials, prices, offers, contact information and the location are fictional demo content.",
};

export default function NotFoundPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Container className="flex flex-col items-center justify-center h-full py-24 sm:py-32">
        <Section
          id="not-found"
          tone="default"
          className="text-center max-w-2xl"
        >
          <SectionHeading
            titleId="not-found-title"
            title="404"
            description="Page Not Found"
          />
          <p className="type-lead mt-8 text-muted max-w-xl">
            The page you are looking for does not exist. Please return to the <Link href="/" className="text-lite hover:text-lite">IRONVAULT homepage</Link> or explore the available sections.
          </p>
          <div className="mt-16">
            <ButtonLink href="/" size="lg" className="w-auto">
              Go Home
            </ButtonLink>
          </div>
        </Section>
      </Container>
    </div>
  );
}