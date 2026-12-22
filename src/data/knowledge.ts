export interface KnowledgeArticle {
  slug: string;
  seoTitle: string;
  title: string;
  category:
    | "Foundations"
    | "Fleet Guides"
    | "Tamil Nadu Hubs"
    | "GST & Compliance"
    | "Pan-India Corridors";
  readTime: string;
  summary: string;
  tldr: string;
  relatedLinks: { href: string; label: string }[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const KNOWLEDGE_CATEGORIES = [
  "Foundations",
  "Fleet Guides",
  "Tamil Nadu Hubs",
  "GST & Compliance",
  "Pan-India Corridors",
] as const;

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: "what-is-direct-ftl-transport",
    seoTitle: "Direct FTL Transport Guide for India",
    title: "What is Direct Full Truckload (FTL) Transport & When to Choose It?",
    category: "Foundations",
    readTime: "5 min read",
    summary:
      "How dedicated point-to-point truckloads eliminate hub re-handling delays, prevent cargo breakage, and cut delivery lead times across India.",
    tldr:
      "Direct Full Truckload (FTL) dedicates one truck exclusively to a single shipper's load from origin dock to destination with zero mid-route unloading. Choose FTL for high-volume, fragile, high-value, or time-sensitive industrial freight moving from Mettur, Salem, or anywhere across India.",
    relatedLinks: [
      { href: "/services", label: "Explore Fleet & FTL Services" },
      { href: "/faq#ftl-vs-ptl", label: "FTL vs PTL Quick Answer" },
      { href: "/contact?type=spot_ftl", label: "Book a Dedicated Truck" },
    ],
    sections: [
      {
        heading: "How does direct factory-to-destination FTL work?",
        paragraphs: [
          "In Full Truckload (FTL) road freight, an entire truck is dedicated to a single shipper's consignment from loading gate to buyer dock. Once loaded at your Mettur, Salem, or Pan-India origin point, steel container doors or heavy tarpaulins stay sealed until final unloading, eliminating transshipment damage and hub wait times.",
          "Unlike part-load (PTL) consolidation networks that repeatedly unload and re-stack cartons across multiple city hubs, direct FTL cuts handling touchpoints to two: pickup and delivery. That gives plant dispatchers tighter arrival predictability.",
        ],
        bullets: [
          "Single-consignment truck allocation with zero mixed-cargo contamination",
          "Tamper-evident rear door seals on BharatBenz closed container trucks",
          "Faster door-to-door highway schedules across NH-44 and NH-544",
          "Lower claim and breakage risk on machinery, steel, appliances, and cartons",
        ],
      },
      {
        heading: "Why do direct fleet operators outperform multi-layer brokers?",
        paragraphs: [
          "Working directly with an operator like S S Transport removes brokerage relay delays, gives you verified vehicle registration numbers immediately for E-Way Bill Part-B filing, and connects your dispatcher straight to the driver and proprietor. With 1,072+ completed loads since 2018, direct accountability keeps factory dispatches on schedule.",
        ],
      },
    ],
  },
  {
    slug: "closed-container-vs-open-body-lorry",
    seoTitle: "Container vs Open-Body Lorry Guide",
    title: "Closed Container vs. Open-Body Lorry: Choosing the Right Vehicle",
    category: "Fleet Guides",
    readTime: "6 min read",
    summary:
      "Compare BharatBenz closed container trucks and Ashok Leyland open-body lorries by weather protection, crane loading, and cargo safety.",
    tldr:
      "Book a closed container truck for moisture-sensitive, palletized, or tamper-risk cargo like FMCG cartons, electronics, textiles, and appliances. Book an open-body heavy lorry or flatbed trailer for steel coils, pipes, silicon alloys, industrial vessels, and crane-loaded machinery.",
    relatedLinks: [
      { href: "/services", label: "Compare Fleet Configurations" },
      { href: "/faq#closed-container-vs-open-body", label: "Quick Vehicle Selection FAQ" },
      { href: "/contact", label: "Ask Dispatch for Vehicle Fit" },
    ],
    sections: [
      {
        heading: "When should you book a closed container truck?",
        paragraphs: [
          "Closed container trucks—such as S S Transport's BharatBenz steel container fleet—are designed for FMCG cartons, white goods, electronics, textiles, packaged foods, and palletized shipments that require full protection against rain, dust, sun exposure, and roadside pilferage.",
          "Lockable rear steel doors accept tamper-evident seals prior to gate-out, keeping multi-state monsoon corridor shipments dry and intact without needing manual tarpaulin tying.",
        ],
      },
      {
        heading: "When does an open-body heavy lorry or flatbed fit best?",
        paragraphs: [
          "Heavy open-body lorries (such as Ashok Leyland commercial trucks) and flatbed prime movers (such as our TN 93 K 0011 ODC rig) allow overhead crane drops and side-forklift access—making them essential for steel coils, long pipes, silicon alloys, pressure vessels, duct fabrications, and bagged raw materials.",
        ],
        bullets: [
          "Overhead gantry crane and forklift loading flexibility",
          "Heavy-duty orange and amber ratchet belt + chain lashing",
          "Suitable for irregular dimensions and project / ODC cargo",
          "Weather tarpaulin protection available on standard open-body decks",
        ],
      },
    ],
  },
  {
    slug: "mettur-salem-industrial-freight-hub",
    seoTitle: "Mettur & Salem Freight Hub Guide",
    title: "Dispatching Cargo from the Mettur Dam & Salem Industrial Belt",
    category: "Tamil Nadu Hubs",
    readTime: "4 min read",
    summary:
      "Why Veerakkalpudur and Mettur Taluk serve as a strategic origin point for Tamil Nadu manufacturing, metal works, and Pan-India supply chains.",
    tldr:
      "Mettur Dam (Veerakkalpudur, 636404) and Salem sit at the gateway to NH-44 and NH-544, giving factories fast highway connectivity toward Chennai, Bengaluru, Erode, Coimbatore, Mumbai, and Delhi NCR. Local fleet positioning cuts empty-truck wait times and speeds urgent dispatch confirmations.",
    relatedLinks: [
      { href: "/corridors", label: "View Active Pan-India Corridors" },
      { href: "/about", label: "Verify Mettur Dam Office & GST" },
      { href: "/faq#local-industrial-areas", label: "Nearby Industrial Belts Served" },
    ],
    sections: [
      {
        heading: "How do NH-44 and NH-544 strengthen Mettur & Salem dispatches?",
        paragraphs: [
          "Located along Ramesh Metal Main Road / Bhavani Road in Veerakkalpudur (Mettur Dam - 636404), S S Transport sits inside one of Tamil Nadu's active industrial clusters—with rapid highway feeder access onto NH-44 (North-South corridor) and NH-544 (Salem–Coimbatore–Kochi link).",
          "From silicon, metal, and chemical processing plants to textile mills and engineering fabricators across Salem, Erode, Namakkal, and Coimbatore, local operator positioning cuts deadhead wait times and simplifies pre-loading coordination.",
        ],
      },
    ],
  },
  {
    slug: "gst-billing-and-eway-bill-checklist",
    seoTitle: "GST Billing & E-Way Bill Checklist",
    title: "GST Billing & E-Way Bill Checklist for Indian Road Shippers",
    category: "GST & Compliance",
    readTime: "5 min read",
    summary:
      "Ensure smooth highway checkpoint clearance and clean GST records with verified transporter details and Part-B E-Way Bill updates.",
    tldr:
      "Before a commercial truck leaves your gate, verify four essentials: the transporter's active GSTIN, a Tax Invoice or Delivery Challan, an E-Way Bill with the live vehicle number updated in Part-B, and a signed Lorry Receipt (LR / Consignment Note) with driver contact verification.",
    relatedLinks: [
      { href: "/about", label: "Check S S Transport GSTIN Dossier" },
      { href: "/faq#eway-bill-documents", label: "Dispatch Documents FAQ" },
      { href: "/shippers", label: "Corporate Shipper Compliance" },
    ],
    sections: [
      {
        heading: "Why verify transporter GSTIN before dispatch?",
        paragraphs: [
          "Corporate shippers should always verify the transporter's active GSTIN and legal constitution before issuing purchase orders. S S Transport operates as a Regular GST-registered proprietorship (GSTIN: 33FMQPS2722N1ZE, Form GST REG-06, Mettur Jurisdictional Office, Tamil Nadu) led by Satheesh Kumar A, supporting clean B2B invoicing and audits.",
        ],
      },
      {
        heading: "What documents must accompany every commercial truckload?",
        paragraphs: [
          "Confirm these four documents prior to factory gate-out to avoid highway detention or checkpoint penalties:",
        ],
        bullets: [
          "Tax Invoice or Delivery Challan matching loaded goods and HSN codes",
          "E-Way Bill with Part-B vehicle registration number updated before movement",
          "Signed Lorry Receipt (LR / Consignment Note) specifying consignor, consignee, and freight basis",
          "Verified driver mobile number and vehicle RC / fitness confirmation",
        ],
      },
    ],
  },
  {
    slug: "tamil-nadu-to-maharashtra-gujarat-corridor",
    seoTitle: "TN to Mumbai, Pune & Gujarat Freight",
    title: "Tamil Nadu to Mumbai, Pune & Gujarat Freight Corridor Guide",
    category: "Pan-India Corridors",
    readTime: "5 min read",
    summary:
      "Transit planning, toll-highway routing, and container selection for moving industrial and commercial goods along India's West Coast corridor.",
    tldr:
      "Direct FTL shipments linking Mettur Dam, Salem, and Coimbatore with Pune, Chakan, Mumbai/JNPT, Vapi, Surat, and Ahmedabad typically take 48–72 hours depending on loading slots, vehicle class, and highway conditions. Pre-confirming closed container vs. open-body suitability protects West Coast lanes during monsoon months.",
    relatedLinks: [
      { href: "/corridors", label: "See Full Corridor Map" },
      { href: "/faq#transit-timelines", label: "Route Transit Timelines FAQ" },
      { href: "/contact?type=contract", label: "Request West India Lane Quote" },
    ],
    sections: [
      {
        heading: "What should shippers plan on West Coast manufacturing lanes?",
        paragraphs: [
          "Shipments linking Tamil Nadu engineering, textile, silicon, and appliance clusters with Pune, Chakan, Mumbai/JNPT, Vapi, Surat, and Ahmedabad are among India's highest-demand industrial corridors. Typical direct FTL runs complete in 48–72 hours depending on gate loading windows and consignment tonnage.",
          "Booking early with an All-India permitted operator helps lock container capacity cleanly and minimizes state-border documentation delays during peak manufacturing quarters.",
        ],
      },
    ],
  },
  {
    slug: "tamil-nadu-to-delhi-ncr-long-haul",
    seoTitle: "South India to Delhi NCR FTL Guide",
    title: "Long-Haul FTL Planning: South India to Delhi NCR & North Corridors",
    category: "Pan-India Corridors",
    readTime: "5 min read",
    summary:
      "Best practices for packaging, tarpaulin sealing, and transit tracking on 2,000+ km North India truckload routes.",
    tldr:
      "On 2,000+ km corridors from Tamil Nadu to Delhi NCR, Gurgaon, Bhiwadi, Jaipur, and East India, prioritize palletized or double-strapped packaging, tamper-evident container sealing, complete E-Way Bill validity spanning multi-day transit, and direct driver checkpoint updates.",
    relatedLinks: [
      { href: "/corridors", label: "Explore North & East Corridors" },
      { href: "/faq#load-safety-sealing", label: "Long-Haul Load Safety FAQ" },
      { href: "/contact?type=spot_ftl", label: "Get Long-Haul FTL Pricing" },
    ],
    sections: [
      {
        heading: "How do you prepare cargo for multi-day North India corridors?",
        paragraphs: [
          "Long-haul routes from Mettur Dam and Salem into Delhi NCR, Gurgaon, Bhiwadi, Jaipur, and Kolkata demand mechanically dependable commercial vehicles, experienced highway drivers, and weather-sealed bodies built for multi-climate endurance.",
          "Confirm E-Way Bill validity days match long-haul distance before dispatch, and share exact loading dimensions via our 2-step Quote Form so our desk matches the right BharatBenz container or heavy open-body rig.",
        ],
        bullets: [
          "Reinforce pallets, edge guards, and moisture barriers for multi-day vibration",
          "Seal container doors with numbered tamper-evident locks noted on the LR",
          "Verify E-Way Bill validity matches total highway kilometres",
          "Keep direct phone contact active with dispatch for scheduled route checkpoints",
        ],
      },
    ],
  },
];
