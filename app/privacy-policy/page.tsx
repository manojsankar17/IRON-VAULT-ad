import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "IRONVAULT | Privacy Policy",
  description:
    "IRONVAULT is a fictional premium fitness club demonstration website. All business details, trainers, testimonials, prices, offers, contact information and the location are fictional demo content.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-dvh bg-background">
      <div className="py-24 sm:py-32 max-w-2xl mx-auto">
        <section
          id="privacy-policy"
          className="border-y border-border"
        >
          <SectionHeading
            eyebrow="PRIVACY POLICY"
            titleId="privacy-policy-title"
            title="Privacy Policy"
            description="Last updated: December 2026. This is a fictional demonstration website."
          />
          <div className="mt-8 text-muted">
            <p className="type-body text-muted leading-relaxed">
              <strong>Demo Website Explanation:</strong> IRONVAULT is a fictional premium fitness club demonstration website. All business details, trainers, testimonials, prices, offers, contact information and the location are fictional demo content. No real services, bookings, payments or data collection are offered.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>Information Submitted Through the Demo Form:</strong> Any information submitted through the demo contact form on the homepage is not transmitted or stored anywhere. The form simulation provides frontend validation only and displays a success message that indicates this is a demo interaction. No personal data is collected, transmitted, or stored.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>Cookies and Analytics:</strong> The demo website uses minimal client-side storage for functionality purposes only. No tracking cookies or analytics services that transmit data to third parties are employed. Any data stored locally is for demonstration purposes only and is not transmitted.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>External Links:</strong> The website may contain links to external sites for demonstration purposes only. IRONVAULT is not responsible for the privacy practices or content of such external sites. These links are provided for convenience and do not imply endorsement.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>Contact Information Disclaimer:</strong> The contact information displayed on this website (address, phone, email) is fictional demonstration detail. The phone number +91 00000 00000 is not callable. The email hello@ironvault.example is a reserved demo email not monitored. Opening hours (Monday–Saturday: 5:00 AM – 10:00 PM, Sunday: 6:00 AM – 12:00 PM) are illustrative only.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}