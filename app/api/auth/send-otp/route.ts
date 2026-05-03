import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// In-memory OTP store (use Redis in production)
const otpStore = new Map<string, { code: string; expiresAt: Date }>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    // Generate secure 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    otpStore.set(email.toLowerCase(), { code: otp, expiresAt });

    // In production, send via email (nodemailer)
    // For dev, log to console
    if (process.env.NODE_ENV === "development") {
      console.log(`OTP for ${email}: ${otp}`);
    }

    return NextResponse.json({ message: "OTP sent successfully" });
  } catch (error) {
    console.error("POST /api/auth/send-otp error:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
