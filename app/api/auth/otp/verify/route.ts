import { NextResponse } from "next/server";
import { verifyOtp } from "@/lib/otpStore";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, code } = body || {};
    if (!email || !code) return NextResponse.json({ error: "Email and code required" }, { status: 400 });

    const ok = verifyOtp(email, code);
    if (!ok) return NextResponse.json({ ok: false, error: "Invalid or expired code" }, { status: 400 });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
