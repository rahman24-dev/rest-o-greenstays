import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Hotel, Eye, MapPin, Pencil, Plus } from "lucide-react";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import getListings from "@/lib/getListings";
import DeleteListingButton from "@/components/admin/DeleteListingButton";

export const instant = false;

const display = "font-[family-name:var(--font-fraunces)]";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2";

function formatPrice(item) {
  if (!(Number(item.price) > 0)) return "Price to be confirmed";

  const unit = item.priceUnit
    ? ` / ${String(item.priceUnit).replace(/^\s*\/\s*/, "")}`
    : "";

  return `₹${Number(item.price).toLocaleString("en-IN")}${unit}`;
}

function thumbnail(item) {
  const first = item.image || item.images?.[0];
  return typeof first === "string" ? first : first?.url || "";
}

export default async function AdminStaysPage() {
  await connection();

  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/admin/login");
  }

  const stays = await getListings("Stay");
  const count = stays.length;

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
            Manage stays
          </h1>

          <p className="mt-1.5 text-[0.95rem] text-[#064734]/70">
            View and edit your resorts, tents and homestays.
          </p>
        </div>

        <Link
          href="/admin/listings/new"
          className={`${display} inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#064734] px-6 py-3 text-sm font-semibold text-[#E0FFC2] transition hover:bg-[#0a5c45] ${focusRing}`}
        >
          <Plus size={17} aria-hidden="true" />
          Add new stay
        </Link>
      </div>

      {/* Count */}
      <p className="mt-8 text-sm text-[#064734]/70">
        {count} {count === 1 ? "stay" : "stays"}
      </p>

      {/* List */}
      {count === 0 ? (
        <div className="mt-3 flex flex-col items-center rounded-2xl border border-[#064734]/10 bg-white px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E0FFC2]">
            <Hotel size={22} aria-hidden="true" />
          </span>
          <h2 className={`${display} mt-4 text-lg font-medium`}>
            No stays found
          </h2>
          <p className="mt-1 max-w-sm text-sm text-[#064734]/70">
            Add your first resort, tent or homestay and it will appear here.
          </p>
          <Link
            href="/admin/listings/new"
            className={`${display} mt-6 inline-flex items-center gap-2 rounded-full bg-[#064734] px-5 py-2.5 text-sm font-semibold text-[#E0FFC2] transition hover:bg-[#0a5c45] ${focusRing}`}
          >
            <Plus size={16} aria-hidden="true" />
            Add new stay
          </Link>
        </div>
      ) : (
        <ul className="mt-3 grid gap-4">
          {stays.map((stay) => {
            const id = String(stay._id);
            const image = thumbnail(stay);

            return (
              <li key={id}>
                <article className="flex flex-col gap-4 rounded-2xl border border-[#064734]/10 bg-white p-4 transition duration-300 hover:border-[#064734]/25 hover:shadow-lg hover:shadow-[#064734]/10 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#E0FFC2]/60">
                      {image ? (
                        <img
                          src={image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Hotel size={22} aria-hidden="true" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h2
                        className={`${display} truncate font-medium tracking-tight`}
                      >
                        {stay.title}
                      </h2>

                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#064734]/70">
                        {stay.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={13} aria-hidden="true" />
                            {stay.location}
                          </span>
                        )}
                        <span>{formatPrice(stay)}</span>
                        {stay.isActive === false && (
                          <span className="rounded-full border border-[#064734]/20 px-2.5 py-0.5 text-xs">
                            Inactive
                          </span>
                        )}
                      </p>

                      <p className="mt-1.5 truncate text-xs text-[#064734]/50">
                        Slug: {stay.slug}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/listing/${stay.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`${display} inline-flex items-center gap-2 rounded-full border border-[#064734]/25 px-4 py-2 text-sm font-medium transition hover:border-[#064734] hover:bg-[#E0FFC2]/50 ${focusRing}`}
                    >
                      <Eye size={15} aria-hidden="true" />
                      View
                      <span className="sr-only">
                        {" "}
                        {stay.title} (opens in a new tab)
                      </span>
                    </Link>

                    <Link
                      href={`/admin/listings/edit/${id}`}
                      className={`${display} inline-flex items-center gap-2 rounded-full bg-[#064734] px-4 py-2 text-sm font-semibold text-[#E0FFC2] transition hover:bg-[#0a5c45] ${focusRing}`}
                    >
                      <Pencil size={14} aria-hidden="true" />
                      Edit
                      <span className="sr-only"> {stay.title}</span>
                    </Link>

                    <DeleteListingButton
                      listingId={id}
                      title={stay.title}
                    />
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      <Link
        href="/admin"
        className={`mt-8 inline-flex items-center gap-2 rounded-sm text-sm font-medium transition-colors hover:text-[#0a5c45] ${focusRing}`}
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Back to dashboard
      </Link>
    </div>
  );
}