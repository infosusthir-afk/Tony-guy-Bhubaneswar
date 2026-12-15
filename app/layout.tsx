import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatAssistant from "@/components/layout/ChatAssistant";
import { salon } from "@/lib/salon";
import { images } from "@/lib/images";

// Self-hosted (no runtime request to Google): Archivo variable + Cormorant Garamond.
const archivo = localFont({
  src: "./fonts/archivo-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
});

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const title = "TONI&GUY Salon Bhubaneswar | Best Salon in Infocity";
const description =
  "TONI&GUY Salon at Infocity, Patia, Bhubaneswar — professional hair styling, colour, treatments and personalised hairdressing. Book your appointment today.";

export const metadata: Metadata = {
  metadataBase: new URL(salon.url),
  title: {
    default: title,
    template: `%s | ${salon.name} Bhubaneswar`,
  },
  description,
  keywords: [...salon.keywords],
  applicationName: salon.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: salon.url,
    siteName: salon.fullName,
    title,
    description,
    locale: "en_IN",
    images: [{ url: images.hero.src, width: 1200, height: 630, alt: images.hero.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [images.hero.src],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "@id": `${salon.url}/#salon`,
  name: salon.fullName,
  url: salon.url,
  telephone: salon.phone.e164,
  image: images.hero.src,
  description: salon.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: salon.address.street,
    addressLocality: salon.address.locality,
    addressRegion: salon.address.region,
    postalCode: salon.address.postalCode,
    addressCountry: salon.address.country,
  },
  hasMap: salon.mapsUrl,
  // Opening hours are only published once the owner confirms them (lib/salon.ts).
  ...(salon.hours.confirmed ? { openingHours: salon.hours.schema } : {}),
  sameAs: salon.social.flatMap((s) => (s.href ? [s.href] : [])),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${cormorant.variable}`}
    >
      <head>
        {/* Without JS nothing can reveal the animated elements, so show them. */}
        <noscript>
          <style>{`
            [data-reveal], [data-stagger] > *, [data-hero-fade] { opacity: 1 !important; visibility: visible !important; }
            [data-clip] { clip-path: none !important; }
            [data-hero-line] { transform: none !important; }
            [data-intro-curtain] { display: none !important; }
          `}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-100 bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatAssistant />
      </body>
    </html>
  );
}
