import { connection } from "next/server";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Compass, Hotel } from "lucide-react";
import connectDB from "@/lib/mongodb";
import Listing from "@/models/Listing";

/*
  Save as: app/admin/ListingCounts.js
  Fonts: Fraunces (numbers, titles), Newsreader (body)
*/

const display = "font-[family-name:var(--font-fraunces)]";

export default async function ListingCounts() {
  await connection();
  await connectDB();

  const [stays, rooms, activities] = await Promise.all([
    Listing.countDocuments({ category: "Stay", isActive: true }),
    Listing.countDocuments({ category: "Room", isActive: true }),
    Listing.countDocuments({ category: "Activity", isActive: true }),
  ]);

  const counts = [
    { title: "Stays", count: stays, href: "/admin/stays", icon: Hotel },
    {
      title: "Rooms & villas",
      count: rooms,
      href: "/admin/rooms",
      icon: BedDouble,
    },
    {
      title: "Activities",
      count: activities,
      href: "/admin/activities",
      icon: Compass,
    },
  ];

  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {counts.map(({ title, count, href, icon: Icon }) => (
        <li key={title}>
          <Link
            href={href}
            className="group block h-full rounded-2xl border border-[#064734]/10 bg-white p-6 text-[#064734] outline-none transition duration-300 hover:-translate-y-0.5 hover:border-[#064734]/30 hover:shadow-lg hover:shadow-[#064734]/10 focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2 motion-reduce:transform-none"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E0FFC2] transition-colors duration-300 group-hover:bg-[#064734] group-hover:text-[#E0FFC2]">
                <Icon size={19} aria-hidden="true" />
              </span>
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="text-[#064734]/40 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#064734] motion-reduce:transform-none"
              />
            </div>

            <p className="mt-5 text-sm text-[#064734]/70">{title}</p>
            <p
              className={`${display} mt-1 text-4xl font-semibold leading-none tracking-tight`}
            >
              {count}
            </p>
            <p className="mt-2 text-sm text-[#064734]/60">Active listings</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}