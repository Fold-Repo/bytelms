import { NextResponse } from "next/server";
import { generateOtp } from "@/lib/otpStore";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email } = body || {};
    if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });

    const otp = generateOtp(email);

    // In a real app you'd email the otp. For dev, return it in the response (or log it).
    // WARNING: This is only for dev/testing.
    console.log(`DEV OTP for ${email}: ${otp}`);

    return NextResponse.json({ ok: true, otp });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
