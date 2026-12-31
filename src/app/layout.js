import { Fraunces, Newsreader } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteChrome from "@/components/SiteChrome";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://restogreenstays.com"), // Replace with your live domain
  title: {
    default: "Rest-O-Green Munnar | Best Nature Stay & Resort in Munnar",
    template: "%s | Rest-O-Green Munnar", 
  },
  description:
    "Book a peaceful nature stay at Rest-O-Green in Munnar, Kerala. Enjoy scenic rooms, activities, bonfire, and easy WhatsApp booking near top Munnar attractions.",
  keywords: [
    "Rest-O-Green Munnar",
    "best resort in Munnar",
    "Munnar nature stay",
    "budget stay in Munnar",
    "family stay Munnar Kerala",
    "honeymoon stay in Munnar",
    "rooms in Munnar with view",
    "Munnar homestay booking",
    "Kerala hill station resort",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rest-O-Green Munnar | Scenic Nature Stay & Resort",
    description:
      "Escape to the hills at Rest-O-Green Munnar. Check out our rooms, stays, activities, and instant WhatsApp booking.",
    url: "https://restogreenstays.com",
    siteName: "Rest-O-Green Munnar",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rest-O-Green Munnar Nature Stay View",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rest-O-Green Munnar | Best Nature Stay in Munnar",
    description: "Book scenic rooms and activities at Rest-O-Green Munnar.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${newsreader.variable}`}>
      <body className="font-(family-name:--font-newsreader) antialiased">
        <SiteChrome>
          <Navbar />
        </SiteChrome>

        {children}

        <SiteChrome>
          <Footer />
        </SiteChrome>
      </body>
    </html>
  );
}