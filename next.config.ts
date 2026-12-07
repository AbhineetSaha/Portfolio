import type { NextConfig } from "next";

// Static export served by Cloudflare Workers static assets (see wrangler.jsonc).
// Retired-URL redirects live in public/_redirects, since next.config redirects don't run in an export.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
