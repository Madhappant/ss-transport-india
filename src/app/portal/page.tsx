"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PortalIndexPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/portal/login");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#141414] text-white flex flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="font-mono-tech text-xs uppercase tracking-wider text-[#A19994]">
        Redirecting to SS DispatchPro…
      </h1>
      <Link
        href="/portal/login"
        className="font-mono-tech text-xs uppercase underline text-[#E44620]"
      >
        Continue to Login &rarr;
      </Link>
    </div>
  );
}
