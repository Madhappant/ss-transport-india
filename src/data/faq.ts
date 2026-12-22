export interface FaqEntry {
  id: string;
  category:
    | "Routes & Coverage"
    | "Fleet & Booking"
    | "Pricing & Payments"
    | "GST, Docs & Safety";
  question: string;
  answer: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export const FAQ_CATEGORIES = [
  "Routes & Coverage",
  "Fleet & Booking",
  "Pricing & Payments",
  "GST, Docs & Safety",
] as const;

export const AEO_FAQS: FaqEntry[] = [
  {
    id: "routes-covered",
    category: "Routes & Coverage",
    question: "Which routes and cities does S S Transport cover from Mettur Dam and Salem?",
    answer:
      "S S Transport operates All-India Full Truckload (FTL) freight from Veerakkalpudur, Mettur Dam, and Salem (Tamil Nadu). Regular corridors link Erode, Namakkal, Coimbatore, Chennai, Hosur, and Bengaluru with Hyderabad, Mumbai, Pune, Surat, Ahmedabad, Delhi NCR, Jaipur, and Kolkata via NH-44 and NH-544.",
    relatedHref: "/corridors",
    relatedLabel: "Explore Pan-India corridors",
  },
  {
    id: "ftl-vs-ptl",
    category: "Fleet & Booking",
    question: "What is the difference between Full Truckload (FTL) and Part Load (PTL) transport?",
    answer:
      "In Full Truckload (FTL) transport, one dedicated truck moves only your consignment directly from origin dock to destination with zero hub re-handling. Part Load (PTL) shares truck space across multiple shippers, lowering cost for small loads but adding hub transfers, longer transit times, and higher breakage risk.",
    relatedHref: "/knowledge/what-is-direct-ftl-transport",
    relatedLabel: "Read our direct FTL guide",
  },
  {
    id: "closed-container-vs-open-body",
    category: "Fleet & Booking",
    question: "Should I book a closed container truck or an open-body heavy lorry?",
    answer:
      "Choose a BharatBenz closed container truck for FMCG cartons, electronics, appliances, textiles, and palletized goods needing rain protection and tamper-evident door seals. Choose an Ashok Leyland open-body lorry or flatbed trailer for steel coils, pipes, silicon alloys, machinery, and crane-loaded project or ODC cargo.",
    relatedHref: "/knowledge/closed-container-vs-open-body-lorry",
    relatedLabel: "Compare vehicle types",
  },
  {
    id: "how-to-book",
    category: "Fleet & Booking",
    question: "How quickly can I book a truck from S S Transport in Mettur or Salem?",
    answer:
      "To book a truck, call +91 90873 34116, message on WhatsApp, or submit the 2-step Quote Form with pickup city, drop city, cargo type, weight, and preferred loading date. Proprietor Satheesh Kumar A's dispatch desk confirms vehicle availability, driver contact, and registration details directly without broker layers.",
    relatedHref: "/contact",
    relatedLabel: "Request a truck quote",
  },
  {
    id: "rate-calculation",
    category: "Pricing & Payments",
    question: "How are commercial lorry and container freight rates calculated in India?",
    answer:
      "Commercial freight rates depend on total route distance, vehicle type (closed container, open-body lorry, or ODC flatbed), cargo weight or volume, return-load demand on the lane, highway tolls, loading/unloading wait time (detention), and seasonal fuel movements. Exact quotes are confirmed per trip before dispatch.",
    relatedHref: "/contact?type=spot_ftl",
    relatedLabel: "Get a route-specific quote",
  },
  {
    id: "transit-timelines",
    category: "Routes & Coverage",
    question: "What are the typical transit timelines from Salem and Mettur to major Indian hubs?",
    answer:
      "Typical direct FTL transit windows are 12–24 hours for South India hubs such as Chennai, Bengaluru, Coimbatore, and Hosur, 48–72 hours for Mumbai, Pune, Surat, and Ahmedabad, and longer multi-day windows for Delhi NCR, Jaipur, and Kolkata depending on loading slots, tolls, and highway conditions.",
    relatedHref: "/corridors",
    relatedLabel: "View lane details",
  },
  {
    id: "gst-invoicing",
    category: "GST, Docs & Safety",
    question: "Does S S Transport provide GST-compliant invoicing and verified credentials?",
    answer:
      "Yes. S S Transport is a Regular GST-registered proprietorship (GSTIN: 33FMQPS2722N1ZE, Form GST REG-06, Mettur Jurisdictional Office, Tamil Nadu) led by Satheesh Kumar A. The business is also Aadhaar-verified and has completed 1,072+ loads since 2018, supporting compliant corporate billing and B2B procurement checks.",
    relatedHref: "/about",
    relatedLabel: "View verified business dossier",
  },
  {
    id: "eway-bill-documents",
    category: "GST, Docs & Safety",
    question: "What documents are required before a commercial truck leaves the factory gate?",
    answer:
      "Shippers must prepare a Tax Invoice or Delivery Challan, an E-Way Bill when consignment value exceeds the applicable threshold (with vehicle number updated in Part-B), and a packing list if required. S S Transport issues the Lorry Receipt (LR / Consignment Note) and driver details prior to exit.",
    relatedHref: "/knowledge/gst-billing-and-eway-bill-checklist",
    relatedLabel: "Open GST & E-Way checklist",
  },
  {
    id: "load-safety-sealing",
    category: "GST, Docs & Safety",
    question: "How is cargo kept safe and damage-free during long-haul transit?",
    answer:
      "Closed containers feature rigid steel walls and rear doors compatible with tamper-evident seals to guard against rain, dust, and pilferage. Open-body and flatbed loads use heavy-duty tarpaulins, lashing chains, and amber/orange ratchet straps (as seen on our industrial pressure-vessel dispatches) with zero mid-route unloading.",
    relatedHref: "/services",
    relatedLabel: "See fleet specifications",
  },
  {
    id: "tracking-updates",
    category: "GST, Docs & Safety",
    question: "How do shippers track load status during transit?",
    answer:
      "Every dispatched load includes direct driver mobile details and checkpoint updates coordinated through our Mettur Dam dispatch desk on +91 90873 34116 or +91 90426 49233. Shippers receive gate-out confirmation, en-route status on request, and proof-of-delivery (POD) confirmation upon unloading at destination.",
    relatedHref: "/shippers",
    relatedLabel: "Explore shipper workflow",
  },
  {
    id: "odc-project-cargo",
    category: "Fleet & Booking",
    question: "Can S S Transport handle heavy machinery, steel vessels, and ODC project cargo?",
    answer:
      "Yes. S S Transport operates BharatBenz flatbed prime-mover rigs (such as TN 93 K 0011) and heavy open-body lorries suited for oversized steel pressure vessels, industrial duct frames, pipes, coils, and fabricated engineering equipment. Share cargo length, width, height, and tonnage to confirm trailer suitability.",
    relatedHref: "/services",
    relatedLabel: "Inspect ODC capabilities",
  },
  {
    id: "local-industrial-areas",
    category: "Routes & Coverage",
    question: "Do you serve nearby industrial belts in Erode, Namakkal, Coimbatore, and Hosur?",
    answer:
      "Yes. While headquartered in Veerakkalpudur, Mettur Dam (Salem District - 636404), our proximity to Bhavani Road, NH-44, and NH-544 enables rapid truck placement across Salem, Erode, Namakkal, Karur, Coimbatore, Tiruppur, and Hosur for outbound Pan-India dispatches.",
    relatedHref: "/knowledge/mettur-salem-industrial-freight-hub",
    relatedLabel: "Read Mettur & Salem hub guide",
  },
  {
    id: "contract-vs-spot",
    category: "Pricing & Payments",
    question: "Can factories book recurring monthly contracts as well as single spot truckloads?",
    answer:
      "Yes. S S Transport handles both one-off spot FTL requirements and recurring scheduled lanes for factories, rolling mills, silicon plants, and distributors. Regular shippers can request custom lane pricing via email at sstransport2018@gmail.com or through the quote form under contract dispatch.",
    relatedHref: "/contact?type=contract",
    relatedLabel: "Request contract lane pricing",
  },
  {
    id: "payment-advance-pod",
    category: "Pricing & Payments",
    question: "How are freight billing terms, detention, and POD handled?",
    answer:
      "Exact freight advance, balance payment schedule, and free loading/unloading time are agreed in writing before truck placement to prevent hidden surprises. Upon delivery, the signed Lorry Receipt / Proof of Delivery (POD) is shared promptly to close billing smoothly. Contact our desk for corporate credit terms.",
    relatedHref: "/contact",
    relatedLabel: "Confirm payment terms",
  },
  {
    id: "tanglish-tamil-support",
    category: "Fleet & Booking",
    question: "Can I book a lorry or enquire about rates in Tamil or English?",
    answer:
      "Yes. Dispatch support at S S Transport is available in both Tamil and English over phone (+91 90873 34116 / +91 90426 49233) and WhatsApp. Local factory dispatchers, contractors, and traders can simply send pickup location, drop city, and load weight for a fast quote.",
    relatedHref: "/contact",
    relatedLabel: "Call or WhatsApp dispatch",
  },
];
