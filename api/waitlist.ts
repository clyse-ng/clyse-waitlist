import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import {
  getUserByEmail,
  getUserByReferralCode,
  saveUser,
  getTotalCount,
  type WaitlistUser,
} from "./db";

// Load environment variables for local development
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

const BASE_WAITLIST_COUNT = 3498;

function generateReferralCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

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

  // Handle GET stats requests
  if (req.method === "GET") {
    const { countOnly, email } = req.query;

    if (countOnly === "true") {
      const dbCount = await getTotalCount();
      return res.status(200).json({
        success: true,
        total: BASE_WAITLIST_COUNT + dbCount,
      });
    }

    if (email && typeof email === "string") {
      const user = await getUserByEmail(email);
      const dbCount = await getTotalCount();
      if (!user) {
        return res.status(404).json({ error: "User not found on the waitlist." });
      }
      return res.status(200).json({
        success: true,
        user,
        stats: {
          totalSignups: BASE_WAITLIST_COUNT + dbCount,
        },
      });
    }

    return res.status(400).json({ error: "Invalid query parameters." });
  }

  // Handle POST waitlist registration requests
  if (req.method === "POST") {
    const { email, referredBy } = req.body;

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return res.status(400).json({ error: "A valid email address is required." });
    }

    const normalizedEmail = email.toLowerCase().trim();

    try {
      // Check if user is already registered
      const existingUser = await getUserByEmail(normalizedEmail);
      const dbCount = await getTotalCount();

      if (existingUser) {
        return res.status(200).json({
          success: true,
          message: "Welcome back! You are already on the waitlist.",
          user: existingUser,
          stats: {
            totalSignups: BASE_WAITLIST_COUNT + dbCount,
          },
        });
      }

      // Check if we have a referrer
      let referrerUser: WaitlistUser | null = null;
      if (referredBy && typeof referredBy === "string") {
        referrerUser = await getUserByReferralCode(referredBy);
        if (referrerUser) {
          referrerUser.referredCount += 1;
          await saveUser(referrerUser);
        }
      }

      // Create new waitlist user
      const referralCode = generateReferralCode();
      const newUser: WaitlistUser = {
        email: normalizedEmail,
        referralCode,
        referredBy: referrerUser ? referrerUser.referralCode : undefined,
        referredCount: 0,
        createdAt: Date.now(),
      };

      await saveUser(newUser);
      const updatedDbCount = await getTotalCount();
      const totalWaitlistCount = BASE_WAITLIST_COUNT + updatedDbCount;

      // Get SMTP configurations from environment
      const smtpHost = process.env.SMTP_HOST;
      const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
      const smtpSecure = process.env.SMTP_SECURE === "true";
      const smtpUser = process.env.SMTP_USER;
      const smtpPass = process.env.SMTP_PASS;
      const fromEmail = process.env.FROM_EMAIL || `"Clyse" <noreply@clyse.app>`;

      // Determine dynamic referral link
      const protocol = req.headers["x-forwarded-proto"] || "http";
      const host = req.headers.host || "clyseit.vercel.app";
      const referralLink = `${protocol}://${host}/?ref=${referralCode}`;

      // If SMTP credentials aren't set, return mock success in dev mode
      if (!smtpHost || !smtpUser || !smtpPass) {
        console.error("SMTP environment variables are not properly configured.");
        if (process.env.NODE_ENV !== "production") {
          console.log("Mock Waitlist Signup Success (SMTP not configured):", normalizedEmail);
          console.log("Referral link:", referralLink);
          return res.status(200).json({
            success: true,
            message: "Waitlist joined successfully (mock mode - check server logs).",
            user: newUser,
            stats: {
              totalSignups: totalWaitlistCount,
            },
          });
        }
        return res.status(500).json({
          error: "Waitlist service is temporarily misconfigured. Please try again later.",
        });
      }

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
              .referral-box {
                background-color: #0d0d0d;
                border: 1px dashed #444444;
                border-radius: 8px;
                padding: 12px;
                margin: 15px 0 0;
                word-break: break-all;
                font-family: monospace;
                font-size: 14px;
                color: #CAE3FF;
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
                      We're onboarding users in weekly cohorts to ensure a flawless experience. Since you joined early, your access email will be sent to <strong>${normalizedEmail}</strong> as soon as the next slots open up.
                    </div>
                  </div>
                  
                  <div class="highlight-card" style="border-color: rgba(124, 54, 216, 0.4);">
                    <div class="highlight-title" style="color: #a78bfa;">Share & Get 1 Month Free</div>
                    <div class="highlight-value" style="color: #ffffff;">Invite Friends. Unlock Rewards.</div>
                    <div class="highlight-detail">
                      Invite 10 friends to join the waitlist, and you'll unlock <strong>1 Month Free</strong> of Spotify, Apple Music, or YouTube Music! Share your unique link below:
                      <div class="referral-box">${referralLink}</div>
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
      try {
        await transporter.sendMail({
          from: fromEmail,
          to: normalizedEmail,
          subject: "You're on the Clyse waitlist! 🚀",
          html: emailHtml,
        });
      } catch (mailError) {
        console.error("Failed to send waitlist confirmation email:", mailError);
        // Do not throw; let waitlist registration succeed
      }

      return res.status(200).json({
        success: true,
        message: "Waitlist registration successful. Confirmation email sent.",
        user: newUser,
        stats: {
          totalSignups: totalWaitlistCount,
        },
      });
    } catch (error: unknown) {
      const err = error as Error;
      console.error("Error processing waitlist registration:", err);
      return res.status(500).json({
        error: "Failed to process registration. Please try again later.",
        details: err.message,
      });
    }
  }

  return res.status(405).json({ error: "Method not allowed." });
}
