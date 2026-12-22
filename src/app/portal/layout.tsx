import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: {
    default: "DispatchPro Portal",
    template: "%s | S S Transport Portal",
  },
  description: "Client dispatch preview portal for S S Transport.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
