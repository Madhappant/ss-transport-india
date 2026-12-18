export interface KnowledgeArticle {
  slug: string;
  title: string;
  category:
    | "Foundations"
    | "Fleet Guides"
    | "Tamil Nadu Hubs"
    | "GST & Compliance"
    | "Pan-India Corridors";
  readTime: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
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
    title: "What is Direct Full Truckload (FTL) Transport & When to Choose It?",
    category: "Foundations",
    readTime: "4 min read",
    summary:
      "How dedicated point-to-point truckloads eliminate hub re-handling delays, prevent cargo breakage, and cut delivery lead times across India.",
    sections: [
      {
        heading: "Direct Factory-to-Destination Movement",
        paragraphs: [
          "In Full Truckload (FTL) road freight, an entire truck is dedicated to a single shipper's consignment. Once loaded at your Mettur, Salem, or Pan-India origin dock, the doors or tarpaulin remain sealed until the truck reaches the buyer's unloading bay.",
          "Unlike part-load (PTL) consolidation networks that unload and reload goods at multiple transshipment hubs, direct FTL cuts handling damage risks and gives you predictable arrival windows.",
        ],
      },
      {
        heading: "Why Direct Fleet Owners Outperform Multi-Layer Brokers",
        paragraphs: [
          "Working directly with an operator like S S Transport means faster vehicle confirmation, authentic driver contact sharing, and zero hidden commission layering. With 1,072+ completed loads since 2018, direct accountability keeps factory dispatches on schedule.",
        ],
      },
    ],
  },
  {
    slug: "closed-container-vs-open-body-lorry",
    title: "Closed Container vs. Open-Body Lorry: Choosing the Right Vehicle",
    category: "Fleet Guides",
    readTime: "5 min read",
    summary:
      "Compare BharatBenz closed container trucks and Ashok Leyland open-body lorries by weather protection, crane loading, and cargo safety.",
    sections: [
      {
        heading: "When to Book a Closed Container Truck",
        paragraphs: [
          "Closed container bodies (such as S S Transport's BharatBenz container fleet) are built for FMCG cartons, white goods, electronics, textiles, packaged foods, and palletized loads that cannot risk rain exposure or roadside tampering.",
          "Rear steel doors accept tamper-evident seals, ensuring clean dock-to-dock delivery across multi-state monsoon corridors.",
        ],
      },
      {
        heading: "When an Open-Body Heavy Lorry Fits Best",
        paragraphs: [
          "Heavy open-body trucks (such as Ashok Leyland multi-axle commercial lorries) allow overhead crane loading and side-access forklift handling—making them ideal for steel coils, silicon alloys, long pipes, heavy machinery, and bagged raw materials.",
        ],
      },
    ],
  },
  {
    slug: "mettur-salem-industrial-freight-hub",
    title: "Dispatching Cargo from the Mettur Dam & Salem Industrial Belt",
    category: "Tamil Nadu Hubs",
    readTime: "4 min read",
    summary:
      "Why Veerakkalpudur and Mettur Taluk serve as a strategic origin point for Tamil Nadu manufacturing, metal works, and Pan-India supply chains.",
    sections: [
      {
        heading: "Strategic Connectivity Across South & West India",
        paragraphs: [
          "Located along Bhavani Road / Salem Main Road in Veerakkalpudur (Mettur Dam - 636404), S S Transport sits right inside one of Tamil Nadu's key industrial clusters—with rapid highway links onto NH-44 and NH-544.",
          "From silicon and metal processing plants to textile units and engineering workshops across Salem, Erode, and Coimbatore, local truck positioning cuts deadhead wait times.",
        ],
      },
    ],
  },
  {
    slug: "gst-billing-and-eway-bill-checklist",
    title: "GST Billing & E-Way Bill Checklist for Indian Road Shippers",
    category: "GST & Compliance",
    readTime: "5 min read",
    summary:
      "Ensure smooth highway checkpoint clearance and clean Input Tax Credit (ITC) with verified GST transporter details and Part-B E-Way Bill updates.",
    sections: [
      {
        heading: "Verify Transporter GSTIN Before Dispatch",
        paragraphs: [
          "Corporate shippers should always verify the transporter's GSTIN and constitution. S S Transport operates as a Regular GST-registered proprietorship (GSTIN: 33FMQPS2722N1ZE) under the Mettur jurisdictional office, enabling compliant invoicing.",
        ],
      },
      {
        heading: "Essential Dispatch Documents Checklist",
        paragraphs: [
          "Before the truck exits the factory gate, confirm four items: Tax Invoice / Delivery Challan, E-Way Bill with Part-B vehicle number updated, signed Lorry Receipt (LR / Consignment Note), and driver mobile verification.",
        ],
      },
    ],
  },
  {
    slug: "tamil-nadu-to-maharashtra-gujarat-corridor",
    title: "Tamil Nadu to Mumbai, Pune & Gujarat Freight Corridor Guide",
    category: "Pan-India Corridors",
    readTime: "4 min read",
    summary:
      "Transit planning, toll-highway routing, and container selection for moving industrial and commercial goods along India's West Coast corridor.",
    sections: [
      {
        heading: "High-Demand Western Manufacturing Lanes",
        paragraphs: [
          "Shipments linking Salem/Mettur and Coimbatore with Pune, Chakan, Mumbai/JNPT, Vapi, Surat, and Ahmedabad typically require 48–72 hours depending on loading windows and vehicle tonnage.",
          "Booking early with an All-India permitted fleet prevents state-border delays and keeps plant-to-plant inventory flowing smoothly.",
        ],
      },
    ],
  },
  {
    slug: "tamil-nadu-to-delhi-ncr-long-haul",
    title: "Long-Haul FTL Planning: South India to Delhi NCR & North Corridors",
    category: "Pan-India Corridors",
    readTime: "4 min read",
    summary:
      "Best practices for packaging, tarpaulin sealing, and transit tracking on 2,000+ km North India truckload routes.",
    sections: [
      {
        heading: "Built for Multi-Day Highway Endurance",
        paragraphs: [
          "Long-haul routes from Tamil Nadu into Delhi NCR, Gurgaon, Bhiwadi, Jaipur, and East India demand mechanically sound multi-axle vehicles, experienced highway drivers, and weather-sealed cargo decks.",
          "Share your target delivery window via our 2-step Quote Form so our dispatch team matches the optimal container or open-body truck for the distance.",
        ],
      },
    ],
  },
];
