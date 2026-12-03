import type { NextConfig } from "next";

// Static export for GitHub Pages: every page is pre-built to plain HTML in `out/`.
// Server-only routes (the contact API and the style picker) live in `src/app/_dev`,
// which Next leaves out of the site.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
