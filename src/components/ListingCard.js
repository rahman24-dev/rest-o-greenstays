import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";

const WHATSAPP_PHONE = "916282097595";

const display = "font-[family-name:var(--font-fraunces)]";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2";

export default function ListingCard({ item }) {
  const message = `Hi! I'm interested in ${item.title} in ${item.location}. Please share more details and availability.`;

  const whatsappLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    message,
  )}`;

  const image = item.image || item.images?.[0];

  const price =
    typeof item.price === "number"
      ? item.price.toLocaleString("en-IN")
      : item.price;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#064734]/10 bg-white shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-[#064734]/10 motion-reduce:transform-none motion-reduce:transition-none">
      {/* Image */}
      <div className="relative aspect-4/3 overflow-hidden bg-[#E0FFC2]/50">
        {image ? (
          <img
            src={image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-[#064734]/60">
            No image available
          </div>
        )}

        {/* Soft fade so the badge stays readable on bright photos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-[#064734]/30 to-transparent"
        />

        {item.featured && (
          <span
            className={`${display} absolute left-3 top-3 rounded-full bg-[#064734] px-3 py-1 text-xs font-medium text-[#E0FFC2]`}
          >
            Featured
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs text-[#064734]/70">
          {item.category && (
            <span className="rounded-full bg-[#E0FFC2] px-2.5 py-0.5 font-medium text-[#064734]">
              {item.category}
            </span>
          )}
          {item.location && (
            <span className="inline-flex items-center gap-1 pl-1">
              <MapPin size={13} aria-hidden="true" />
              {item.location}
            </span>
          )}
        </div>

        <h3
          className={`${display} mt-3 text-lg font-medium leading-snug tracking-tight text-[#064734]`}
        >
          {item.title}
        </h3>

        <p className="mb-5 mt-1.5 line-clamp-2 text-sm leading-6 text-[#064734]/70">
          {item.description}
        </p>

        {/* Price */}
        <div className="mt-auto flex items-baseline justify-between border-t border-[#064734]/10 pt-4">
          <span className="text-xs text-[#064734]/60">Starting from</span>
          <p className={`${display} text-lg font-semibold text-[#064734]`}>
            ₹{price}
            <span className="ml-1 text-xs font-normal text-[#064734]/60">
              {item.priceUnit || "/ person"}
            </span>
          </p>
        </div>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link
            href={item.slug ? `/listing/${item.slug}` : item.href || "/stays"}
            className={`${display} group/btn inline-flex items-center justify-center gap-1.5 rounded-full bg-[#064734] px-4 py-2.5 text-sm font-medium text-[#E0FFC2] transition hover:bg-[#0a5c45] ${focusRing}`}
          >
            Explore
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover/btn:translate-x-0.5 motion-reduce:transform-none"
            />
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`${display} inline-flex items-center justify-center gap-1.5 rounded-full border border-[#064734]/30 px-4 py-2.5 text-sm font-medium text-[#064734] transition hover:border-[#064734] hover:bg-[#E0FFC2]/60 ${focusRing}`}
          >
            <MessageCircle size={15} aria-hidden="true" />
            Enquire
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}