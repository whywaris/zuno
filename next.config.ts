import type { NextConfig } from "next";
import { ALLOWED_IMAGE_HOSTS } from "./lib/images";
import { MERGE_REDIRECTS, MERGE_REDIRECTS_ENABLED } from "./lib/redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.zunoclothing.com" }],
        destination: "https://zunoclothing.com/:path*",
        permanent: true,
      },
      { source: "/disclaimer", destination: "/about", permanent: true },
      {
        source: "/blog/:slug",
        destination: "/guide/:slug",
        permanent: true,
      },
      ...(MERGE_REDIRECTS_ENABLED
        ? MERGE_REDIRECTS.map(({ from, to }) => ({
            source: `/guide/${from}`,
            destination: `/guide/${to}`,
            permanent: true,
          }))
        : []),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    unoptimized: true,
    remotePatterns: ALLOWED_IMAGE_HOSTS.map((hostname) => ({
      protocol: "https" as const,
      hostname,
    })),
  },
};

export default nextConfig;
