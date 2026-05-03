import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

const OTP_EXPIRY_MINUTES = 10;

function generateOTP(): string {
  return String(Math.floor(100000 + crypto.randomInt(900000)));
}

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const allowedDomain = process.env.COLLEGE_EMAIL_DOMAIN ?? "college.edu";

    if (!normalizedEmail.endsWith(`@${allowedDomain}`)) {
      return NextResponse.json(
        { error: `Only @${allowedDomain} email addresses are allowed` },
        { status: 403 }
      );
    }

    let user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (!user) {
      const name = normalizedEmail
        .split("@")[0]
        .replace(/[._]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      user = await prisma.user.create({ data: { name, email: normalizedEmail } });
    }

    await prisma.oTP.updateMany({
      where: { email: normalizedEmail, used: false },
      data: { used: true },
    });

    const code = generateOTP();
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
    await prisma.oTP.create({ data: { email: normalizedEmail, code, expiresAt } });

    const isDev = process.env.NODE_ENV === "development";
    return NextResponse.json({
      success: true,
      message: "OTP sent to your email",
      ...(isDev && { devOtp: code }),
    });
  } catch (error) {
    console.error("POST /api/auth/otp/send error:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
