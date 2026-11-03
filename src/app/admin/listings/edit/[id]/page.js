
import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import connectDB from "@/lib/mongodb";
import Listing from "@/models/Listing";
import EditListingForm from "@/components/admin/EditListingForm";

export const instant = false;

export default async function EditListingPage({ params }) {
  await connection();

  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/admin/login");
  }

  const { id } = await params;

  await connectDB();

  const listing = await Listing.findById(id).lean();

  if (!listing) {
    notFound();
  }

  const initialData = {
    id: listing._id.toString(),
    title: listing.title || "",
    category: listing.category || "Stay",
    location: listing.location || "",
    description: listing.description || "",
    price: String(listing.price ?? ""),
    priceUnit: listing.priceUnit || "per night",
    capacity: listing.capacity == null ? "" : String(listing.capacity),
    duration: listing.duration || "",
    highlights: Array.isArray(listing.highlights)
      ? listing.highlights.join(", ")
      : "",
    amenities: Array.isArray(listing.amenities)
      ? listing.amenities.join(", ")
      : "",
    featured: Boolean(listing.featured),
    isActive: listing.isActive !== false,
    images: Array.isArray(listing.images)
      ? listing.images.map((image) =>
          typeof image === "string" ? image : image?.url
        ).filter(Boolean)
      : [],
  };

  return (
    <main className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-bold text-slate-900">
        Edit Listing
      </h1>
      <p className="mt-2 text-slate-500">
        Update the listing details and save your changes.
      </p>

      <div className="mt-8">
        <EditListingForm initialData={initialData} />
      </div>
    </main>
  );
}
