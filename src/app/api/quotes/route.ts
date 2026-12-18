import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { buildWhatsAppUrl } from "@/data/brand";

const quoteSchema = z.object({
  companyName: z.string().trim().min(2, "Company name is required"),
  contactName: z.string().trim().min(2, "Contact person is required"),
  phone: z.string().trim().min(8, "Valid phone number is required"),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  originCity: z.string().trim().min(2, "Origin city is required"),
  originState: z.string().trim().min(2, "Origin state is required"),
  destinationCity: z.string().trim().min(2, "Destination city is required"),
  destinationState: z.string().trim().min(2, "Destination state is required"),
  serviceType: z.enum(["spot_ftl", "container", "open_lorry", "contract"]),
  vehiclePreference: z.string().trim().optional(),
  weightTons: z.number().positive().max(60).optional(),
  materialType: z.string().trim().min(2, "Material type is required"),
  loadingDate: z.string().trim().optional(),
  notes: z.string().trim().max(1000).optional(),
  websiteTrap: z.string().optional(),
});

const DATA_FILE = path.join(process.cwd(), "data", "quotes.json");

export async function GET() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const items = JSON.parse(raw);
    return NextResponse.json({ quotes: Array.isArray(items) ? items : [] });
  } catch {
    return NextResponse.json({ quotes: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = quoteSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Invalid quote input" },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot bot guard
    if (data.websiteTrap && data.websiteTrap.length > 0) {
      return NextResponse.json({
        referenceCode: "SST-OK",
        whatsappUrl: buildWhatsAppUrl(),
      });
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceCode = `SST-${new Date().getFullYear()}-${randomCode}`;

    const record = {
      id: crypto.randomUUID(),
      referenceCode,
      companyName: data.companyName,
      contactName: data.contactName,
      phone: data.phone,
      email: data.email || null,
      origin: `${data.originCity}, ${data.originState}`,
      destination: `${data.destinationCity}, ${data.destinationState}`,
      serviceType: data.serviceType,
      vehiclePreference: data.vehiclePreference || "Recommend Best Fit",
      weightTons: data.weightTons ?? null,
      materialType: data.materialType,
      loadingDate: data.loadingDate || null,
      notes: data.notes || null,
      status: "new",
      createdAt: new Date().toISOString(),
    };

    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      let existing: unknown[] = [];
      try {
        const raw = await fs.readFile(DATA_FILE, "utf-8");
        const parsedJson = JSON.parse(raw);
        if (Array.isArray(parsedJson)) existing = parsedJson;
      } catch {
        existing = [];
      }
      existing.unshift(record);
      await fs.writeFile(DATA_FILE, JSON.stringify(existing.slice(0, 200), null, 2), "utf-8");
    } catch {
      // Non-fatal in read-only serverless hosting environments
    }

    const summaryLines = [
      `Hello S S Transport, new freight inquiry (${referenceCode}):`,
      `Company: ${data.companyName} (${data.contactName})`,
      `Phone: ${data.phone}`,
      `Route: ${data.originCity}, ${data.originState} -> ${data.destinationCity}, ${data.destinationState}`,
      `Service: ${data.serviceType.toUpperCase()} (${data.vehiclePreference || "Best Fit"})`,
      `Cargo: ${data.materialType}${data.weightTons ? ` • ${data.weightTons} Tons` : ""}`,
      data.loadingDate ? `Loading Date: ${data.loadingDate}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        referenceCode,
        whatsappUrl: buildWhatsAppUrl(summaryLines),
        quote: record,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process request. Please contact +91 90873 34116." },
      { status: 500 }
    );
  }
}
