"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  User,
} from "lucide-react";
import Reveal from "@/components/Reveal";


const display = "font-[family-name:var(--font-fraunces)]";

const inputClass =
  "w-full rounded-xl border border-[#064734]/20 bg-white py-3 pl-11 text-[0.95rem] text-[#064734] outline-none transition placeholder:text-[#064734]/40 focus:border-[#064734] focus:ring-2 focus:ring-[#064734]/20";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen overflow-x-clip text-[#064734] lg:grid-cols-2">
      {/* Brand panel */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-[#064734] px-6 pb-24 pt-8 text-[#E0FFC2] sm:px-10 lg:px-14 lg:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#E0FFC2]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-[#E0FFC2]/10 blur-3xl"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full lg:h-44"
        >
          <path
            d="M0 160V100L140 60l130 50 140-70 160 90 130-60 150 50 170-70 140 60 120-30L1440 100V160Z"
            fill="#E0FFC2"
            fillOpacity="0.07"
          />
          <path
            d="M0 160V120l160-40 150 40 170-60 150 50 140-30 170 50 160-40 180 30 160-20V160Z"
            fill="#E0FFC2"
            fillOpacity="0.12"
          />
        </svg>

        <Link
          href="/"
          aria-label="Munnar Escape, home"
          className="relative block w-fit rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734]"
        >
          <Image
            src="/Rest-o-green stays-Photoroom.png"
            alt="Munnar Escape"
            width={180}
            height={48}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <div className="relative mt-10 max-w-md lg:mt-0">
          <h2
            className={`${display} text-2xl font-medium leading-tight tracking-tight sm:text-3xl lg:text-[2.5rem]`}
          >
            Manage your Munnar listings
          </h2>
          <p className="mt-4 hidden leading-7 text-[#E0FFC2]/80 sm:block sm:text-[1.05rem] sm:leading-8">
            Update stays, rooms and activities from one place, and keep your
            guests looking at the latest details.
          </p>
        </div>

        <p className="relative mt-8 hidden text-sm text-[#E0FFC2]/60 lg:block">
          &copy; 2026 Munnar Escape
        </p>
      </section>

      {/* Form */}
      <section className="flex items-center justify-center bg-[#F3FFE7] px-5 py-12 sm:px-8 lg:py-16">
        <div className="w-full max-w-md">
          <Reveal>
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-2 rounded-sm text-sm text-[#064734]/70 outline-none transition-colors hover:text-[#064734] focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-4"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to website
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <form
              onSubmit={handleSubmit}
              aria-busy={loading}
              className="space-y-5 rounded-3xl border border-[#064734]/10 bg-white p-7 shadow-xl shadow-[#064734]/10 sm:p-9"
            >
              <div>
                <h1
                  className={`${display} text-2xl font-medium tracking-tight sm:text-[1.75rem]`}
                >
                  Admin login
                </h1>
                <p className="mt-2 text-sm leading-6 text-[#064734]/70">
                  Sign in to manage your tourism listings.
                </p>
              </div>

              <div>
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-medium"
                >
                  Username
                </label>
                <div className="relative">
                  <User
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#064734]/50"
                  />
                  <input
                    id="username"
                    autoComplete="username"
                    required
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    className={`${inputClass} pr-4`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#064734]/50"
                  />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((show) => !show)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#064734]/60 outline-none transition hover:bg-[#E0FFC2]/60 hover:text-[#064734] focus-visible:ring-2 focus-visible:ring-[#064734]"
                  >
                    {showPassword ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  <AlertCircle
                    size={17}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`${display} flex w-full items-center justify-center gap-2 rounded-full bg-[#064734] px-6 py-3.5 font-semibold text-[#E0FFC2] outline-none transition hover:bg-[#0a5c45] focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-4 disabled:cursor-not-allowed disabled:opacity-70`}
              >
                {loading && (
                  <Loader2
                    size={18}
                    aria-hidden="true"
                    className="animate-spin motion-reduce:animate-none"
                  />
                )}
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  );
}