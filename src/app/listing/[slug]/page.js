import { connection } from "next/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Bed,
  CalendarDays,
  Car,
  Cctv,
  Check,
  ChevronRight,
  Clock,
  Coffee,
  Flame,
  Footprints,
  Info,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import connectDB from "@/lib/mongodb";
import Listing from "@/models/Listing";
import ImageGallery from "@/components/ImageGallery";
import Reveal from "@/components/Reveal";
import { defaultInclusions, defaultItineraries } from "@/lib/itineraries";

export const instant = false;

const WHATSAPP_PHONE = "916282097595";
const CALL_PHONE = "+916282097595";

const display = "font-[family-name:var(--font-fraunces)]";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734]";

const categoryRoutes = {
  Stay: { label: "Stays", href: "/stays" },
  Room: { label: "Rooms", href: "/rooms" },
  Activity: { label: "Activities", href: "/activities" },
};

const inclusionIcons = {
  trek: Footprints,
  jeep: Car,
  campfire: Flame,
  tea: Coffee,
  dinner: UtensilsCrossed,
  breakfast: Utensils,
  waterfall: Waves,
};

// Fixed section shown on every stay and room page
const safetyFeatures = [
  {
    icon: ShieldCheck,
    title: "24/7 safety",
    text: "Round-the-clock safety for every guest.",
  },
  {
    icon: Car,
    title: "Parking",
    text: "Safe parking space for your vehicle.",
  },
  {
    icon: Cctv,
    title: "24/7 CCTV",
    text: "Round-the-clock camera surveillance.",
  },
];

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function toList(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) =>
      typeof item === "string" ? item : item?.name || item?.title || item?.label,
    )
    .filter(Boolean);
}

function formatPrice(value) {
  return Number(value || 0).toLocaleString("en-IN");
}

function cleanUnit(unit, fallback = "booking") {
  return String(unit || fallback).replace(/^\s*\/\s*/, "");
}

function Panel({ children, className = "" }) {
  return (
    <div
      className={`rounded-3xl border border-[#064734]/10 bg-white p-6 sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ children, note }) {
  return (
    <div className="mb-6">
      <h2
        className={`${display} text-xl font-medium tracking-tight sm:text-2xl`}
      >
        {children}
      </h2>
      {note && <p className="mt-1.5 text-sm text-[#064734]/70">{note}</p>}
    </div>
  );
}

export default async function ListingDetailPage({ params }) {
  await connection();
  const { slug } = await params;

  await connectDB();

  const listing = await Listing.findOne({
    slug,
    isActive: true,
  }).lean();

  if (!listing) {
    notFound();
  }

  const images = Array.isArray(listing.images)
    ? listing.images
        .map((image) => (typeof image === "string" ? image : image?.url))
        .filter(Boolean)
    : [];

  const highlights = toList(listing.highlights);
  const amenities = toList(listing.amenities);
  const facilities = toList(listing.facilities ?? listing.stayFacilities);

  const packages = Array.isArray(listing.packages)
    ? listing.packages.filter((pkg) => pkg && (pkg.name || pkg.title))
    : [];

  // A listing's own itinerary wins. Otherwise Stay and Room pages use the
  // shared plan from lib/itineraries.js. Activity pages get nothing.
  const ownItinerary = Array.isArray(listing.itinerary)
    ? listing.itinerary.filter((day) => day && Array.isArray(day.items))
    : [];
  const itinerary =
    ownItinerary.length > 0
      ? ownItinerary
      : (defaultItineraries[listing.category] ?? []);

  const inclusions = defaultInclusions[listing.category] ?? [];

  const route = categoryRoutes[listing.category] ?? categoryRoutes.Stay;
  const showSafety = listing.category === "Stay" || listing.category === "Room";

  const priceUnit = cleanUnit(listing.priceUnit);
  const weekendPrice = Number(listing.weekendPrice) || 0;
  const hasWeekendPrice = weekendPrice > 0;
  const enquiryUrl = whatsappLink(
    `Hi, I'm interested in ${listing.title} in ${listing.location}. Please share availability and booking details.`,
  );

  const facts = [
    listing.location && { icon: MapPin, text: listing.location },
    listing.capacity && { icon: Users, text: `${listing.capacity} guests` },
    listing.duration && { icon: Clock, text: listing.duration },
  ].filter(Boolean);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F3FFE7] pb-24 text-[#064734] lg:pb-0">
      {/* Header */}
      <section className="relative overflow-hidden bg-[#064734] text-[#E0FFC2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 -top-28 h-96 w-96 rounded-full bg-[#E0FFC2]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-[#E0FFC2]/10 blur-3xl"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full sm:h-32"
        >
          <path
            d="M0 160V100L140 60l130 50 140-70 160 90 130-60 150 50 170-70 140 60 120-30L1440 100V160Z"
            fill="#E0FFC2"
            fillOpacity="0.07"
          />
          <path
            d="M0 160V120l160-40 150 40 170-60 150 50 140-30 170 50 160-40 180 30 160-20V160Z"
            fill="#E0FFC2"
            fillOpacity="0.12"
          />
          <path
            d="M0 160V132C240 108 480 148 720 132S1200 108 1440 130V160Z"
            fill="#F3FFE7"
          />
        </svg>

        <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-10 sm:px-8 sm:pb-36 sm:pt-14">
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#E0FFC2]/70">
                <li>
                  <Link
                    href="/"
                    className={`rounded-sm transition-colors hover:text-[#E0FFC2] ${focusRing}`}
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={14} />
                </li>
                <li>
                  <Link
                    href={route.href}
                    className={`rounded-sm transition-colors hover:text-[#E0FFC2] ${focusRing}`}
                  >
                    {route.label}
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={14} />
                </li>
                <li aria-current="page" className="max-w-56 truncate text-[#E0FFC2] sm:max-w-sm">
                  {listing.title}
                </li>
              </ol>
            </nav>
          </Reveal>

          <Reveal delay={100}>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E0FFC2]/30 bg-[#064734]/40 px-3.5 py-1.5 text-sm backdrop-blur-sm">
              <Bed size={15} aria-hidden="true" />
              {listing.category}
            </span>
          </Reveal>

          <Reveal delay={200}>
            <h1
              className={`${display} mt-4 max-w-3xl text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl lg:text-[3rem]`}
            >
              {listing.title}
            </h1>
          </Reveal>

          {facts.length > 0 && (
            <Reveal delay={300}>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {facts.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E0FFC2]/10 px-3.5 py-1.5 text-sm text-[#E0FFC2]/90"
                  >
                    <Icon size={15} aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* Gallery (overlaps the header) */}
      <section className="relative z-10 mx-auto -mt-20 max-w-7xl px-5 sm:-mt-28 sm:px-8">
        <Reveal>
          {images.length > 0 ? (
            <ImageGallery images={images} title={listing.title} />
          ) : (
            <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-3xl border border-[#064734]/10 bg-white text-[#064734]/60 shadow-xl shadow-[#064734]/10">
              <Bed size={28} aria-hidden="true" />
              No images available yet
            </div>
          )}
        </Reveal>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
          <div className="space-y-6">
            {/* About */}
            <Reveal>
              <Panel>
                <SectionHeading>About this {listing.category?.toLowerCase() || "listing"}</SectionHeading>
                <p className="whitespace-pre-line leading-7 text-[#064734]/80 sm:text-[1.02rem] sm:leading-8">
                  {listing.description}
                </p>
              </Panel>
            </Reveal>

            {/* Highlights */}
            {highlights.length > 0 && (
              <Reveal>
                <Panel>
                  <SectionHeading>Highlights</SectionHeading>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {highlights.map((item, index) => (
                      <li
                        key={`${item}-${index}`}
                        className="flex items-start gap-3 rounded-2xl bg-[#E0FFC2]/45 p-4"
                      >
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#064734] text-[#E0FFC2]">
                          <Sparkles size={14} aria-hidden="true" />
                        </span>
                        <span className="text-[0.95rem] leading-6">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Panel>
              </Reveal>
            )}

            {/* Amenities */}
            {amenities.length > 0 && (
              <Reveal>
                <Panel>
                  <SectionHeading>Amenities</SectionHeading>
                  <ul className="flex flex-wrap gap-2.5">
                    {amenities.map((item, index) => (
                      <li
                        key={`${item}-${index}`}
                        className="inline-flex items-center gap-2 rounded-full border border-[#064734]/15 px-4 py-2 text-[0.92rem] transition hover:border-[#064734] hover:bg-[#E0FFC2]/50"
                      >
                        <Check size={15} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Panel>
              </Reveal>
            )}

            {/* Stay facilities */}
            {facilities.length > 0 && (
              <Reveal>
                <Panel>
                  <SectionHeading note="Everything available during your stay.">
                    Stay facilities
                  </SectionHeading>
                  <ul className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
                    {facilities.map((item, index) => (
                      <li
                        key={`${item}-${index}`}
                        className="flex items-center gap-3 border-b border-[#064734]/10 pb-3.5 text-[0.95rem]"
                      >
                        <BadgeCheck
                          size={18}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Panel>
              </Reveal>
            )}

            {/* Safe and secure stay (fixed section) */}
            {showSafety && (
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl bg-[#064734] p-6 text-[#E0FFC2] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#E0FFC2]/10 blur-3xl"
                  />
                  <div className="relative">
                    <h2
                      className={`${display} text-xl font-medium tracking-tight sm:text-2xl`}
                    >
                      Safe and secure stay
                    </h2>
                    <p className="mt-1.5 text-sm text-[#E0FFC2]/75">
                      Your comfort and safety come first.
                    </p>

                    <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                      {safetyFeatures.map(({ icon: Icon, title, text }) => (
                        <li
                          key={title}
                          className="rounded-2xl border border-[#E0FFC2]/20 bg-[#E0FFC2]/10 p-5 transition duration-300 hover:-translate-y-1 hover:bg-[#E0FFC2]/15 motion-reduce:transform-none"
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E0FFC2] text-[#064734]">
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <p className={`${display} mt-4 font-medium`}>{title}</p>
                          <p className="mt-1 text-sm leading-6 text-[#E0FFC2]/75">
                            {text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )}

            {/* Package inclusions (Stay and Room only) */}
            {inclusions.length > 0 && (
              <Reveal>
                <Panel>
                  <SectionHeading note="Everything included in your package.">
                    Package inclusions
                  </SectionHeading>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {inclusions.map(({ label, icon }) => {
                      const Icon = inclusionIcons[icon] ?? Check;
                      return (
                        <li
                          key={label}
                          className="group flex items-center gap-3.5 rounded-2xl border border-[#064734]/10 p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-[#064734]/30 hover:bg-[#E0FFC2]/40 motion-reduce:transform-none"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E0FFC2] transition-colors duration-300 group-hover:bg-[#064734] group-hover:text-[#E0FFC2]">
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          <span className="text-[0.95rem] font-medium">
                            {label}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </Panel>
              </Reveal>
            )}

            {/* Packages */}
            {packages.length > 0 && (
              <Reveal>
                <Panel>
                  <SectionHeading note="Choose the package that fits your trip.">
                    Packages
                  </SectionHeading>

                  <div className="grid gap-5 md:grid-cols-2">
                    {packages.map((pkg, index) => {
                      const name = pkg.name || pkg.title;
                      const inclusions = toList(pkg.inclusions);
                      return (
                        <article
                          key={`${name}-${index}`}
                          className={`relative flex flex-col rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#064734]/10 motion-reduce:transform-none ${
                            pkg.popular
                              ? "border-2 border-[#064734] bg-[#E0FFC2]/35"
                              : "border border-[#064734]/15"
                          }`}
                        >
                          {pkg.popular && (
                            <span
                              className={`${display} absolute -top-3 right-5 rounded-full bg-[#064734] px-3 py-1 text-xs font-medium text-[#E0FFC2]`}
                            >
                              Popular
                            </span>
                          )}

                          <h3 className={`${display} text-lg font-medium`}>
                            {name}
                          </h3>
                          {pkg.duration && (
                            <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#064734]/70">
                              <Clock size={14} aria-hidden="true" />
                              {pkg.duration}
                            </p>
                          )}

                          {pkg.price != null && (
                            <p className={`${display} mt-4 text-2xl font-semibold`}>
                              ₹{formatPrice(pkg.price)}
                              <span className="ml-1 text-xs font-normal text-[#064734]/60">
                                / {cleanUnit(pkg.priceUnit, "person")}
                              </span>
                            </p>
                          )}

                          {pkg.description && (
                            <p className="mt-3 text-sm leading-6 text-[#064734]/75">
                              {pkg.description}
                            </p>
                          )}

                          {inclusions.length > 0 && (
                            <ul className="mt-4 space-y-2 text-sm">
                              {inclusions.map((item, i) => (
                                <li key={`${item}-${i}`} className="flex items-start gap-2.5">
                                  <Check
                                    size={16}
                                    aria-hidden="true"
                                    className="mt-0.5 shrink-0"
                                  />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="mt-6" />
                          <a
                            href={whatsappLink(
                              `Hi! I'm interested in the ${name} package for ${listing.title}. Please share details and availability.`,
                            )}
                            target="_blank"
                            rel="noreferrer"
                            className={`${display} group mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-[#064734] px-5 py-2.5 text-sm font-semibold text-[#E0FFC2] outline-none transition hover:bg-[#0a5c45] focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-4`}
                          >
                            Enquire about this package
                            <ArrowUpRight
                              size={16}
                              aria-hidden="true"
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                            />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </article>
                      );
                    })}
                  </div>
                </Panel>
              </Reveal>
            )}

            {/* Itinerary */}
            {itinerary.length > 0 && (
              <Reveal>
                <Panel>
                  <SectionHeading note="A day-by-day plan for your trip.">
                    {itinerary.length}-day itinerary
                  </SectionHeading>

                  <div className="grid gap-5 md:grid-cols-2">
                    {itinerary.map((day, dayIndex) => (
                      <div
                        key={dayIndex}
                        className="rounded-2xl bg-[#E0FFC2]/40 p-6"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`${display} rounded-full bg-[#064734] px-3.5 py-1 text-sm font-medium text-[#E0FFC2]`}
                          >
                            Day {day.day ?? dayIndex + 1}
                          </span>
                          {day.title && (
                            <p className={`${display} font-medium`}>{day.title}</p>
                          )}
                        </div>

                        <ul className="relative mt-6 space-y-5 pl-6 before:absolute before:bottom-1.5 before:left-1.25 before:top-1.5 before:w-px before:bg-[#064734]/25 before:content-['']">
                          {day.items.map((item, i) => {
                            const entry =
                              typeof item === "string" ? { title: item } : item;
                            return (
                              <li key={i} className="relative">
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-6 top-1.5 h-3 w-3 rounded-full border-2 border-[#064734] bg-[#F3FFE7]"
                                />
                                {entry.time && (
                                  <p className="text-xs font-medium text-[#064734]/65">
                                    {entry.time}
                                  </p>
                                )}
                                <p className="text-[0.95rem] font-medium leading-6">
                                  {entry.title}
                                </p>
                                {entry.description && (
                                  <p className="mt-0.5 text-sm leading-6 text-[#064734]/70">
                                    {entry.description}
                                  </p>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </Panel>
              </Reveal>
            )}
          </div>

          {/* Booking card */}
          <Reveal direction="right" delay={150} className="h-fit lg:sticky lg:top-24">
            <aside className="rounded-3xl border border-[#064734]/10 bg-white p-6 shadow-xl shadow-[#064734]/10 sm:p-7">
              <p className="text-sm text-[#064734]/65">
                {hasWeekendPrice ? "Weekday price" : "Starting price"}
              </p>

              <p className={`${display} mt-1 text-[2rem] font-semibold leading-tight`}>
                ₹{formatPrice(listing.price)}
                <span className="ml-1.5 text-sm font-normal text-[#064734]/60">
                  / {priceUnit}
                </span>
              </p>

              {hasWeekendPrice && (
                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#E0FFC2]/60 px-4 py-3">
                  <span className="inline-flex items-center gap-2 text-sm font-medium">
                    <CalendarDays size={16} aria-hidden="true" />
                    Weekend price
                  </span>
                  <span className={`${display} font-semibold`}>
                    ₹{formatPrice(weekendPrice)}
                    <span className="ml-1 text-xs font-normal text-[#064734]/60">
                      / {priceUnit}
                    </span>
                  </span>
                </div>
              )}

              <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-[#064734]/70">
                <Info size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
                {hasWeekendPrice
                  ? "Weekend rates differ from weekday rates. Confirm the final price for your dates on WhatsApp."
                  : "Prices may vary on weekends. Confirm the final price for your dates on WhatsApp."}
              </p>

              {(listing.capacity || listing.duration) && (
                <ul className="mt-5 space-y-2.5 border-t border-[#064734]/10 pt-5 text-sm">
                  {listing.capacity && (
                    <li className="flex items-center gap-2.5">
                      <Users size={16} aria-hidden="true" />
                      Capacity: {listing.capacity} guests
                    </li>
                  )}
                  {listing.duration && (
                    <li className="flex items-center gap-2.5">
                      <Clock size={16} aria-hidden="true" />
                      Duration: {listing.duration}
                    </li>
                  )}
                </ul>
              )}

              <a
                href={enquiryUrl}
                target="_blank"
                rel="noreferrer"
                className={`${display} group mt-6 flex items-center justify-center gap-2 rounded-full bg-[#064734] px-6 py-3 font-semibold text-[#E0FFC2] outline-none transition hover:bg-[#0a5c45] focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-4`}
              >
                Enquire on WhatsApp
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>

              <a
                href={`tel:${CALL_PHONE}`}
                className={`${display} mt-3 flex items-center justify-center gap-2 rounded-full border border-[#064734]/30 px-6 py-3 font-semibold outline-none transition hover:border-[#064734] hover:bg-[#E0FFC2]/50 focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-4`}
              >
                <Phone size={16} aria-hidden="true" />
                Call us
              </a>

              <p className="mt-4 text-xs leading-5 text-[#064734]/60">
                Ask about availability, final pricing and booking details.
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Mobile enquiry bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-[#064734]/10 bg-white px-4 py-3 lg:hidden">
        <div>
          <p className="text-xs text-[#064734]/60">
            {hasWeekendPrice ? "Weekday price" : "Starting from"}
          </p>
          <p className={`${display} text-lg font-semibold leading-tight`}>
            ₹{formatPrice(listing.price)}
            <span className="ml-1 text-xs font-normal text-[#064734]/60">
              / {priceUnit}
            </span>
          </p>
        </div>
        <a
          href={enquiryUrl}
          target="_blank"
          rel="noreferrer"
          className={`${display} inline-flex items-center gap-2 rounded-full bg-[#064734] px-5 py-2.5 text-sm font-semibold text-[#E0FFC2] outline-none focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2`}
        >
          Enquire
          <ArrowUpRight size={16} aria-hidden="true" />
          <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
        </a>
      </div>
    </main>
  );
}