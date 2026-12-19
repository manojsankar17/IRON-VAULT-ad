import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "IRONVAULT | Terms and Conditions",
  description:
    "IRONVAULT is a fictional premium fitness club demonstration website. All business details, trainers, testimonials, prices, offers, contact information and the location are fictional demo content.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-dvh bg-background">
      <div className="py-24 sm:py-32 max-w-2xl mx-auto">
        <section
          id="terms-and-conditions"
          className="border-y border-border"
        >
          <SectionHeading
            eyebrow="TERMS AND CONDITIONS"
            titleId="terms-and-conditions-title"
            title="Terms and Conditions"
            description="Last updated: December 2026. This is a fictional demonstration website."
          />
          <div className="mt-8 text-muted">
            <p className="type-body text-muted leading-relaxed">
              <strong>Website Usage:</strong> This demo website is provided for demonstration purposes only. Access and use of this website are subject to these terms. By visiting this website, you acknowledge and agree to these terms. IRONVAULT reserves the right to modify or discontinue any aspect of the website at any time.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>Fictional Business Information:</strong> IRONVAULT is a fictional premium fitness club concept based in Chennai, Tamil Nadu, India. All business details including the address, phone number, email address and opening hours are demonstration content only and do not represent a real business entity.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>Demonstration Pricing:</strong> All membership pricing displayed on this website (STARTER ₹999/month, PRO ₹1,799/month, ELITE ₹2,999/month) is fictional demonstration pricing only. No real membership purchases are available, no actual bookings can be made, and no guarantee of service availability is provided or implied.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>No Real Membership Purchases:</strong> This is a fictional demonstration website. No real membership purchases, bookings, or transactions are possible. Any imagery, descriptions or references to membership plans are for design and demonstration purposes only.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>No Actual Bookings:</strong> No actual bookings, class reservations, or training session scheduling are available through this website. The contact form provides frontend validation only and simulates submission success. No bookings are actually made or confirmed.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>No Guarantee of Service Availability:</strong> IRONVAULT makes no guarantees regarding the availability of services, facilities or training programs. The website demonstrates a fictional concept and any references to service availability are illustrative only.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>Intellectual Property:</strong> The IRONVAULT brand, logo, design elements, imagery and all content on this website are fictional demonstration materials. IRONVAULT retains all intellectual property rights. Use of this website does not confer any rights to intellectual property.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>Limitation of Liability:</strong> IRONVAULT is not liable for any damages arising from the use of this demonstration website. This website is provided &quot;as is&quot; without warranties of any kind, either expressed or implied. IRONVAULT shall not be liable for any indirect, incidental, special, consequential or punitive damages.
            </p>
            <p className="type-body text-muted mt-6 leading-relaxed">
              <strong>Updates to Terms:</strong> IRONVAULT may update these terms and conditions from time to time. Changes will be posted on this page and the updated date will be indicated. Users are encouraged to review these terms periodically for updates.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}