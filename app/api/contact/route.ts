import { NextResponse } from "next/server";
import { isDatabaseConfigured, saveContactEnquiry } from "@/lib/db";
import { isEmailDeliveryConfigured, sendContactEmails } from "@/lib/mailer";
import type { ContactApiResponse, ContactFormPayload } from "@/types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactFormPayload>;

    const payload: ContactFormPayload = {
      name: String(body.name ?? "").trim(),
      email: String(body.email ?? "").trim(),
      phone: String(body.phone ?? "").trim(),
      services: String(body.services ?? "").trim(),
      message: String(body.message ?? "").trim(),
      consentAccepted: Boolean(body.consentAccepted),
      consentTimestamp: new Date().toISOString(),
    };

    if (!payload.name || !payload.email || !EMAIL_REGEX.test(payload.email)) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: false,
          code: "VALIDATION_ERROR",
          message: "Please provide your name and a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!payload.consentAccepted) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: false,
          code: "VALIDATION_ERROR",
          message:
            "Please confirm your consent to process your enquiry details under our DPDP Privacy Policy before submitting.",
        },
        { status: 400 }
      );
    }

    const dbConfigured = isDatabaseConfigured();
    const emailConfigured = isEmailDeliveryConfigured();

    if (!dbConfigured && !emailConfigured) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: false,
          code: "MAIL_NOT_CONFIGURED",
          message:
            "Server email transport is not configured yet. Please send your enquiry directly to info@bharatcfdsolution.com using the button below.",
        },
        { status: 503 }
      );
    }

    let dbSaved = false;
    let emailSent = false;
    let lastError: unknown = null;

    if (dbConfigured) {
      try {
        await saveContactEnquiry(payload);
        dbSaved = true;
      } catch (err) {
        lastError = err;
        console.error("Database enquiry insert failed:", err);
      }
    }

    if (emailConfigured) {
      try {
        await sendContactEmails(payload);
        emailSent = true;
      } catch (err) {
        lastError = err;
        console.error("Enquiry email delivery failed:", err);
      }
    }

    if (!dbSaved && !emailSent) {
      throw lastError ?? new Error("Failed to deliver contact enquiry.");
    }

    return NextResponse.json<ContactApiResponse>({
      success: true,
      message:
        "Thank you for your interest in Bharat CFD Solutions. Your enquiry has been sent to info@bharatcfdsolution.com and our engineering team will respond shortly.",
      dbSaved,
      emailSent,
    });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json<ContactApiResponse>(
      {
        success: false,
        code: "SERVER_ERROR",
        message:
          "We could not transmit your message automatically right now. Please email info@bharatcfdsolution.com directly using the option below.",
      },
      { status: 500 }
    );
  }
}
