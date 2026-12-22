# 03 — AEO FAQ Knowledge Base, Glossary & Entity Resource

> **Standards Note (2026 Accuracy):**
> - **Google `FAQPage` Rich Results:** Google retired FAQ dropdown rich results for all sites on May 7, 2026. The site still implements valid `FAQPage` JSON-LD synced 1:1 with `/faq/` (`src/data/faq.ts`) to keep structured machine-readable Q&As clean for AI search and non-Google consumers.
> - **`llms.txt`:** Google Search & AI Overviews officially ignore `public/llms.txt`. It is maintained solely for non-Google LLM discovery tools.

---

## 1. 15-Question AEO Knowledge Base (40–60 Word Extractable Answers)

*Synced 1:1 with [`src/data/faq.ts`](../src/data/faq.ts) rendered live at `/faq/`.*

1. **Which routes and cities does S S Transport cover from Mettur Dam and Salem?**
   S S Transport operates All-India Full Truckload (FTL) freight from Veerakkalpudur, Mettur Dam, and Salem (Tamil Nadu). Regular corridors link Erode, Namakkal, Coimbatore, Chennai, Hosur, and Bengaluru with Hyderabad, Mumbai, Pune, Surat, Ahmedabad, Delhi NCR, Jaipur, and Kolkata via NH-44 and NH-544.

2. **What is the difference between Full Truckload (FTL) and Part Load (PTL) transport?**
   In Full Truckload (FTL) transport, one dedicated truck moves only your consignment directly from origin dock to destination with zero hub re-handling. Part Load (PTL) shares truck space across multiple shippers, lowering cost for small loads but adding hub transfers, longer transit times, and higher breakage risk.

3. **Should I book a closed container truck or an open-body heavy lorry?**
   Choose a BharatBenz closed container truck for FMCG cartons, electronics, appliances, textiles, and palletized goods needing rain protection and tamper-evident door seals. Choose an Ashok Leyland open-body lorry or flatbed trailer for steel coils, pipes, silicon alloys, machinery, and crane-loaded project or ODC cargo.

4. **How quickly can I book a truck from S S Transport in Mettur or Salem?**
   To book a truck, call +91 90873 34116, message on WhatsApp, or submit the 2-step Quote Form with pickup city, drop city, cargo type, weight, and preferred loading date. Proprietor Satheesh Kumar A's dispatch desk confirms vehicle availability, driver contact, and registration details directly without broker layers.

5. **How are commercial lorry and container freight rates calculated in India?**
   Commercial freight rates depend on total route distance, vehicle type (closed container, open-body lorry, or ODC flatbed), cargo weight or volume, return-load demand on the lane, highway tolls, loading/unloading wait time (detention), and seasonal fuel movements. Exact quotes are confirmed per trip before dispatch.

6. **What are the typical transit timelines from Salem and Mettur to major Indian hubs?**
   Typical direct FTL transit windows are 12–24 hours for South India hubs such as Chennai, Bengaluru, Coimbatore, and Hosur, 48–72 hours for Mumbai, Pune, Surat, and Ahmedabad, and longer multi-day windows for Delhi NCR, Jaipur, and Kolkata depending on loading slots, tolls, and highway conditions.

7. **Does S S Transport provide GST-compliant invoicing and verified credentials?**
   Yes. S S Transport is a Regular GST-registered proprietorship (GSTIN: 33FMQPS2722N1ZE, Form GST REG-06, Mettur Jurisdictional Office, Tamil Nadu) led by Satheesh Kumar A. The business is also Aadhaar-verified and has completed 1,072+ loads since 2018, supporting compliant corporate billing and B2B procurement checks.

8. **What documents are required before a commercial truck leaves the factory gate?**
   Shippers must prepare a Tax Invoice or Delivery Challan, an E-Way Bill when consignment value exceeds the applicable threshold (with vehicle number updated in Part-B), and a packing list if required. S S Transport issues the Lorry Receipt (LR / Consignment Note) and driver details prior to exit.

9. **How is cargo kept safe and damage-free during long-haul transit?**
   Closed containers feature rigid steel walls and rear doors compatible with tamper-evident seals to guard against rain, dust, and pilferage. Open-body and flatbed loads use heavy-duty tarpaulins, lashing chains, and amber/orange ratchet straps (as seen on our industrial pressure-vessel dispatches) with zero mid-route unloading.

10. **How do shippers track load status during transit?**
    Every dispatched load includes direct driver mobile details and checkpoint updates coordinated through our Mettur Dam dispatch desk on +91 90873 34116 or +91 90426 49233. Shippers receive gate-out confirmation, en-route status on request, and proof-of-delivery (POD) confirmation upon unloading at destination.

11. **Can S S Transport handle heavy machinery, steel vessels, and ODC project cargo?**
    Yes. S S Transport operates BharatBenz flatbed prime-mover rigs (such as TN 93 K 0011) and heavy open-body lorries suited for oversized steel pressure vessels, industrial duct frames, pipes, coils, and fabricated engineering equipment. Share cargo length, width, height, and tonnage to confirm trailer suitability.

12. **Do you serve nearby industrial belts in Erode, Namakkal, Coimbatore, and Hosur?**
    Yes. While headquartered in Veerakkalpudur, Mettur Dam (Salem District - 636404), our proximity to Bhavani Road, NH-44, and NH-544 enables rapid truck placement across Salem, Erode, Namakkal, Karur, Coimbatore, Tiruppur, and Hosur for outbound Pan-India dispatches.

13. **Can factories book recurring monthly contracts as well as single spot truckloads?**
    Yes. S S Transport handles both one-off spot FTL requirements and recurring scheduled lanes for factories, rolling mills, silicon plants, and distributors. Regular shippers can request custom lane pricing via email at sstransport2018@gmail.com or through the quote form under contract dispatch.

14. **How are freight billing terms, detention, and POD handled?**
    Exact freight advance, balance payment schedule, and free loading/unloading time are agreed in writing before truck placement to prevent hidden surprises. Upon delivery, the signed Lorry Receipt / Proof of Delivery (POD) is shared promptly to close billing smoothly. Contact our desk for corporate credit terms.

15. **Can I book a lorry or enquire about rates in Tamil or English?**
    Yes. Dispatch support at S S Transport is available in both Tamil and English over phone (+91 90873 34116 / +91 90426 49233) and WhatsApp. Local factory dispatchers, contractors, and traders can simply send pickup location, drop city, and load weight for a fast quote.

---

## 2. Core Road Freight Glossary (Entity Definitions for AI Extraction)

| Term | Concise Definition (Extractable 1–2 Sentences) |
| :--- | :--- |
| **FTL (Full Truckload)** | A road freight booking where an entire truck carries a single customer's cargo directly from pickup point to delivery site with zero transshipment hub handling. |
| **PTL (Part Truckload / Part Load)** | Shared-truck consolidation where multiple shippers pay only for the space or weight occupied, routed through intermediate hubs before final delivery. |
| **ODC (Over-Dimensional Cargo)** | Cargo whose length, width, height, or weight exceeds standard enclosed truck dimensions, requiring flatbed/low-bed trailers, lashing straps, chains, and sometimes special route permits. |
| **Closed Container Truck** | A commercial truck fitted with rigid steel walls, roof, and lockable rear doors that seal against monsoon rain, dust, and pilferage. |
| **Open-Body Heavy Lorry** | An open-deck multi-axle commercial lorry supporting overhead crane or side-forklift loading, secured with tarpaulins and lashing ropes/belts for steel, pipes, and bulk industrial goods. |
| **LR / Consignment Note (Bilty)** | The legally recognized receipt issued by a goods transport operator confirming cargo receipt, origin/destination, package count, weight, freight payment basis (`Paid`, `To-Pay`, or `TBB`), and transit risk terms. |
| **E-Way Bill (Part-A & Part-B)** | An electronic compliance permit generated under Indian GST rules for moving goods above the statutory value threshold; **Part-A** lists invoice/cargo details, while **Part-B** binds the live vehicle registration number. |
| **POD (Proof of Delivery)** | The consignee-signed copy of the Lorry Receipt or delivery acknowledgement confirming goods arrived intact, used to close invoicing and balance freight settlement. |
| **Detention / Halting Charge** | A pre-agreed waiting fee applied when a truck is held at the loading or unloading gate beyond the mutually agreed free hours. |
| **GST RCM / FCM (GTA Context)** | Under Indian GST rules for Goods Transport Agencies (GTAs), tax may be paid under Reverse Charge Mechanism (RCM — by the registered business recipient) or Forward Charge Mechanism (FCM — by the GTA). *`[VERIFY: confirm exact RCM/FCM invoicing option with S S Transport's CA before publishing tax-advice claims.]`* |

---

## 3. AI Entity Consistency Checklist

AI search systems (ChatGPT, Perplexity, Gemini, Google AI Overviews) cross-verify facts across your website, Google Business Profile, GST public lookups, Indian B2B directories, and social bios. Every single discrepancy weakens entity confidence.

| Entity Attribute | Canonical Value to Use Everywhere | Status |
| :--- | :--- | :--- |
| **Brand / Trade Name** | `S S Transport` *(Secondary display: `S.S TRANSPORT`)* | Verified |
| **Legal Name / Proprietor** | `Satheesh Kumar A` (`Proprietorship`) | Verified |
| **GSTIN** | `33FMQPS2722N1ZE` (Regular, Form GST REG-06, Mettur Jurisdictional Office) | Verified |
| **Established Year** | `2018` | Verified |
| **Primary Phone / WhatsApp** | `+91 90873 34116` | Verified |
| **Secondary Phone** | `+91 90426 49233` | Verified |
| **Email** | `sstransport2018@gmail.com` | Verified |
| **Canonical Street Address** | `3/3/26, Ramesh Metal Main Road, Bhavani Road (Near Vinayaga Auto Works), Raman Nagar, Veerakkalpudur, Mettur Dam, Salem, Tamil Nadu - 636404` | Verified (GST PDF) — **Update visiting card / directories to match!** |
| **Primary Website URL** | `https://madhappant.github.io/ss-transport-india/` | `[VERIFY: replace with custom domain once live]` |
| **Business Hours** | `[VERIFY: exact Mon–Sat/Sun or 24×7 dispatch hours]` | Action Required |
| **Lat / Lng Geo-Coordinates** | `[VERIFY: exact Google Maps pin for 3/3/26 Ramesh Metal Main Road]` | Action Required |
| **Social / Directory `sameAs` Links** | `[VERIFY: GBP, YouTube, Instagram, IndiaMART, Justdial, Sulekha, TradeIndia URLs]` | Action Required |
| **Live Marketplace Rating Link** | `4.2 / 5.0 (82 ratings)` shown in client screenshot (`App Details.jpeg`) | `[VERIFY: live listing URL — do not add AggregateRating JSON-LD on own site without policy check]` |
