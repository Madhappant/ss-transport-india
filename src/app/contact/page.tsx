import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight, Check } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { AccordionList } from "@/components/ui/AccordionList";
import { QuoteWizardForm } from "@/components/contact/QuoteWizardForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { BRAND } from "@/data/brand";
import { VENDOR_FAQS } from "@/data/fleet-and-services";
import { buildMetadata, buildOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact & Direct Freight Quote — Mettur",
  description:
    "Request a direct Full Truckload or closed container quote from S S Transport, Mettur Dam, Salem. Call or WhatsApp +91 90873 34116 or +91 90426 49233.",
  path: "/contact",
});

const WHO_WE_WORK_WITH = [
  "Industrial & Silicon / Ferro-Alloy Plants (Mettur & Salem Belt)",
  "Steel Rolling Mills & Engineering Fabricators",
  "Appliances, FMCG & Packaged Goods Distributors",
  "Textile & Yarn Manufacturers across Tamil Nadu",
  "Chemicals, Minerals & Construction Supply Dealers",
  "Pan-India Warehouse & B2B Supply Chain Managers",
];

export default function ContactPage() {
  return (
    <>
      {/* Header & 4 Quick-Contact Cards (All properly wired, fixing Registix's broken portal link!) */}
      <JsonLd data={buildOrganizationJsonLd()} />
      <section className="bg-[#141414] text-white pt-32 pb-16 sm:pb-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="space-y-4">
            <Breadcrumbs dark items={[{ name: "Contact", path: "/contact" }]} />
            <BevelBadge variant="accent">LET&apos;S WORK</BevelBadge>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold">
              Direct dispatch. Faster quotes.
            </h1>
            <p className="text-[#C9C4C0] text-base sm:text-lg max-w-2xl">
              Speak directly with proprietor {BRAND.proprietor} or submit your load details
              below for fast truck placement across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/portal/login"
              className="bg-[#1C1C1C] border border-white/12 hover:border-[#E44620] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase text-[#E44620]">
                  CLIENT PORTAL
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/70" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  SS DispatchPro
                </p>
                <p className="text-xs text-[#A19994] mt-0.5">Track LRs &amp; GST Invoices</p>
              </div>
            </Link>

            <a
              href={`tel:${BRAND.phones[0].raw}`}
              className="bg-[#1C1C1C] border border-white/12 hover:border-[#E44620] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase text-[#A19994]">
                  PRIMARY DISPATCH
                </span>
                <Phone className="w-4 h-4 text-[#E44620]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono-tech text-base font-semibold text-white">
                  {BRAND.phones[0].display}
                </p>
                <p className="text-xs text-[#A19994] mt-0.5">
                  Alt: {BRAND.phones[1].display}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${BRAND.email}`}
              className="bg-[#1C1C1C] border border-white/12 hover:border-[#E44620] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase text-[#A19994]">
                  EMAIL DESK
                </span>
                <Mail className="w-4 h-4 text-[#E44620]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono-tech text-sm font-semibold text-white break-all">
                  {BRAND.email}
                </p>
                <p className="text-xs text-[#A19999] mt-0.5">GSTIN: {BRAND.gstin}</p>
              </div>
            </a>

            <a
              href={BRAND.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1C1C1C] border border-white/12 hover:border-[#E44620] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase text-[#A19994]">
                  METTUR HUB OFFICE
                </span>
                <MapPin className="w-4 h-4 text-[#E44620]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  3/3/26, Bhavani / Salem Main Rd
                </p>
                <p className="text-xs text-[#A19994] mt-0.5">
                  Veerakkalpudur, Mettur Dam - 636404
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 2-Step Quote Wizard + What Happens Next */}
      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="bg-white rounded-2xl p-10 text-center font-mono-tech text-xs text-[#665F5B]">
                  Loading freight quote form…
                </div>
              }
            >
              <QuoteWizardForm />
            </Suspense>
          </div>

          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#141414]">
                What Happens Next
              </h2>
              <div className="space-y-4">
                {[
                  {
                    num: "01",
                    title: "Human Dispatch Review",
                    desc: "Satheesh Kumar A's operations desk checks truck availability—no automated bots.",
                  },
                  {
                    num: "02",
                    title: "Clear Freight Quote Callback",
                    desc: "Receive upfront trip pricing and chassis match via phone or WhatsApp.",
                  },
                  {
                    num: "03",
                    title: "Truck Placement & LR / E-Way Details",
                    desc: "Get vehicle number & driver phone immediately for Part-B E-Way Bill updates.",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="bg-white border border-[#141414]/12 rounded-xl p-5 flex gap-4"
                  >
                    <span className="font-mono-tech text-sm font-bold text-[#E44620] shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#141414]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4D4744] mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#141414] text-white rounded-2xl p-7 space-y-4">
              <h2 className="font-display text-2xl font-semibold">Who We Work With</h2>
              <ul className="space-y-3">
                {WHO_WE_WORK_WITH.map((clientType) => (
                  <li key={clientType} className="flex items-start gap-3 text-sm text-[#D4D0CD]">
                    <span className="w-5 h-5 rounded-[3px] bg-[#E44620] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span>{clientType}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Map + Contact FAQ */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#141414]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <BevelBadge variant="accent">OFFICE LOCATION</BevelBadge>
            <h2 className="font-display text-3xl font-semibold text-[#141414]">
              Mettur Dam &amp; Salem Hub
            </h2>
            <p className="text-sm text-[#4D4744] leading-relaxed">
              {BRAND.address.canonical}
              <br />
              <span className="text-xs text-[#665F5B]">
                Visiting Card Ref: {BRAND.address.cardFormat}
              </span>
            </p>
            <div className="rounded-xl overflow-hidden border border-[#141414]/15 aspect-[16/11]">
              <iframe
                title="S S Transport Office Location - Mettur Dam"
                src={BRAND.address.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[#141414] mb-6">
              Frequently Asked Questions
            </h2>
            <AccordionList items={VENDOR_FAQS} defaultOpenIndex={0} />
          </div>
        </div>
      </section>
    </>
  );
}
