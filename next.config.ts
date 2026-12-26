import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static files only, so the site can stay on GitHub Pages.
  output: "export",
  images: { unoptimized: true },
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
