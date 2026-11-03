"use client";

import { useState } from "react";
import { ImagePlus, X, LoaderCircle } from "lucide-react";

export default function ListingForm({ images, setImages }) {

  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleImageSelect(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";

    if (!files.length) return;

    if (images.length + files.length > 8) {
      setMessage("You can upload a maximum of 8 images.");
      return;
    }

    setUploading(true);
    setMessage("");

    try {
      const uploadedImages = [];

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Image upload failed.");
        }

        uploadedImages.push(data.image);
      }

      setImages((current) => [...current, ...uploadedImages]);
      setMessage("Images uploaded successfully.");
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setUploading(false);
    }
  }

  function removeImage(publicId) {
    setImages((current) =>
      current.filter((image) => image.publicId !== publicId),
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Listing images</h2>
        <p className="mt-1 text-sm text-slate-500">
          Upload up to 8 photos. JPG, PNG, WebP, or AVIF; maximum 5 MB each.
        </p>
      </div>

      <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-white p-6 text-center transition hover:border-emerald-500">
        {uploading ? (
          <LoaderCircle className="animate-spin text-emerald-700" size={28} />
        ) : (
          <ImagePlus className="text-emerald-700" size={28} />
        )}

        <span className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 font-medium text-white">
          <ImagePlus size={18} />
          {uploading ? "Uploading images..." : "Choose images"}
        </span>

        <span className="mt-1 text-sm text-slate-500">
          Select multiple photos at once
        </span>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          disabled={uploading}
          onChange={handleImageSelect}
          className="sr-only"
        />
      </label>

      {message && (
        <p role="status" className="text-sm text-slate-600">
          {message}
        </p>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {images.map((image, index) => (
            <div 
              key={image.publicId || image.url || index}
              className="relative overflow-hidden rounded-xl border"
            >
              <img
                src={image.url}
                alt="Uploaded listing"
                className="h-32 w-full object-cover"
              />

              <button
                type="button"
                onClick={() => removeImage(image.publicId)}
                aria-label="Remove image from this form"
                className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-slate-800 shadow hover:bg-red-50"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="text-sm text-slate-500">
        {images.length} of 8 images selected
      </p>
    </div>
  );
}
