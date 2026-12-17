import { NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import Otp from "@/models/otp";
import EventRegistration from "@/models/EventRegistration";
import { getEventConfig } from "@/lib/eventRegistrations";
import { otpRateLimit } from "@/lib/rate-limit";
import { sendOtpMail } from "@/lib/mailer";
import { autoAnnounceIfNew } from "@/lib/announcements";

const ALLOWED_EMAIL = /^[a-zA-Z0-9._%+-]+@(gmail\.com|skit\.ac\.in)$/;

export async function POST(
  req: Request,
  { params }: { params: { event: string } }
) {
  try {
    const config = getEventConfig(params.event);
    if (!config) {
      return NextResponse.json({ message: "Unknown event" }, { status: 404 });
    }
    if (!config.registrationOpen || config.ended) {
      return NextResponse.json(
        { message: "Registrations are closed for this event" },
        { status: 403 }
      );
    }

    await connectDB();
    const body = await req.json();
    const email = (body.email ?? "").trim().toLowerCase();

    if (!ALLOWED_EMAIL.test(email)) {
      return NextResponse.json(
        { message: "Please use a valid @gmail.com or @skit.ac.in email" },
        { status: 400 }
      );
    }

    const already = await EventRegistration.findOne({
      event: config.slug,
      email,
    });
    if (already) {
      return NextResponse.json(
        { message: `You are already registered for ${config.title}` },
        { status: 409 }
      );
    }

    const allowed = await otpRateLimit(email, config.slug);
    if (!allowed) {
      return NextResponse.json(
        { message: "Too many OTP requests. Please try again in 10 minutes." },
        { status: 429 }
      );
    }

    const code = crypto.randomInt(100000, 1000000).toString();
    const hashed = await bcrypt.hash(code, 10);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await Otp.create({ email, event: config.slug, otp: hashed, expiresAt });

    await sendOtpMail(email, code);

    // Fire-and-forget: first OTP request = event is live → announce to previous registrants
    autoAnnounceIfNew(config).catch(() => {});

    return NextResponse.json({ message: "OTP sent to your email" });
  } catch (err: any) {
    console.error('[otp] Error:', err?.message);
    return NextResponse.json(
      { message: "Could not send OTP. Please try again." },
      { status: 500 }
    );
  }
}
