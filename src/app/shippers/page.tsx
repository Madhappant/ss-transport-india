import React from "react";
import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { MapPin, Phone, Mail, ShieldCheck } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import { AccordionList } from "@/components/ui/AccordionList";
import { CategoryExplorer } from "@/components/ui/CategoryExplorer";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SHIPPER_PILLARS, SHIPPER_FAQS } from "@/data/fleet-and-services";
import { BRAND } from "@/data/brand";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "For Shippers & Corporate Freight Clients",
  description:
    "Partner directly with S S Transport for Pan-India industrial freight from Mettur Dam & Salem. GST registered (33FMQPS2722N1ZE) and Aadhaar verified.",
  path: "/shippers",
});

export default function ShippersPage() {
  return (
    <>
      {/* Hero (mirrors Registix /buyers) */}
      <section className="bg-[#F5F5F5] text-[#141414] pt-32 pb-20 sm:pb-28 border-b border-[#141414]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Breadcrumbs items={[{ name: "For Shippers", path: "/shippers" }]} />
            <div className="flex flex-wrap gap-2">
              <BevelBadge variant="accent">FOR SHIPPERS &amp; FACTORIES</BevelBadge>
              <BevelBadge variant="outline-light">GSTIN {BRAND.gstin}</BevelBadge>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05]">
              Power your supply chain with verified fleet capacity.
            </h1>
            <p className="text-[#4D4744] text-base sm:text-lg leading-relaxed max-w-xl">
              Reliable factory-to-market dispatch out of Mettur Dam, Salem, and across India.
              Clean LR/POD paperwork, GST billing, and direct proprietor accountability.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <NeswButton href="/contact?type=contract" variant="dark" size="lg">
                Request Rate Card
              </NeswButton>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#16A34A] font-medium">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                AADHAAR VERIFIED &bull; {BRAND.ratingScore}★ ({BRAND.ratingCount} RATINGS)
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#141414]/15 bg-[#F6F6F4] shadow-xl">
              <Image
                src="/images/studio/ss-hero-light-cargo.webp"
                alt="Industrial steel flanged components, crates, and pallets secured with amber and orange straps"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shipper Value Statement + 4 Pillars */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <BevelBadge variant="outline-light">SHIPPER ADVANTAGE</BevelBadge>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
              Direct, not brokered. Built for recurring B2B dispatch.
            </h2>
            <p className="text-[#4D4744] text-base">
              Whether shipping a single spot container or scheduling weekly raw-material
              loads, your dispatch desk gets clear rates and on-time placement.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AccordionList items={SHIPPER_PILLARS} />
          </div>
        </div>
      </section>

      <CategoryExplorer heading="Vehicle Options for Your Cargo" />

      {/* Where to Find Us + Embedded Google Map */}
      <section className="py-20 sm:py-24 bg-[#141414] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <BevelBadge variant="accent">HEADQUARTERS &amp; DISPATCH OFFICE</BevelBadge>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Where to find us in Mettur Dam, Salem.
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#D4D0CD]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E44620] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Principal Place of Business</p>
                  <p>{BRAND.address.canonical}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#E44620] shrink-0" aria-hidden="true" />
                <div className="flex flex-wrap gap-4 font-mono-tech text-sm">
                  {BRAND.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={`tel:${p.raw}`}
                      className="text-white hover:text-[#E44620] underline underline-offset-4"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#E44620] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-white hover:text-[#E44620] underline underline-offset-4"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#1C1C1C] aspect-[16/10]">
              <iframe
                title="S S Transport Office Location Map - Veerakkalpudur, Mettur Dam"
                src={BRAND.address.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shipper FAQs */}
      <section className="py-20 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <BevelBadge variant="outline-light" className="mb-3">
              SHIPPER FAQ
            </BevelBadge>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
              Everything corporate &amp; spot shippers ask.
            </h2>
          </div>
          <AccordionList items={SHIPPER_FAQS} defaultOpenIndex={0} />
        </div>
      </section>

      <ClosingCtaBanner
        eyebrow="CORPORATE & SPOT ACCOUNTS"
        headline="Ready to lock in dependable truck placement?"
        ctaLabel="Get Shipper Quote"
        ctaHref="/contact?type=contract"
      />
    </>
  );
}
