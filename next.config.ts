import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "v2studio.greedyadventures.com" },
      { protocol: "https", hostname: "greedyadventures.com" }
    ]
  }
};

export default nextConfig;
