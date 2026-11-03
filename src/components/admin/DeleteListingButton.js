"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";

/*
  Save as: components/admin/DeleteListingButton.js
  Replaces the browser confirm() pop-up with an on-brand dialog.
  Red is kept on purpose: it marks a destructive action.
*/

const display = "font-[family-name:var(--font-fraunces)]";

export default function DeleteListingButton({ listingId, title }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const cancelRef = useRef(null);
  const triggerRef = useRef(null);
  const titleId = useId();
  const descId = useId();

  function close() {
    setOpen(false);
    setError("");
    triggerRef.current?.focus();
  }

  // Focus the safe option when the dialog opens, and close on Escape
  useEffect(() => {
    if (!open) return;

    cancelRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape" && !deleting) {
        setOpen(false);
        setError("");
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, deleting]);

  async function handleDelete() {
    setDeleting(true);
    setError("");

    try {
      const response = await fetch("/api/admin/listings", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: listingId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete listing.");
      }

      setOpen(false);
      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={`${display} inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-700 outline-none transition hover:border-red-300 hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2`}
      >
        <Trash2 size={14} aria-hidden="true" />
        Delete
        <span className="sr-only"> {title}</span>
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-70 flex items-center justify-center p-4">
            <div
              aria-hidden="true"
              onClick={() => !deleting && close()}
              className="absolute inset-0 bg-[#064734]/60 backdrop-blur-sm"
            />

            <div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descId}
              className="relative w-full max-w-md rounded-3xl bg-white p-6 text-[#064734] shadow-2xl sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                <AlertTriangle size={22} aria-hidden="true" />
              </span>

              <h2
                id={titleId}
                className={`${display} mt-5 text-xl font-medium tracking-tight`}
              >
                Delete this listing?
              </h2>

              <p
                id={descId}
                className="mt-2 text-[0.95rem] leading-7 text-[#064734]/75"
              >
                You are about to delete{" "}
                <span className="font-semibold text-[#064734]">
                  &ldquo;{title}&rdquo;
                </span>
                . This action cannot be undone.
              </p>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  ref={cancelRef}
                  type="button"
                  onClick={close}
                  disabled={deleting}
                  className={`${display} rounded-full border border-[#064734]/25 px-5 py-2.5 text-sm font-medium outline-none transition hover:border-[#064734] hover:bg-[#E0FFC2]/50 focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  aria-busy={deleting}
                  className={`${display} inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white outline-none transition hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  {deleting ? (
                    <Loader2
                      size={16}
                      aria-hidden="true"
                      className="animate-spin motion-reduce:animate-none"
                    />
                  ) : (
                    <Trash2 size={16} aria-hidden="true" />
                  )}
                  {deleting ? "Deleting..." : "Delete listing"}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}