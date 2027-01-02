import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { BucketProvider } from "@/context/BucketContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DeferredOverlays from "@/components/DeferredOverlays";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cormorant", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://sweetilo.vercel.app"),
  title: { default: "Sweetilo — Happiness, Homemade", template: "%s | Sweetilo" },
  description: "A completely homemade bakery in Lahore. Discover our cakes, chicken bread, nuggets, fries, and brownies. Made with care, for moments worth sharing.",
  keywords: ["Sweetilo", "homemade bakery Lahore", "cakes", "chicken bread", "nuggets", "fries", "brownies"],
  openGraph: {
    title: "Sweetilo — Happiness, Homemade",
    description: "Cakes, chicken bread, nuggets, fries, and brownies. A little love from our home kitchen in Lahore.",
    type: "website", locale: "en_PK", siteName: "Sweetilo",
    images: [{ url: "/hero-lavender-cake.jpg", width: 1200, height: 896, alt: "Sweetilo celebration cake" }],
  },
  twitter: { card: "summary_large_image", title: "Sweetilo — Happiness, Homemade", description: "A completely homemade bakery in Lahore.", images: ["/hero-lavender-cake.jpg"] },
};

export const viewport = { themeColor: "#FBF7F3" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${hanken.variable} ${cormorant.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <BucketProvider>
          <Navbar />
          <main id="main-content" className="flex-grow" tabIndex={-1}>{children}</main>
          <Footer />
          <DeferredOverlays />
        </BucketProvider>
      </body>
    </html>
  );
}
