import { connection } from "next/server";
import {
  ArrowDown,
  ArrowUpRight,
  BedDouble,
  Compass,
  MapPin,
  Mountain,
  Phone,
  Route,
  Sprout,
  Sunrise,
} from "lucide-react";
import getListings from "@/lib/getListings";
import ListingCard from "@/components/ListingCard";
import PackagePDF from "@/components/PackagePDF";
import Reveal from "@/components/Reveal";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Rest-O-Green Munnar",
  description:
    "Scenic nature stay and resort in Munnar, Kerala offering comfortable rooms, activities, and instant WhatsApp booking.",
  url: "https://restogreenstays.com",
  telephone: "+916282097595", // Client's real phone number
  address: {
    "@type": "PostalAddress",
    streetAddress: "Your Street / Area in Munnar",
    addressLocality: "Munnar",
    addressRegion: "Kerala",
    postalCode: "685612",
    addressCountry: "IN",
  },
  priceRange: "₹1999",
};

export const instant = false;

const WHATSAPP_PHONE = "916282097595";

const display = "font-[family-name:var(--font-fraunces)]";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#E0FFC2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#064734]";

const h2 = `${display} text-[1.75rem] font-medium leading-tight tracking-tight sm:text-3xl lg:text-[2.5rem]`;

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function WhatsAppIcon({ size = 22 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9" />
      <path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

const highlights = [
  { icon: BedDouble, label: "Scenic stays", note: "Hillside rooms and cottages" },
  { icon: Sunrise, label: "Sunrise safaris", note: "Jeep rides at first light" },
  { icon: Compass, label: "Custom trips", note: "Planned around you" },
];

const steps = [
  {
    number: "01",
    title: "Tell us what you love",
    text: "Share your dates, your group and the kind of Munnar you imagine.",
  },
  {
    number: "02",
    title: "We plan your escape",
    text: "Stays, safaris and sightseeing, matched to the way you travel.",
  },
  {
    number: "03",
    title: "Enjoy the mountains",
    text: "Arrive, unwind and let the misty hills do the rest.",
  },
];

const guidePoints = [
  { icon: MapPin, title: "Scenic stops", text: "Viewpoints worth pulling over for." },
  { icon: Mountain, title: "Mountain experiences", text: "Things to do beyond the tea gardens." },
  { icon: Compass, title: "Places worth exploring", text: "Local favourites along the route." },
];

export default async function Home() {
  await connection();

  const stays = await getListings("Stay");
  const rooms = await getListings("Room");
  const activities = await getListings("Activity");

  const exploreListings = [
    ...stays.slice(0, 1),
    ...rooms.slice(0, 1),
    ...activities.slice(0, 1),
  ];

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
    <main className="min-h-screen overflow-x-clip bg-white text-[#064734]">
      {/* Hero */}
      <section
        className="relative flex min-h-144 flex-col bg-cover bg-center md:min-h-176"
        style={{
          backgroundImage:
            "linear-gradient(0deg, rgba(6,71,52,0.8) 0%, rgba(6,71,52,0) 45%), linear-gradient(90deg, rgba(6,71,52,0.9) 0%, rgba(6,71,52,0.6) 55%, rgba(6,71,52,0.3) 100%), url('https://ik.imagekit.io/tae7lprpz/Personal%20Portfolio/HeroSection.jpg')",
        }}
      >
        <div className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-20 sm:px-8 lg:pt-24">
            <div className="max-w-3xl text-[#E0FFC2]">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E0FFC2]/30 bg-[#064734]/40 px-3.5 py-1.5 text-sm backdrop-blur-sm">
                  <MapPin size={15} aria-hidden="true" />
                  Munnar, Kerala
                </span>
              </Reveal>

              <Reveal delay={100}>
                <h1
                  className={`${display} mt-6 text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[4.25rem]`}
                >
                  Find your escape in the mountains.
                </h1>
              </Reveal>

              <Reveal delay={200}>
                <p className="mt-5 max-w-xl text-base leading-7 text-[#E0FFC2]/85 sm:text-[1.05rem] sm:leading-8">
                  Misty mornings, mountain stays and unforgettable safaris. Your
                  next Munnar adventure starts here.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#explore-listings"
                    className={`${display} group inline-flex items-center gap-2 rounded-full bg-[#E0FFC2] px-6 py-3 text-[0.95rem] font-semibold text-[#064734] transition hover:bg-white ${focusRing}`}
                  >
                    Explore experiences
                    <ArrowDown
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transform-none"
                    />
                  </a>

                  <a
                    href={whatsappLink("Hi! Please help me plan my Munnar trip.")}
                    target="_blank"
                    rel="noreferrer"
                    className={`${display} group inline-flex items-center gap-2 rounded-full border border-[#E0FFC2]/60 px-6 py-3 text-[0.95rem] font-semibold text-[#E0FFC2] transition hover:bg-[#E0FFC2]/10 ${focusRing}`}
                  >
                    Enquire on WhatsApp
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                    />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Highlights strip */}
        <div className="mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8">
          <Reveal delay={450}>
            <ul className="grid max-w-3xl grid-cols-3 gap-2 sm:gap-3">
              {highlights.map(({ icon: Icon, label, note }) => (
                <li
                  key={label}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-[#E0FFC2]/20 bg-[#064734]/45 p-3 text-center text-[#E0FFC2] backdrop-blur-md sm:flex-row sm:items-center sm:gap-3 sm:p-4 sm:text-left"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E0FFC2]/15">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={`${display} block text-xs font-medium sm:text-sm`}>
                      {label}
                    </span>
                    <span className="hidden text-xs text-[#E0FFC2]/70 sm:block">
                      {note}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-80 w-80 rounded-full bg-[#E0FFC2]/70 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-8 md:grid-cols-2 md:items-end md:gap-16">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E0FFC2] px-3.5 py-1.5 text-sm font-medium">
                <Sprout size={15} aria-hidden="true" />
                Your journey, your way
              </span>
              <h2 className={`${h2} mt-5 max-w-xl`}>
                More than a getaway. A mountain memory.
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <p className="max-w-xl leading-7 text-[#064734]/80 sm:text-[1.05rem] sm:leading-8 md:justify-self-end">
                From peaceful hillside cottages to adventurous jeep rides,
                discover experiences that make every moment in Munnar special.
                Tell us what you love, and we will help plan your escape.
              </p>
            </Reveal>
          </div>

          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.number}>
                <Reveal delay={index * 120} className="h-full">
                  <div className="group h-full rounded-2xl bg-[#E0FFC2]/45 p-7 transition duration-300 hover:-translate-y-1 hover:bg-[#064734] hover:shadow-xl hover:shadow-[#064734]/15 motion-reduce:transform-none">
                    <span
                      className={`${display} flex h-11 w-11 items-center justify-center rounded-full bg-[#064734] text-base font-medium text-[#E0FFC2] transition-colors duration-300 group-hover:bg-[#E0FFC2] group-hover:text-[#064734]`}
                    >
                      {step.number}
                    </span>
                    <h3
                      className={`${display} mt-5 text-lg font-medium text-[#064734] transition-colors duration-300 group-hover:text-[#E0FFC2]`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-7 text-[#064734]/70 transition-colors duration-300 group-hover:text-[#E0FFC2]/80">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Featured listings */}
      <section id="explore-listings" className="scroll-mt-16 bg-[#E0FFC2]/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <Reveal className="mb-12 max-w-2xl">
            <h2 className={h2}>Find your perfect stay</h2>
            <p className="mt-4 leading-7 text-[#064734]/80 sm:text-[1.05rem] sm:leading-8">
              Discover places to relax, explore and enjoy the mountains.
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {exploreListings.map((item, index) => (
              <Reveal key={item._id} delay={index * 120} className="h-full">
                <ListingCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Free guide */}
      <section className="relative overflow-hidden bg-[#064734] text-[#E0FFC2]">
        {/* Decorative background */}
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full sm:h-40"
        >
          <path
            d="M0 160V100L140 60l130 50 140-70 160 90 130-60 150 50 170-70 140 60 120-30L1440 100V160Z"
            fill="#E0FFC2"
            fillOpacity="0.06"
          />
          <path
            d="M0 160V120l160-40 150 40 170-60 150 50 140-30 170 50 160-40 180 30 160-20V160Z"
            fill="#E0FFC2"
            fillOpacity="0.1"
          />
        </svg>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-32 pt-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-36 lg:pt-24">
          <Reveal direction="left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E0FFC2]/30 px-3.5 py-1.5 text-sm">
              <Route size={15} aria-hidden="true" />
              Free 2-day itinerary
            </span>
            <h2 className={`${h2} mt-5 max-w-lg`}>
              Planning a Munnar road trip?
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-[#E0FFC2]/80 sm:text-[1.05rem] sm:leading-8">
              Get our free 2-day Munnar road trip guide and discover scenic
              stops, mountain experiences and places worth exploring.
            </p>
            <a
              href={whatsappLink(
                "Hi! I would like to receive the free 2-Day Munnar Road Trip Guide.",
              )}
              target="_blank"
              rel="noreferrer"
              className={`${display} group mt-7 inline-flex items-center gap-2 rounded-full bg-[#E0FFC2] px-6 py-3 text-[0.95rem] font-semibold text-[#064734] transition hover:bg-white ${focusRing}`}
            >
              Get the free guide
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </a>
          </Reveal>

          <Reveal direction="right" delay={150}>
            <div className="rounded-3xl border border-[#E0FFC2]/20 bg-[#E0FFC2]/10 p-6 backdrop-blur-sm sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className={`${display} text-lg font-medium`}>
                  2-day Munnar road trip
                </p>
                <span className="rounded-full bg-[#E0FFC2] px-3 py-1 text-xs font-semibold text-[#064734]">
                  Free
                </span>
              </div>

              <ul className="relative mt-7 space-y-6 before:absolute before:bottom-2 before:left-5 before:top-2 before:w-px before:bg-[#E0FFC2]/25 before:content-['']">
                {guidePoints.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="relative flex gap-4">
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E0FFC2] text-[#064734]">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="pt-0.5">
                      <span className={`${display} block font-medium`}>
                        {title}
                      </span>
                      <span className="text-sm text-[#E0FFC2]/70">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <PackagePDF />
      </Reveal>

      {/* Mobile floating contact buttons */}
      <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 md:hidden">
        <a
          href="tel:+91XXXXXXXXXX"
          aria-label="Call us"
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#E0FFC2] bg-[#064734] text-[#E0FFC2] shadow-lg shadow-[#064734]/30 outline-none transition active:scale-95 focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2"
        >
          <Phone size={20} aria-hidden="true" />
        </a>

        <a
          href={whatsappLink("Hi! I would like to enquire about a Munnar trip.")}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp (opens in a new tab)"
          className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#064734] bg-[#E0FFC2] text-[#064734] shadow-lg shadow-[#064734]/30 outline-none transition active:scale-95 focus-visible:ring-2 focus-visible:ring-[#064734] focus-visible:ring-offset-2"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#E0FFC2] opacity-40 motion-reduce:hidden"
          />
          <WhatsAppIcon />
        </a>
      </div>
    </main>
    </>
  );
}