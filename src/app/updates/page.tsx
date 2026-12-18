"use client";

import React, { Suspense, useState } from "react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { useRouter, useSearchParams } from "next/navigation";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { FLEET_UPDATES } from "@/data/fleet-and-services";
import { BRAND } from "@/data/brand";

const FILTERS = ["All", "Fleet", "Corridors", "Milestones"] as const;
type FilterCategory = (typeof FILTERS)[number];

function UpdatesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const initialFilter: FilterCategory = FILTERS.includes(initialParam as FilterCategory)
    ? (initialParam as FilterCategory)
    : "All";

  const [activeFilter, setActiveFilter] = useState<FilterCategory>(initialFilter);

  const visibleItems =
    activeFilter === "All"
      ? FLEET_UPDATES
      : FLEET_UPDATES.filter((item) => item.category === activeFilter);

  const handleSelectFilter = (filter: FilterCategory) => {
    setActiveFilter(filter);
    if (filter === "All") {
      router.replace("/updates", { scroll: false });
    } else {
      router.replace(`/updates?category=${filter}`, { scroll: false });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#F5F5F5]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Filter updates by category"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectFilter(filter)}
                className={`min-h-[44px] px-5 rounded-full font-mono-tech text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? "bg-[#E44620] text-white"
                    : "bg-white text-[#141414] border border-[#141414]/15 hover:border-[#E44620]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#141414]/12 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-[#141414]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <BevelBadge variant="accent">{item.badge}</BevelBadge>
                    <span className="font-mono-tech text-xs text-[#665F5B]">
                      {item.date}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#141414]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#4D4744] leading-relaxed">{item.summary}</p>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-[#141414]/10 font-mono-tech text-[11px] uppercase tracking-wider text-[#665F5B]">
                {item.category} &bull; S S TRANSPORT
              </div>
            </article>
          ))}
        </div>

        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#141414]/12 font-mono-tech text-xs text-[#665F5B]">
          <span>SHOWING {visibleItems.length} VERIFIED UPDATES</span>
          <span>DISPATCH ENQUIRIES: {BRAND.email}</span>
        </div>
      </div>
    </section>
  );
}

export default function UpdatesPage() {
  return (
    <>
      <section className="bg-[#141414] text-white pt-32 pb-16 sm:pb-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
          <BevelBadge variant="accent">DISPATCH LOG &amp; MILESTONES</BevelBadge>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold">
            Fleet Updates
          </h1>
          <p className="text-[#C9C4C0] text-base sm:text-lg max-w-2xl">
            Verified milestones, fleet capabilities, and corridor coverage from S S Transport,
            Mettur Dam &amp; Salem.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="py-20 text-center font-mono-tech text-xs uppercase text-[#665F5B]">
            Loading fleet updates…
          </div>
        }
      >
        <UpdatesContent />
      </Suspense>

      <ClosingCtaBanner />
    </>
  );
}
