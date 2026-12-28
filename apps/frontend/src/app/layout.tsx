import type { Metadata, Viewport } from "next";
import { JsonLd, SITE_NAME, SITE_URL, organizationJsonLd, websiteJsonLd } from "./lib/seo";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import { ClarityProvider } from "./ClarityProvider";
import { MetaPixelProvider } from "./MetaPixelProvider";

import "./globals.css";
const displayFont = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const bodyFont = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_TITLE = "Najoomi | Online Istikhara, Ruqyah, Ilm-e-Ramal & Islamic Counseling";
const SITE_DESCRIPTION =
  "Book online Istikhara, Ilm-e-Ramal, Ruqyah, dream interpretation and Islamic counseling with verified spiritual guides and therapists on Najoomi.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "Islamic spiritual guidance",
  keywords: [
    "Najoomi",
    "online istikhara",
    "ilm-e-ramal",
    "ruqyah online",
    "Islamic dream interpretation",
    "Islamic counseling",
    "Muslim therapist online",
    "personalised dua",
    "Quranic healing",
    "roohani ilaj",
    "Islamic spiritual guidance",
    "marriage guidance in Islam",
    "faith-based therapy",
    "India",
  ],
  // "./" resolves against the current route, so every page gets a self-referencing canonical on www
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon-96.png", sizes: "96x96", type: "image/png" }],
    shortcut: "/icon-96.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b3349",
};

import Footer from "./components/Footer";
import NavbarV2 from "./components/NavbarV2";
import ChatBubble from "./components/ChatBubble";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <head>
        {/* <script src="https://sdk.cashfree.com/js/v3/cashfree.js"></script> */}
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17124744565"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17124744565');`,
          }}
        />
      </head>
      <body
        className="antialiased"
      >
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <NavbarV2 />
        <ClarityProvider projectId="rlhzu2thj4" />
        <MetaPixelProvider pixelId={"1448392116706871"} />
        {children}
        <Footer />
        <ChatBubble />
        {/* Meta Pixel no-script fallback. Kept in <body>: an <img> inside <head> makes
            crawlers treat everything after it (canonical, robots, description) as body. */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=473204305855898&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
