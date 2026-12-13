import nodemailer from "nodemailer";
import type { ContactFormPayload } from "@/types";

export const DEFAULT_CONTACT_RECIPIENT = "info@bharatcfdsolution.com";

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

export function isEmailDeliveryConfigured(): boolean {
  return isSmtpConfigured() || isResendConfigured();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function buildAdminEmailHtml(data: ContactFormPayload): string {
  const year = new Date().getFullYear();
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone || "Not provided");
  const safeServices = escapeHtml(data.services || "General Enquiry");
  const safeMessage = escapeHtml(data.message || "No project notes entered.").replace(
    /\n/g,
    "<br>"
  );
  const safeConsent = data.consentAccepted
    ? `Explicitly consented (${escapeHtml(data.consentTimestamp || new Date().toISOString())})`
    : "Submitted";

  return `
    <html>
      <body style="margin:0;padding:24px;background:#F5F4F0;font-family:Arial,Helvetica,sans-serif;color:#172B3A;">
        <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #D5DCE2;">
          <div style="background:#142636;padding:24px 28px;border-bottom:3px solid #B66A42;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#E39C74;font-weight:bold;">Bharat CFD Solutions</p>
            <h1 style="margin:0;font-size:20px;color:#FFFFFF;">New Website Project Enquiry</h1>
          </div>
          <div style="padding:26px 28px;font-size:14px;line-height:1.65;">
            <p style="margin:0 0 10px;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin:0 0 10px;"><strong>Email:</strong> ${safeEmail}</p>
            <p style="margin:0 0 10px;"><strong>Phone:</strong> ${safePhone}</p>
            <p style="margin:0 0 10px;"><strong>Service Required:</strong> ${safeServices}</p>
            <p style="margin:0 0 10px;"><strong>DPDP Consent:</strong> ${safeConsent}</p>
            <div style="margin-top:16px;padding:16px;background:#FAF9F6;border-left:3px solid #B66A42;">
              <strong style="display:block;margin-bottom:6px;">Project Scope &amp; Message:</strong>
              ${safeMessage}
            </div>
          </div>
          <div style="padding:14px 28px;background:#FAF9F6;border-top:1px solid #E5E8EC;font-size:12px;color:#5A6D7A;">
            &copy; ${year} Bharat CFD Solutions &middot; Reply directly to this email to respond to ${safeName}.
          </div>
        </div>
      </body>
    </html>
  `;
}

function buildConfirmationEmailHtml(data: ContactFormPayload): string {
  const year = new Date().getFullYear();
  const safeName = escapeHtml(data.name);

  return `
    <html>
      <body style="margin:0;padding:24px;background:#F5F4F0;font-family:Arial,Helvetica,sans-serif;color:#172B3A;">
        <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #D5DCE2;">
          <div style="background:#142636;padding:24px 28px;border-bottom:3px solid #B66A42;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#E39C74;font-weight:bold;">Bharat CFD Solutions</p>
            <h1 style="margin:0;font-size:20px;color:#FFFFFF;">Thank You for Your Enquiry</h1>
          </div>
          <div style="padding:26px 28px;font-size:14px;line-height:1.7;color:#293B46;">
            <p style="margin:0 0 14px;">Dear ${safeName},</p>
            <p style="margin:0 0 14px;">Thank you for contacting Bharat CFD Solutions. Our engineering team has received your project brief and will review your requirements and respond shortly.</p>
            <p style="margin:0 0 14px;">If you wish to share CAD/BIM drawings or urgent timelines right away, reply directly to <a href="mailto:info@bharatcfdsolution.com" style="color:#924B27;">info@bharatcfdsolution.com</a> or call <strong>+91 9122540666</strong>.</p>
            <p style="margin:18px 0 0;">Best regards,<br><strong>BHARAT CFD Solutions</strong><br>1701, Plumeria, 3/1, Rt Nagar, Richards Town, Bengaluru, Karnataka 560005<br>https://www.bharatcfdsolution.com</p>
          </div>
          <div style="padding:14px 28px;background:#FAF9F6;border-top:1px solid #E5E8EC;font-size:12px;color:#5A6D7A;">
            &copy; ${year} Bharat CFD Solutions. All rights reserved.
          </div>
        </div>
      </body>
    </html>
  `;
}

async function sendViaResend(params: {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
}) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      reply_to: params.replyTo,
      subject: params.subject,
      html: params.html,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Resend API error (${res.status}): ${detail}`);
  }
}

export async function sendContactEmails(data: ContactFormPayload): Promise<void> {
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    process.env.SMTP_USER ||
    "no-reply@bharatcfdsolution.com";
  const adminEmail =
    process.env.CONTACT_ADMIN_EMAIL || DEFAULT_CONTACT_RECIPIENT;

  const subjectSuffix = data.services ? ` — ${data.services}` : "";
  const adminSubject = `Bharat CFD Website Enquiry${subjectSuffix} (${data.name})`;
  const adminHtml = buildAdminEmailHtml(data);
  const confirmHtml = buildConfirmationEmailHtml(data);

  if (isSmtpConfigured()) {
    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"Bharat CFD Enquiry" <${fromEmail}>`,
      to: adminEmail,
      replyTo: data.email,
      subject: adminSubject,
      html: adminHtml,
    });

    if (data.email) {
      await transporter.sendMail({
        from: `"Bharat CFD Solutions" <${fromEmail}>`,
        to: data.email,
        replyTo: adminEmail,
        subject: "Thank you for contacting Bharat CFD Solutions",
        html: confirmHtml,
      });
    }
    return;
  }

  if (isResendConfigured()) {
    await sendViaResend({
      from: `Bharat CFD Enquiry <${fromEmail}>`,
      to: adminEmail,
      replyTo: data.email,
      subject: adminSubject,
      html: adminHtml,
    });

    if (data.email) {
      await sendViaResend({
        from: `Bharat CFD Solutions <${fromEmail}>`,
        to: data.email,
        replyTo: adminEmail,
        subject: "Thank you for contacting Bharat CFD Solutions",
        html: confirmHtml,
      });
    }
    return;
  }

  throw new Error("No SMTP or Resend email transport configured.");
}
