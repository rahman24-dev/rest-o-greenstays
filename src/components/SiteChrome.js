"use client";

import { usePathname } from "next/navigation";

/*
  Save as: components/SiteChrome.js
  Hides its children (the public navbar and footer) on admin pages.
*/

export default function SiteChrome({ children }) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return children;
}