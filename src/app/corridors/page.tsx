import React from "react";
import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { MapPin, Clock, Truck } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PanIndiaRouteMap } from "@/components/home/PanIndiaRouteMap";
import { CORRIDOR_LANES } from "@/data/fleet-and-services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pan-India Freight Corridors from Salem",
  description:
    "Explore All-India freight corridors linking Mettur Dam & Salem with Chennai, Bengaluru, Hyderabad, Mumbai, Pune, Gujarat, Delhi NCR, and Kolkata.",
  path: "/corridors",
});

export default function CorridorsPage() {
  return (
    <>
      {/* Hero (mirrors Registix /partnerships) */}
      <section className="relative bg-[#000000] text-white pt-32 pb-20 sm:pb-28 overflow-hidden">
        <Image
          src="/images/studio/ss-highway-corridor.webp"
          alt="SS Transport BharatBenz container truck on Pan-India expressway at dusk"
          fill
          priority
          className="object-cover object-right opacity-55"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-[#000000]" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <Breadcrumbs dark items={[{ name: "Corridors", path: "/corridors" }]} />
          <div className="flex flex-wrap gap-2">
            <BevelBadge variant="accent">ALL OVER INDIA COVERAGE</BevelBadge>
            <BevelBadge variant="outline-dark">SALEM &amp; METTUR HUB</BevelBadge>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold max-w-4xl leading-[1.05]">
            Origin: Mettur Dam &amp; Salem. Destination: Anywhere across India.
          </h1>
          <p className="text-[#D4D0CD] text-base sm:text-lg max-w-2xl leading-relaxed">
            Strategic highway access onto NH-44 and NH-544 lets our fleet deploy rapidly from
            Tamil Nadu manufacturing clusters to ports, industrial parks, and metro depots
            nationwide.
          </p>
        </div>
      </section>

      {/* Interactive Animated Pan-India Route Map */}
      <PanIndiaRouteMap />

      {/* Blueprint Grid Corridor Cards */}
      <section className="py-20 sm:py-28 bg-blueprint-grid-light">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <BevelBadge variant="outline-light" className="mb-3">
                PRIMARY HIGHWAY LANES
              </BevelBadge>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#141414]">
                Active Pan-India Freight Corridors
              </h2>
            </div>
            <NeswButton href="/contact?type=contract" variant="dark">
              Request Lane Pricing
            </NeswButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CORRIDOR_LANES.map((lane) => (
              <article
                key={lane.id}
                className="bg-white border border-[#141414]/15 rounded-2xl p-7 flex flex-col justify-between gap-6 shadow-sm hover:border-[#E44620] transition-colors"
              >
                <div className="space-y-4">
                  <BevelBadge variant="accent">{lane.zone}</BevelBadge>
                  <h3 className="font-display text-2xl font-semibold text-[#141414]">
                    {lane.routeTitle}
                  </h3>
                  <p className="font-mono-tech text-xs text-[#665F5B] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#E44620] shrink-0" aria-hidden="true" />
                    {lane.origin}
                  </p>

                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#665F5B] mb-2">
                      KEY DESTINATIONS SERVED
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {lane.destinations.map((city) => (
                        <span
                          key={city}
                          className="bevel-badge bg-[#F5F5F5] border border-[#141414]/10 px-2.5 py-1 font-mono-tech text-[11px] text-[#141414]"
                        >
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#141414]/10 space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 text-[#141414]">
                    <Clock className="w-4 h-4 text-[#E44620] shrink-0" aria-hidden="true" />
                    <span>
                      <strong>Typical Transit:</strong> {lane.typicalTransit}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#141414]">
                    <Truck className="w-4 h-4 text-[#E44620] shrink-0" aria-hidden="true" />
                    <span>
                      <strong>Best Fleet Fit:</strong> {lane.vehicleMatch}
                    </span>
                  </div>
                  <p className="text-xs text-[#665F5B] pt-1">{lane.cargoFocus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBanner
        eyebrow="CUSTOM ROUTE DISPATCH"
        headline="Need a dedicated truck on another Indian lane?"
        ctaLabel="Check Route Availability"
        ctaHref="/contact"
      />
    </>
  );
}
