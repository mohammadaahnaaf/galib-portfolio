import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  images: {
    // Portfolio media lives on the original site (see src/data/work.ts).
    remotePatterns: [new URL("https://galibcreatives.vercel.app/assets/**")],
    // 90 is for the hero silk: dark, smooth gradients band at the default 75.
    qualities: [75, 90],
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
