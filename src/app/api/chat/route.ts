import { NextRequest, NextResponse } from "next/server";
import { getAssistantReply } from "@/lib/chat";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = String(body?.message || "");

    // Optional: if OPENAI_API_KEY is set, you can extend this route later.
    // For now, a high-quality knowledge base over Ammar's portfolio data.
    const reply = getAssistantReply(message);

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
