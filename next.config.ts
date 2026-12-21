import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/ig", destination: "/?ref=instagram", permanent: false },
      { source: "/tt", destination: "/?ref=tiktok", permanent: false },
      { source: "/x", destination: "/?ref=x", permanent: false },
    ];
  },
};

export default nextConfig;