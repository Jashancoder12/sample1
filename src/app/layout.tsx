import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/common/ScrollProgress";
import BackToTop from "@/components/common/BackToTop";
import FloatingParticles from "@/components/common/FloatingParticles";
import CartDrawer from "@/components/layout/CartDrawer";
import SearchOverlay from "@/components/layout/SearchOverlay";
import AIAssistant from "@/components/common/AIAssistant";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GlowAura Cosmetics — Beauty That Speaks Before You Do",
    template: "%s | GlowAura Cosmetics",
  },
  description:
    "Discover premium cosmetics crafted to celebrate your individuality with timeless elegance. Luxury lipsticks, foundations, skincare, and more from GlowAura.",
  keywords: [
    "luxury cosmetics",
    "premium makeup",
    "beauty",
    "lipstick",
    "foundation",
    "skincare",
    "GlowAura",
  ],
  openGraph: {
    title: "GlowAura Cosmetics — Beauty That Speaks Before You Do",
    description:
      "Discover premium cosmetics crafted to celebrate your individuality with timeless elegance.",
    type: "website",
    locale: "en_US",
    siteName: "GlowAura Cosmetics",
  },
  twitter: {
    card: "summary_large_image",
    title: "GlowAura Cosmetics",
    description:
      "Discover premium cosmetics crafted to celebrate your individuality with timeless elegance.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground font-body antialiased overflow-x-hidden">
        <Providers>
          <ScrollProgress />
          <Navbar />
          <SearchOverlay />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
          <FloatingParticles />
          <AIAssistant />
        </Providers>
      </body>
    </html>
  );
}
