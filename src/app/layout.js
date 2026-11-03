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
  title: "Rest-O-Green Stays | Stays, Rooms & Adventures",
  description:
    "Discover beautiful stays, mountain views, and unforgettable adventures in Munnar, Kerala.",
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