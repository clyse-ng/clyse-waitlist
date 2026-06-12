import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables for local development
// Resolve path explicitly since Vercel dev may run from a different CWD
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  // Handle preflight OPTIONS request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const { email } = req.body;

  if (!email || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "A valid email address is required." });
  }

  // Get SMTP configurations from environment
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
  const smtpSecure = process.env.SMTP_SECURE === "true";
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const fromEmail = process.env.FROM_EMAIL || `"Clyse" <noreply@clyse.app>`;

  // Validation: check if SMTP credentials are provided
  if (!smtpHost || !smtpUser || !smtpPass) {
    console.error("SMTP environment variables are not properly configured.");
    // For testing/fallback when variables aren't set, we can log it
    // but in production we want to notify or fail gracefully.
    // Let's print a warning and return mock success if we are in development mode,
    // so the user can test the UI without having configured SMTP yet.
    if (process.env.NODE_ENV !== "production") {
      console.log("Mock Waitlist Signup Success (SMTP not configured):", email);
      return res.status(200).json({
        success: true,
        message: "Waitlist joined successfully (mock mode - check server logs).",
      });
    }
    return res.status(500).json({
      error: "Waitlist service is temporarily misconfigured. Please try again later.",
    });
  }

  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Elegant, premium HTML email matching Clyse's design language
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to Clyse Waitlist</title>
          <style>
            body {
              background-color: #0a0a0a;
              color: #ffffff;
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              margin: 0;
              padding: 0;
              -webkit-font-smoothing: antialiased;
            }
            .wrapper {
              background-color: #0a0a0a;
              padding: 40px 20px;
            }
            .container {
              max-width: 580px;
              margin: 0 auto;
              background-color: #111111;
              border: 1px solid #222222;
              border-radius: 24px;
              overflow: hidden;
              box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
            }
            .header {
              padding: 40px 40px 20px;
              text-align: center;
            }
            .logo {
              font-size: 28px;
              font-weight: 800;
              letter-spacing: -0.05em;
              color: #ffffff;
              margin: 0;
            }
            .logo-clyse {
              font-family: Georgia, serif;
              font-style: italic;
              background: linear-gradient(90deg, #CAE3FF, #7C36D8);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
            }
            .badge-container {
              margin-top: 15px;
              text-align: center;
            }
            .badge {
              display: inline-block;
              background-color: rgba(0, 172, 123, 0.1);
              border: 1px solid rgba(0, 172, 123, 0.3);
              color: #00ac7b;
              border-radius: 9999px;
              padding: 4px 12px;
              font-size: 11px;
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.05em;
            }
            .content {
              padding: 0 40px 40px;
              text-align: center;
            }
            h1 {
              font-size: 28px;
              font-weight: 800;
              margin: 0 0 16px;
              letter-spacing: -0.02em;
            }
            p {
              color: #a3a3a3;
              font-size: 15px;
              line-height: 1.6;
              margin: 0 0 24px;
            }
            .highlight-card {
              background-color: #161616;
              border: 1px solid #262626;
              border-radius: 16px;
              padding: 24px;
              margin-bottom: 24px;
              text-align: left;
            }
            .highlight-title {
              font-size: 12px;
              text-transform: uppercase;
              color: #737373;
              letter-spacing: 0.1em;
              margin-bottom: 8px;
              font-weight: 700;
            }
            .highlight-value {
              font-size: 20px;
              font-weight: 700;
              color: #ffffff;
              margin-bottom: 16px;
            }
            .highlight-detail {
              font-size: 13px;
              color: #a3a3a3;
              line-height: 1.5;
            }
            .highlight-detail strong {
              color: #ffffff;
            }
            .divider {
              height: 1px;
              background-color: #222222;
              margin: 24px 0;
            }
            .footer {
              padding: 30px 40px;
              background-color: #0d0d0d;
              text-align: center;
              border-top: 1px solid #1a1a1a;
            }
            .footer-text {
              font-size: 12px;
              color: #525252;
              margin: 0;
            }
          </style>
        </head>
        <body>
          <div class="wrapper">
            <div class="container">
              <div class="header">
                <div class="logo">Clyse<span class="logo-clyse">it</span></div>
                <div class="badge-container">
                  <span class="badge">Waitlist Confirmed</span>
                </div>
              </div>
              <div class="content">
                <h1>You're on the list! 🚀</h1>
                <p>
                  Thank you for joining the Clyse waitlist. We are building a secure, verified, and automated way to split premium subscriptions so you can save up to 70% every month.
                </p>
                <div class="highlight-card">
                  <div class="highlight-title">Your Priority Status</div>
                  <div class="highlight-value" style="color: #a78bfa;">Private Beta Access: Priority Cohort</div>
                  <div class="highlight-detail">
                    We're onboarding users in weekly cohorts to ensure a flawless experience. Since you joined early, your access email will be sent to <strong>${email}</strong> as soon as the next slots open up.
                  </div>
                </div>
                <p style="font-size: 13px; margin-bottom: 0;">
                  Have questions? Simply reply to this email to get in touch with our team.
                </p>
              </div>
              <div class="footer">
                <p class="footer-text">
                  &copy; 2026 Clyse. All rights reserved.<br>
                  Building the future of shared subscriptions.
                </p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send mail
    await transporter.sendMail({
      from: fromEmail,
      to: email,
      subject: "You're on the Clyse waitlist! 🚀",
      html: emailHtml,
    });

    return res.status(200).json({
      success: true,
      message: "Waitlist registration successful. Confirmation email sent.",
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Error sending waitlist confirmation email:", err);
    return res.status(500).json({
      error: "Failed to send confirmation email. Please check credentials or try again later.",
      details: err.message,
    });
  }
}
