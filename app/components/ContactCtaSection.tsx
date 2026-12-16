"use client";

import { useRef, useState } from "react";
import { BUSINESS_SECTORS, COMPANY_INFO } from "@/app/data/nirma";

interface ContactCtaSectionProps {
  interest: string;
  onInterestChange: (topic: string) => void;
}

export function ContactCtaSection({
  interest,
  onInterestChange,
}: ContactCtaSectionProps) {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleFocusForm = () => {
    setSubmitted(false);
    nameInputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please enter your name and a brief note regarding your inquiry.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-navy/10 bg-white py-24 text-charcoal sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left Editorial CTA */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p
                data-reveal="fade-up"
                className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold"
              >
                06 / Connect
              </p>

              <h2
                id="contact-heading"
                data-reveal="heading"
                className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-navy sm:text-5xl lg:text-[3.5rem]"
              >
                Let&apos;s Build Something Meaningful Together.
              </h2>

              <p
                data-reveal="fade-up"
                className="mt-7 max-w-md text-[15px] leading-[1.8] text-charcoal/80 sm:text-base"
              >
                Whether you are exploring an investment opportunity, planning a
                development, or looking for a trusted partner, connect with
                Nirma Group.
              </p>

              <div data-reveal="fade-up" className="mt-10">
                <button
                  type="button"
                  onClick={handleFocusForm}
                  className="border border-navy bg-navy px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                >
                  Get in Touch
                </button>
              </div>
            </div>

            {/* Verified Headquarters Details */}
            <div
              data-reveal="fade-up"
              className="mt-14 grid grid-cols-1 gap-6 border-t border-navy/12 pt-8 sm:grid-cols-2"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/55">
                  Headquarters
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy">
                  {COMPANY_INFO.headquarters}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/55">
                  Corporate Entity
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy">
                  {COMPANY_INFO.legalName}
                  <br />
                  <span className="text-charcoal/65">
                    Established {COMPANY_INFO.established}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Minimal Architectural Inquiry Form */}
          <div
            data-reveal="fade-up"
            className="border border-navy/12 bg-ivory p-8 sm:p-12 lg:col-span-7"
          >
            <div className="border-b border-navy/12 pb-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                Direct Inquiry
              </p>
              <h3 className="mt-2 font-serif text-2xl font-normal text-navy sm:text-3xl">
                Start a Conversation
              </h3>
            </div>

            {submitted ? (
              <div
                role="status"
                className="py-12"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  Inquiry Prepared
                </p>
                <h4 className="mt-3 font-serif text-3xl font-normal text-navy">
                  Thank you, {name}.
                </h4>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-charcoal/80">
                  Your inquiry regarding{" "}
                  <span className="font-medium text-navy">{interest}</span> has
                  been recorded for our team at {COMPANY_INFO.legalName} (
                  {COMPANY_INFO.headquarters}).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setOrganization("");
                    setMessage("");
                  }}
                  className="relative mt-8 inline-block pb-1 text-xs font-medium uppercase tracking-[0.2em] text-navy after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-[0.35] after:bg-current after:transition-transform after:duration-500 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-7" noValidate>
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-navy/75"
                    >
                      Full Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="inquiry-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2.5 w-full border-b border-navy/25 bg-transparent pb-3 text-sm text-navy placeholder:text-charcoal/40 focus:border-navy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-organization"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-navy/75"
                    >
                      Organization
                    </label>
                    <input
                      id="inquiry-organization"
                      name="organization"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Company or institution"
                      className="mt-2.5 w-full border-b border-navy/25 bg-transparent pb-3 text-sm text-navy placeholder:text-charcoal/40 focus:border-navy focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-interest"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-navy/75"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="inquiry-interest"
                    name="interest"
                    value={interest}
                    onChange={(e) => onInterestChange(e.target.value)}
                    className="mt-2.5 w-full border-b border-navy/25 bg-transparent pb-3 text-sm text-navy focus:border-navy focus:outline-none"
                  >
                    {BUSINESS_SECTORS.map((sector) => (
                      <option key={sector.id} value={sector.title}>
                        {sector.title}
                      </option>
                    ))}
                    <option value="Corporate Partnership">
                      Corporate Partnership
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-navy/75"
                  >
                    Project or Inquiry Brief *
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief overview of your goals, timeline, or partnership interest."
                    className="mt-2.5 w-full resize-none border-b border-navy/25 bg-transparent pb-3 text-sm text-navy placeholder:text-charcoal/40 focus:border-navy focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-800">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-charcoal/55">
                    {COMPANY_INFO.headquarters}
                  </span>
                  <button
                    type="submit"
                    className="border border-navy bg-navy px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
