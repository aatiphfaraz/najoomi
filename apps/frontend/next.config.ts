import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      // Keep the default Vercel hostname from competing with the canonical domain in search.
      {
        source: "/:path*",
        has: [{ type: "host", value: "najoomi.vercel.app" }],
        destination: "https://www.najoomi.in/:path*",
        permanent: true,
      },
      // The admin area used to live at an unlisted address.
      { source: "/random-key", destination: "/admin", permanent: false },
      // /consultation never existed but was linked from the contact page, so
      // Google still has it on record as a 404. Send it to the booking flow.
      {
        source: "/consultation",
        destination: "/practitioners",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
