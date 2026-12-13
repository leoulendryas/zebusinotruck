import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";

/**
 * Type pairing
 * - Archivo (variable, with its width axis): built for signage and engineering
 *   documents. We stretch it wide for headlines so they feel like the badge on
 *   a heavy truck, and keep it at normal width when it needs to be compact.
 * - Instrument Sans: a calm, precise text face that stays readable at small
 *   sizes on phones and on bright workshop screens.
 */
const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--nf-display",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--nf-body",
});

export const viewport: Viewport = {
  themeColor: "#f3f4f6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Zebu Trading | Genuine Sinotruk & HOWO truck spare parts in Addis Ababa",
    template: "%s | Zebu Trading",
  },
  description:
    "Zebu Trading PLC is an importer and wholesale supplier of genuine Sinotruk and HOWO heavy-duty truck spare parts, with a 900 m² warehouse in Addis Ababa, Ethiopia.",
  keywords: [
    "Sinotruk spare parts",
    "HOWO spare parts",
    "truck spare parts Addis Ababa",
    "heavy-duty truck parts Ethiopia",
    "Zebu Trading",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Zebu Trading | Genuine Sinotruk & HOWO truck spare parts",
    description:
      "Genuine, reliable and cost-effective heavy-duty truck parts, in stock in Addis Ababa.",
    locale: "en_ET",
    url: site.url,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  name: site.name,
  url: site.url,
  telephone: "+251923492233",
  foundingDate: "2021",
  description:
    "Importer and wholesale supplier of Sinotruk and HOWO heavy-duty truck spare parts.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Gofa Gebreal, in front of Wegagen Bank",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  areaServed: ["Ethiopia", "East Africa"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
