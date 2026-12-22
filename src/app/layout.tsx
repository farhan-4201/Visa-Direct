import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { getActiveOffices } from "@/lib/site-config";
import { getLocalBusinessSchemas, getOrganizationSchema } from "@/lib/schema";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const activeCities = getActiveOffices().map((o) => o.city);
const cityList =
  activeCities.length > 1
    ? `${activeCities.slice(0, -1).join(", ")} & ${activeCities[activeCities.length - 1]}`
    : activeCities[0] ?? "Ilford";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `UK Immigration Advisers in ${cityList} | Visa Direct Immigration`,
  description:
    "IAA-regulated UK immigration advisers (Reg No. 202200058) for work, spouse, family, student and sponsor licence applications. Book a consultation today.",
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
  const orgSchema = getOrganizationSchema();
  const localBusinessSchemas = getLocalBusinessSchemas();

  return (
    <html lang="en" className={`h-full antialiased scroll-smooth ${plusJakartaSans.variable}`}>
      <body className="min-h-full flex flex-col bg-white text-slate-800 font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {localBusinessSchemas.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
