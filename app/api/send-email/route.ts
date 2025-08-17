import { NextRequest, NextResponse } from "next/server";
import { sendSummaryEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const { recipients, summary } = await req.json();
    const to = (recipients as string || "")
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);

    if (!to.length) {
      return NextResponse.json({ error: "At least one recipient" }, { status: 400 });
    }
    if (!summary) {
      return NextResponse.json({ error: "Summary required" }, { status: 400 });
    }

    await sendSummaryEmail({
      to,
      subject: "AI Summary",
      body: summary
    });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "failed" }, { status: 500 });
  }
}
