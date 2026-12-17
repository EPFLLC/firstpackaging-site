import type { Metadata } from "next";
import { Bebas_Neue, Almarai } from "next/font/google";
import "./globals.css";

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

const siteUrl = "https://firstpackagingoman.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "First Packaging | Industrial & Flexible Packaging Solutions",
    template: "%s | First Packaging",
  },
  description:
    "First Packaging provides flexible packaging, labels & stickers, aluminium foil lids, and custom sustainable packaging solutions for businesses across food, beverage, healthcare, and industrial sectors.",
  keywords: [
    "First Packaging",
    "First Packaging Oman",
    "industrial packaging",
    "flexible packaging",
    "custom packaging",
    "labels and stickers",
    "aluminium foil lids",
    "sustainable packaging",
    "packaging solutions Oman",
  ],
  authors: [{ name: "First Packaging" }],
  creator: "First Packaging",
  publisher: "First Packaging",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/logomark.svg", type: "image/svg+xml" }],
    shortcut: "/logomark.svg",
    apple: "/logomark.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "First Packaging",
    title: "First Packaging | Industrial & Flexible Packaging Solutions",
    description:
      "Innovative and reliable flexible packaging, labels, aluminium foil lids, and custom sustainable packaging solutions across industries.",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
        alt: "First Packaging Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "First Packaging | Industrial & Flexible Packaging Solutions",
    description:
      "Innovative and reliable flexible packaging, labels, aluminium foil lids, and custom sustainable packaging solutions.",
    images: ["/logo.svg"],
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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "First Packaging",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.svg`,
      },
      description:
        "First Packaging provides flexible packaging solutions, labels & stickers, aluminium foil lids, and custom sustainable packaging for businesses across industries.",
      email: "info@firstpackaging.com",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Abu Dhabi",
        addressCountry: "AE",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "First Packaging",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What packaging solutions does First Packaging provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "First Packaging provides flexible packaging, labels and stickers, aluminium foil lids, custom packaging, and sustainable packaging options for businesses across food, beverage, healthcare, and industrial sectors.",
          },
        },
        {
          "@type": "Question",
          name: "Does First Packaging offer custom and sustainable packaging?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. First Packaging designs and manufactures custom packaging tailored to product specifications, including eco-friendly and sustainable material options.",
          },
        },
        {
          "@type": "Question",
          name: "How can I request a quote from First Packaging?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can request a quote by clicking Get a Quote on firstpackagingoman.com or emailing info@firstpackaging.com.",
          },
        },
      ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
