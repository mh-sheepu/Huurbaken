import { NextResponse } from "next/server";

interface ValuationPayload {
  propertyType?: string;
  cityOrPostal?: string;
  units?: string | number;
  annualRent?: string | number;
  timeline?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  notes?: string;
  locale?: "nl" | "en";
}

const VALID_TYPES = new Set(["apartment", "house", "multifamily", "portfolio"]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ValuationPayload;

    const propertyType = String(body.propertyType ?? "").trim();
    const cityOrPostal = String(body.cityOrPostal ?? "").trim();
    const units = Number(body.units);
    const annualRent = Number(String(body.annualRent ?? "").replace(/[^0-9.]/g, ""));
    const fullName = String(body.fullName ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();

    if (!VALID_TYPES.has(propertyType)) {
      return NextResponse.json(
        { error: "Invalid property type" },
        { status: 400 }
      );
    }

    if (!cityOrPostal || !Number.isFinite(units) || units < 1 || !Number.isFinite(annualRent) || annualRent <= 0) {
      return NextResponse.json(
        { error: "Missing or invalid property details" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fullName || !emailRegex.test(email) || phone.length < 6) {
      return NextResponse.json(
        { error: "Missing or invalid contact details" },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `HB-2026-${randomCode}`;

    return NextResponse.json(
      {
        status: "received",
        mode: "demo",
        referenceId,
        receivedAt: new Date().toISOString(),
        slaHours: 48,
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
