export const BRAND = {
  name: "S S Transport",
  displayWordmark: "S.S TRANSPORT",
  tagline: "All Over India Freight & Container Fleet Specialist",
  heroTagline: "Direct Fleet. Zero Brokerage Delay. Pan-India Road Freight.",
  proprietor: "Satheesh Kumar A",
  constitution: "Proprietorship",
  gstin: "33FMQPS2722N1ZE",
  gstIssuedDate: "22/01/2026",
  gstOffice: "Mettur Jurisdictional Office, Tamil Nadu",
  establishedYear: 2018,
  completedLoads: 1072,
  ratingScore: 4.2,
  ratingLabel: "Very Good",
  ratingCount: 82,
  aadhaarVerified: true,
  phones: [
    {
      label: "Primary Dispatch",
      display: "+91 90873 34116",
      raw: "+919087334116",
      whatsapp: "919087334116",
    },
    {
      label: "Operations Desk",
      display: "+91 90426 49233",
      raw: "+919042649233",
      whatsapp: "919042649233",
    },
  ],
  email: "sstransport2018@gmail.com",
  address: {
    line1: "3/3/26, Ramesh Metal Main Road, Bhavani Road",
    landmark: "Near Vinayaga Auto Works",
    secondaryLandmark: "Opp. Silicon (Visiting Card Reference)",
    locality: "Raman Nagar, Veerakkalpudur, Mettur Taluk",
    city: "Mettur Dam",
    district: "Salem",
    state: "Tamil Nadu",
    pinCode: "636404",
    /** Canonical GST-aligned NAP string used site-wide for Local SEO consistency */
    canonical:
      "3/3/26, Ramesh Metal Main Road, Bhavani Road (Near Vinayaga Auto Works), Raman Nagar, Veerakkalpudur, Mettur Dam, Salem, Tamil Nadu - 636404",
    cardFormat:
      "3/3-26, Salem Main Road, Silicon (Opp), Mettur Dam - 636404, Salem (Dt), Tamil Nadu",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Veerakkalpudur+Mettur+Dam+Salem+Tamil+Nadu+636404",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Veerakkalpudur,%20Mettur,%20Salem,%20Tamil%20Nadu%20636404&t=&z=13&ie=UTF8&iwloc=&output=embed",
  },
  /** [VERIFY] Add live GBP, Instagram, YouTube, IndiaMART, Justdial URLs & exact office hours */
  openingHoursNote: "[VERIFY: dispatch hours]",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello S S Transport, I would like a Pan-India freight quote for a truckload.";
  const encoded = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${BRAND.phones[0].whatsapp}?text=${encoded}`;
}
