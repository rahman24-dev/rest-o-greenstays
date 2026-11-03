import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Hotel, BedDouble, Compass, Plus, ArrowUpRight } from "lucide-react";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import ListingCounts from "./ListingCounts";
import RecentListings from "./RecentListings";
import LogoutButton from "./LogoutButton";

export const instant = false;


const display = "font-[family-name:var(--font-fraunces)]";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2";

const sections = [
  {
    title: "Stays",
    description: "Manage tents, resorts and homestays.",
    href: "/admin/stays",
    icon: Hotel,
  },
  {
    title: "Rooms & villas",
    description: "Manage room and villa listings.",
    href: "/admin/rooms",
    icon: BedDouble,
  },
  {
    title: "Activities",
    description: "Manage safaris and adventures.",
    href: "/admin/activities",
    icon: Compass,
  },
];

function CountsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading listing counts"
      className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="h-40 animate-pulse rounded-2xl bg-[#E0FFC2]/50 motion-reduce:animate-none"
        />
      ))}
    </div>
  );
}

export default async function AdminDashboard() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/admin/login");
  }

  return (
    <div className="mx-auto max-w-7xl text-[#064734]">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex rounded-full bg-[#E0FFC2] px-3 py-1 text-xs font-medium">
            Administration
          </span>

          <h1
            className={`${display} mt-3 text-2xl font-medium tracking-tight sm:text-3xl`}
          >
            Dashboard overview
          </h1>

          <p className="mt-1.5 text-[0.95rem] text-[#064734]/70">
            Manage your Munnar tourism website from one place.
          </p>
        </div>

        <LogoutButton />
      </div>

      {/* Counts */}
      <Suspense fallback={<CountsSkeleton />}>
        <ListingCounts />
      </Suspense>

      {/* Recent listings */}
      <RecentListings />

      {/* Manage listings */}
      <section aria-labelledby="manage-heading" className="mt-10">
        <h2
          id="manage-heading"
          className={`${display} text-lg font-medium tracking-tight`}
        >
          Manage listings
        </h2>
        <p className="mt-1 text-sm text-[#064734]/70">
          Open a section to edit, hide or remove listings.
        </p>

        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {sections.map(({ title, description, href, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className={`group flex h-full items-start gap-4 rounded-2xl border border-[#064734]/10 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#064734]/30 hover:shadow-lg hover:shadow-[#064734]/10 motion-reduce:transform-none ${focusRing}`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E0FFC2] transition-colors duration-300 group-hover:bg-[#064734] group-hover:text-[#E0FFC2]">
                  <Icon size={20} aria-hidden="true" />
                </span>

                <span className="flex-1">
                  <span className={`${display} block font-medium`}>{title}</span>
                  <span className="mt-1 block text-sm leading-6 text-[#064734]/70">
                    {description}
                  </span>
                </span>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-[#064734]/40 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#064734] motion-reduce:transform-none"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Quick actions */}
      <section className="relative mt-10 overflow-hidden rounded-3xl bg-[#064734] px-6 py-8 text-[#E0FFC2] sm:px-10 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#E0FFC2]/10 blur-3xl"
        />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2
              className={`${display} text-xl font-medium tracking-tight sm:text-2xl`}
            >
              Add a new listing
            </h2>
            <p className="mt-2 text-[0.95rem] leading-7 text-[#E0FFC2]/80">
              Create a stay, room or activity and publish it to your website.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/listings/new"
              className={`${display} inline-flex items-center gap-2 rounded-full bg-[#E0FFC2] px-5 py-2.5 text-sm font-semibold text-[#064734] transition hover:bg-white focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734] outline-none`}
            >
              <Plus size={17} aria-hidden="true" />
              Add new listing
            </Link>

            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              className={`${display} inline-flex items-center gap-2 rounded-full border border-[#E0FFC2]/50 px-5 py-2.5 text-sm font-semibold text-[#E0FFC2] transition hover:bg-[#E0FFC2]/10 focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734] outline-none`}
            >
              View website
              <ArrowUpRight size={17} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}