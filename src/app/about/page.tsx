import React from "react";
import type { Metadata } from "next";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { ShieldCheck, FileCheck2, Star, Award } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { BRAND } from "@/data/brand";
import { buildMetadata, buildOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us & GST Verification Dossier",
  description:
    "About S S Transport — founded in 2018 by Satheesh Kumar A in Mettur Dam, Salem. GSTIN 33FMQPS2722N1ZE, Aadhaar verified, 1,072+ Pan-India loads completed.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Editorial Hero (mirrors Registix /about) */}
      <JsonLd data={buildOrganizationJsonLd()} />
      <section className="bg-[#141414] text-white pt-32 pb-20 sm:pb-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <Breadcrumbs dark items={[{ name: "About", path: "/about" }]} />
          <BevelBadge variant="accent">ABOUT S S TRANSPORT</BevelBadge>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold max-w-4xl leading-[1.06]">
            We didn&apos;t just put trucks on the road—we built dependable Pan-India
            accountability.
          </h1>
          <p className="text-[#C9C4C0] text-base sm:text-lg max-w-2xl leading-relaxed">
            Operating since {BRAND.establishedYear} from Veerakkalpudur, Mettur Dam (Salem
            District, Tamil Nadu), S S Transport connects industrial manufacturers and
            commercial traders with verified, on-time Full Truckload capacity across India.
          </p>
        </div>
      </section>

      {/* Origin + Verified Credentials Matrix */}
      <section className="py-20 sm:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <BevelBadge variant="outline-light">OUR ORIGIN &amp; LEADERSHIP</BevelBadge>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
              One proprietorship. Direct responsibility on every load.
            </h2>
            <p className="text-[#4D4744] text-base leading-relaxed">
              Led personally by proprietor <strong>{BRAND.proprietor}</strong>, S S Transport
              grew inside the Mettur–Salem industrial belt—earning a{" "}
              <strong>
                {BRAND.ratingScore} / 5.0 ({BRAND.ratingLabel})
              </strong>{" "}
              score across <strong>{BRAND.ratingCount} ratings</strong> and completing{" "}
              <strong>{BRAND.completedLoads.toLocaleString("en-IN")}+ verified loads</strong>.
            </p>
            <p className="text-[#4D4744] text-base leading-relaxed">
              Every customer works directly with decision-makers who know the drivers, the
              vehicles, and the highway timelines—backed by full GST compliance under Regular
              registration <strong translate="no">{BRAND.gstin}</strong>.
            </p>
            <div className="pt-2">
              <NeswButton href="/contact" variant="dark">
                Connect with Satheesh Kumar A
              </NeswButton>
            </div>
          </div>

          {/* Verified Registration & Compliance Card */}
          <div className="lg:col-span-6 bg-white border border-[#141414]/15 rounded-2xl p-7 sm:p-9 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4">
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[#665F5B]">
                  STATUTORY &amp; MARKETPLACE CREDENTIALS
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#141414] mt-1">
                  Verified Business Dossier
                </h3>
              </div>
              <ShieldCheck className="w-8 h-8 text-[#16A34A]" aria-hidden="true" />
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#665F5B]">
                  Legal / Proprietor Name
                </dt>
                <dd className="font-semibold text-[#141414] mt-0.5">{BRAND.proprietor}</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#665F5B]">
                  Trade Name &amp; Constitution
                </dt>
                <dd className="font-semibold text-[#141414] mt-0.5">
                  {BRAND.name} ({BRAND.constitution})
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#665F5B]">
                  GSTIN (Form GST REG-06)
                </dt>
                <dd className="font-mono-tech font-semibold text-[#141414] mt-0.5" translate="no">
                  {BRAND.gstin}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#665F5B]">
                  Registration Type &amp; Date
                </dt>
                <dd className="font-semibold text-[#141414] mt-0.5">
                  Regular &bull; Issued {BRAND.gstIssuedDate}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#665F5B]">
                  Jurisdictional Office
                </dt>
                <dd className="font-semibold text-[#141414] mt-0.5">{BRAND.gstOffice}</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#665F5B]">
                  Identity &amp; Track Record
                </dt>
                <dd className="font-semibold text-[#16A34A] mt-0.5 flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                  Aadhaar Verified &bull; {BRAND.completedLoads}+ Loads
                </dd>
              </div>
            </dl>

            <div className="bg-[#F5F5F5] rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 border border-[#141414]/10">
              <div className="flex items-center gap-2.5">
                <Star className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                <span className="font-display font-semibold text-[#141414]">
                  {BRAND.ratingScore} / 5.0 {BRAND.ratingLabel}
                </span>
              </div>
              <span className="font-mono-tech text-xs text-[#665F5B] flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#E44620]" aria-hidden="true" />
                {BRAND.ratingCount} VERIFIED RATINGS
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Real Fleet Showcase Gallery */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div>
            <BevelBadge variant="accent" className="mb-3">
              VERIFIED OPERATING FLEET
            </BevelBadge>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
              Real Vehicles Moving Indian Commerce
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <figure className="bg-[#0E0E10] text-white rounded-2xl overflow-hidden border border-[#141414]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/fleet/hero-real-bharatbenz.webp"
                  alt="S S Transport official BharatBenz white cab and oxide-red container truck"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <figcaption className="p-6 space-y-1.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F5B727]">
                  MASTER LIVERY • CONTAINER
                </span>
                <h3 className="font-display text-xl font-semibold">
                  BharatBenz Container Carrier
                </h3>
                <p className="text-sm text-[#C9C4C0]">
                  Signature oxide-red corrugated body with white bands &amp; weather-sealed
                  highway security.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-[#0E0E10] text-white rounded-2xl overflow-hidden border border-[#141414]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/loads/load1-flatbed-side.webp"
                  alt="S S Transport BharatBenz flatbed trailer TN 93 K 0011 carrying heavy pressure vessel"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <figcaption className="p-6 space-y-1.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F2541B]">
                  ODC FLATBED • TN 93 K 0011
                </span>
                <h3 className="font-display text-xl font-semibold">
                  BharatBenz Heavy Flatbed Rig
                </h3>
                <p className="text-sm text-[#C9C4C0]">
                  Real project cargo dispatch transporting oversized steel pressure vessels
                  and industrial duct frames.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-[#0E0E10] text-white rounded-2xl overflow-hidden border border-[#141414]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/fleet/ashok-leyland-lorry.webp"
                  alt="S S Transport orange Ashok Leyland heavy cargo lorry"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <figcaption className="p-6 space-y-1.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F2541B]">
                  HEAVY OPEN-BODY CLASS
                </span>
                <h3 className="font-display text-xl font-semibold">
                  Ashok Leyland Cargo Lorry
                </h3>
                <p className="text-sm text-[#C9C4C0]">
                  High-payload Tamil Nadu commercial truck supporting metals, silicon, and
                  heavy industrial commodities.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <ClosingCtaBanner
        eyebrow="PARTNER WITH S S TRANSPORT"
        headline="Experience direct, reliable Pan-India transport."
        ctaLabel="Contact Our Team"
        ctaHref="/contact"
      />
    </>
  );
}
