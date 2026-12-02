import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "UK Immigration Consultant Bristol & Birmingham | Visa Direct Immigration",
  description:
    "Trusted UK immigration consultants in Bristol & Birmingham offering expert legal guidance for work, spouse, family, student, and business immigration visas.",
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_GB",
  },
  verification: {
    google: [
      "Kmcq0asGYlhGVtL6D1ZlHUGSB4kKhJmiqWl-w_F6omg",
      "rqZdIajXcbhdXmwm9qSTdiLwb8lPBm2ehNSjsV7aIBo",
    ],
  },
  keywords: [
    "UK immigration consultant",
    "Immigration lawyer Bristol",
    "Visa consultant Birmingham",
    "Skilled worker visa",
    "Spouse visa UK",
    "Sponsor license UK",
    "British citizenship",
  ],
  icons: {
    icon: [
      {
        url: "/favicon.ico?v=2",
        sizes: "any",
      },
      {
        url: "/favicon.png?v=2",
        sizes: "64x64",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png?v=2",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full antialiased scroll-smooth ${plusJakartaSans.variable}`}>
      <body className="min-h-full flex flex-col bg-white text-slate-800 font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
