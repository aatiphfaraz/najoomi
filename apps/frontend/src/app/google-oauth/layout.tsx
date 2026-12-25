import type { Metadata } from "next";

// Transactional/internal pages: keep them out of the search index.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function GoogleOauthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
