"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ArrowLeft, Loader2, MessageSquare } from "lucide-react";
import { NeswButton } from "@/components/ui/NeswButton";
import { BevelBadge } from "@/components/ui/BevelBadge";

type ServiceType = "spot_ftl" | "container" | "open_lorry" | "contract";

const VALID_TYPES: ServiceType[] = ["spot_ftl", "container", "open_lorry", "contract"];

interface QuoteSuccess {
  referenceCode: string;
  whatsappUrl: string;
}

export function QuoteWizardForm() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const initialServiceType: ServiceType = VALID_TYPES.includes(typeParam as ServiceType)
    ? (typeParam as ServiceType)
    : "spot_ftl";

  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState<QuoteSuccess | null>(null);

  // Step 1 fields
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [originCity, setOriginCity] = useState("Mettur Dam / Salem");
  const [originState, setOriginState] = useState("Tamil Nadu");
  const [destinationCity, setDestinationCity] = useState("");
  const [destinationState, setDestinationState] = useState("");
  const [selectedServiceType, setSelectedServiceType] = useState<ServiceType | null>(null);
  const serviceType = selectedServiceType ?? initialServiceType;

  // Step 2 fields
  const [vehiclePreference, setVehiclePreference] = useState("Recommend Best Fit");
  const [weightTons, setWeightTons] = useState("");
  const [materialType, setMaterialType] = useState("");
  const [loadingDate, setLoadingDate] = useState("");
  const [notes, setNotes] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState(""); // honeypot

  const step1Valid =
    companyName.trim().length >= 2 &&
    contactName.trim().length >= 2 &&
    phone.trim().length >= 8 &&
    originCity.trim().length >= 2 &&
    originState.trim().length >= 2 &&
    destinationCity.trim().length >= 2 &&
    destinationState.trim().length >= 2;

  const handleNextStep = () => {
    if (!step1Valid) {
      setErrorMsg("Please fill in all required Step 1 business and route fields.");
      return;
    }
    setErrorMsg(null);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (!materialType.trim()) {
      setErrorMsg("Please enter the material or cargo type before submitting.");
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          contactName,
          phone,
          email,
          originCity,
          originState,
          destinationCity,
          destinationState,
          serviceType,
          vehiclePreference,
          weightTons: weightTons ? Number(weightTons) : undefined,
          materialType,
          loadingDate,
          notes,
          websiteTrap,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit quote request. Please call +91 90873 34116.");
        return;
      }

      setSuccess({
        referenceCode: data.referenceCode,
        whatsappUrl: data.whatsappUrl,
      });
    } catch {
      setErrorMsg("Network error submitting quote. Please retry or message on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-white border border-[#141414]/15 rounded-2xl p-8 sm:p-10 shadow-sm space-y-6">
        <div className="inline-flex items-center gap-2 text-[#16A34A] font-mono-tech text-xs uppercase tracking-wider">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          QUOTE REQUEST RECORDED
        </div>
        <h3 className="font-display text-3xl font-semibold text-[#141414]">
          Thank you, {contactName}. Reference{" "}
          <span className="text-[#E44620]" translate="no">
            {success.referenceCode}
          </span>
        </h3>
        <p className="text-[#4D4744] text-base leading-relaxed">
          Your route details ({originCity} &rarr; {destinationCity}) have been logged for
          proprietor Satheesh Kumar A&apos;s dispatch desk. For immediate priority truck
          allocation, tap below to send your formatted quote summary straight to WhatsApp:
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={success.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 min-h-[50px] px-6 rounded-[6px] bg-[#E44620] hover:bg-[#C23514] text-white font-mono-tech text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            Send Summary on WhatsApp Now
          </a>
          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setStep(1);
              setDestinationCity("");
              setDestinationState("");
              setMaterialType("");
              setWeightTons("");
              setNotes("");
            }}
            className="font-mono-tech text-xs uppercase underline underline-offset-4 text-[#141414] hover:text-[#E44620] py-2 cursor-pointer"
          >
            Submit Another Load
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#141414]/15 rounded-2xl p-6 sm:p-9 shadow-sm space-y-6"
      noValidate
    >
      {/* Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#141414]/10 pb-5">
        <div>
          <BevelBadge variant="accent">STEP {step} OF 2</BevelBadge>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141414] mt-3">
            {step === 1 ? "Tell us about your business & route" : "Cargo & vehicle specifications"}
          </h3>
        </div>
        <span className="font-mono-tech text-xs text-[#665F5B]">
          {step === 1 ? "50% COMPLETE" : "FINAL STEP"}
        </span>
      </div>

      {/* Honeypot field hidden from screen readers and keyboard */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteTrap">Website</label>
        <input
          id="websiteTrap"
          name="websiteTrap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteTrap}
          onChange={(e) => setWebsiteTrap(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          aria-live="polite"
          className="p-4 rounded-lg bg-[#E44620]/10 border border-[#E44620] text-[#9E280D] text-sm font-medium"
        >
          {errorMsg}
        </div>
      )}

      {step === 1 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="companyName" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Company / Sender Name *
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              required
              placeholder="e.g., Salem Ferro Alloys Pvt Ltd…"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contactName" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Contact Person *
            </label>
            <input
              id="contactName"
              name="contactName"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name…"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="phone" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Phone / WhatsApp Number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              placeholder="+91 98XXX XXXXX…"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Business Email (Optional)
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="dispatch@company.in…"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="originCity" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Pickup City *
            </label>
            <input
              id="originCity"
              name="originCity"
              type="text"
              autoComplete="off"
              required
              placeholder="Mettur Dam / Salem…"
              value={originCity}
              onChange={(e) => setOriginCity(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="originState" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Pickup State *
            </label>
            <input
              id="originState"
              name="originState"
              type="text"
              autoComplete="off"
              required
              placeholder="Tamil Nadu…"
              value={originState}
              onChange={(e) => setOriginState(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="destinationCity" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Drop City *
            </label>
            <input
              id="destinationCity"
              name="destinationCity"
              type="text"
              autoComplete="off"
              required
              placeholder="e.g., Pune / Mumbai / Delhi…"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="destinationState" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Drop State *
            </label>
            <input
              id="destinationState"
              name="destinationState"
              type="text"
              autoComplete="off"
              required
              placeholder="e.g., Maharashtra…"
              value={destinationState}
              onChange={(e) => setDestinationState(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="sm:col-span-2 space-y-1.5">
            <label htmlFor="serviceType" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Booking / Inquiry Type *
            </label>
            <select
              id="serviceType"
              name="serviceType"
              value={serviceType}
              onChange={(e) => setSelectedServiceType(e.target.value as ServiceType)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5] text-[#141414] text-sm"
            >
              <option value="spot_ftl">Spot Full Truckload (FTL)</option>
              <option value="container">Closed Container Truck (BharatBenz Class)</option>
              <option value="open_lorry">Heavy Open-Body Lorry (Ashok Leyland Class)</option>
              <option value="contract">Monthly / Recurring Factory Contract</option>
            </select>
          </div>

          <div className="sm:col-span-2 pt-3 flex items-center justify-end">
            <NeswButton
              type="button"
              onClick={handleNextStep}
              variant="dark"
              size="lg"
            >
              Next: Cargo Specs
            </NeswButton>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="vehiclePreference" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Preferred Vehicle Class
            </label>
            <select
              id="vehiclePreference"
              name="vehiclePreference"
              value={vehiclePreference}
              onChange={(e) => setVehiclePreference(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5] text-[#141414] text-sm"
            >
              <option value="Recommend Best Fit">Recommend Best Fit</option>
              <option value="BharatBenz Closed Container (20ft/32ft)">
                BharatBenz Closed Container (20ft / 32ft)
              </option>
              <option value="Ashok Leyland Open Lorry (10/12 Wheel)">
                Ashok Leyland Open Lorry (10 / 12 Wheel)
              </option>
              <option value="Tarpaulin Covered Multi-Axle">
                Tarpaulin Covered Multi-Axle
              </option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="weightTons" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Approx. Weight (Metric Tons)
            </label>
            <input
              id="weightTons"
              name="weightTons"
              type="number"
              inputMode="decimal"
              min="1"
              max="45"
              step="0.5"
              placeholder="e.g., 16…"
              value={weightTons}
              onChange={(e) => setWeightTons(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="materialType" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Material / Commodity Type *
            </label>
            <input
              id="materialType"
              name="materialType"
              type="text"
              autoComplete="off"
              required
              placeholder="e.g., Silicon ingots, FMCG pallets, Steel…"
              value={materialType}
              onChange={(e) => setMaterialType(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="loadingDate" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Target Loading Date
            </label>
            <input
              id="loadingDate"
              name="loadingDate"
              type="date"
              value={loadingDate}
              onChange={(e) => setLoadingDate(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="sm:col-span-2 space-y-1.5">
            <label htmlFor="notes" className="block font-mono-tech text-xs uppercase text-[#141414]">
              Loading Bay / Special Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="Crane loading, palletized dimensions, or multi-drop notes…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3.5 rounded-lg border border-[#141414]/20 bg-[#F5F5F5]/60 text-[#141414] text-sm"
            />
          </div>

          <div className="sm:col-span-2 pt-3 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setStep(1);
              }}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#665F5B] hover:text-[#141414] min-h-[44px] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Route
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 rounded-[6px] bg-[#E44620] hover:bg-[#C23514] text-white font-mono-tech text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Submitting…
                </>
              ) : (
                "Submit Freight Quote"
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
