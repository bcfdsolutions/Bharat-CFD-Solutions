"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import type { ContactApiResponse } from "@/types";

const serviceOptions = [
  "Ventilation Analysis",
  "Fire Analysis",
  "Smoke Propagation",
  "Safe Egress Evacuation",
  "Radiation Heat Analysis",
  "Performance-Based Design",
];

const inputStyles =
  "mt-2 w-full border border-[#172B3A]/18 bg-white px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#687A86] transition-colors focus:border-[#924B27] focus:outline-none focus:ring-2 focus:ring-[#924B27]/15";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [services, setServices] = useState("");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (!requested) return;
    const match = serviceOptions.find(
      (opt) => opt.toLowerCase() === requested.trim().toLowerCase()
    );
    if (match) {
      setServices(match);
    }
  }, []);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    mailtoHref?: string;
  } | null>(null);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `CFD Project Enquiry${services ? ` — ${services}` : ""} (${name || "Client"})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Service Required: ${services || "General Enquiry"}`,
        "",
        "Project Scope & Requirements:",
        message || "Please contact me regarding CFD engineering services.",
      ].join("\n")
    );
    return `mailto:info@bharatcfdsolution.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          services,
          message,
          consentAccepted,
        }),
      });

      const data = (await res.json()) as ContactApiResponse;

      if (res.ok && data.success) {
        setStatusMessage({ type: "success", text: data.message });
        setName("");
        setEmail("");
        setPhone("");
        setServices("");
        setMessage("");
        setConsentAccepted(false);
      } else {
        setStatusMessage({
          type: "error",
          text:
            data.message || "We could not submit the form automatically.",
          mailtoHref:
            data.code === "MAIL_NOT_CONFIGURED" || data.code === "SERVER_ERROR"
              ? buildMailtoHref()
              : undefined,
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your enquiry. Send directly to info@bharatcfdsolution.com below.",
        mailtoHref: buildMailtoHref(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="border border-[#172B3A]/14 border-t-2 border-t-[#A25832] bg-[#FAF9F6] p-6 shadow-[0_14px_40px_rgba(23,43,58,0.05)] sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#172B3A]/12 pb-5">
        <div>
          <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#924B27] uppercase">
            Project Consultation Brief
          </p>
          <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#172B3A]">
            Request an Engineering Proposal
          </h3>
        </div>
        <span className="border border-[#172B3A]/12 bg-white px-3 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
          CFD · FDS · HVAC
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-bold tracking-[0.06em] text-[#172B3A] uppercase"
            >
              Your Name <span className="text-[#924B27]">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              required
              autoComplete="name"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputStyles}
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-bold tracking-[0.06em] text-[#172B3A] uppercase"
            >
              Email Address <span className="text-[#924B27]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputStyles}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs font-bold tracking-[0.06em] text-[#172B3A] uppercase"
            >
              Phone Number
            </label>
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputStyles}
            />
          </div>

          <div>
            <label
              htmlFor="services"
              className="block text-xs font-bold tracking-[0.06em] text-[#172B3A] uppercase"
            >
              Service Required
            </label>
            <select
              name="services"
              id="services"
              value={services}
              onChange={(e) => setServices(e.target.value)}
              className={inputStyles}
            >
              <option value="">Select an engineering service…</option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-bold tracking-[0.06em] text-[#172B3A] uppercase"
          >
            Project Scope &amp; Requirements
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Share building type (atrium, metro station, warehouse, basement), target standard (NBC, NFPA, ASHRAE), or simulation questions…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`${inputStyles} min-h-[132px] resize-y`}
          />
        </div>

        {/* DPDP Act, 2023 (Sections 5 & 6) Notice & Affirmative Consent */}
        <div className="border border-[#172B3A]/14 bg-white p-4">
          <div className="mb-2 flex items-center gap-2 font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Notice &amp; Consent (DPDP Act, 2023)</span>
          </div>
          <p className="text-xs leading-relaxed text-[#475A66]">
            <strong>Data Fiduciary:</strong> BHARAT CFD Solutions (Bengaluru).
            <strong> Purpose:</strong> Your name, email, phone number, and
            project notes are processed solely to evaluate your CFD enquiry and
            prepare an engineering proposal. You may withdraw consent or request
            correction/erasure anytime via{" "}
            <a
              href="mailto:info@bharatcfdsolution.com"
              className="font-semibold text-[#172B3A] underline underline-offset-2"
            >
              info@bharatcfdsolution.com
            </a>{" "}
            or our{" "}
            <Link
              href="/privacy-policy#grievance-redressal"
              className="font-semibold text-[#172B3A] underline underline-offset-2"
            >
              Privacy &amp; Grievance Notice
            </Link>
            .
          </p>
          <label
            htmlFor="dpdp-consent"
            className="mt-3 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#172B3A]"
          >
            <input
              id="dpdp-consent"
              name="consentAccepted"
              type="checkbox"
              required
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#A25832]"
            />
            <span>
              I give free, specific, and informed consent to BHARAT CFD Solutions
              to process my submitted contact details to respond to this
              consultation request in accordance with the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#924B27] underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              . <span className="text-[#924B27]">*</span>
            </span>
          </label>
        </div>

        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-3 border p-4 text-sm ${
              statusMessage.type === "success"
                ? "border-emerald-700/25 bg-emerald-50 text-emerald-950"
                : "border-red-700/25 bg-red-50 text-red-950"
            }`}
          >
            {statusMessage.type === "success" ? (
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                aria-hidden="true"
              />
            )}
            <div className="space-y-3">
              {statusMessage.type === "success" ? (
                <div className="space-y-1.5">
                  <p className="font-semibold leading-relaxed">
                    {statusMessage.text}
                  </p>
                  <p className="text-xs leading-relaxed text-emerald-900">
                    For time-sensitive submissions, you can also call{" "}
                    <a
                      href="tel:+919122540666"
                      className="font-semibold underline underline-offset-2"
                    >
                      +91 9122540666
                    </a>{" "}
                    or share large CAD/BIM files referencing your project name.
                  </p>
                </div>
              ) : (
                <p className="leading-relaxed">{statusMessage.text}</p>
              )}
              {statusMessage.mailtoHref && (
                <a
                  href={statusMessage.mailtoHref}
                  className={buttonClasses({
                    variant: "copper",
                    size: "md",
                    className: "inline-flex",
                  })}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send via Email (info@bharatcfdsolution.com)
                </a>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col justify-between gap-4 border-t border-[#172B3A]/10 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-[#475A66]">
            Direct enquiries also welcome at{" "}
            <a
              href="mailto:info@bharatcfdsolution.com"
              className="font-semibold text-[#172B3A] underline decoration-[#924B27]/50 underline-offset-4 hover:text-[#924B27]"
            >
              info@bharatcfdsolution.com
            </a>
          </p>

          <button
            type="submit"
            name="submit"
            disabled={submitting}
            className={buttonClasses({
              variant: "copper",
              size: "lg",
              className: "w-full shrink-0 sm:w-auto",
            })}
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending Enquiry…
              </>
            ) : (
              <>
                Send Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
