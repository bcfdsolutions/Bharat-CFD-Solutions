import { NextResponse } from "next/server";
import { isDatabaseConfigured, saveContactEnquiry } from "@/lib/db";
import { isSmtpConfigured, sendContactEmails } from "@/lib/mailer";
import type { ContactApiResponse, ContactFormPayload } from "@/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactFormPayload>;

    const payload: ContactFormPayload = {
      name: String(body.name ?? "").trim(),
      email: String(body.email ?? "").trim(),
      phone: String(body.phone ?? "").trim(),
      services: String(body.services ?? "").trim(),
      message: String(body.message ?? "").trim(),
    };

    if (!payload.name || !payload.email) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: false,
          message: "Please provide your name and email address.",
        },
        { status: 400 }
      );
    }

    let dbSaved = false;
    let emailSent = false;

    if (isDatabaseConfigured()) {
      await saveContactEnquiry(payload);
      dbSaved = true;
    }

    if (isSmtpConfigured()) {
      await sendContactEmails(payload);
      emailSent = true;
    }

    if (!dbSaved && !emailSent) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: false,
          message:
            "Server database/SMTP credentials are not configured. Please configure environment variables in .env.local.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json<ContactApiResponse>({
      success: true,
      message:
        "Thank You for Your interest in Bharat CFD, Our team will revert you soon.",
      dbSaved,
      emailSent,
    });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json<ContactApiResponse>(
      {
        success: false,
        message: "Error: Something went wrong! Please try again.",
      },
      { status: 500 }
    );
  }
}
