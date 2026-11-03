"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, LogOut } from "lucide-react";

/*
  Save as: app/admin/LogoutButton.js
  Fonts: Fraunces (button label)
*/

const display = "font-[family-name:var(--font-fraunces)]";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleLogout() {
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      router.replace("/admin/login");
      router.refresh();
    } catch (err) {
      console.error(err);
      setError("Unable to log out. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-1.5 sm:items-end">
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        aria-busy={loading}
        className={`${display} inline-flex items-center gap-2 rounded-full border border-[#064734]/30 px-5 py-2.5 text-sm font-medium text-[#064734] outline-none transition hover:border-[#064734] hover:bg-[#E0FFC2]/50 focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60`}
      >
        {loading ? (
          <Loader2
            size={17}
            aria-hidden="true"
            className="animate-spin motion-reduce:animate-none"
          />
        ) : (
          <LogOut size={17} aria-hidden="true" />
        )}
        {loading ? "Logging out..." : "Log out"}
      </button>

      {error && (
        <p role="alert" className="text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}