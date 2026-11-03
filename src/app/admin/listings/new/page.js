"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ListingForm from "@/components/admin/ListingForm";

export default function NewListingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    category: "Stay",
    location: "",
    description: "",
    price: "",
    priceUnit: "per night",
    capacity: "",
    duration: "",
    highlights: "",
    amenities: "",
    featured: false,
    isActive: true,
  });
  const [images, setImages] = useState([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/listings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          capacity: form.capacity ? Number(form.capacity) : "",
          highlights: form.highlights,
          amenities: form.amenities,
          images,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to save listing.");
      }

      setMessage("Listing created successfully!");
      router.push("/admin");
      router.refresh();
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <button
        type="button"
        onClick={() => router.push("/admin")}
        className="mb-5 text-sm text-emerald-700 hover:underline"
      >
        ← Back to dashboard
      </button>

      <h1 className="text-3xl font-bold text-slate-900">Add New Listing</h1>
      <p className="mt-2 text-slate-500">
        Add a stay, room, villa, or activity to your Munnar tourism website.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6 rounded-2xl border bg-white p-6 shadow-sm"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Listing title">
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className={inputClass}
              placeholder="Mountain View Resort"
            />
          </Field>

          <Field label="Category">
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Stay">Stay</option>
              <option value="Room">Room / Villa</option>
              <option value="Activity">Activity</option>
            </select>
          </Field>

          <Field label="Location">
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              required
              className={inputClass}
              placeholder="Munnar, Kerala"
            />
          </Field>

          <Field label="Price (₹)">
            <input
              name="price"
              type="number"
              min="0"
              value={form.price}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </Field>

          <Field label="Price unit">
            <select
              name="priceUnit"
              value={form.priceUnit}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="per night">Per night</option>
              <option value="per person">Per person</option>
              <option value="per trip">Per trip</option>
              <option value="per hour">Per hour</option>
              <option value="contact for price">Contact for price</option>
            </select>
          </Field>

          <Field label="Guest capacity">
            <input
              name="capacity"
              type="number"
              min="1"
              value={form.capacity}
              onChange={handleChange}
              className={inputClass}
              placeholder="4"
            />
          </Field>

          <Field label="Duration (activities)">
            <input
              name="duration"
              value={form.duration}
              onChange={handleChange}
              className={inputClass}
              placeholder="e.g. 2 hours"
            />
          </Field>
        </div>

        <Field label="Description">
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={4}
            className={inputClass}
          />
        </Field>

        <Field label="Highlights (separate with commas)">
          <input
            name="highlights"
            value={form.highlights}
            onChange={handleChange}
            className={inputClass}
            placeholder="Mountain view, Campfire, Breakfast"
          />
        </Field>

        <Field label="Amenities (separate with commas)">
          <input
            name="amenities"
            value={form.amenities}
            onChange={handleChange}
            className={inputClass}
            placeholder="Wi-Fi, Parking, Hot water"
          />
        </Field>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={handleChange}
            />
            Featured listing
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
            />
            Active listing
          </label>
        </div>

        <div>
          <ListingForm images={images} setImages={setImages} />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
        >
          Save Listing
        </button>
      </form>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

function Field({ label, children }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}
