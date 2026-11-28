"use client";

import { usePathname } from "next/navigation";
import FooterSection from "./home/FooterSection";

export default function GlobalFooter() {
  const pathname = usePathname();

  // Do not render the public site footer inside the admin CMS portal
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return <FooterSection />;
}
