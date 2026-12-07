import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Retired URLs. `permanent: true` answers 308, which clients cache for good.
  async redirects() {
    return [
      // SafeRoute India is unpublished for now; listed before the generic rule.
      { source: "/projects/saferoute-india", destination: "/work", permanent: true },
      { source: "/projects/:project", destination: "/work/:project", permanent: true },
      { source: "/projects/:project/:slug", destination: "/work/:project/:slug", permanent: true },
      { source: "/work/profound", destination: "/work/median-cms", permanent: true },
      { source: "/work/profound/:slug", destination: "/work/median-cms/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
