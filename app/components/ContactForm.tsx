"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { ContactApiResponse } from "@/types";

export default function ContactForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [services, setServices] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, services, message }),
      });

      const data = (await res.json()) as ContactApiResponse;

      if (res.ok && data.success) {
        setStatusMessage({ type: "success", text: data.message });
        window.alert(data.message);
        router.push("/");
      } else {
        setStatusMessage({
          type: "error",
          text: data.message || "Error: Something went wrong! Please try again.",
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Error: Something went wrong! Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-form reveal reveal-delay-1">
      <div className="section-tag">Get In Touch</div>
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-phone">Phone Number</label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="services">Service Required</label>
          <select
            name="services"
            id="services"
            className="form-control"
            value={services}
            onChange={(e) => setServices(e.target.value)}
          >
            <option value="">Select a service...</option>
            <option value="Ventilation Analysis">Ventilation Analysis</option>
            <option value="Fire Analysis">Fire Analysis</option>
            <option value="Smoke Propagation">Smoke Propagation</option>
            <option value="Safe Egress Evacuation">Safe Egress Evacuation</option>
            <option value="Radiation Heat Analysis">
              Radiation Heat Analysis
            </option>
            <option value="Performance-Based Design">
              Performance-Based Design
            </option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">Project Details</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Describe your project and requirements…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        {statusMessage && (
          <p
            role="status"
            style={{
              color: statusMessage.type === "success" ? "#4cd576" : "#ff5567",
              fontSize: "0.9rem",
            }}
          >
            {statusMessage.text}
          </p>
        )}

        <button
          type="submit"
          className="btn-submit"
          name="submit"
          disabled={submitting}
        >
          {submitting ? "Sending..." : "Send Enquiry →"}
        </button>
      </form>
    </div>
  );
}
