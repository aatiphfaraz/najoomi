import { Metadata } from "next";
import UpsellBanner from "../components/UpsellBanner";
import { absoluteUrl } from "../lib/seo";

const TITLE = "Islamic Spiritual Services Online: Istikhara, Ramal, Ruqyah | Najoomi";
const DESCRIPTION =
    "Online Istikhara, Ilm-e-Ramal, Ruqyah, dream interpretation, personalised dua, marriage guidance and Islamic counseling with verified practitioners.";

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: absoluteUrl("/services"),
        siteName: "Najoomi",
        type: "website",
        locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="relative min-h-screen bg-gradient-to-br from-white to-[#F1E1C6] pb-20 overflow-x-hidden px-2">
            {children}
            <UpsellBanner />
        </main>
    );
}
