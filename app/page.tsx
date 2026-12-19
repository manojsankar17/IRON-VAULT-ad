import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { HeroContent } from "@/components/sections/hero-content";
import { siteConfig } from "@/content/site";
import { ButtonLink } from "@/components/ui/button-link";

export default function Home() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />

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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-24 size-[30rem] rounded-full bg-lime/10 blur-[120px] sm:left-0 sm:size-[38rem]"
          />

          <Container className="relative">
            <HeroContent />
          </Container>
        </Section>

        {/* About Section */}
        <section
          id="about"
          className="border-y border-border bg-background"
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
        </section>

        {/* Facilities Section */}
        <section
          id="facilities"
          className="border-y border-border bg-background"
        >
          <Container>
            <SectionHeading
              titleId="facilities-title"
              title="The Vault Standard"
              description="A compact foundation of color, type, surfaces and interaction states. Lime is a signal, not a wash. Typography carries the confidence."
            />
          </Container>
        </section>

        {/* Training Programs Section */}
        <section
          id="programs"
          className="border-y border-border bg-background"
        >
          <Container>
            <SectionHeading
              titleId="programs-title"
              title="Training Programs"
              description="Six training programs, each with a demo enquiry path."
            />
            <ol className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3">
              <li className="border-b border-border pb-6">
                <h3 className="type-title mt-3 text-foreground">Strength Training</h3>
                <p className="type-body mt-2 text-muted">
                  Build a consistent resistance-training routine with exercises designed to develop strength.
                </p>
              </li>
              <li className="border-b border-border pb-6">
                <h3 className="type-title mt-3 text-foreground">Personal Training</h3>
                <p className="type-body mt-2 text-muted">
                  Work towards your individual fitness goals with structured one-to-one training sessions.
                </p>
              </li>
              <li className="border-b border-border pb-6">
                <h3 className="type-title mt-3 text-foreground">Functional Fitness</h3>
                <p className="type-body mt-2 text-muted">
                  Improve movement patterns, coordination and everyday physical capability.
                </p>
              </li>
              <li className="border-b border-border pb-6">
                <h3 className="type-title mt-3 text-foreground">Weight Management</h3>
                <p className="type-body mt-2 text-muted">
                  Develop sustainable exercise habits as part of your personal fitness journey.
                </p>
              </li>
              <li className="border-b border-border pb-6">
                <h3 className="type-title mt-3 text-foreground">HIIT Training</h3>
                <p className="type-body mt-2 text-muted">
                  Experience structured high-intensity interval workouts with appropriate recovery periods.
                </p>
              </li>
              <li className="border-b border-border pb-6">
                <h3 className="type-title mt-3 text-foreground">Mobility & Conditioning</h3>
                <p className="type-body mt-2 text-muted">
                  Focus on movement quality, flexibility and general conditioning.
                </p>
              </li>
            </ol>
          </Container>
        </section>

        {/* Trainers Section */}
        <section
          id="trainers"
          className="border-y border-border bg-background"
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
                    IronVault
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
                    IronVault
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
                    IronVault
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
        </section>

        {/* Membership Section */}
        <section
          id="membership"
          className="border-y border-border bg-background"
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
                  <p className="type-display text-4xl font-extrabold text-lime">₹999 <span className="text-sm font-normal text-muted">/month</span></p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="type-body text-muted">Gym access</li>
                  <li className="type-body text-muted">Standard equipment access</li>
                  <li className="type-body text-muted">General workout area</li>
                  <li className="type-body text-muted">Basic member support</li>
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
                <p className="type-display text-4xl font-extrabold text-lime">₹1,799 <span className="text-sm font-normal text-muted">/month</span></p>
                <p className="type-label text-lite/60 mt-4 font-semibold uppercase tracking-[0.16em] bg-card p-inline-block rounded border border-border/30 inline-block">
                  Most Popular
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="type-body text-muted">Everything in Starter</li>
                  <li className="type-body text-muted">Functional training access</li>
                  <li className="type-body text-muted">Group training sessions</li>
                  <li className="type-body text-muted">Extended training support</li>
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
                  <p className="type-display text-4xl font-extrabold text-lime">₹2,999 <span className="text-sm font-normal text-muted">/month</span></p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="type-body text-muted">Everything in Pro</li>
                  <li className="type-body text-muted">Personal training consultation</li>
                  <li className="type-body text-muted">Priority session scheduling</li>
                  <li className="type-body text-muted">Additional training guidance</li>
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
        </section>

        {/* Special Offers Section */}
        <section
          id="special-offers"
          className="border-y border-border bg-background"
        >
          <Container className="relative z-10">
            <IronVaultLogo showTagline className="mx-auto mb-16 display-block" />
            <SectionHeading
              eyebrow="A STRONGER START BEGINS HERE."
              titleId="offers-title"
              title="A Stronger Start Begins Here"
              description="Find a membership option that matches your training routine."
            />
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Offer 01: New Member Offer */}
              <div
                className="border border-border/50 rounded-card bg-card p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
              >
                <div className="mb-4">
                  <p className="type-label text-lime mb-2">OFFER 01</p>
                  <p className="type-display text-2xl font-bold text-lime">NEW MEMBER OFFER</p>
                </div>
                <p className="type-body text-muted mb-6">
                  Start your fitness journey with a demonstration introductory membership offer. Experience the IRONVAULT environment and begin your training with purpose.
                </p>
                <ButtonLink
                  href="#contact"
                  size="lg"
                  className="w-full py-3 rounded-[2px] border border-lime bg-lime/10 text-lime font-body font-semibold uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-lime/20"
                >
                  Enquire Now
                </ButtonLink>
              </div>

              {/* Offer 02: Friendly Fitness */}
              <div
                className="border border-border/50 rounded-card bg-card p-6 sm:p-8 group-hover:border-lime/30 transition-all duration-300"
              >
                <div className="mb-4">
                  <p className="type-label text-lime mb-2">OFFER 02</p>
                  <p className="type-display text-2xl font-bold text-lime">FRIENDLY FITNESS</p>
                </div>
                <p className="type-body text-muted mb-6">
                  Bring a training partner and explore the benefits of working towards your fitness goals together. Share the journey and motivate each other.
                </p>
                <ButtonLink
                  href="#contact"
                  size="lg"
                  className="w-full py-3 rounded-[2px] border border-lime bg-lime/10 text-lime font-body font-semibold uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-lime/20"
                >
                  Enquire Now
                </ButtonLink>
              </div>
            </div>

            <div className="mt-16 text-center">
              <DemoBadge />
              <p className="type-small mt-3 text-muted">
                Fictional demonstration content — no real discounts or limited-time availability claimed.
              </p>
            </div>
          </Container>
        </section>

        {/* Testimonials Section */}
        <section
          id="testimonials"
          className="border-y border-border bg-background"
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
        </section>

        {/* Gallery Section */}
        <section
          id="gallery"
          className="border-y border-border bg-background"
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
              <div
                className="rounded-[2px] overflow-hidden bg-background/50 border border-border/30 group-hover:border-lime/30 transition-all duration-300"
              >
                <Image
                  src="/images/facilities/strength-training-zone.jpg"
                  alt="Strength training area at IRONVAULT fitness club"
                  width={400}
                  height={300}
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.025]"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="type-label text-lime font-semibold tracking-[0.16em]">Strength Training</p>
                </div>
              </div>
              <div
                className="rounded-[2px] overflow-hidden bg-background/50 border border-border/30 group-hover:border-lime/30 transition-all duration-300"
              >
                <Image
                  src="/images/hero/hero-athlete-dark-gym.jpg"
                  alt="Gym interiors at IRONVAULT fitness club"
                  width={400}
                  height={300}
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.025]"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="type-label text-lime font-semibold tracking-[0.16em]">Gym Interiors</p>
                </div>
              </div>
              <div
                className="rounded-[2px] overflow-hidden bg-background/50 border border-border/30 group-hover:border-lime/30 transition-all duration-300"
              >
                <Image
                  src="/images/facilities/strength-training-zone.jpg"
                  alt="Fitness equipment at IRONVAULT"
                  width={400}
                  height={300}
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.025]"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="type-label text-lime font-semibold tracking-[0.16em]">Equipment</p>
                </div>
              </div>
              <div
                className="rounded-[2px] overflow-hidden bg-background/50 border border-border/30 group-hover:border-lime/30 transition-all duration-300"
              >
                <Image
                  src="/images/hero/hero-athlete-dark-gym.jpg"
                  alt="Functional workout area at IRONVAULT"
                  width={400}
                  height={300}
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.025]"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="type-label text-lime font-semibold tracking-[0.16em]">Functional Workout</p>
                </div>
              </div>
              <div
                className="rounded-[2px] overflow-hidden bg-background/50 border border-border/30 group-hover:border-lime/30 transition-all duration-300"
              >
                <Image
                  src="/images/facilities/strength-training-zone.jpg"
                  alt="Training atmosphere at IRONVAULT"
                  width={400}
                  height={300}
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.025]"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="type-label text-lime font-semibold tracking-[0.16em]">Training Atmosphere</p>
                </div>
              </div>
              <div
                className="rounded-[2px] overflow-hidden bg-background/50 border border-border/30 group-hover:border-lime/30 transition-all duration-300"
              >
                <Image
                  src="/images/hero/hero-athlete-dark-gym.jpg"
                  alt="Fitness details at IRONVAULT"
                  width={400}
                  height={300}
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.025]"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="type-label text-lime font-semibold tracking-[0.16em]">Fitness Details</p>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center">
              <DemoBadge />
              <p className="type-small mt-3 text-muted">
                Fictional demonstration imagery — placeholder images used for demonstration purposes.
              </p>
            </div>
          </Container>
        </section>

        {/* Final CTA Section */}
        <section
          id="final-cta"
          className="border-y border-border bg-background"
        >
          <Container className="relative z-10">
            <IronVaultLogo showTagline className="mx-auto mb-16 display-block" />
            <SectionHeading
              titleId="final-cta-title"
              title="YOUR NEXT CHAPTER STARTS HERE."
              description="Build consistency. Develop strength. Make every session count."
            />
            <div className="mt-14 text-center">
              <ButtonLink
                href="#contact"
                size="lg"
                className="w-full max-w-[460px] py-4 rounded-[2px] bg-lime text-background font-body font-semibold uppercase tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-200 ease-out-expo hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
              >
                START YOUR JOURNEY
              </ButtonLink>
            </div>
          </Container>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="border-y border-border bg-background"
        >
          <Container className="relative z-10">
            <IronVaultLogo showTagline className="mx-auto mb-16 display-block" />
            <SectionHeading
              eyebrow="LET'S GET YOU STARTED."
              titleId="contact-title"
              title="Let's Get You Started."
              description="Get in touch with us and we'll help you begin your fitness journey."
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Info Side */}
              <div>
                <div className="mb-8">
                  <p className="type-label text-lime mb-2">ADDRESS</p>
                  <p className="type-body text-muted">
                    Demo Business Complex,\n100 Anna Salai,\nT. Nagar,\nChennai,\nTamil Nadu 600017,\nIndia.
                  </p>
                </div>
                <div className="mb-6">
                  <p className="type-label text-lime mb-2">PHONE</p>
                  <p className="type-body text-muted">
                    +91 00000 00000
                    <span className="text-lite">Fictional demo number — not callable.</span>
                  </p>
                </div>
                <div className="mb-6">
                  <p className="type-label text-lime mb-2">EMAIL</p>
                  <p className="type-body text-muted">
                    hello@ironvault.example
                    <span className="text-lite/60">(Reserved demo email — not monitored.)</span>
                  </p>
                </div>
                <div>
                  <p className="type-label text-lime mb-2">OPENING HOURS</p>
                  <p className="type-body text-muted">
                    Monday – Saturday: 5:00 AM – 10:00 PM<br />
                    Sunday: 6:00 AM – 12:00 PM
                  </p>
                </div>
              </div>

              {/* Contact Form Side */}
              <div>
                <form className="space-y-6">
                  <div>
                    <label className="type-label mb-2 block">
                      Full Name
                      <span className="text-lime">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      className="w-full rounded-[2px] border bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime required"
                      required
                    />
                  </div>

                  <div>
                    <label className="type-label mb-2 block">
                      Email Address
                      <span className="text-lime">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="enter@email.com"
                      className="w-full rounded-[2px] border bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime required"
                      required
                    />
                  </div>

                  <div>
                    <label className="type-label mb-2 block">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91 00000 00000"
                      className="w-full rounded-[2px] border bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
                    />
                  </div>

                  <div>
                    <label
                      className="type-label mb-2 block"
                      htmlFor="membership-select"
                    >
                      Interested Membership
                      <span className="text-lime">*</span>
                    </label>
                    <select
                      id="membership-select"
                      name="membership"
                      className="w-full rounded-[2px] border bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime required"
                      required
                    >
                      <option value="">Select membership...</option>
                      <option value="starter">STARTER - ₹999/month</option>
                      <option value="pro">PRO - ₹1,799/month</option>
                      <option value="elite">ELITE - ₹2,999/month</option>
                      <option value="general">General Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="type-label mb-2 block">
                      Message
                      <span className="text-lime">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Tell us about your fitness goals and training preferences..."
                      className="w-full rounded-[2px] border bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime resize-none required"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-[2px] bg-lime text-background font-body font-semibold uppercase tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-200 ease-out-expo hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime disabled:pointer-events-none disabled:opacity-50"
                  >
                    Submit Enquiry
                  </button>
                </form>

                {/* Success/Error messages */}
                {false && (
                  <div className="mt-6 p-4 rounded-[2x] bg-lime/10 border border-lime/30">
                    <p className="type-body text-lime">
                      <strong>Thank you!</strong> Your enquiry has been submitted successfully. This is a simulated demonstration interaction — no data is transmitted or stored.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-16 text-center">
              <DemoBadge />
              <p className="type-small mt-3 text-muted">
                Fictional demonstration form — no data is transmitted or stored.
              </p>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <Container className="flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <IronVaultLogo showTagline />
          </div>
          <div className="max-w-2xl lg:text-right">
            <DemoBadge className="border-l-0 pl-0 lg:border-l-2 lg:pl-4" />
            <p className="type-small mt-3 text-muted">
              {siteConfig.demo.footer}
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}