import type { NextConfig } from "next";

// Set on GitHub Pages builds (e.g. "/galib-portfolio"); empty for local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages.
  output: "export",
  basePath,
  trailingSlash: true,
  experimental: {
    agentFeedback: true,
  },
  images: {
    // GitHub Pages has no image optimization server.
    unoptimized: true,
    // Portfolio media lives on the original site (see src/data/work.ts).
    remotePatterns: [new URL("https://galibcreatives.vercel.app/assets/**")],
    // 90 is for the hero silk: dark, smooth gradients band at the default 75.
    qualities: [75, 90],
  },
  // cacheComponents / partialPrefetching are not supported with output: "export".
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
