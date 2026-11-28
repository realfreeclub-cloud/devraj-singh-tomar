"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics/telemetry";

export default function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    // Don't track admin pages to keep public telemetry clean
    if (pathname.startsWith("/admin")) return;

    trackEvent("page_view", pathname);
  }, [pathname]);

  return null;
}
