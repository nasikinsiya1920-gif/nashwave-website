import type { Metadata, Viewport } from "next";
import { DM_Sans, Sora } from "next/font/google";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollFx from "@/components/ScrollFx";
import ScrollMotion from "@/components/ScrollMotion";
import "./globals.css";
import { FloatingChat } from "@/components/Chat";
import JsonLd from "@/components/JsonLd";
import { chat, mapsLink, services, site, starterPlans } from "@/lib/content";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  // Square icons (Google search results need a square favicon that is a multiple of 48px).
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: site.shareImage, alt: `${site.name} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.shareImage],
  },
};

/**
 * The business, for Google: name, logo, contact, location and the services with starting prices.
 * Every page carries it; the homepage and service pages add their own FAQ/service details.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon-512.png`,
      image: `${site.url}${site.shareImage}`,
      description: site.description,
      slogan: site.tagline,
      email: site.email,
      telephone: `+${chat.whatsapp}`,
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        postalCode: site.address.postalCode,
        addressRegion: site.region,
        addressCountry: site.countryCode,
      },
      hasMap: mapsLink,
      areaServed: site.areasServed.map((name) => ({ "@type": "City", name })),
      sameAs: Object.values(site.social).filter(Boolean),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: starterPlans.label,
        itemListElement: starterPlans.plans.map((plan) => ({
          "@type": "Offer",
          url: `${site.url}/services/${plan.slug}`,
          itemOffered: {
            "@type": "Service",
            name:
              services.find((s) => s.slug === plan.slug)?.title ?? plan.name,
          },
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: Number(plan.price.replace(/\D/g, "")),
            priceCurrency: "INR",
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#business` },
      inLanguage: "en-IN",
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#061B24",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${dmSans.variable} ${sora.variable}`}>
      <body>
        {site.gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <Analytics />
        <ScrollFx />
        <ScrollMotion />
        <Header />
        {children}
        <Footer />
        <FloatingChat />
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
