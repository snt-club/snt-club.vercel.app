import { NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import Student from "@/models/Student";
import EmailJob from "@/models/Emailjob";
import { sendRegistrationMail } from "@/lib/mailer";

const ALLOWED_EMAIL = /^[a-zA-Z0-9._%+-]+@skit\.ac\.in$/;
const VALID_BRANCHES = ['CSE', 'DS', 'AI', 'IT', 'IOT', 'ECE', 'EE', 'ME', 'CE'];

export async function POST(req: Request) {
  try {
    const { name, email, rollNo, branch, year } = await req.json();

    const normalizedEmail = (email ?? '').trim().toLowerCase();
    const normalizedName = (name ?? '').trim();
    const normalizedRollNo = (rollNo ?? '').trim();
    const normalizedBranch = (branch ?? '').trim();
    const normalizedYear = Number(year);

    if (!normalizedName || !normalizedEmail || !normalizedRollNo || !normalizedBranch || !normalizedYear) {
      return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
    }
    if (!ALLOWED_EMAIL.test(normalizedEmail)) {
      return NextResponse.json({ message: 'Please use your @skit.ac.in email' }, { status: 400 });
    }
    if (!VALID_BRANCHES.includes(normalizedBranch)) {
      return NextResponse.json({ message: 'Invalid branch' }, { status: 400 });
    }
    if (![1, 2, 3, 4].includes(normalizedYear)) {
      return NextResponse.json({ message: 'Invalid year' }, { status: 400 });
    }

    await connectDB();

    const username = "css_" + crypto.randomBytes(3).toString("hex");
    const rawPassword = crypto.randomBytes(4).toString("hex");
    const hashedPassword = await bcrypt.hash(rawPassword, 10);

    const existing = await Student.findOneAndUpdate(
      { email: normalizedEmail },
      {
        $setOnInsert: {
          name: normalizedName,
          email: normalizedEmail,
          rollNo: normalizedRollNo,
          branch: normalizedBranch,
          year: normalizedYear,
          username,
          password: hashedPassword,
          isEmailVerified: true,
        },
      },
      { upsert: true, new: false }
    );

    if (existing) {
      return NextResponse.json({ message: "Already registered" });
    }

    try {
      await sendRegistrationMail(normalizedEmail, normalizedName, username, rawPassword);
    } catch {
      await EmailJob.create({
        type: "REGISTRATION",
        payload: { email: normalizedEmail, name: normalizedName, username, password: rawPassword },
      });
    }

    return NextResponse.json({ message: "Registration successful" });
  } catch {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
