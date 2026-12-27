import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { BucketProvider } from "@/context/BucketContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BucketSidebar from "@/components/BucketSidebar";
import NotificationToast from "@/components/NotificationToast";
import MobileBottomNav from "@/components/MobileBottomNav";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata = {
  title: "Sweetilo — Taste Home. Baked on Cloud9",
  description:
    "Pakistan’s premier micro-batch cloud bakehouse. Handcrafted Belgian Noir Ganache cakes, molten NYC cookies, saffron Tres Leches tubs, and vintage glass bottle milks.",
  keywords: [
    "Sweetilo",
    "Bakery Lahore",
    "Homemade cakes Lahore",
    "NYC cookies Lahore",
    "Tres Leches Lahore",
    "Gourmet bakery Pakistan",
  ],
  openGraph: {
    title: "Sweetilo — Taste Home. Baked on Cloud9",
    description:
      "Handcrafted luxury cakes, molten artisan cookies, and cold brew milks fresh across Lahore.",
    type: "website",
  },
};

export const viewport = { themeColor: "#FBF7F3" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={hanken.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <SmoothScrollProvider>
          <BucketProvider>
            <NotificationToast />
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
            <WhatsAppFAB />
            <MobileBottomNav />
            <BucketSidebar />
          </BucketProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
