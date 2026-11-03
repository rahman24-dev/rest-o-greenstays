"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ListingForm from "@/components/admin/ListingForm";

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

export default function EditListingForm({ initialData }) {
  const router = useRouter();

  const [form, setForm] = useState({
    ...initialData,
    price:
      initialData.price !== "" &&
      initialData.price != null &&
      Number.isFinite(Number(initialData.price))
        ? Number(initialData.price)
        : "",
    capacity:
      initialData.capacity !== "" &&
      initialData.capacity != null &&
      Number.isFinite(Number(initialData.capacity))
        ? Number(initialData.capacity)
        : "",
    images: undefined,
  });

  const [images, setImages] = useState(
    initialData.images.map((url) => ({ url })),
  );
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
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          capacity: form.capacity ? Number(form.capacity) : "",
          images,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update listing.");
      }

      setMessage("Listing updated successfully!");
      router.refresh();
      router.push("/admin/stays");
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 space-y-6 rounded-2xl border bg-white p-6 shadow-sm"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Listing title">
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className={inputClass}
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
          />
        </Field>

        <Field label="Duration (activities)">
          <input
            name="duration"
            value={form.duration}
            onChange={handleChange}
            className={inputClass}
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
        />
      </Field>

      <Field label="Amenities (separate with commas)">
        <input
          name="amenities"
          value={form.amenities}
          onChange={handleChange}
          className={inputClass}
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
      </div>

      <ListingForm images={images} setImages={setImages} />

      {message && (
        <p role="status" className="text-sm text-emerald-700">
          {message}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Update Listing"}
        </button>

        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
