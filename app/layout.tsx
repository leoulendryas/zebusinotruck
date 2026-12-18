import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Sans, Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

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

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--nf-ethiopic",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f4f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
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
  telephone: "+251920293414",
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

const themeInitScript = `try{var s=localStorage.getItem("zebu-theme");var d=s==="dark"||(s!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.style.colorScheme=d?"dark":"light";}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${ethiopic.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
            >
              Skip to content
            </a>
            {children}
          </LanguageProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
