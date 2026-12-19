"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { IronVaultLogo } from "@/components/brand/ironvault-logo";
import { DemoBadge } from "@/components/ui/demo-badge";
import { cn } from "@/lib/cn";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [membershipError, setMembershipError] = useState<string | null>(null);
  const [messageError, setMessageError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate form submission
    setTimeout(() => {
      // Reset errors
      setNameError(null);
      setEmailError(null);
      setPhoneError(null);
      setMembershipError(null);
      setMessageError(null);

      // Validate
      let valid = true;
      if (!nameError) valid = false; // will be set below

      // Simple client-side validation for demo
      const form = e.currentTarget;
      const nameInput = form.querySelector('input[name="fullName"]') as HTMLInputElement;
      const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement;
      const phoneInput = form.querySelector('input[name="phone"]') as HTMLInputElement;
      const messageInput = form.querySelector('textarea[name="message"]') as HTMLTextAreaElement;
      const selectedMembership = form.querySelector('select[name="membership"]') as HTMLSelectElement;

      // Reset previous validation errors
      setNameError(null);
      setEmailError(null);
      setPhoneError(null);
      setMembershipError(null);
      setMessageError(null);

      if (nameInput?.value.trim().length === 0) {
        setNameError("Full name is required");
        valid = false;
      }
      if (emailInput?.value.trim() === "") {
        setEmailError("Email address is required");
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        setEmailError("Please enter a valid email address");
        valid = false;
      }
      if (phoneInput?.value.trim().length > 0 && !/^\+?[\d\s-]+$/.test(phoneInput.value.trim())) {
        setPhoneError("Please enter a valid phone number");
        valid = false;
      }
      if (messageInput?.value.trim().length === 0) {
        setMessageError("Message is required");
        valid = false;
      }
      if (!selectedMembership || selectedMembership.value === "") {
        setMembershipError("Please select an membership option");
        valid = false;
      }

      if (valid) {
        setStatus("success");
        // Reset after 3 seconds
        setTimeout(() => {
          setStatus("idle");
        }, 3000);
      } else {
        setStatus("error");
      }
    }, 1500);
  };

  return (
    <Section
      id="contact"
      tone="default"
      className="border-y border-border"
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
              <p className="type-body text-muted +91 00000 00000">
                Fictional demo number — not callable.
              </p>
            </div>

            <div className="mb-6">
              <p className="type-label text-lime mb-2">EMAIL</p>
              <p className="type-body text-muted">
                hello@ironvault.example
                <span className="ml-2 text-lime/60">(Reserved demo email — not monitored.)</span>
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
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="type-label mb-2 block">
                  Full Name
                  <span className="text-lime">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  className={cn(
                    "w-full rounded-[2px] border border-border bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
                    nameError && "border-lime/30"
                  )}
                  value={nameError ? "" : ""}
                  onChange={(e) => setNameError(e.target.value.trim().length === 0 ? "Full name is required" : null)}
                  required
                />
                {nameError && (
                  <p className="type-small mt-1 text-lime">{nameError}</p>
                )}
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
                  className={cn(
                    "w-full rounded-[2px] border border-bg bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
                    emailError && "border-lime/30"
                  )}
                  value={emailError ? "" : ""}
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    setEmailError(!val ? "Email address is required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? "Please enter a valid email address" : null);
                  }}
                  required
                />
                {emailError && (
                  <p className="type-small mt-1 text-lime">{emailError}</p>
                )}
              </div>

              <div>
                <label className="type-label mb-2 block">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 00000 00000"
                  className={cn(
                    "w-full rounded-[2px] border border-bg bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
                    phoneError && "border-lime/30"
                  )}
                  value={phoneError ? "" : ""}
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    setPhoneError(val && !/^\+?[\d\s-]+$/.test(val) ? "Please enter a valid phone number" : null);
                  }}
                />
                {phoneError && (
                  <p className="type-small mt-1 text-lime">{phoneError}</p>
                )}
              </div>

              <div>
                <label className="type-label mb-2 block">
                  Interested Membership
                  <span className="text-lime">*</span>
                </label>
                <select
                  name="membership"
                  className={cn(
                    "w-full rounded-[2px] border border-bg bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
                    membershipError && "border-lime/30"
                  )}
                  required
                >
                  <option value="">Select membership...</option>
                  <option value="starter">STARTER - ₹999/month</option>
                  <option value="pro">PRO - ₹1,799/month</option>
                  <option value="elite">ELITE - ₹2,999/month</option>
                  <option value="general">General Enquiry</option>
                </select>
                {membershipError && (
                  <p className="type-small mt-1 text-lime">{membershipError}</p>
                )}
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
                  className={cn(
                    "w-full rounded-[2px] border border-bg bg-card p-3 sm:p-4 font-body text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime resize-none",
                    messageError && "border-lime/30"
                  )}
                  onChange={(e) => {
                    setMessageError(e.target.value.trim().length === 0 ? "Message is required" : null);
                  }}
                  required
                />
                {messageError && (
                  <p className="type-small mt-1 text-lime">{messageError}</p>
                )}
              </div>

              <button
                type="submit"
                className={cn(
                  "w-full py-4 rounded-[2px] bg-lime text-background font-body font-semibold uppercase tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-200 ease-out-expo hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime disabled:pointer-events-none disabled:opacity-50",
                  status === "submitting" && "opacity-70 cursor-not-allowed"
                )}
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending..." : "Submit Enquiry"}
              </button>
            </form>

            {status === "success" && (
              <div className="mt-6 p-4 rounded-[2px] bg-lime/10 border border-lime/30">
                <p className="type-body text-lime">
                  <strong>Thank you!</strong> Your enquiry has been submitted successfully. This is a simulated demonstration interaction — no data is transmitted or stored.
                </p>
              </div>
            )}

            {status === "error" && (
              <div className="mt-6 p-4 rounded-[2px] bg-red-500/10 border border-red-500/30">
                <p className="type-body text-red-300">
                  <strong>Submission failed.</strong> Please check the errors above and try again.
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
    </Section>
  );
}