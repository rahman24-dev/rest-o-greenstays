import { Check, Download } from "lucide-react";

const display = "font-[family-name:var(--font-fraunces)]";

const inside = [
  "Munnar's top attractions",
  "Suggested itineraries",
  "Useful travel tips",
];

export default function PackagePDF() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="group mx-auto grid max-w-7xl items-center gap-12 overflow-hidden rounded-3xl bg-[#E0FFC2] p-8 sm:p-12 md:grid-cols-[1.2fr_0.8fr] lg:p-16">
        {/* Text */}
        <div className="max-w-xl text-[#064734]">
          <h2
            className={`${display} text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]`}
          >
            Free Munnar travel guide
          </h2>

          <p className="mt-5 text-lg leading-8 text-[#064734]/80">
            Download our travel guide to discover Munnar&apos;s attractions,
            suggested itineraries and useful travel tips.
          </p>

          <ul className="mt-6 space-y-2.5">
            {inside.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#064734] text-[#E0FFC2]"
                >
                  <Check size={12} strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <a
            href="/munnar-travel-guide.pdf"
            download="Munnar-Travel-Guide.pdf"
            className={`${display} group/btn mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#064734] px-7 py-3.5 font-semibold text-[#E0FFC2] outline-none transition duration-300 hover:bg-[#0a5c45] hover:shadow-lg hover:shadow-[#064734]/25 focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-4 focus-visible:ring-offset-[#E0FFC2]`}
          >
            <Download
              size={19}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover/btn:translate-y-0.5 motion-reduce:transform-none"
            />
            Download free PDF
          </a>

          <p className="mt-4 text-sm text-[#064734]/70">
            Free download. No registration required.
          </p>
        </div>

        {/* Guide cover (decorative) */}
        <div aria-hidden="true" className="relative mx-auto w-56 sm:w-64">
          {/* Back page */}
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-xl bg-[#064734]/25 transition duration-500 group-hover:translate-x-4 group-hover:translate-y-4 group-hover:rotate-6 motion-reduce:transform-none motion-reduce:transition-none" />

          {/* Front cover */}
          <div className="relative aspect-3/4 -rotate-3 overflow-hidden rounded-xl bg-[#064734] p-6 shadow-2xl shadow-[#064734]/30 transition duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-0 motion-reduce:transform-none motion-reduce:transition-none">
            <p className={`${display} text-sm text-[#E0FFC2]/70`}>
              Rest-O-Green Stays
            </p>
            <p
              className={`${display} mt-3 text-4xl font-medium leading-none tracking-tight text-[#E0FFC2]`}
            >
              Munnar
            </p>
            <p className={`${display} mt-1 text-lg text-[#E0FFC2]/80`}>
              Travel guide
            </p>

            <svg
              viewBox="0 0 200 90"
              preserveAspectRatio="none"
              className="absolute inset-x-0 bottom-0 h-1/3 w-full"
            >
              <path
                d="M0 90V50L40 20l30 28 40-38 45 45 25-20 20 18v37z"
                fill="#E0FFC2"
                fillOpacity="0.18"
              />
              <path
                d="M0 90V68l35-22 35 24 45-30 50 34 35-16v32z"
                fill="#E0FFC2"
                fillOpacity="0.35"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}