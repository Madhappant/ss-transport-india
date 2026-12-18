"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Truck,
  FileText,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { BrandCrest } from "@/components/ui/BrandCrest";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { BRAND } from "@/data/brand";

interface ShipmentRow {
  lrNumber: string;
  isDemo: boolean;
  origin: string;
  destination: string;
  vehicleType: string;
  cargo: string;
  status: string;
  updatedAt: string;
}

interface QuoteRow {
  id: string;
  referenceCode: string;
  companyName: string;
  origin: string;
  destination: string;
  serviceType: string;
  materialType: string;
  status: string;
  createdAt: string;
}

export default function PortalDashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"shipments" | "quotes" | "docs">("shipments");
  const [search, setSearch] = useState("");
  const [shipments, setShipments] = useState<ShipmentRow[]>([]);
  const [quotes, setQuotes] = useState<QuoteRow[]>([]);
  const [userEmail, setUserEmail] = useState("Shipper Preview");

  useEffect(() => {
    let active = true;

    async function loadPortalData() {
      try {
        const [shipRes, quoteRes] = await Promise.all([
          fetch("/api/shipments"),
          fetch("/api/quotes"),
        ]);
        const [shipData, quoteData] = await Promise.all([
          shipRes.json(),
          quoteRes.json(),
        ]);
        if (active) {
          setShipments(shipData.shipments || []);
          setQuotes(quoteData.quotes || []);
          try {
            const saved = window.localStorage.getItem("ss_dispatchpro_user");
            if (saved) {
              const parsed = JSON.parse(saved);
              if (parsed?.identifier) setUserEmail(parsed.identifier);
            }
          } catch {
            // ignore storage errors
          }
        }
      } catch {
        // ignore fetch errors
      }
    }

    loadPortalData();
    return () => {
      active = false;
    };
  }, []);

  const filteredShipments = shipments.filter((s) =>
    `${s.lrNumber} ${s.origin} ${s.destination} ${s.vehicleType}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleLogout = () => {
    try {
      window.localStorage.removeItem("ss_dispatchpro_user");
    } catch {
      // ignore
    }
    router.push("/portal/login");
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white" style={{ colorScheme: "dark" }}>
      {/* Top Portal Bar */}
      <header className="border-b border-white/10 bg-[#1A1A1A]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="Return to public homepage">
              <BrandCrest darkSurface />
            </Link>
            <span className="hidden sm:inline-flex font-mono-tech text-[11px] px-2.5 py-1 rounded bg-[#E44620]/15 text-[#E44620] border border-[#E44620]/30">
              DISPATCHPRO
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline font-mono-tech text-xs text-[#A19994]">
              {userEmail}
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-lg bg-[#E44620] hover:bg-[#C23514] text-white font-mono-tech text-xs uppercase tracking-wider"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Book Load
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 text-xs font-mono-tech uppercase cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1C2B2B]/60 border border-white/12 rounded-xl p-5">
          <div>
            <BevelBadge variant="accent" className="mb-2">
              PREVIEW WORKSPACE
            </BevelBadge>
            <p className="text-sm text-[#D4D0CD]">
              Sample LRs demonstrate the tracking interface; new quotes submitted via the{" "}
              <Link href="/contact" className="text-white underline">
                2-Step Quote Form
              </Link>{" "}
              appear automatically in the Submitted Quotes tab.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase text-[#A19994] hover:text-white shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Public Site
          </Link>
        </div>

        {/* Navigation Tabs + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist">
            {[
              { id: "shipments", label: "Active LRs (Demo)", icon: Truck },
              { id: "quotes", label: `Submitted Quotes (${quotes.length})`, icon: FileText },
              { id: "docs", label: "GST & Compliance", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id as typeof tab)}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg font-mono-tech text-xs uppercase tracking-wider cursor-pointer transition-colors ${
                    active
                      ? "bg-[#E44620] text-white"
                      : "bg-[#1A1A1A] text-[#D4D0CD] border border-white/12 hover:border-white/30"
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {tab === "shipments" && (
            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-[#A19994] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Filter shipments by LR number or city"
                placeholder="Search LR or city…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-4 rounded-lg bg-[#1A1A1A] border border-white/15 text-sm text-white"
              />
            </div>
          )}
        </div>

        {/* Tab 1: Demo LRs */}
        {tab === "shipments" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filteredShipments.map((s) => (
              <div
                key={s.lrNumber}
                className="bg-[#1A1A1A] border border-white/12 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-sm font-semibold text-white" translate="no">
                    {s.lrNumber}
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase px-2.5 py-1 rounded bg-[#E44620]/15 text-[#E44620]">
                    {s.status}
                  </span>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="text-[#A19994] text-xs font-mono-tech">ORIGIN</p>
                  <p className="text-white font-medium">{s.origin}</p>
                  <p className="text-[#A19994] text-xs font-mono-tech pt-2">DESTINATION</p>
                  <p className="text-white font-medium">{s.destination}</p>
                </div>
                <div className="pt-3 border-t border-white/10 text-xs text-[#C9C4C0] space-y-1">
                  <p>{s.vehicleType}</p>
                  <p className="text-[#A19994]">{s.cargo}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Live Submitted Quotes */}
        {tab === "quotes" && (
          <div className="bg-[#1A1A1A] border border-white/12 rounded-xl overflow-hidden">
            {quotes.length === 0 ? (
              <div className="p-10 text-center space-y-3">
                <p className="font-display text-xl text-white">No freight quotes submitted yet.</p>
                <p className="text-sm text-[#A19994]">
                  Submit a test load request on the Contact page to see it logged here.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#E44620] text-white font-mono-tech text-xs uppercase"
                >
                  Open Quote Form
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-black/40 font-mono-tech text-xs uppercase text-[#A19994] border-b border-white/10">
                    <tr>
                      <th className="py-3.5 px-5">Ref Code</th>
                      <th className="py-3.5 px-5">Company</th>
                      <th className="py-3.5 px-5">Route</th>
                      <th className="py-3.5 px-5">Cargo</th>
                      <th className="py-3.5 px-5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {quotes.map((q) => (
                      <tr key={q.id}>
                        <td className="py-4 px-5 font-mono-tech text-[#E44620]" translate="no">
                          {q.referenceCode}
                        </td>
                        <td className="py-4 px-5 font-medium text-white">{q.companyName}</td>
                        <td className="py-4 px-5 text-[#D4D0CD]">
                          {q.origin} &rarr; {q.destination}
                        </td>
                        <td className="py-4 px-5 text-[#D4D0CD]">{q.materialType}</td>
                        <td className="py-4 px-5">
                          <span className="font-mono-tech text-xs uppercase px-2.5 py-1 rounded bg-white/10 text-white">
                            {q.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: GST & Compliance */}
        {tab === "docs" && (
          <div className="bg-[#1A1A1A] border border-white/12 rounded-xl p-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="font-mono-tech text-xs uppercase text-[#E44620]">
                FORM GST REG-06 VERIFIED
              </p>
              <h2 className="font-display text-2xl font-semibold text-white">
                {BRAND.name} ({BRAND.constitution})
              </h2>
              <p className="text-sm text-[#D4D0CD]">
                GSTIN: <strong translate="no">{BRAND.gstin}</strong> &bull; Regular Registration
              </p>
              <p className="text-sm text-[#A19994]">
                Proprietor: {BRAND.proprietor} &bull; Issued: {BRAND.gstIssuedDate} ({BRAND.gstOffice})
              </p>
            </div>
            <div className="space-y-2 md:border-l md:border-white/10 md:pl-6">
              <p className="font-mono-tech text-xs uppercase text-[#16A34A]">
                TRANSPORTER VERIFICATION
              </p>
              <p className="text-sm text-white">
                Aadhaar Verified Operator &bull; {BRAND.completedLoads.toLocaleString("en-IN")}+ Completed Loads
              </p>
              <p className="text-sm text-[#D4D0CD]">
                Rating: {BRAND.ratingScore} / 5.0 ({BRAND.ratingLabel}) across {BRAND.ratingCount} ratings
              </p>
              <p className="text-xs text-[#A19994]">
                Dispatch Desk: {BRAND.phones[0].display} / {BRAND.phones[1].display}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
