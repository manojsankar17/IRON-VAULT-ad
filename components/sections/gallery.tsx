"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import Image from "next/image";
import { DemoBadge } from "@/components/ui/demo-badge";

export function GallerySection() {
  const galleryImages = [
    {
      src: "/images/facilities/strength-training-zone.jpg",
      alt: "Strength training zone at IRONVAULT fitness club",
      caption: "Strength Training",
    },
    {
      src: "/images/hero/hero-athlete-dark-gym.jpg",
      alt: "IRONVAULT training floor with equipment",
      caption: "Training Floor",
    },
    {
      src: "/images/facilities/strength-training-zone.jpg",
      alt: "Equipment area at IRONVAULT",
      caption: "Equipment",
    },
    {
      src: "/images/hero/hero-athlete-dark-gym.jpg",
      alt: "Functional training area at IRONVAULT",
      caption: "Functional Workout",
    },
    {
      src: "/images/facilities/strength-training-zone.jpg",
      alt: "Training atmosphere at IRONVAULT",
      caption: "Training Atmosphere",
    },
    {
      src: "/images/hero/hero-athlete-dark-gym.jpg",
      alt: "Fitness details at IRONVAULT",
      caption: "Fitness Details",
    },
  ];

  return (
    <Section
      id="gallery"
      tone="default"
      className="border-y border-border"
    >
      <Container className="relative z-10">
        <IronVaultLogo showTagline className="mx-auto mb-16 display-block" />
        <SectionHeading
          eyebrow="INSIDE THE VAULT."
          titleId="gallery-title"
          title="Inside the Vault"
          description="A visual journey through the IRONVAULT training environment."
        />
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image) => (
            <div
              key={image.src}
              className="rounded-[2px] overflow-hidden bg-background/50 border border-border/30 group-hover:border-lime/30 transition-all duration-300"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={400}
                height={300}
                className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.025]"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="type-label text-lime font-semibold tracking-[0.16em]">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <DemoBadge />
          <p className="type-small mt-3 text-muted">
            Fictional demonstration imagery — placeholder images used for demonstration purposes.
          </p>
        </div>
      </Container>
    </Section>
  );
}