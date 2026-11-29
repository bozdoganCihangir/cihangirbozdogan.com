import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_TAGLINE,
  SITE_KEYWORDS,
  AUTHOR_NAME,
  AUTHOR_JOB_TITLE,
  AUTHOR_LOCATION,
  OG_IMAGE,
} from "@/lib/seo";

const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = localFont({
  src: "./fonts/SourceSerif4Variable-Roman.woff2",
  weight: "200 900",
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${AUTHOR_NAME} — ${SITE_TAGLINE}`,
    template: `%s · ${AUTHOR_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
  creator: AUTHOR_NAME,
  publisher: AUTHOR_NAME,
  category: "technology",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: `${SITE_NAME} — Daily Tech & AI Signal` }],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: `${AUTHOR_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${AUTHOR_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // verification: { google: "PASTE_TOKEN_FROM_SEARCH_CONSOLE_HERE" },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: AUTHOR_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/cihangir-bozdogan.png`,
  jobTitle: AUTHOR_JOB_TITLE,
  description: SITE_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: AUTHOR_LOCATION,
    addressCountry: "GB",
  },
  knowsAbout: [
    "Software Engineering",
    "Artificial Intelligence",
    "Large Language Models",
    "Backend Engineering",
    "Developer Tools",
  ],
  sameAs: [
    "https://www.linkedin.com/in/cihangir-bozdogan-63459035/",
    "https://github.com/bozdoganCihangir",
    "https://x.com/CihangirBoz2",
    "https://medium.com/@bozdogan.cihangir",
    "https://dev.to/cihangir_bozdogan_76b8c99",
    "https://substack.com/@cihangirbozdogan",
  ],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#person` },
  author: { "@id": `${SITE_URL}/#person` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
