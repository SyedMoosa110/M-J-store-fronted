import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Noto_Nastaliq_Urdu,
  Caveat,
} from "next/font/google";
import "./globals.css";
import TopUtilityBar from "@/components/layout/TopUtilityBar";
import Navbar from "@/components/layout/Navbar";
import SearchModal from "@/components/layout/SearchModal";
import CartDrawer from "@/components/cart/CartDrawer";
import QuickViewModal from "@/components/product/QuickViewModal";
import Footer from "@/components/layout/Footer";
import ToastBanner from "@/components/ui/ToastBanner";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-urdu",
  display: "swap",
});

const caveatScript = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "M&J Store — Audio, Cameras & Workstations | Karachi & Nationwide COD",
  description:
    "Factory-sealed audio gear, cameras, laptops, phones, and home appliances dispatched from Karachi with 2–5 day nationwide Cash on Delivery and official warranty.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${jetbrainsMono.variable} ${notoUrdu.variable} ${caveatScript.variable}`}
    >
      <body className="font-sans antialiased bg-white text-[#171717] selection:bg-[#171717] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#171717] focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-semibold focus:text-white focus:shadow-floating"
        >
          Skip to main content
        </a>

        <TopUtilityBar />
        <Navbar />

        <SearchModal />
        <CartDrawer />
        <QuickViewModal />
        <ToastBanner />
        <WhatsAppFloat />

        <main id="main-content" tabIndex={-1} className="min-h-screen outline-none">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
