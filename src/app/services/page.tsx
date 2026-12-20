import React from "react";
import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import { AccordionList } from "@/components/ui/AccordionList";
import { CategoryExplorer } from "@/components/ui/CategoryExplorer";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { LoadSpotlightSection } from "@/components/home/LoadSpotlightSection";
import {
  VENDOR_PILLARS,
  CARGO_CONDITIONS,
  VENDOR_FAQS,
} from "@/data/fleet-and-services";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Fleet & Services",
  description:
    "Explore S S Transport's Pan-India Full Truckload (FTL), BharatBenz Closed Container, and Ashok Leyland Heavy Open-Body fleet services.",
};

const DISPATCH_STAGES = [
  { code: "01", label: "QUANTIFY", detail: "Origin, drop, tonnage & vehicle fit" },
  { code: "02", label: "PLACE", detail: "Verified truck assigned at factory gate" },
  { code: "03", label: "TRANSIT", detail: "Direct point-to-point Pan-India haul" },
  { code: "04", label: "DELIVER", detail: "Clean POD & GST invoice issued" },
];

export default function ServicesPage() {
  return (
    <>
      {/* Dark Hero (mirrors Registix /vendors) */}
      <section className="bg-[#000000] text-white pt-32 pb-20 sm:pb-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap gap-2">
              <BevelBadge variant="accent">FLEET &amp; SERVICES</BevelBadge>
              <BevelBadge variant="outline-dark">ALL OVER INDIA</BevelBadge>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05]">
              Pan-India FTL &amp; container transport specialists.
            </h1>
            <p className="text-[#C9C4C0] text-base sm:text-lg leading-relaxed max-w-xl">
              From closed BharatBenz containers to multi-axle Ashok Leyland open-body
              lorries, S S Transport moves industrial goods across India directly—without
              broker confusion.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <NeswButton href="/contact?type=spot_ftl" variant="accent" size="lg">
                Book a Truck
              </NeswButton>
              <span className="font-mono-tech text-xs text-[#A19994]">
                {BRAND.completedLoads.toLocaleString("en-IN")}+ LOADS &bull; GST{" "}
                {BRAND.gstin}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0E0E10]">
              <Image
                src="/images/studio/ss-flatbed-odc-studio.jpg"
                alt="SS Transport BharatBenz flatbed trailer carrying industrial pressure vessel in dark studio"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Narrative */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#141414]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <BevelBadge variant="outline-light" className="mb-4">
              DIRECT DISPATCH ARCHITECTURE
            </BevelBadge>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#141414]">
              Built to move cargo at industrial scale.
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 text-[#4D4744]">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#141414] mb-2">
                A System Designed for Reliability
              </h3>
              <p className="text-sm sm:text-base leading-relaxed">
                Delayed truck placement stalls production lines and creates dock congestion.
                Our Mettur Dam &amp; Salem dispatch desk coordinates directly with verified
                drivers and vehicle assets to keep outbound schedules predictable.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#141414] mb-2">
                Zero Unnecessary Transshipment
              </h3>
              <p className="text-sm sm:text-base leading-relaxed">
                Your goods load once at origin and unload at destination. Direct point-to-point
                routing protects sensitive steel, appliances, cartons, and raw materials from
                intermediate hub handling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Bounded Dispatch Flow */}
      <section className="py-16 bg-[#141414] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DISPATCH_STAGES.map((stage) => (
              <div
                key={stage.code}
                className="bg-[#1C1C1C] border border-white/10 rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[#E44620] text-white font-semibold">
                    {stage.code}
                  </span>
                  <span className="font-mono-tech text-xs tracking-widest text-[#A19994]">
                    {stage.label}
                  </span>
                </div>
                <p className="font-display text-lg font-medium text-white">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Pillar Accordion */}
      <section className="py-20 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <BevelBadge variant="accent" className="mb-4">
              WHY S S TRANSPORT
            </BevelBadge>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141414] mb-4">
              Four pillars behind 1,072+ successful deliveries.
            </h2>
            <p className="text-[#4D4744] text-base">
              Every dispatch combines fleet readiness, clear communication, and clean tax
              paperwork.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AccordionList items={VENDOR_PILLARS} />
          </div>
        </div>
      </section>

      {/* 8-Category Explorer */}
      <CategoryExplorer heading="Fleet & Cargo Configurations" />

      {/* Real ODC Load Proof */}
      <LoadSpotlightSection />

      {/* Cargo Body Types Accordion */}
      <section className="py-20 sm:py-24 bg-[#141414] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <BevelBadge variant="accent">LOAD &amp; BODY SPECS</BevelBadge>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Cargo configurations we handle every day.
            </h2>
            <p className="text-[#C9C4C0] text-base">
              Select the right containment method—sealed container steel walls or tarpaulin
              open deck—for your shipment profile.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AccordionList items={CARGO_CONDITIONS} dark />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <BevelBadge variant="outline-light" className="mb-3">
              OPERATIONAL FAQ
            </BevelBadge>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
              Common questions about booking our fleet.
            </h2>
          </div>
          <AccordionList items={VENDOR_FAQS} defaultOpenIndex={0} />
        </div>
      </section>

      <ClosingCtaBanner
        eyebrow="INSTANT FLEET INQUIRY"
        headline="Need a container or heavy lorry today?"
        ctaLabel="Request Fleet Quote"
        ctaHref="/contact?type=spot_ftl"
      />
    </>
  );
}
