"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  Menu,
  X,
  Phone,
  MessageSquare,
  MapPin,
  Mail,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import { BrandCrest } from "./BrandCrest";
import { IntroPreloader } from "./IntroPreloader";
import { ScrambleText, ScrollProgressRail } from "@/components/motion/RegistixMotion";

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Shippers", href: "/shippers" },
  { label: "Corridors", href: "/corridors" },
  { label: "Company", href: "/about" },
];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPortal = pathname?.startsWith("/portal");
  const prefersReduced = useReducedMotion();
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null);
  const mobileMenuOpen = menuOpenForPath === pathname;

  // Continuous Registix-style scroll-driven navbar morph (1200px -> 880px over 0..500px scroll)
  const { scrollY } = useScroll();
  const navMaxWidth = useTransform(scrollY, [0, 500], [1200, 880]);
  const fullWordmarkOpacity = useTransform(scrollY, [100, 320], [1, 0]);
  const compactIconOpacity = useTransform(scrollY, [160, 420], [0, 1]);
  const [isScrolledCompact, setIsScrolledCompact] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolledCompact(latest > 260);
    });
  }, [scrollY]);

  if (isPortal) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <>
      <IntroPreloader />
      <ScrollProgressRail />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#E44620] focus:text-white focus:px-4 focus:py-2 focus:rounded font-mono-tech text-xs uppercase"
      >
        Skip to main content
      </a>

      {/* Continuous Scroll-Driven Morphing Floating Navbar */}
      <header className="fixed top-3 sm:top-5 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <motion.nav
          aria-label="Primary navigation"
          style={
            prefersReduced
              ? { maxWidth: 1200 }
              : { maxWidth: navMaxWidth }
          }
          className="pointer-events-auto mx-auto bg-[#141414]/95 backdrop-blur-md text-white border border-white/12 rounded-[10px] shadow-[0_14px_40px_rgba(0,0,0,0.35)] flex items-center justify-between px-3.5 sm:px-5 h-[56px]"
        >
          {/* Logo Area with Smooth Wordmark <-> Crest Crossfade */}
          <Link
            href="/"
            aria-label="S S Transport Home"
            className="relative shrink-0 py-1 rounded flex items-center min-w-[40px] sm:min-w-[180px]"
          >
            {prefersReduced ? (
              <BrandCrest compact={isScrolledCompact} darkSurface />
            ) : (
              <>
                <motion.span
                  style={{ opacity: fullWordmarkOpacity }}
                  className="hidden sm:inline-flex"
                >
                  <BrandCrest darkSurface />
                </motion.span>
                <motion.span
                  style={{ opacity: compactIconOpacity }}
                  className="hidden sm:inline-flex absolute left-0"
                >
                  <BrandCrest compact darkSurface />
                </motion.span>
                <span className="sm:hidden">
                  <BrandCrest compact darkSurface />
                </span>
              </>
            )}
          </Link>

          {/* Desktop Links with Active Orange Square & Scramble */}
          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`font-mono-tech text-xs uppercase tracking-[0.12em] transition-colors py-2 inline-flex items-center gap-2 ${
                      active ? "text-[#E44620]" : "text-white/85 hover:text-white"
                    }`}
                  >
                    {active ? (
                      <ScrambleText
                        text={item.label}
                        indicator
                        triggerKey={pathname}
                        speedMs={26}
                      />
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right CTAs + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-4 rounded-[6px] bg-[#E44620] hover:bg-[#C23514] text-white font-mono-tech text-[11px] font-medium uppercase tracking-[0.1em] transition-colors"
            >
              Get Quote
            </Link>
            <Link
              href="/portal/login"
              className="hidden lg:inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 rounded-[6px] bg-white/6 hover:bg-white/12 border border-white/15 text-white font-mono-tech text-[11px] font-medium uppercase tracking-[0.1em] transition-colors"
            >
              DispatchPro
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E44620]" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() =>
                setMenuOpenForPath((prev) => (prev === pathname ? null : pathname || "/"))
              }
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] bg-white/8 hover:bg-white/15 text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden mt-2 mx-auto max-w-[1200px] bg-[#141414] border border-white/15 rounded-xl p-5 shadow-2xl overscroll-contain">
            <ul className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between py-3.5 font-display text-lg font-medium text-white hover:text-[#E44620]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E44620]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/faq"
                  className="flex items-center justify-between py-3.5 font-display text-lg font-medium text-white hover:text-[#E44620]"
                >
                  <span>Transport FAQs</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E44620]" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/knowledge"
                  className="flex items-center justify-between py-3.5 font-display text-lg font-medium text-white hover:text-[#E44620]"
                >
                  <span>Logistics Guide</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E44620]" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/updates"
                  className="flex items-center justify-between py-3.5 font-display text-lg font-medium text-white hover:text-[#E44620]"
                >
                  <span>Fleet Updates</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E44620]" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/portal/login"
                  className="flex items-center justify-between py-3.5 font-display text-lg font-medium text-[#E44620]"
                >
                  <span>SS DispatchPro Portal</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>

            <div className="grid grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-white/12">
              <a
                href={`tel:${BRAND.phones[0].raw}`}
                className="flex items-center justify-center gap-2 min-h-[44px] rounded-[6px] bg-white/10 text-white font-mono-tech text-xs uppercase"
              >
                <Phone className="w-3.5 h-3.5 text-[#E44620]" aria-hidden="true" />
                Call Now
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center min-h-[44px] rounded-[6px] bg-[#E44620] text-white font-mono-tech text-xs uppercase font-semibold"
              >
                Get Quote
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Fast Fade-Through-Dark Route Transition Wrapper */}
      <main id="main-content" className="min-h-screen bg-[#000000]">
        <motion.div
          key={pathname}
          initial={prefersReduced ? false : { opacity: 0.15 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="bg-[#F5F5F5]"
        >
          {children}
        </motion.div>
      </main>

      {/* Architectural 4-Column Dark Footer with Character Scramble Tagline */}
      <footer className="bg-[#0A0D11] text-white border-t border-white/10 pt-16 pb-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <BrandCrest darkSurface />
              <p className="text-[#C9C4C0] text-sm sm:text-base max-w-sm leading-relaxed min-h-[3.2rem]">
                <ScrambleText
                  text="All-India Full Truckload, Closed Container & Heavy Open-Body Transport since 2018."
                  speedMs={24}
                />
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 font-mono-tech text-[11px] text-[#D4D0CD]">
                <ShieldCheck className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                <span translate="no">GSTIN: {BRAND.gstin}</span>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#A19994]">
                Find Us
              </h3>
              <a
                href={BRAND.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-sm text-[#D4D0CD] hover:text-white transition-colors leading-relaxed"
              >
                <MapPin className="w-4 h-4 text-[#E44620] shrink-0 mt-1" aria-hidden="true" />
                <span>{BRAND.address.canonical}</span>
              </a>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#A19994]">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm">
                {BRAND.phones.map((phone) => (
                  <li key={phone.raw}>
                    <a
                      href={`tel:${phone.raw}`}
                      className="inline-flex items-center gap-2 text-[#D4D0CD] hover:text-[#E44620] transition-colors font-mono-tech text-xs"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#E44620]" aria-hidden="true" />
                      {phone.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-2 text-[#D4D0CD] hover:text-[#E44620] transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#E44620] shrink-0" aria-hidden="true" />
                    {BRAND.email}
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#D4D0CD] hover:text-[#E44620] transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#E44620]" aria-hidden="true" />
                    WhatsApp Dispatch
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#A19994]">
                  Let&apos;s Work
                </h3>
                <ul className="space-y-2 text-sm text-[#D4D0CD]">
                  <li>
                    <Link href="/services" className="hover:text-white transition-colors">
                      Fleet &amp; Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/shippers" className="hover:text-white transition-colors">
                      For Shippers
                    </Link>
                  </li>
                  <li>
                    <Link href="/corridors" className="hover:text-white transition-colors">
                      Pan-India Corridors
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="hover:text-white transition-colors">
                      Freight FAQs
                    </Link>
                  </li>
                  <li>
                    <Link href="/knowledge" className="hover:text-white transition-colors">
                      How It Works
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#A19994]">
                  Company
                </h3>
                <ul className="space-y-2 text-sm text-[#D4D0CD]">
                  <li>
                    <Link href="/about" className="hover:text-white transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/updates" className="hover:text-white transition-colors">
                      Fleet Updates
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-white transition-colors">
                      Contact &amp; Quote
                    </Link>
                  </li>
                  <li>
                    <Link href="/portal/login" className="hover:text-[#E44620] transition-colors">
                      DispatchPro Portal
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A19994] font-mono-tech">
            <p>
              &copy; {new Date().getFullYear()} {BRAND.name} &bull; Proprietor:{" "}
              {BRAND.proprietor}
            </p>
            <p>
              AADHAAR VERIFIED &bull; {BRAND.completedLoads.toLocaleString("en-IN")}+ LOADS &bull;{" "}
              {BRAND.ratingScore}/5.0 RATING
            </p>
          </div>
        </div>
      </footer>

      {/* Discreet Floating Quick-Dispatch Bar */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 pb-[env(safe-area-inset-bottom)]">
        <a
          href={`tel:${BRAND.phones[0].raw}`}
          aria-label="Call S S Transport primary dispatch"
          className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-full bg-[#141414] border border-white/20 text-white shadow-xl hover:border-[#E44620] transition-colors font-mono-tech text-xs"
        >
          <Phone className="w-3.5 h-3.5 text-[#E44620]" aria-hidden="true" />
          <span className="hidden sm:inline">Call Dispatch</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp S S Transport for freight quote"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#E44620] hover:bg-[#C23514] text-white shadow-xl transition-colors font-mono-tech text-xs font-medium uppercase tracking-wider"
        >
          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
