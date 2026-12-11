import nodemailer from "nodemailer";
import type { ContactFormPayload } from "@/types";

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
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

export async function sendContactEmails(data: ContactFormPayload): Promise<void> {
  const transporter = createTransporter();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    process.env.SMTP_USER ||
    "no-reply@bharatcfdsolution.com";
  const adminEmail =
    process.env.CONTACT_ADMIN_EMAIL ||
    process.env.SMTP_USER ||
    "no-reply@bharatcfdsolution.com";

  const year = new Date().getFullYear();
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone);
  const safeServices = escapeHtml(data.services);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br>");

  // 1. Send email to Bharat CFD team
  await transporter.sendMail({
    from: `"Bharat CFD -Enquiry " <${fromEmail}>`,
    to: adminEmail,
    subject: "Bharat CFD Website Enquiry",
    html: `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #4CAF50; color: white; padding: 10px 0; text-align: center; }
            .content { padding: 20px; background-color: #f4f4f4; }
            .footer { padding: 10px 0; text-align: center; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Lead Enquiry</h1>
            </div>
            <div class="content">
              <p><strong>Name:</strong> ${safeName}</p>
              <p><strong>Email:</strong> ${safeEmail}</p>
              <p><strong>Phone:</strong> ${safePhone}</p>
              <p><strong>Services:</strong> ${safeServices}</p>
              <p><strong>Message:</strong> ${safeMessage}</p>
            </div>
            <div class="footer">
              <p>&copy; ${year} Bharat CFD. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  });

  // 2. Send confirmation email to user
  if (data.email) {
    await transporter.sendMail({
      from: `"Bharat CFD Engineers" <${fromEmail}>`,
      to: data.email,
      subject: "Thank you for your insterest ",
      html: `
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #4CAF50; color: white; padding: 10px 0; text-align: center; }
              .content { padding: 20px; background-color: #f4f4f4; }
              .footer { padding: 10px 0; text-align: center; font-size: 12px; color: #666; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Thank You for Your Enquiry Submission</h1>
              </div>
              <div class="content">
                <p>Dear ${safeName},</p>
                <p>Thank you for submitting your details. Our team will review your information and get back to you shortly.</p>
                <p>If you have any further questions, feel free to reply to info@bharatcfdsolution.com <br> Quick connect @ 9122540666</p>
                <p>Best regards,<br>Bharat CFD <br> Call us: 9122540666 <br> Head Office: 1701, Plumeria, 3/1, Rt Nagar, Richards Town, Bengaluru, Karnataka 560005 Website : www.bharatcfdsolution.com </p>
              </div>
              <div class="footer">
                <p>&copy; ${year} Bharat CFD. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    });
  }
}
