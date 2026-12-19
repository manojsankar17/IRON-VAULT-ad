import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { DemoNotice } from "@/components/ui/demo-notice";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { siteConfig } from "@/content/site";

const palette = [
  { name: "Background", token: "background", hex: "#080808" },
  { name: "Surface", token: "surface", hex: "#121212" },
  { name: "Card", token: "card", hex: "#191919" },
  { name: "Electric Lime", token: "lime", hex: "#B7F34A" },
  { name: "White", token: "foreground", hex: "#FFFFFF" },
  { name: "Muted", token: "muted", hex: "#A0A0A0" },
];

const visualStudies = [
  {
    src: "/images/hero/hero-athlete-dark-gym.jpg",
    alt: "Interim abstract visual study for the IRONVAULT hero, using lime geometry on a dark field.",
    label: "Hero study",
    width: 2400,
    height: 1350,
    aspect: "aspect-[16/9]",
  },
  {
    src: "/images/facilities/strength-training-zone.jpg",
    alt: "Interim abstract visual study of a dark strength training zone with lime equipment accents.",
    label: "Facility study",
    width: 1600,
    height: 1200,
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/trainers/alex-morgan.jpg",
    alt: "Interim abstract portrait study for a fictional IRONVAULT demonstration trainer.",
    label: "Portrait study",
    width: 1200,
    height: 1500,
    aspect: "aspect-[4/5]",
  },
];

export default function Home() {
  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b border-border">
        <Container className="flex min-h-20 items-center justify-between gap-6 py-4">
          <a
            href="#home"
            className="inline-flex rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
          >
            <IronVaultLogo />
          </a>
          <div className="flex items-center gap-3">
            <span className="type-label hidden text-muted sm:inline">
              Phase 1 / Foundation
            </span>
            <DemoBadge />
          </div>
        </Container>
      </header>

      <main id="main-content" tabIndex={-1}>
        <Section
          id="home"
          className="relative overflow-hidden border-b border-border pb-24 pt-24 sm:pb-32 sm:pt-32 lg:pb-40 lg:pt-40"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgb(255 255 255 / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.045) 1px, transparent 1px)",
              backgroundSize: "96px 96px",
              maskImage:
                "linear-gradient(to bottom, black 0%, transparent 82%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-24 size-[30rem] rounded-full bg-lime/10 blur-[120px] sm:right-0 sm:size-[38rem]"
          />

          <Container className="relative">
            <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
              <div>
                <p className="type-label mb-6 text-lime">
                  Premium fitness club / design foundation
                </p>
                <h1 className="type-display max-w-5xl text-foreground">
                  BUILD YOUR
                  <br />
                  LEGACY.
                </h1>
                <p className="type-lead mt-8 max-w-2xl text-muted">
                  Phase 1 establishes the IRONVAULT brand language: a cinematic
                  dark field, editorial typography, controlled electric lime and
                  a system built for a premium training experience.
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="#design-system" size="lg">
                    Explore the foundation
                    <ArrowDownRight aria-hidden="true" className="size-4" />
                  </ButtonLink>
                  <ButtonLink
                    href="#visual-direction"
                    variant="secondary"
                    size="lg"
                  >
                    View visual studies
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </ButtonLink>
                </div>
                <p className="type-small mt-8 max-w-xl text-muted">
                  This is the Phase 1 foundation preview. The cinematic
                  navigation, hero photography and full landing experience
                  follow in the next phases.
                </p>
              </div>

              <div className="relative">
                <SurfaceCard className="relative overflow-hidden border-lime/20 bg-background/70 p-0 backdrop-blur-sm">
                  <div className="border-b border-border p-6">
                    <DemoBadge />
                    <p className="type-label mt-8 text-muted">
                      Brand system / 01
                    </p>
                    <p className="type-title mt-3 text-foreground">
                      A vault for the work that builds you.
                    </p>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between border-b border-border py-3">
                      <span className="type-small text-muted">Display</span>
                      <span className="font-display text-lg font-extrabold text-foreground">
                        Archivo
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-border py-3">
                      <span className="type-small text-muted">Body</span>
                      <span className="font-body text-sm font-semibold text-foreground">
                        Manrope
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span className="type-small text-muted">Signal</span>
                      <span className="font-body text-sm font-semibold text-lime">
                        #B7F34A
                      </span>
                    </div>
                  </div>
                </SurfaceCard>
              </div>
            </div>
          </Container>
        </Section>

        <Section id="design-system" aria-labelledby="design-system-title">
          <Container>
            <SectionHeading
              eyebrow="The Vault Standard"
              titleId="design-system-title"
              title={
                <>
                  Built for contrast.
                  <br />
                  Tuned for discipline.
                </>
              }
              description="A compact foundation of color, type, surfaces and interaction states. Lime is a signal, not a wash. Typography carries the confidence."
            />

            <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <SurfaceCard>
                <p className="type-label text-lime">01 / Palette</p>
                <h3 className="type-title mt-4 text-foreground">
                  Material contrast
                </h3>
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {palette.map((color) => (
                    <div key={color.token}>
                      <div
                        className="h-20 rounded-[2px] border border-border"
                        style={{ backgroundColor: color.hex }}
                      />
                      <p className="type-small mt-3 font-semibold text-foreground">
                        {color.name}
                      </p>
                      <p className="font-body text-[0.7rem] text-muted">
                        {color.hex}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="type-small mt-8 text-muted">
                  Muted copy stays on dark surfaces. Lime buttons use near-black
                  text. Form controls use stronger non-text contrast.
                </p>
              </SurfaceCard>

              <SurfaceCard>
                <p className="type-label text-lime">02 / Typography</p>
                <h3 className="type-title mt-4 text-foreground">
                  Editorial weight
                </h3>
                <div className="mt-8 space-y-8">
                  <div>
                    <p className="type-label mb-3 text-muted">Display</p>
                    <p className="font-display text-5xl font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-foreground sm:text-6xl">
                      Strength is a standard.
                    </p>
                  </div>
                  <div className="border-t border-border pt-6">
                    <p className="type-label mb-3 text-muted">Body</p>
                    <p className="type-body max-w-2xl text-muted">
                      Manrope keeps long-form copy clear at every size. Use it
                      for descriptions, navigation, labels and interface
                      controls, while Archivo carries the brand voice.
                    </p>
                  </div>
                </div>
              </SurfaceCard>
            </div>

            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <SurfaceCard>
                <p className="type-label text-lime">03 / Actions</p>
                <h3 className="type-title mt-4 text-foreground">
                  Clear next steps
                </h3>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <ButtonLink href="#visual-direction">
                    Primary action
                  </ButtonLink>
                  <ButtonLink href="#visual-direction" variant="secondary">
                    Secondary action
                  </ButtonLink>
                  <ButtonLink href="#visual-direction" variant="ghost">
                    Ghost action
                  </ButtonLink>
                </div>
                <p className="type-small mt-6 text-muted">
                  Buttons use near-black text on lime, a visible focus ring and
                  a subtle pressed state. No dead placeholder links.
                </p>
              </SurfaceCard>

              <SurfaceCard>
                <p className="type-label text-lime">04 / Demo honesty</p>
                <h3 className="type-title mt-4 text-foreground">
                  Fictional by design
                </h3>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <DemoBadge />
                  <span className="type-small text-muted">
                    Visible at site and section level
                  </span>
                </div>
                <DemoNotice className="mt-6" />
              </SurfaceCard>
            </div>
          </Container>
        </Section>

        <Section
          id="visual-direction"
          tone="surface"
          aria-labelledby="visual-direction-title"
          className="border-y border-border"
        >
          <Container>
            <SectionHeading
              eyebrow="Visual direction / interim"
              titleId="visual-direction-title"
              title={
                <>
                  Dark material.
                  <br />
                  Focused energy.
                </>
              }
              description="These local visual studies validate composition, crop and image delivery while the final AI-generated photography is pending. They are clearly labelled interim assets, not final facility photography."
            />

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visualStudies.map((study) => (
                <figure key={study.label} className="group">
                  <div
                    className={`relative overflow-hidden rounded-[2px] border border-border bg-card ${study.aspect}`}
                  >
                    <Image
                      src={study.src}
                      alt={study.alt}
                      width={study.width}
                      height={study.height}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="size-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.025]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                    <span className="type-label absolute bottom-4 left-4 rounded-full border border-white/15 bg-background/70 px-3 py-1.5 text-foreground backdrop-blur-sm">
                      Interim study
                    </span>
                  </div>
                  <figcaption className="mt-4 flex items-center justify-between gap-4">
                    <span className="type-small font-semibold text-foreground">
                      {study.label}
                    </span>
                    <span className="type-label text-muted">Demo asset</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <p className="type-small mt-10 max-w-3xl text-muted">
              Final visual assets will be original AI-generated photography with
              consistent cinematic grading. The image-generation provider is
              currently unavailable in this environment; these studies keep the
              foundation testable without pretending to be final photography.
            </p>
          </Container>
        </Section>

        <footer className="border-t border-border bg-background">
          <Container className="flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <IronVaultLogo showTagline />
            </div>
            <div className="max-w-xl sm:text-right">
              <DemoNotice compact className="border-l-0 pl-0 sm:border-l-2 sm:pl-4" />
              <p className="type-small mt-3 text-muted">
                {siteConfig.demo.footer}
              </p>
            </div>
          </Container>
        </footer>
      </main>
    </div>
  );
}
