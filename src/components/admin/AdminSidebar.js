"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BedDouble,
  Compass,
  LayoutDashboard,
  TentTree,
} from "lucide-react";


const display = "font-[family-name:var(--font-fraunces)]";

const navItems = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Stays", href: "/admin/stays", icon: TentTree },
  { label: "Rooms & villas", href: "/admin/rooms", icon: BedDouble },
  { label: "Activities", href: "/admin/activities", icon: Compass },
];

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#064734]";

export default function AdminSidebar() {
  const pathname = usePathname();

  if (pathname === "/admin/login") return null;

  const isActive = (href) =>
    href === "/admin"
      ? pathname === "/admin" || pathname.startsWith("/admin/listings")
      : pathname.startsWith(href);

  return (
    <aside className="w-full bg-[#064734] text-[#E0FFC2] md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between px-5 pb-3 pt-5 md:block md:px-6 md:pb-0 md:pt-7">
        <Link
          href="/admin"
          aria-label="Munnar Escape admin, overview"
          className={`block w-fit rounded-sm ${focusRing}`}
        >
          <Image
            src="/Rest-o-green stays-Photoroom.png"
            alt="Rest-O-Green"
            width={180}
            height={48}
            className="h-8 w-auto md:h-9"
          />
        </Link>

        <span
          className={`${display} hidden w-fit rounded-full bg-[#E0FFC2]/15 px-3 py-1 text-xs font-medium md:mt-4 md:inline-flex`}
        >
          Admin panel
        </span>

        {/* Mobile: website link */}
        <Link
          href="/"
          target="_blank"
          rel="noreferrer"
          aria-label="View website (opens in a new tab)"
          className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#E0FFC2]/30 md:hidden ${focusRing}`}
        >
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Admin"
        className="flex gap-2 overflow-x-auto px-5 pb-4 md:mt-8 md:flex-1 md:flex-col md:gap-1.5 md:overflow-visible md:px-4 md:pb-0"
      >
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors md:rounded-xl md:py-3 ${focusRing} ${
                active
                  ? "bg-[#E0FFC2] text-[#064734]"
                  : "text-[#E0FFC2]/75 hover:bg-[#E0FFC2]/10 hover:text-[#E0FFC2]"
              }`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Desktop: website link */}
      <div className="hidden border-t border-[#E0FFC2]/15 p-4 md:block">
        <Link
          href="/"
          target="_blank"
          rel="noreferrer"
          className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm text-[#E0FFC2]/75 transition-colors hover:bg-[#E0FFC2]/10 hover:text-[#E0FFC2] ${focusRing}`}
        >
          <span>
            View website
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
          <ArrowUpRight
            size={17}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
        </Link>
      </div>
    </aside>
  );
}