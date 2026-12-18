export interface DemoShipmentRow {
  lrNumber: string;
  isDemo: boolean;
  origin: string;
  destination: string;
  vehicleType: string;
  cargo: string;
  status: string;
  gstCompliant: boolean;
  updatedAt: string;
}

export const DEMO_SHIPMENTS: DemoShipmentRow[] = [
  {
    lrNumber: "DEMO-LR-1072",
    isDemo: true,
    origin: "Veerakkalpudur, Mettur Dam (TN)",
    destination: "Chakan Industrial Area, Pune (MH)",
    vehicleType: "BharatBenz Closed Container",
    cargo: "Industrial Cartonized Hardware • 14.5 Tons",
    status: "In Transit",
    gstCompliant: true,
    updatedAt: "Sample Route Preview",
  },
  {
    lrNumber: "DEMO-LR-1071",
    isDemo: true,
    origin: "Salem Steel Zone (TN)",
    destination: "Peenya Industrial Estate, Bengaluru (KA)",
    vehicleType: "Ashok Leyland Open-Body Lorry",
    cargo: "Steel Coils & Alloys • 21.0 Tons",
    status: "POD Verified",
    gstCompliant: true,
    updatedAt: "Sample Route Preview",
  },
  {
    lrNumber: "DEMO-LR-1068",
    isDemo: true,
    origin: "Mettur Chemical Hub (TN)",
    destination: "Sriperumbudur Logistics Park, Chennai (TN)",
    vehicleType: "BharatBenz Closed Container",
    cargo: "Palletized Industrial Goods • 12.0 Tons",
    status: "Delivered",
    gstCompliant: true,
    updatedAt: "Sample Route Preview",
  },
];
