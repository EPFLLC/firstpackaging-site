import type { Metadata } from "next";
import { Bebas_Neue, Almarai } from "next/font/google";
import data from "@/data.json";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas",
});

const almarai = Almarai({
  weight: ["300", "400", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-almarai",
});

const fontVariables = `${bebasNeue.variable} ${almarai.variable}`;

const { site, meta, faq } = data;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: meta.title,
  description: meta.description,
  keywords: meta.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  icons: {
    icon: [{ url: site.logomark, type: "image/svg+xml" }],
    shortcut: site.logomark,
    apple: site.logomark,
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: meta.openGraph.title,
    description: meta.openGraph.description,
    images: [
      {
        url: `${site.url}${meta.openGraph.image.url}`,
        width: meta.openGraph.image.width,
        height: meta.openGraph.image.height,
        alt: meta.openGraph.image.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.twitter.title,
    description: meta.twitter.description,
    images: [`${site.url}${meta.openGraph.image.url}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/* FAQPage markup is derived from the same faq.items the page renders. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}${site.logo}`,
      },
      description: meta.description,
      email: site.email,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Falaj al Ouhi",
        addressLocality: "Sohar",
        addressRegion: "Sultanate of Oman",
        postalCode: "311",
        addressCountry: "OM",
      },
      areaServed: site.operations.map(op => op.full),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#localbusiness`,
      name: site.name,
      url: site.url,
      image: `${site.url}${meta.openGraph.image.url}`,
      email: site.email,
      telephone: site.phone,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Falaj al Ouhi",
        addressLocality: "Sohar",
        addressRegion: "Sultanate of Oman",
        postalCode: "311",
        addressCountry: "OM",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 24.3417,
        longitude: 56.7147,
      },
      areaServed: site.operations.map(op => op.full),
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Sunday"],
        opens: "08:00",
        closes: "17:00",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faq.items.map(item => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <SmoothScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <meta name="theme-color" content="#0a1f2d" />
        <meta name="format-detection" content="telephone=no" />
        {children}
      </body>
    </html>
  );
}
