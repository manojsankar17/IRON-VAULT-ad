import type { SiteConfig } from "@/content/types";

export const siteConfig = {
  name: "IRONVAULT",
  legalName: "IRONVAULT Fitness Club",
  tagline: "BUILD YOUR LEGACY.",
  description:
    "IRONVAULT is a fictional premium fitness club demonstration website. All business details, trainers, testimonials, prices, offers, contact information and the location are fictional demo content.",
  demo: {
    label: "DEMO",
    badgeLabel: "Fictional demonstration website",
    notice:
      "IRONVAULT is a fictional demonstration brand. All business details, trainers, testimonials, prices, offers, contact information and the location are fictional. No real services, bookings, payments or data collection are offered.",
    shortNotice:
      "Fictional demo — no real bookings, payments or data collection.",
    footer:
      "© 2026 IRONVAULT Fitness Club — Fictional Demo Website.",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Facilities", href: "#facilities" },
    { label: "Programs", href: "#programs" },
    { label: "Trainers", href: "#trainers" },
    { label: "Membership", href: "#membership" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
  contact: {
    addressLines: [
      "Demo Business Complex,",
      "100 Anna Salai,",
      "T. Nagar,",
      "Chennai,",
      "Tamil Nadu 600017,",
      "India.",
    ],
    phone: "+91 00000 00000",
    phoneNote: "Fictional demo number — not callable.",
    email: "hello@ironvault.example",
    emailNote: "Reserved demo email — not monitored.",
    whatsappLabel: "WhatsApp demo placeholder — not connected.",
    hours: [
      { days: "Monday–Saturday", hours: "5:00 AM – 10:00 PM" },
      { days: "Sunday", hours: "6:00 AM – 12:00 PM" },
    ],
  },
} as const satisfies SiteConfig;
