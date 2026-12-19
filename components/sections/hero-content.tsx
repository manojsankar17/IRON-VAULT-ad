"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/content/site";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: EASE_OUT_EXPO },
  },
};

export function HeroContent() {
  const reduceMotion = useReducedMotion();

  const containerProps = reduceMotion
    ? {}
    : {
        variants: containerVariants,
        initial: "hidden" as const,
        animate: "visible" as const,
      };

  const itemProps = reduceMotion ? {} : { variants: itemVariants };

  return (
    <motion.div {...containerProps} className="w-full">
      <motion.p
        {...itemProps}
        className="type-label flex flex-wrap items-center gap-x-3 gap-y-1 text-lime"
      >
        <span aria-hidden="true" className="h-px w-8 bg-lime" />
        <span>Premium Fitness Club</span>
        <span>
          <span aria-hidden="true" className="hidden text-lime/60 sm:inline">
            /{" "}
          </span>
          Fictional Demo
        </span>
      </motion.p>

      <motion.h1
        id="hero-title"
        {...itemProps}
        className="type-display mt-6 text-[clamp(2.45rem,6.7vw,6.25rem)] leading-[0.9] text-foreground"
      >
        <span className="block">BUILT BY DISCIPLINE.</span>{" "}
        <span className="block">DEFINED BY STRENGTH.</span>
      </motion.h1>

      <motion.p
        {...itemProps}
        className="type-lead mt-7 max-w-xl text-muted"
      >
        Strength is not an accident. It is a standard you return to — rep after
        rep, session after session. IRONVAULT is a fictional premium fitness
        club built around discipline, focus and the quiet confidence of doing
        the work.
      </motion.p>

      <motion.div
        {...itemProps}
        className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <ButtonLink
          href="#membership"
          size="lg"
          className="w-full sm:w-auto"
        >
          Explore Memberships
          <ArrowDownRight aria-hidden="true" className="size-4" />
        </ButtonLink>
        <ButtonLink
          href="#contact"
          variant="secondary"
          size="lg"
          className="w-full sm:w-auto"
        >
          Book a Free Trial
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </motion.div>

      <motion.p {...itemProps} className="type-small mt-5 text-muted">
        Fictional demo — no real bookings, payments or data collection.
      </motion.p>

      <motion.div
        {...itemProps}
        className="mt-14 flex items-center justify-between gap-6 border-t border-border/80 pt-5 lg:mt-20"
      >
        <p className="type-label text-muted">{siteConfig.tagline}</p>
        <a
          href="#about"
          className="group inline-flex items-center gap-2.5 font-body text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-200 hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
        >
          Scroll to explore
          <ArrowDown
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 ease-out-expo motion-safe:group-hover:translate-y-0.5"
          />
        </a>
      </motion.div>
    </motion.div>
  );
}
