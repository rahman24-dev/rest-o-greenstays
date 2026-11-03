
import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Stay", "Room", "Activity"],
    },

    location: {
      type: String,
      default: "Munnar, Kerala",
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      default: null,
      min: 0,
    },

    priceUnit: {
      type: String,
      default: "/night",
    },

    images: {
      type: [String],
      default: [],
    },

    capacity: {
      type: String,
      default: "",
    },

    duration: {
      type: String,
      default: "",
    },

    highlights: {
      type: [String],
      default: [],
    },

    amenities: {
      type: [String],
      default: [],
    },

    featured: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Listing =
  mongoose.models.Listing ||
  mongoose.model("Listing", listingSchema);

export default Listing;
