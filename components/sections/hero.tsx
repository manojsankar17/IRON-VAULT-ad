import Image from "next/image";
import { HeroContent } from "@/components/sections/hero-content";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-background pb-12 pt-28 sm:pb-16 sm:pt-32 lg:pb-16 lg:pt-28"
    >
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero/hero-athlete-dark-gym.jpg"
          alt="Interim abstract visual study for the IRONVAULT hero, using lime geometry on a dark field."
          fill
          priority
          sizes="100vw"
          quality={82}
          className="object-cover object-[91%_42%] lg:object-[78%_45%]"
        />
      </div>

      {/* Base darkening, then art-directed scrims for copy legibility. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-background/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background from-30% via-background/80 via-55% to-background/35 lg:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-background from-12% via-background/85 via-42% to-background/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-background/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 hidden h-1/2 bg-[linear-gradient(to_top,#080808_0%,#080808_72%,rgb(8_8_8/0.86)_82%,rgb(8_8_8/0.4)_93%,transparent_100%)] lg:block"
      />

      <Container className="relative z-10">
        <HeroContent />
      </Container>
    </section>
  );
}
