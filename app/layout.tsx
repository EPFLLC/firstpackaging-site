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
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: site.logomark, type: "image/svg+xml" }],
    shortcut: site.logomark,
    apple: site.logomark,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: meta.openGraph.title,
    description: meta.openGraph.description,
    images: [
      {
        url: meta.openGraph.image.url,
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
    images: [meta.openGraph.image.url],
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
      address: {
        "@type": "PostalAddress",
        addressRegion: site.address,
        addressCountry: "AE",
      },
      /* display codes in data.json expanded for search engines */
      areaServed: site.operations.map(code => {
        const fullNames: Record<string, string> = {
          KSA: "Saudi Arabia",
          UAE: "United Arab Emirates",
        };
        return fullNames[code] ?? code;
      }),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#organization` },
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
        {children}
      </body>
    </html>
  );
}
