import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight, BedDouble, Compass, Hotel, Pencil } from "lucide-react";
import connectDB from "@/lib/mongodb";
import Listing from "@/models/Listing";

/*
  Save as: app/admin/RecentListings.js
  Fonts: Fraunces (headings, titles), Newsreader (body)
*/

const display = "font-[family-name:var(--font-fraunces)]";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2";

const categoryIcons = {
  Stay: Hotel,
  Room: BedDouble,
  Activity: Compass,
};

function formatPrice(listing) {
  if (!(listing.price > 0)) return "Price to be confirmed";

  const unit = listing.priceUnit
    ? ` / ${String(listing.priceUnit).replace(/^\s*\/\s*/, "")}`
    : "";

  return `₹${Number(listing.price).toLocaleString("en-IN")}${unit}`;
}

export default async function RecentListings() {
  await connection();
  await connectDB();

  const listings = await Listing.find({})
    .sort({ createdAt: -1 })
    .limit(5)
    .select("title category price priceUnit slug isActive")
    .lean();

  return (
    <section className="mt-10 rounded-2xl border border-[#064734]/10 bg-white p-6 text-[#064734]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className={`${display} text-lg font-medium tracking-tight`}>
            Recent listings
          </h2>
          <p className="mt-1 text-sm text-[#064734]/70">
            Your 5 latest stays, rooms and activities.
          </p>
        </div>

        <Link
          href="/admin/stays"
          className={`group inline-flex shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium transition-colors hover:text-[#0a5c45] ${focusRing}`}
        >
          Manage listings
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
        </Link>
      </div>

      {listings.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-2xl bg-[#E0FFC2]/40 px-6 py-10 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E0FFC2]">
            <Hotel size={20} aria-hidden="true" />
          </span>
          <p className={`${display} mt-4 font-medium`}>No listings yet</p>
          <p className="mt-1 text-sm text-[#064734]/70">
            Add your first stay, room or activity to see it here.
          </p>
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-[#064734]/10">
          {listings.map((listing) => {
            const Icon = categoryIcons[listing.category] ?? Hotel;
            const id = listing._id.toString();

            return (
              <li
                key={id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E0FFC2]">
                    <Icon size={18} aria-hidden="true" />
                  </span>

                  <div className="min-w-0">
                    <p className={`${display} truncate font-medium`}>
                      {listing.title}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#064734]/70">
                      <span className="rounded-full bg-[#E0FFC2]/70 px-2.5 py-0.5 text-xs font-medium text-[#064734]">
                        {listing.category}
                      </span>
                      <span>{formatPrice(listing)}</span>
                      {listing.isActive === false && (
                        <span className="rounded-full border border-[#064734]/20 px-2.5 py-0.5 text-xs">
                          Inactive
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/admin/listings/edit/${id}`}
                  aria-label={`Edit ${listing.title}`}
                  className={`${display} inline-flex w-fit items-center gap-2 rounded-full border border-[#064734]/25 px-4 py-2 text-sm font-medium transition hover:border-[#064734] hover:bg-[#E0FFC2]/50 ${focusRing}`}
                >
                  <Pencil size={14} aria-hidden="true" />
                  Edit listing
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}