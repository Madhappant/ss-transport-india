import { z } from "zod";
import { buildWhatsAppUrl } from "@/data/brand";

export const quoteSchema = z.object({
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

export type QuoteInput = z.infer<typeof quoteSchema>;

export interface StoredQuoteRecord {
  id: string;
  referenceCode: string;
  companyName: string;
  contactName: string;
  phone: string;
  email: string | null;
  origin: string;
  destination: string;
  serviceType: string;
  vehiclePreference: string;
  weightTons: number | null;
  materialType: string;
  loadingDate: string | null;
  notes: string | null;
  status: string;
  createdAt: string;
}

const STORAGE_KEY = "ss_submitted_quotes";

export function readStoredQuotes(): StoredQuoteRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function submitStaticQuote(input: QuoteInput): Promise<{
  referenceCode: string;
  whatsappUrl: string;
  quote: StoredQuoteRecord;
}> {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid quote input");
  }

  const data = parsed.data;
  if (data.websiteTrap && data.websiteTrap.length > 0) {
    throw new Error("Blocked automated submission.");
  }

  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const referenceCode = `SST-${new Date().getFullYear()}-${randomCode}`;

  const quote: StoredQuoteRecord = {
    id:
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${randomCode}`,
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

  if (typeof window !== "undefined") {
    try {
      const existing = readStoredQuotes();
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([quote, ...existing].slice(0, 100))
      );
    } catch {
      // Non-fatal if storage quota is blocked
    }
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

  return {
    referenceCode,
    whatsappUrl: buildWhatsAppUrl(summaryLines),
    quote,
  };
}
