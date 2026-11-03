
import connectDB from "@/lib/mongodb";
import Listing from "@/models/Listing";

export default async function getListings(category) {
  await connectDB();

  const listings = await Listing.find({
    category,
    isActive: true,
  })
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(listings));
}
