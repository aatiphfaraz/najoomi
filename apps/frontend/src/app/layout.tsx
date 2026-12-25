import type { Metadata, Viewport } from "next";
import { JsonLd, SITE_NAME, SITE_URL, organizationJsonLd, websiteJsonLd } from "./lib/seo";
import { Geist, Geist_Mono } from "next/font/google";
import { ClarityProvider } from "./ClarityProvider";

import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
  themeColor: "#fde68a",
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
    <html lang="en">
      <head>
        {/* <script src="https://sdk.cashfree.com/js/v3/cashfree.js"></script> */}
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '473204305855898');
        fbq('track', 'PageView');`,
          }}
        />
        {/* End Meta Pixel Code */}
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
        {/* Meta Pixel NoScript Fallback */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=473204305855898&ev=PageView&noscript=1"
            alt="fbpixel"
          />
        </noscript>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <NavbarV2 />
        <ClarityProvider projectId="rlhzu2thj4" />
        {children}
        <Footer />
        <ChatBubble />
      </body>
    </html>
  );
}
