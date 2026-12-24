import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  images: { formats: ["image/avif", "image/webp"], qualities: [70, 75] },
  async redirects() {
    // Old site URLs
    return [
      { source: "/blog", destination: "/lore", permanent: true },
      { source: "/blog/:slug*", destination: "/lore", permanent: true },
      { source: "/music", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/video/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
