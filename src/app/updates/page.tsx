import React from "react";
import type { Metadata } from "next";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { UpdatesClient } from "@/components/updates/UpdatesClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Fleet Updates & Dispatch Milestones",
  description:
    "Verified milestones, ODC project cargo dispatches, BharatBenz fleet capabilities, and corridor coverage updates from S S Transport, Mettur Dam & Salem.",
  path: "/updates",
});

export default function UpdatesPage() {
  return (
    <>
      <section className="bg-[#141414] text-white pt-32 pb-16 sm:pb-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
          <Breadcrumbs dark items={[{ name: "Fleet Updates", path: "/updates" }]} />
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

      <UpdatesClient />

      <ClosingCtaBanner />
    </>
  );
}
