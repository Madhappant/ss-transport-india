export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  description: string;
  metric: string;
  image: string;
  imageAlt: string;
}

export interface CategoryItem {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  specs: string;
  subTags: string[];
  image: string;
  imageAlt: string;
  queryType: string;
}

export interface AccordionItem {
  id: string;
  index?: string;
  title: string;
  tag?: string;
  body: string;
}

export interface CorridorLane {
  id: string;
  zone: string;
  routeTitle: string;
  origin: string;
  destinations: string[];
  typicalTransit: string;
  vehicleMatch: string;
  cargoFocus: string;
}

export interface UpdateItem {
  id: string;
  category: "Fleet" | "Corridors" | "Milestones";
  date: string;
  title: string;
  summary: string;
  badge: string;
  image: string;
}

export const HOME_PROCESS_STEPS: ProcessStep[] = [
  {
    id: "direct-fleet",
    number: "01",
    title: "Direct Owned & Verified Fleet",
    shortTag: "NO BROKER CHAINS",
    description:
      "Speak directly with proprietor Satheesh Kumar A and the Mettur dispatch desk. From BharatBenz closed containers to multi-axle flatbed ODC trailers, every truck placement is tracked and accountable.",
    metric: "1,072+ Verified Loads Completed",
    image: "/images/studio/ss-container-side-studio.webp",
    imageAlt: "SS Transport BharatBenz oxide-red container truck in dark studio lighting",
  },
  {
    id: "pan-india-corridors",
    number: "02",
    title: "All-India Highway Execution",
    shortTag: "METTUR TO PAN-INDIA",
    description:
      "Originating from the Mettur Dam & Salem industrial corridor, our trucks operate across South, West, North, and East India—handling factory dispatches, warehouse transfers, and heavy project runs.",
    metric: "4.2 / 5.0 Very Good (82 Ratings)",
    image: "/images/studio/ss-highway-corridor.webp",
    imageAlt: "SS Transport container truck operating on an Indian highway at dusk",
  },
  {
    id: "gst-aadhaar-compliance",
    number: "03",
    title: "GST Billing & Aadhaar Verified",
    shortTag: "GSTIN 33FMQPS2722N1ZE",
    description:
      "Enterprise-ready documentation from day one: regular GST registration (33FMQPS2722N1ZE), Aadhaar-verified fleet identity, clean Lorry Receipts (LR), E-Way Bill coordination, and prompt Proof of Delivery.",
    metric: "100% GST Input Credit Ready",
    image: "/images/fleet/hero-real-bharatbenz.webp",
    imageAlt: "Actual S S Transport BharatBenz container truck ready for loading",
  },
];

export const CORE_CATEGORIES: CategoryItem[] = [
  {
    id: "closed-containers",
    slug: "closed-containers",
    title: "Closed Container Trucks",
    eyebrow: "WEATHERPROOF • BHARATBENZ CLASS",
    description:
      "Sealed steel container bodies engineered for moisture-sensitive, high-value, and palletized commercial cargo requiring lock-and-key highway security across state borders.",
    specs: "20ft – 32ft SXL / MXL • Up to 18 Tons",
    subTags: ["FMCG Cartons", "Packaged Foods", "Electronics", "Pharma & Hygiene", "E-Commerce", "Textiles"],
    image: "/images/studio/ss-container-side-studio.webp",
    imageAlt: "SS Transport closed container heavy transport truck on dark studio floor",
    queryType: "container",
  },
  {
    id: "flatbed-odc-trailers",
    slug: "flatbed-odc-trailers",
    title: "Flatbed & Heavy ODC Trailers",
    eyebrow: "PROJECT CARGO • TN 93 K 0011 CLASS",
    description:
      "Multi-axle BharatBenz flatbed rigs built for oversized industrial pressure vessels, steel duct fabrications, flanged tanks, and crane-loaded machinery secured with ratchet lashing.",
    specs: "Multi-Axle Flatbed • 20 – 35+ Tons",
    subTags: ["Pressure Vessels", "Industrial Ducts", "Boiler Tanks", "Steel Coils", "Plant Machinery"],
    image: "/images/studio/ss-flatbed-odc-studio.webp",
    imageAlt: "SS Transport BharatBenz flatbed trailer loaded with steel pressure vessel and hopper frame",
    queryType: "open_lorry",
  },
  {
    id: "full-truckload",
    slug: "full-truckload",
    title: "Dedicated Full Truckload (FTL)",
    eyebrow: "POINT-TO-POINT • ZERO TRANSSHIPMENT",
    description:
      "Direct factory-gate loading straight to destination unloading bay without hub re-handling, reducing transit time and eliminating mid-route cargo damage.",
    specs: "Dedicated Vehicle • All India Permits",
    subTags: ["Direct Dispatch", "Zero Re-Handling", "Express Transit", "Single Consignor", "Multi-Point Drop"],
    image: "/images/studio/ss-hero-master-dark.webp",
    imageAlt: "SS Transport BharatBenz full truckload container carrier",
    queryType: "spot_ftl",
  },
  {
    id: "industrial-raw-materials",
    slug: "industrial-raw-materials",
    title: "Metals, Silicon & Raw Materials",
    eyebrow: "METTUR & SALEM BELT SPECIALISTS",
    description:
      "Deep familiarity with Salem and Mettur Dam industrial estates—moving ferro-alloys, silicon products, industrial chemicals, bagged minerals, and foundry inputs safely.",
    specs: "Tarpaulin & Flatbed • Heavy Payload",
    subTags: ["Ferro-Alloys", "Silicon Cargo", "Bagged Minerals", "PVC & Chemicals", "Foundry Inputs"],
    image: "/images/loads/load1-flatbed-side.webp",
    imageAlt: "Actual S S Transport BharatBenz flatbed hauling heavy industrial steel vessel",
    queryType: "open_lorry",
  },
  {
    id: "factory-to-warehouse",
    slug: "factory-to-warehouse",
    title: "Factory-to-Warehouse Contracts",
    eyebrow: "SCHEDULED B2B DISPATCH",
    description:
      "Recurring monthly or weekly placement commitments for manufacturers needing dependable GST-invoiced capacity, consistent rates, and reliable gate-in timings.",
    specs: "SLA Placement • GST Monthly Billing",
    subTags: ["Plant Dispatch", "Distributor Supply", "Fixed Corridors", "GST Invoices", "Dedicated Account"],
    image: "/images/studio/ss-highway-corridor.webp",
    imageAlt: "SS Transport container truck moving along expressway corridor",
    queryType: "contract",
  },
  {
    id: "palletized-cargo",
    slug: "palletized-cargo",
    title: "Palletized & Retail Cargo",
    eyebrow: "STRAPPED & WEATHER-SEALED",
    description:
      "Clean, dry deck interiors suitable for forklift-loaded wooden pallets, stretch-wrapped export boxes, steel hardware, and retail distribution center replenishments.",
    specs: "Flat Deck • Moisture Protected",
    subTags: ["White Goods", "Steel Components", "Wrapped Pallets", "Carton Loads", "DC Replenishment"],
    image: "/images/studio/ss-hero-light-cargo.webp",
    imageAlt: "Industrial steel flanged components and export pallets with amber-orange straps",
    queryType: "container",
  },
  {
    id: "machinery-project",
    slug: "machinery-project",
    title: "Machinery & Workshop Shifting",
    eyebrow: "TOP-LOAD & CRANE COMPATIBLE",
    description:
      "Open-top flatbed flexibility for lathes, generators, transformers, reactors, and plant fabrication units with secure belt and chain lashing.",
    specs: "Crane-Friendly • Custom Securing",
    subTags: ["CNC & Lathes", "DG Sets", "Reactors", "Fabrication", "Plant Relocation"],
    image: "/images/loads/load1-vessel-front.webp",
    imageAlt: "Heavy cylindrical steel vessel lashed with orange ratchet belts",
    queryType: "open_lorry",
  },
  {
    id: "return-load-backhaul",
    slug: "return-load-backhaul",
    title: "Express Return-Route Dispatch",
    eyebrow: "COST-OPTIMIZED BACKHAUL",
    description:
      "Tap into S S Transport trucks returning toward Tamil Nadu, Karnataka, and Maharashtra corridors for rapid placement at competitive spot market freight rates.",
    specs: "Fast Dispatch • Competitive Spot Rates",
    subTags: ["Southbound Return", "TN Inbound", "Spot Availability", "Verified Drivers"],
    image: "/images/fleet/hero-real-bharatbenz.webp",
    imageAlt: "Actual S S Transport BharatBenz container unit ready for return load",
    queryType: "spot_ftl",
  },
];

export const INDUSTRIES_MARQUEE_ROW_1 = [
  "SILICON & FERRO-ALLOYS",
  "STEEL & ROLLING MILLS",
  "INDUSTRIAL CHEMICALS",
  "HOME APPLIANCES",
  "TEXTILES & YARN",
  "FMCG DISTRIBUTION",
  "BUILDING MATERIALS",
  "HEAVY MACHINERY",
];

export const INDUSTRIES_MARQUEE_ROW_2 = [
  "METTUR INDUSTRIAL BELT",
  "SALEM STEEL CORRIDOR",
  "COIMBATORE ENGINEERING",
  "CHENNAI PORT LINK",
  "BENGALURU TECH PARKS",
  "HYDERABAD PHARMA HUB",
  "MUMBAI & PUNE AUTO",
  "DELHI NCR LOGISTICS",
];

export const VENDOR_PILLARS: AccordionItem[] = [
  {
    id: "direct-accountability",
    index: "01",
    title: "Direct Proprietor Accountability",
    body: "Unlike anonymous freight apps or multi-tier commission brokers, every booking with S S Transport connects directly to Satheesh Kumar A and our Mettur operations desk—cutting miscommunication and gate delays.",
  },
  {
    id: "dual-body-versatility",
    index: "02",
    title: "Closed Container & Heavy Open-Body Fleet",
    body: "Whether your freight requires a locked, rain-proof BharatBenz container or a crane-accessible Ashok Leyland open lorry with double tarpaulin protection, we assign the right chassis to your load.",
  },
  {
    id: "proactive-transit-updates",
    index: "03",
    title: "Transparent Transit & Driver Updates",
    body: "Receive clear driver contact details at dispatch, milestone check-ins across state checkpoints, and timely arrival alerts prior to unloading.",
  },
  {
    id: "verified-gst-paperwork",
    index: "04",
    title: "Clean GST & Lorry Receipt (LR) Workflow",
    body: "Every trip includes properly documented LR copies, E-Way Bill coordination, and GST-compliant invoicing under active Regular GSTIN 33FMQPS2722N1ZE.",
  },
];

export const SHIPPER_PILLARS: AccordionItem[] = [
  {
    id: "direct-not-brokered",
    index: "01",
    title: "Direct, Not Brokered",
    body: "Zero middleman markups. Work directly with an established Tamil Nadu fleet proprietor backed by 1,072+ completed loads and an Aadhaar-verified operational profile.",
  },
  {
    id: "transparent-quotes",
    index: "02",
    title: "Upfront Freight Quotes",
    body: "Clear trip rates quoted upfront based on origin, destination, payload tonnage, and vehicle class—with transparent detention and unloading expectations.",
  },
  {
    id: "all-india-reach",
    index: "03",
    title: "Mettur Hub to Pan-India Destinations",
    body: "Fast local truck placement across Salem, Mettur Dam, Erode, Namakkal, and Coimbatore with reliable long-haul reach to Chennai, Bengaluru, Mumbai, Pune, Ahmedabad, Hyderabad, and Delhi NCR.",
  },
  {
    id: "gst-compliance",
    index: "04",
    title: "Enterprise GST & POD Discipline",
    body: "Regular GST registration (33FMQPS2722N1ZE) issued under Salem/Mettur jurisdiction ensures clean accounting, audit-ready documentation, and verified Proof of Delivery.",
  },
];

export const CARGO_CONDITIONS: AccordionItem[] = [
  {
    id: "closed-container",
    title: "Closed Container Loads",
    tag: "WEATHERPROOF",
    body: "High-security steel container transport ideal for packaged consumer goods, electronics, white goods, boxed spares, and moisture-sensitive cargo.",
  },
  {
    id: "tarpaulin-open",
    title: "Tarpaulin-Secured Open Loads",
    tag: "CRANE / TOP LOAD",
    body: "Heavy-duty open cargo decks double-sheeted against monsoon rain for raw materials, bagged minerals, steel, pipes, and industrial fabrication.",
  },
  {
    id: "palletized-ftl",
    title: "Palletized Factory Transfers",
    tag: "PLANT TO DC",
    body: "Clean wooden or steel-strapped pallets moved intact from factory dock to regional distribution warehouses without mid-route cross-docking.",
  },
  {
    id: "machinery-freight",
    title: "Heavy Machinery & Plant Cargo",
    tag: "LASHED & CHOCKED",
    body: "Industrial equipment, motors, workshop tools, and structural assemblies secured with heavy ratchet belts and wooden wheel chocks.",
  },
  {
    id: "contract-dispatches",
    title: "Scheduled Contract Movements",
    tag: "RECURRING LANES",
    body: "Dedicated weekly or monthly truck commitments tailored for factories in Mettur, Salem, and neighboring Tamil Nadu industrial estates.",
  },
];

export const CORRIDOR_LANES: CorridorLane[] = [
  {
    id: "south-express",
    zone: "SOUTH INDIA CORRIDOR",
    routeTitle: "Salem / Mettur ↔ Metro & Port Hubs",
    origin: "Mettur Dam • Salem • Coimbatore • Erode",
    destinations: ["Chennai & Ennore", "Bengaluru", "Hosur", "Hyderabad", "Kochi", "Madurai"],
    typicalTransit: "12 – 36 Hours",
    vehicleMatch: "BharatBenz Container & Ashok Leyland FTL",
    cargoFocus: "Silicon, metals, industrial spares, textiles, packaged retail goods",
  },
  {
    id: "west-industrial",
    zone: "WEST INDIA CORRIDOR",
    routeTitle: "Tamil Nadu ↔ Maharashtra & Gujarat",
    origin: "Salem / Mettur Industrial Belt",
    destinations: ["Mumbai / JNPT", "Pune & Chakan", "Nashik", "Ahmedabad", "Surat", "Vapi"],
    typicalTransit: "48 – 72 Hours",
    vehicleMatch: "32ft / 20ft Closed Container & Multi-Axle Open",
    cargoFocus: "Auto ancillaries, chemicals, engineering equipment, textiles, FMCG",
  },
  {
    id: "north-east-longhaul",
    zone: "NORTH & EAST CORRIDOR",
    routeTitle: "South India ↔ NCR & Eastern Belt",
    origin: "Tamil Nadu Manufacturing Clusters",
    destinations: ["Delhi NCR", "Gurgaon / Bhiwadi", "Jaipur", "Kolkata", "Bhubaneswar", "Raipur"],
    typicalTransit: "4 – 6 Days",
    vehicleMatch: "Heavy Multi-Axle Open Lorry & High-Cube Container",
    cargoFocus: "Bulk industrial metals, minerals, machinery, high-volume FTL",
  },
];

export const FLEET_UPDATES: UpdateItem[] = [
  {
    id: "odc-pressure-vessel-load",
    category: "Fleet",
    date: "Verified Load",
    title: "Heavy Industrial Pressure Vessel Moved via Flatbed Rig TN 93 K 0011",
    summary:
      "Multi-axle BharatBenz flatbed successfully dispatched oversized cylindrical pressure vessel and structural duct fabrication with heavy ratchet belt lashing.",
    badge: "ODC PROJECT CARGO",
    image: "/images/loads/load1-flatbed-side.webp",
  },
  {
    id: "gst-regular-2026",
    category: "Milestones",
    date: "Jan 2026",
    title: "Regular GST Registration Activated Under Mettur Jurisdiction",
    summary:
      "S S Transport formalized Regular GST registration (GSTIN 33FMQPS2722N1ZE) in Veerakkalpudur, Mettur Taluk, streamlining GST-compliant freight billing for corporate shippers.",
    badge: "COMPLIANCE",
    image: "/images/studio/ss-hero-light-cargo.webp",
  },
  {
    id: "1072-loads-milestone",
    category: "Milestones",
    date: "2026",
    title: "Surpassed 1,072+ Completed Loads with 4.2★ Transporter Rating",
    summary:
      "Crossed 1,072 verified road freight dispatches across India while maintaining a 4.2 / 5.0 'Very Good' score across 82 independent transporter ratings.",
    badge: "TRACK RECORD",
    image: "/images/studio/ss-highway-corridor.webp",
  },
  {
    id: "bharatbenz-container-ops",
    category: "Fleet",
    date: "Fleet Spotlight",
    title: "BharatBenz Closed Container Operations for Weatherproof Cargo",
    summary:
      "Dedicated BharatBenz containerized unit in oxide-red & white livery delivering sealed, moisture-free transit for packaged goods and factory transfers across India.",
    badge: "CLOSED CONTAINER",
    image: "/images/fleet/hero-real-bharatbenz.webp",
  },
  {
    id: "pan-india-hub-expansion",
    category: "Corridors",
    date: "Active Network",
    title: "Direct Dispatch Lanes Linking Salem–Mettur with Metro Industrial Hubs",
    summary:
      "Streamlined FTL truck placement connecting Veerakkalpudur, Mettur Dam, and Salem factories directly to Chennai, Bengaluru, Hyderabad, Pune, Mumbai, and Delhi NCR.",
    badge: "ALL OVER INDIA",
    image: "/images/studio/ss-container-side-studio.webp",
  },
];

export const VENDOR_FAQS: AccordionItem[] = [
  {
    id: "faq-v1",
    title: "How fast can S S Transport place a truck at my factory or warehouse?",
    body: "For pickups in and around Mettur Dam, Salem, Erode, and Coimbatore, standard open-body and container units are typically scheduled within hours to 24 hours based on vehicle availability. Call +91 90873 34116 for urgent same-day dispatch.",
  },
  {
    id: "faq-v2",
    title: "Which regions across India do you cover?",
    body: "We operate Pan-India ('All Over India')—regularly covering Tamil Nadu, Karnataka, Kerala, Andhra Pradesh, Telangana, Maharashtra, Gujarat, Delhi NCR, Rajasthan, and Eastern industrial corridors.",
  },
  {
    id: "faq-v3",
    title: "Do you provide GST invoices and proper Lorry Receipts (LR)?",
    body: "Yes. S S Transport holds active Regular GST registration (GSTIN: 33FMQPS2722N1ZE) and issues clear Lorry Receipts and GST-compliant billing for corporate accounting and E-Way Bill tracking.",
  },
  {
    id: "faq-v4",
    title: "What truck types are available in your fleet?",
    body: "Our fleet includes BharatBenz closed container trucks for weatherproof high-value freight and Ashok Leyland heavy open-body lorries for steel, metals, raw materials, and heavy industrial cargo.",
  },
  {
    id: "faq-v5",
    title: "How can I verify S S Transport's credentials before booking?",
    body: "Our proprietor (Satheesh Kumar A) is Aadhaar verified, GST registered (33FMQPS2722N1ZE, Regular), operating since 2018 with 1,072+ completed loads and a 4.2/5.0 rating across 82 verified reviews.",
  },
  {
    id: "faq-v6",
    title: "Do you handle one-time spot loads as well as monthly contracts?",
    body: "Yes. We support both single spot Full Truckload (FTL) trips and recurring monthly/weekly contract dispatches for factories and wholesalers.",
  },
  {
    id: "faq-v7",
    title: "How do I get an instant freight quote?",
    body: "Use our 2-step Quote Form on the Contact page or click WhatsApp / Call (+91 90873 34116 or +91 90426 49233) with your pickup city, drop city, material type, and weight in tons.",
  },
];

export const SHIPPER_FAQS: AccordionItem[] = [
  ...VENDOR_FAQS,
  {
    id: "faq-s8",
    title: "Who assists with E-Way Bill vehicle number updates?",
    body: "As soon as a truck is assigned, our dispatch desk shares the verified vehicle registration number and driver phone number immediately so your team can generate or update Part-B of the E-Way Bill.",
  },
  {
    id: "faq-s9",
    title: "How is cargo protected during monsoon or long-haul transit?",
    body: "Sensitive boxed goods travel inside sealed BharatBenz steel containers. Open-body cargo is double-covered with heavy waterproof tarpaulins and secured with industrial ropes/belts.",
  },
  {
    id: "faq-s10",
    title: "Where is your main office located for in-person coordination?",
    body: "Our office is at 3/3/26, Ramesh Metal Main Road / Bhavani Road (Opp. Silicon, Near Vinayaga Auto Works), Raman Nagar, Veerakkalpudur, Mettur Dam - 636404, Salem District, Tamil Nadu.",
  },
];
