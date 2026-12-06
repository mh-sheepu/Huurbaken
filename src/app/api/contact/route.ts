import { NextResponse } from "next/server";

interface ContactPayload {
  topic?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
  locale?: "nl" | "en";
}

const VALID_TOPICS = new Set([
  "property_sale",
  "portfolio",
  "advisor",
  "general",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const topic = String(body.topic ?? "property_sale").trim();
    const fullName = String(body.fullName ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!VALID_TOPICS.has(topic)) {
      return NextResponse.json({ error: "Invalid inquiry topic" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fullName || !emailRegex.test(email) || message.length < 10) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and message." },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `HB-MSG-2026-${randomCode}`;

    return NextResponse.json(
      {
        status: "received",
        mode: "demo",
        referenceId,
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
