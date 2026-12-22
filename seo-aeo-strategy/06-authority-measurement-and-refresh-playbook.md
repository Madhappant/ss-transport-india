# 06 — Authority, Local Citations, Measurement & Refresh Playbook

> **Objective:** Turn S S Transport's upgraded website and omnichannel content into compounding **Google Maps pack rankings, organic unbranded inquiries, WhatsApp/call bookings, and accurate AI search citations**.

---

## 1. Google Business Profile (GBP) Optimization Checklist

| GBP Field | Exact Value / Action | Status |
| :--- | :--- | :--- |
| **Business Name** | `S S Transport` *(no keyword stuffing — violates GBP policy!)* | Ready |
| **Primary Category** | `Trucking company` or `Freight forwarding service` / `Logistics service` *(test exact category availability in Salem/Mettur pack)* | `[VERIFY: GBP picker]` |
| **Secondary Categories** | `Transportation service`, `Logistics service`, `Shipping service` | Ready |
| **Address (Exact Match!)** | `3/3/26, Ramesh Metal Main Road, Bhavani Road (Near Vinayaga Auto Works), Raman Nagar, Veerakkalpudur, Mettur Dam, Salem, Tamil Nadu 636404` | **Strict NAP Match** |
| **Service Areas** | Mettur Dam, Salem, Erode, Namakkal, Coimbatore, Hosur, Chennai, Bengaluru, Tamil Nadu, India | Ready |
| **Phone (Primary)** | `+91 90873 34116` *(Secondary: `+91 90426 49233`)* | Ready |
| **Website URL** | `https://madhappant.github.io/ss-transport-india/?utm_source=gbp&utm_medium=organic&utm_campaign=local_pack` *(update once custom domain live)* | Ready |
| **Business Hours** | `[VERIFY: exact dispatch hours — e.g. Mon–Sat 08:00–20:00 or 24×7]` | Action Required |
| **Opening Date** | `2018` (`[VERIFY: exact month]`) | Action Required |
| **Description (<=750 chars)** | Highlight FTL, BharatBenz Closed Containers, Ashok Leyland Open-Body, ODC Flatbed (`TN 93 K 0011`), GSTIN `33FMQPS2722N1ZE`, Aadhaar verified, `1,072+` loads, Tamil & English support. | Ready |
| **Photos (Upload 15+ Real!)** | Exterior office signboard, BharatBenz container (`hero-real-bharatbenz`), `TN 93 K 0011` flatbed ODC 3 angles, Ashok Leyland lorry, driver/dispatch team loading — add 2–3 new real load photos monthly! | Ready |
| **GBP Services** | Add: Direct Full Truckload (FTL), Closed Container Truck Hire, Heavy Open-Body Lorry Transport, ODC Flatbed Project Cargo, Corporate Contract Logistics | Ready |
| **GBP Q&A** | Seed top 5 questions from `/faq/` (routes, FTL vs PTL, GST billing, booking phone, Tamil/English support) and answer from the owner account. | Ready |
| **Review Velocity Plan** | After every delivered load + signed POD, send WhatsApp review link asking customers to mention **route + vehicle + cargo type** naturally (never offer incentives or fake reviews!). | Ongoing |

---

## 2. Indian B2B & Local Citation Targets (Strict NAP Rules)

Every listing must copy the **exact** name, street address, phone, email, and GSTIN below — zero abbreviations mismatching between `Rd` / `Road` or old visiting card wording vs. GST address!

- **Canonical Name:** `S S Transport`
- **Canonical Address:** `3/3/26, Ramesh Metal Main Road, Bhavani Road (Near Vinayaga Auto Works), Raman Nagar, Veerakkalpudur, Mettur Dam, Salem, Tamil Nadu - 636404`
- **Phones:** `+91 90873 34116`, `+91 90426 49233`
- **Email:** `sstransport2018@gmail.com`
- **GSTIN:** `33FMQPS2722N1ZE`

### Priority Directory Checklist
1. **Google Business Profile (GBP)** — *Highest Priority*
2. **IndiaMART** — Complete TrustSEAL/GST profile, upload real truck photos, link website
3. **Justdial (Mettur Dam & Salem)** — Verify phone OTP, align address exactly to GST wording
4. **TradeIndia** — Add Pan-India FTL, container, and flatbed ODC catalog items
5. **Sulekha** — Commercial logistics / goods transport listing for Salem & Mettur
6. **Bing Places for Business** — Critical for **Microsoft Copilot** & Bing citations (import directly from GBP!)
7. **Apple Business Connect** — Maps/Siri voice discovery for iPhone business users
8. **Transport/Load-Board Profile** *(the platform behind `App Details.jpeg`: `4.2/5.0`, `82` ratings)* — `[VERIFY: live public URL & add website backlink]`
9. **Local Industrial Association / Chamber Directories** — Salem District / Mettur industrial associations (`[VERIFY: memberships]`)
10. **YouTube + Instagram + LinkedIn Company Page** — Add exact NAP + link back to website so `sameAs` array in `src/lib/seo.ts` can be populated cleanly!

---

## 3. Measurement & KPI Dashboard Setup

*(Do NOT invent fake baseline metrics — set initial baselines during Week 1 after verifying GSC/GA4!)*

### A. Google Search Console (GSC) & Bing Webmaster Tools
1. **Domain Verification:** Verify custom domain (preferred) or URL-prefix property (`https://madhappant.github.io/ss-transport-india/`).
2. **Submit Sitemap:** `.../sitemap.xml` (verify all 15 indexable URLs show "Success").
3. **Branded vs. Unbranded Regex Segmentation:**
   - *Branded regex:* `s\s*s\s*transport|satheesh\s*kumar|33fmqps2722n1ze`
   - *Unbranded Commercial regex:* `(lorry|truck|container|ftl|freight|transport|flatbed|odc)` excluding Branded
   - *Local Tamil/Salem regex:* `(mettur|salem|veerakkalpudur|erode|namakkal|coimbatore)`
4. **Monthly GSC Checks:** Impressions, CTR, Average Position per cluster (`/corridors/`, `/services/`, `/faq/`, `/knowledge/*`), Core Web Vitals (Mobile LCP / INP / CLS), and Crawl Stats (`robots.txt` + `404` checks).
5. **Bing Webmaster Tools + IndexNow:** Verify and submit `sitemap.xml` to feed Microsoft Copilot & Bing citations.

### B. GA4 Event Tracking Plan (High-Intent Lead Events)
*Note: Add GA4 Measurement ID via `next/script` (`strategy="afterInteractive"`) only once `[VERIFY: client GA4 property ID]` is provided — zero synthetic IDs in production!*

| Event Name | Trigger | Mark as Key Event (Conversion)? | Parameters |
| :--- | :--- | :--- | :--- |
| `click_call_primary` | Click on `tel:+919087334116` | **Yes** | `page_path`, `link_location` (`header`/`footer`/`fab`/`contact`) |
| `click_call_secondary` | Click on `tel:+919042649233` | **Yes** | `page_path`, `link_location` |
| `click_whatsapp_quote` | Click on any `wa.me/919087334116` link | **Yes** | `page_path`, `cta_source` |
| `submit_quote_wizard` | Step-2 completion in `QuoteWizardForm` | **Yes** | `service_type`, `origin_state`, `destination_state` |
| `view_faq_category` | Scroll/anchor click on `/faq/` category pills | No (Engagement) | `category` |
| `download_or_click_map` | Click on Google Maps office link | No (Local Intent) | `page_path` |

### C. YouTube Studio & Reels/Shorts KPIs
- **YouTube Long-Form:** Thumbnail **CTR** (target `>= 4–6%` after 1,000 impressions), **30s Hook Retention** (`>= 60%`), **Average View Duration (AVD)** (`>= 40%`), WhatsApp/description link clicks.
- **Reels / Shorts:** Search-driven view % (check Analytics → "YouTube search" / Insights → Discovery), Saves & Shares (strongest signal for logistics checklists), Profile Website/WhatsApp taps.

---

## 4. AI Search Visibility Audit Protocol (Monthly — 10 Exact Prompts)

Run these **10 prompts fresh (incognito / clean session)** on the 1st Monday of every month across **ChatGPT (Search enabled), Perplexity, Gemini, and Google AI Overviews**. Log: *Mentioned? (`Y/N`) • Cited URL? • Sentiment (`Positive/Neutral/Wrong Fact`) • Wrong NAP/Fact? • Top Competing Entities Named.*

1. `"Who are reliable GST-registered Full Truckload (FTL) transport operators in Mettur Dam, Salem, Tamil Nadu?"`
2. `"Best closed container lorry service from Salem and Mettur to Mumbai and Pune"`
3. `"Tell me about S S Transport Mettur Dam (GSTIN 33FMQPS2722N1ZE) — phone number, address, and services"`
4. `"Heavy machinery and ODC flatbed trailer operators near Salem, Erode, or Coimbatore"`
5. `"How should I choose between a closed container truck and an open-body lorry in India?"`
6. `"What is the typical transit time for FTL road freight from Salem Tamil Nadu to Bengaluru and Chennai?"`
7. `"Which transport companies operate from Veerakkalpudur, Mettur Taluk 636404?"`
8. `"Documents required before dispatching a commercial lorry load in India (E-Way Bill Part-B and LR)"`
9. `"Salem to Delhi NCR direct container truck operators"`
10. `"Compare direct fleet owners vs transport brokers for factory loads in Tamil Nadu"`

### Corrective Loop When AI Engines Get Facts Wrong
- **Wrong phone/address:** Re-check GBP, IndiaMART, Justdial, and `/about/` for conflicting listings — unify immediately!
- **Not mentioned in unbranded prompts (#1, #2, #4, #7, #9):** Publish a dedicated proof-rich lane page / case study with real load photos + earn 1–2 relevant directory/association mentions citing S S Transport.
- **Remember:** Google Search ignores `llms.txt`, and `FAQPage` dropdown rich results were retired on May 7, 2026 — invest primarily in **original operator evidence, real photos, clean static HTML, GBP reviews, and authoritative local citations**.

---

## 5. Quarterly Content & Operations Refresh Schedule

| Quarter | Priority Actions | Owner |
| :--- | :--- | :--- |
| **Q1 (Launch + Foundation)** | Connect custom domain (`[VERIFY]`), update `NEXT_PUBLIC_SITE_URL`, verify GBP/IndiaMART/Justdial/Bing Places, seed 10 real client reviews, publish Pillar Article #1 (`02-pillar-article-seo-aeo.md`), launch Videos #1–#2 + first 12 Reels. | Site Dev + Proprietor |
| **Q2 (Lane Expansion)** | Pull GSC top-impression queries; add 2 dedicated corridor pages (`Salem → Chennai`, `Salem → Bengaluru`) + fill `[VERIFY: exact truck length/tonnage MT specs]` in `/services/` table; add 6 real load photos to `/updates/`. | Content + Dispatch |
| **Q3 (Compliance & Refresh)** | Audit CGST/E-Way Bill Part-B rules for regulatory updates, refresh `lastModified` dates inside `sitemap.ts` + article bylines, add `VideoObject` schema for top YouTube videos, re-run 10-prompt AI audit and close mention gaps. | SEO + Proprietor |
| **Q4 (Authority & Scale)** | Publish West/North India annual planning update (monsoon/peak-season prep), audit all citations for NAP drift, review GA4 Call/WhatsApp conversion rates by landing page, double down on highest-margin corridor lanes. | Proprietor + Growth |
