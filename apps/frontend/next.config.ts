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
    ];
  },
};

export default nextConfig;
