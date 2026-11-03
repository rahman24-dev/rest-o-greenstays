import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import connectDB from "@/lib/mongodb";
import Listing from "@/models/Listing";

export async function POST(request) {
  try {
    const authenticated = await isAdminAuthenticated();

    if (!authenticated) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in." },
        { status: 401 },
      );
    }

    const body = await request.json();

    const title = String(body.title || "").trim();
    const category = body.category;
    const location = String(body.location || "").trim();
    const description = String(body.description || "").trim();

    if (!title || !location || !description) {
      return NextResponse.json(
        { error: "Title, location, and description are required." },
        { status: 400 },
      );
    }

    if (!["Stay", "Room", "Activity"].includes(category)) {
      return NextResponse.json(
        { error: "Invalid listing category." },
        { status: 400 },
      );
    }

    const price = Number(body.price);

    if (!Number.isFinite(price) || price < 0) {
      return NextResponse.json(
        { error: "Please enter a valid price." },
        { status: 400 },
      );
    }

    const slug = title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!slug) {
      return NextResponse.json(
        { error: "Please enter a title that can form a URL." },
        { status: 400 },
      );
    }

    await connectDB();

    const existing = await Listing.findOne({ slug });

    if (existing) {
      return NextResponse.json(
        {
          error:
            "A listing with this title already exists. Choose another title.",
        },
        { status: 409 },
      );
    }

    const splitList = (value) =>
      Array.isArray(value)
        ? value.map((item) => String(item).trim()).filter(Boolean)
        : String(value || "")
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);

    const images = Array.isArray(body.images)
      ? body.images
          .filter(
            (image) =>
              image &&
              typeof image.url === "string" &&
              image.url.startsWith("https://res.cloudinary.com/"),
          )
          .slice(0, 8)
          .map((image) => image.url)
      : [];

    const listing = await Listing.create({
      title,
      slug,
      category,
      location,
      description,
      price,
      priceUnit: String(body.priceUnit || "per night"),
      images,
      capacity:
        body.capacity === "" || body.capacity == null
          ? undefined
          : Number(body.capacity),
      duration: String(body.duration || ""),
      highlights: splitList(body.highlights),
      amenities: splitList(body.amenities),
      featured: body.featured === true,
      isActive: body.isActive !== false,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Listing created successfully.",
        listing: {
          id: listing._id.toString(),
          title: listing.title,
          slug: listing.slug,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json(
        { error: "This listing slug already exists. Choose another title." },
        { status: 409 },
      );
    }

    console.error("Create listing error:", error);

    return NextResponse.json(
      { error: "Failed to create listing. Please check the server terminal." },
      { status: 500 },
    );
  }
}

export async function PATCH(request) {
  try {
    const authenticated = await isAdminAuthenticated();

    if (!authenticated) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in." },
        { status: 401 },
      );
    }

    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Listing ID is required." },
        { status: 400 },
      );
    }

    const title = String(body.title || "").trim();
    const category = body.category;
    const location = String(body.location || "").trim();
    const description = String(body.description || "").trim();
    const price = Number(body.price);

    if (!title || !location || !description) {
      return NextResponse.json(
        { error: "Title, location, and description are required." },
        { status: 400 },
      );
    }

    if (!["Stay", "Room", "Activity"].includes(category)) {
      return NextResponse.json(
        { error: "Invalid listing category." },
        { status: 400 },
      );
    }

    if (!Number.isFinite(price) || price < 0) {
      return NextResponse.json(
        { error: "Please enter a valid price." },
        { status: 400 },
      );
    }

    const slug = title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!slug) {
      return NextResponse.json(
        { error: "Please enter a valid title." },
        { status: 400 },
      );
    }

    const splitList = (value) =>
      Array.isArray(value)
        ? value.map((item) => String(item).trim()).filter(Boolean)
        : String(value || "")
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);

    const images = Array.isArray(body.images)
      ? body.images
          .map((image) => (typeof image === "string" ? image : image?.url))
          .filter(
            (url) =>
              typeof url === "string" &&
              url.startsWith("https://res.cloudinary.com/"),
          )
          .slice(0, 8)
      : [];

    await connectDB();

    const existing = await Listing.findById(id);

    if (!existing) {
      return NextResponse.json(
        { error: "Listing not found." },
        { status: 404 },
      );
    }

    const duplicate = await Listing.findOne({
      slug,
      _id: { $ne: existing._id },
    });

    if (duplicate) {
      return NextResponse.json(
        { error: "Another listing already uses this title." },
        { status: 409 },
      );
    }

    existing.title = title;
    existing.slug = slug;
    existing.category = category;
    existing.location = location;
    existing.description = description;
    existing.price = price;
    existing.priceUnit = String(body.priceUnit || "per night");
    existing.images = images;
    existing.capacity =
      body.capacity === "" || body.capacity == null
        ? undefined
        : Number(body.capacity);
    existing.duration = String(body.duration || "");
    existing.highlights = splitList(body.highlights);
    existing.amenities = splitList(body.amenities);
    existing.featured = body.featured === true;
    existing.isActive = body.isActive !== false;

    await existing.save();

    return NextResponse.json({
      success: true,
      message: "Listing updated successfully.",
      listing: {
        id: existing._id.toString(),
        title: existing.title,
        slug: existing.slug,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json(
        { error: "This listing slug already exists." },
        { status: 409 },
      );
    }

    console.error("Update listing error:", error);

    return NextResponse.json(
      { error: "Failed to update listing." },
      { status: 500 },
    );
  }
}


export async function DELETE(request) {
  try {
    const authenticated = await isAdminAuthenticated();

    if (!authenticated) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await request.json();

    if (!id) {
      return Response.json(
        { error: "Listing ID is required." },
        { status: 400 }
      );
    }

    await connectDB();

    const deletedListing = await Listing.findByIdAndDelete(id);

    if (!deletedListing) {
      return Response.json(
        { error: "Listing not found." },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Listing deleted successfully.",
    });
  } catch (error) {
    console.error("Delete listing error:", error);

    return Response.json(
      { error: "Failed to delete listing." },
      { status: 500 }
    );
  }
}
