import Link from "next/link";
import Image from "next/image";
import { Lock, Mail, MapPin, Phone } from "lucide-react";


const WHATSAPP_PHONE = "+916282097595";

const PHONE_DISPLAY = "+91 62820 97595 ";
const PHONE_HREF = "tel:+916282097595";
const EMAIL = "restogreenstays@gmail.com";
const ADDRESS = "Suriyanelli,Munnar,Kerala,India";
const FACEBOOK_URL = "https://facebook.com/your-page";
const INSTAGRAM_URL = "https://www.instagram.com/rest_o_green_stays?avpt=MThzYmtraG5xMzN3cQ==";

const MAP_EMBED =
  "https://www.google.com/maps?q=Munnar,+Kerala,+India&output=embed";
const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=Munnar+Kerala";

const display = "font-[family-name:var(--font-fraunces)]";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734]";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Stays", href: "/stays" },
  { label: "Rooms", href: "/rooms" },
  { label: "Activities", href: "/activities" },
];

const legalLinks = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms of service", href: "/terms-of-service" },
  { label: "Cookie policy", href: "/cookie-policy" },
];

function IconWrap({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function FacebookIcon() {
  return (
    <IconWrap>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </IconWrap>
  );
}

function InstagramIcon() {
  return (
    <IconWrap>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </IconWrap>
  );
}

function WhatsAppIcon() {
  return (
    <IconWrap>
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9" />
      <path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </IconWrap>
  );
}

/* ---------- Footer ---------- */

export default function Footer() {
  const whatsappLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    "Hi! I would like to plan a trip to Munnar.",
  )}`;

  const socials = [
    { label: "Facebook", href: FACEBOOK_URL, icon: <FacebookIcon /> },
    { label: "Instagram", href: INSTAGRAM_URL, icon: <InstagramIcon /> },
    { label: "WhatsApp", href: whatsappLink, icon: <WhatsAppIcon /> },
  ];

  const linkClass = `rounded-sm text-[#E0FFC2]/75 transition-colors hover:text-[#E0FFC2] ${focusRing}`;

  return (
    <footer className="bg-[#064734] text-[#E0FFC2]">
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Brand + contact + social */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Munnar Escape, home"
              className={`block w-fit rounded-sm ${focusRing}`}
            >
              <Image
                src="/Rest-o-green stays-Photoroom.png"
                alt="Munnar Escape"
                width={180}
                height={48}
                className="h-20 w-auto"
              />
            </Link>

            <p className="mt-4 max-w-sm text-[0.9rem] leading-7 text-[#E0FFC2]/75">
              Discover beautiful stays, misty mountains and unforgettable
              adventures in Munnar, Kerala. Let us help you plan your trip.
            </p>

            <h3 className={`${display} mt-8 text-[1.05rem] font-medium`}>
              Contact us
            </h3>

            <address className="mt-3.5 space-y-2.5 text-sm not-italic">
              <p className="flex items-center gap-3">
                <Phone size={16} aria-hidden="true" className="shrink-0" />
                <a href={PHONE_HREF} className={linkClass}>
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail size={16} aria-hidden="true" className="shrink-0" />
                <a href={`mailto:${EMAIL}`} className={linkClass}>
                  {EMAIL}
                </a>
              </p>
              <p className="flex items-center gap-3 text-[#E0FFC2]/75">
                <MapPin size={16} aria-hidden="true" className="shrink-0" />
                {ADDRESS}
              </p>
            </address>

            <ul className="mt-5 flex gap-2.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#E0FFC2]/30 text-[#E0FFC2] transition duration-300 hover:-translate-y-0.5 hover:border-[#E0FFC2] hover:bg-[#E0FFC2] hover:text-[#064734] motion-reduce:transform-none ${focusRing}`}
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links + CTA */}
          <div className="lg:col-span-3">
            <h3 className={`${display} text-[1.05rem] font-medium`}>
              Quick links
            </h3>

            <ul className="mt-3.5 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className={`${display} mt-8 text-[1.05rem] font-medium`}>
              Plan your trip
            </h3>
            <p className="mt-2.5 max-w-xs text-sm leading-6 text-[#E0FFC2]/75">
              Questions about stays, sightseeing or activities? Contact us
              directly.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`${display} mt-4 inline-flex rounded-full bg-[#E0FFC2] px-5 py-2.5 text-sm font-semibold text-[#064734] transition hover:bg-white ${focusRing}`}
            >
              Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          {/* Map */}
          <div className="lg:col-span-5">
            <h3 className={`${display} text-[1.05rem] font-medium`}>Find us</h3>

            <div className="mt-3.5 overflow-hidden rounded-2xl border border-[#E0FFC2]/20 bg-[#E0FFC2]/10">
              <iframe
                title="Map showing Munnar, Kerala"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-60 w-full border-0 lg:h-64"
              />
            </div>

            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-3 inline-block text-sm underline decoration-[#E0FFC2]/40 underline-offset-4 ${linkClass}`}
            >
              Open in Google Maps
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#E0FFC2]/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 pb-24 pt-5 text-[0.8rem] text-[#E0FFC2]/60 sm:px-8 md:flex-row md:items-center md:justify-between md:pb-5">
          <div className="space-y-1">
            <p>&copy; 2026 Munnar Escape. All rights reserved.</p>
            <p>Made for your next mountain adventure.</p>
          </div>

          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`rounded-sm text-[#E0FFC2]/60 transition-colors hover:text-[#E0FFC2] ${focusRing}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
  <Link
    href="/admin"
    className={`inline-flex items-center gap-1.5 rounded-sm text-[#E0FFC2]/60 transition-colors hover:text-[#E0FFC2] ${focusRing}`}
  >
    <Lock size={12} aria-hidden="true" />
    Admin portal
  </Link>
</li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}