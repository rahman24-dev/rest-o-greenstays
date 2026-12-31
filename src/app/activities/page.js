import { connection } from "next/server";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Mountain } from "lucide-react";
import ListingCard from "@/components/ListingCard";
import Reveal from "@/components/Reveal";
import getListings from "@/lib/getListings";

export const instant = false;

const WHATSAPP_PHONE = "916282097595";

const display = "font-[family-name:var(--font-fraunces)]";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734]";

const h2 = `${display} text-[1.75rem] font-medium leading-tight tracking-tight sm:text-3xl lg:text-[2.5rem]`;

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const metadata = {
  title: "Activities & Sightseeing",
  description:
    "Enjoy bonfire, trekking, jeep safari, and local sightseeing near Rest-O-Green Munnar.",
  alternates: { canonical: "/activities" },
};

export default async function ActivitiesPage() {
  await connection();
  const activities = await getListings("Activity");

  const count = activities.length;
  const countLabel = `${count} ${count === 1 ? "experience" : "experiences"} to explore`;

  return (
    <main className="min-h-screen overflow-x-clip bg-white text-[#064734]">
      {/* Page header */}
      <section className="relative overflow-hidden bg-[#064734] text-[#E0FFC2]">
        {/* Decorative background */}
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full sm:h-36"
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

        <div className="relative mx-auto max-w-7xl px-5 pb-32 pt-16 text-center sm:px-8 sm:pb-40 sm:pt-20">
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="inline-flex items-center gap-1.5 text-sm text-[#E0FFC2]/70">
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
                <li aria-current="page" className="text-[#E0FFC2]">
                  Activities
                </li>
              </ol>
            </nav>
          </Reveal>

          <Reveal delay={100}>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E0FFC2]/30 bg-[#064734]/40 px-3.5 py-1.5 text-sm backdrop-blur-sm">
              <Mountain size={15} aria-hidden="true" />
              Adventure awaits
            </span>
          </Reveal>

          <Reveal delay={200}>
            <h1
              className={`${display} mx-auto mt-5 max-w-3xl text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]`}
            >
              Things to do in Munnar
            </h1>
          </Reveal>

          <Reveal delay={300}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#E0FFC2]/80 sm:text-[1.05rem] sm:leading-8">
              Discover exciting adventures, scenic tea gardens and unforgettable
              experiences in the beautiful hills of Munnar.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Activity listings */}
      <section className="bg-[#F3FFE7]">
        <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-24">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className={h2}>Explore activities</h2>
            <p className="rounded-full bg-[#E0FFC2] px-3.5 py-1.5 text-sm font-medium">
              {countLabel}
            </p>
          </Reveal>

          {count > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((item, index) => (
                <Reveal
                  key={item._id}
                  delay={(index % 3) * 120}
                  className="h-full"
                >
                  <ListingCard item={item} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="rounded-3xl border border-[#064734]/10 bg-white px-6 py-16 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E0FFC2]">
                  <Mountain size={22} aria-hidden="true" />
                </span>
                <h3 className={`${display} mt-5 text-xl font-medium`}>
                  New experiences are coming soon
                </h3>
                <p className="mx-auto mt-2 max-w-md text-[#064734]/70">
                  We are adding more things to do in Munnar. Message us and
                  we will help you find the right one.
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Help band */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#064734] px-6 py-12 text-[#E0FFC2] sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#E0FFC2]/10 blur-3xl"
            />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <h2 className={`${display} text-2xl font-medium leading-tight sm:text-3xl`}>
                  Not sure which experience to pick?
                </h2>
                <p className="mt-3 leading-7 text-[#E0FFC2]/80">
                  Tell us your dates and what you love, and we will help plan
                  your escape.
                </p>
              </div>

              <a
                href={whatsappLink(
                  "Hi! Please help me choose activities in Munnar.",
                )}
                target="_blank"
                rel="noreferrer"
                className={`${display} group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#E0FFC2] px-6 py-3 text-[0.95rem] font-semibold text-[#064734] transition hover:bg-white ${focusRing}`}
              >
                Ask us on WhatsApp
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}