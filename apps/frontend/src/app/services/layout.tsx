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
        <main className="relative">
            {children}
            <div className="container-x pb-10 md:pb-14">
                <UpsellBanner />
            </div>
        </main>
    );
}
