import UpsellBanner from "../components/UpsellBanner";


import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Islamic Spirituality Articles & Guides | Najoomi Resources",
    description: "Explore Najoomi's collection of articles, guides, and insights on Islamic spiritual practices, dream interpretation, and personal development.",
    keywords: [
        "Islamic", "Spirituality", "Dream", "Ruqyah", "Istikhara", "Guidance", "Healing", "Faith", "Najoomi", "Resources"
    ],
    openGraph: {
        title: "Islamic Spirituality Articles & Guides | Najoomi Resources",
        description: "Explore Najoomi's collection of articles, guides, and insights on Islamic spiritual practices, dream interpretation, and personal development.",
        url: "https://www.najoomi.in/resources",
        type: "website",
        siteName: "Najoomi",
        images: [
            {
                url: "https://www.najoomi.in/resources/spiritually-healthy-mind-islam.jpg",
                width: 1200,
                height: 630,
                alt: "Najoomi Resources Banner"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: "Islamic Spirituality Articles & Guides | Najoomi Resources",
        description: "Explore Najoomi's collection of articles, guides, and insights on Islamic spiritual practices, dream interpretation, and personal development.",
        images: ["https://www.najoomi.in/resources/spiritually-healthy-mind-islam.jpg"]
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <main className="relative min-h-screen bg-gradient-to-br from-white to-[#F1E1C6] pb-20 overflow-x-hidden px-4 flex flex-col items-center">
            {children}
            <UpsellBanner />
        </main>
    );
}
