import { NextRequest, NextResponse } from "next/server";
import { summarizeWithLLM } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { transcript, prompt } = await req.json();
    if (!transcript || !prompt) {
      return NextResponse.json({ error: "transcript and prompt are required" }, { status: 400 });
    }
    const summary = await summarizeWithLLM({ transcript, userPrompt: prompt });
    return NextResponse.json({ summary });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "failed" }, { status: 500 });
  }
}
