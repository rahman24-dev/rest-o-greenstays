"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";


const WHATSAPP_PHONE = "916282097595";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Stays", href: "/stays" },
  { label: "Rooms", href: "/rooms" },
  { label: "Activities", href: "/activities" },
];

const display = "font-[family-name:var(--font-fraunces)]";
const text = "font-[family-name:var(--font-newsreader)]";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const whatsappLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    "Hi! I would like to plan a trip to Munnar."
  )}`;

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-[#064734] text-[#E0FFC2]">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8 md:py-3"
      >

        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          aria-label="Munnar Escape, home"
          className="block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734]"
        >
          <Image
            src="/Rest-o-green stays-Photoroom.png"
            alt="Munnar Escape"
            width={280}
            height={60}
            priority
            className="h-17 w-auto sm:h-17"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`${text} relative rounded-sm py-1 text-[1rem] tracking-wide outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734] ${
                      active
                        ? "text-[#E0FFC2]"
                        : "text-[#E0FFC2]/70 hover:text-[#E0FFC2]"
                    } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-[#E0FFC2] after:transition-transform after:duration-300 ${
                      active
                        ? "after:scale-x-100"
                        : "after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`${display} rounded-full bg-[#E0FFC2] px-6 py-2 text-[0.9rem] font-semibold text-[#064734] outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734]`}
          >
            Plan my trip
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="rounded-full p-2 text-[#E0FFC2] outline-none transition hover:bg-[#E0FFC2]/10 focus-visible:ring-2 focus-visible:ring-[#E0FFC2] md:hidden"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#E0FFC2]/20 px-5 pb-7 pt-2 sm:px-8 md:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li
                  key={link.href}
                  className="border-b border-[#E0FFC2]/15 last:border-b-0"
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`${display} flex items-center justify-between py-4 text-[1.7rem] leading-tight outline-none transition-colors focus-visible:text-white ${
                      active
                        ? "text-[#E0FFC2]"
                        : "text-[#E0FFC2]/70 hover:text-[#E0FFC2]"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#E0FFC2]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`${display} mt-5 block rounded-full bg-[#E0FFC2] px-6 py-3.5 text-center text-[1.05rem] font-semibold text-[#064734] outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734]`}
          >
            Plan my trip on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      )}
    </header>
  );
}