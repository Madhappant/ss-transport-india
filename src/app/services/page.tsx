import React from "react";
import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import { AccordionList } from "@/components/ui/AccordionList";
import { CategoryExplorer } from "@/components/ui/CategoryExplorer";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { LoadSpotlightSection } from "@/components/home/LoadSpotlightSection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  VENDOR_PILLARS,
  CARGO_CONDITIONS,
  VENDOR_FAQS,
} from "@/data/fleet-and-services";
import { BRAND } from "@/data/brand";
import { buildMetadata, buildServiceJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pan-India FTL & Container Fleet Services",
  description:
    "Book direct Pan-India Full Truckload (FTL), BharatBenz closed container, flatbed ODC & Ashok Leyland heavy lorry transport from Mettur Dam and Salem.",
  path: "/services",
});

const FLEET_COMPARISON = [
  {
    vehicle: "BharatBenz Closed Container",
    protection: "Rigid steel enclosure, tamper-evident rear door seal",
    loading: "Rear dock / pallet jack / manual stack",
    idealCargo: "FMCG cartons, electronics, appliances, textiles, packaged goods",
    capacityNote: "Confirm container ft & MT on quote",
  },
  {
    vehicle: "Ashok Leyland Heavy Open-Body Lorry",
    protection: "Heavy-duty tarpaulin sheet & rope/belt securing",
    loading: "Overhead crane, side forklift, dock ramp",
    idealCargo: "Steel coils, silicon alloys, pipes, bagged raw materials, hardware",
    capacityNote: "Confirm axle class & MT on quote",
  },
  {
    vehicle: "BharatBenz Flatbed / ODC Rig (TN 93 K 0011)",
    protection: "Steel chains, amber/orange ratchet straps & cradles",
    loading: "Overhead crane / heavy-duty mobile crane",
    idealCargo: "Pressure vessels, duct frames, industrial machinery, project cargo",
    capacityNote: "Confirm L×W×H & MT before dispatch",
  },
];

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
      <JsonLd
        data={buildServiceJsonLd([
          {
            name: "Direct Full Truckload (FTL) Road Transport",
            serviceType: "Full Truckload Freight",
            description:
              "Dedicated point-to-point Pan-India road transport from Mettur Dam and Salem with zero intermediate transshipment.",
          },
          {
            name: "BharatBenz Closed Container Transport",
            serviceType: "Closed Container Truck Hire",
            description:
              "Weather-sealed steel container trucks for FMCG cartons, white goods, electronics, textiles, and palletized shipments.",
          },
          {
            name: "Ashok Leyland Heavy Open-Body Lorry Transport",
            serviceType: "Heavy Open-Body Freight",
            description:
              "Crane- and forklift-accessible open-body lorries for steel coils, silicon alloys, pipes, and industrial raw materials.",
          },
          {
            name: "Flatbed & ODC Project Cargo Dispatch",
            serviceType: "Oversized Industrial Cargo Transport",
            description:
              "Multi-axle flatbed prime movers (including TN 93 K 0011) for pressure vessels, duct frames, and heavy engineering machinery.",
          },
        ])}
      />
      <section className="bg-[#000000] text-white pt-32 pb-20 sm:pb-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Breadcrumbs dark items={[{ name: "Fleet & Services", path: "/services" }]} />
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
                src="/images/studio/ss-flatbed-odc-studio.webp"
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

      {/* Answer-First Vehicle Comparison Table */}
      <section className="py-20 sm:py-24 bg-[#F6F6F4] border-b border-[#141414]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="max-w-3xl space-y-3">
            <BevelBadge variant="outline-light">FLEET SELECTION GUIDE</BevelBadge>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
              Which S S Transport truck fits your cargo best?
            </h2>
            <p className="text-sm sm:text-base text-[#4D4744] leading-relaxed">
              Match your shipment to a BharatBenz closed container when weather protection and
              seal integrity matter, an Ashok Leyland open-body lorry for crane-loaded steel
              and minerals, or a heavy flatbed rig for oversized industrial pressure vessels
              and machinery requiring strap and chain lashing.
            </p>
          </div>
          <div className="overflow-x-auto bg-white border border-[#141414]/12 rounded-2xl shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#141414]/12 bg-[#0E0E10] text-white font-mono-tech text-xs uppercase tracking-wider">
                  <th className="py-4 px-5">Vehicle Class</th>
                  <th className="py-4 px-5">Cargo Protection</th>
                  <th className="py-4 px-5">Loading Method</th>
                  <th className="py-4 px-5">Best Suited Cargo</th>
                  <th className="py-4 px-5">Capacity Spec</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141414]/10 text-[#3A3532]">
                {FLEET_COMPARISON.map((row) => (
                  <tr key={row.vehicle}>
                    <td className="py-4 px-5 font-semibold text-[#141414]">{row.vehicle}</td>
                    <td className="py-4 px-5">{row.protection}</td>
                    <td className="py-4 px-5">{row.loading}</td>
                    <td className="py-4 px-5">{row.idealCargo}</td>
                    <td className="py-4 px-5 font-mono-tech text-xs text-[#665F5B]">
                      {row.capacityNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
