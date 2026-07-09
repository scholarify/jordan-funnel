import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Wildcard remote pattern so any external image URL (Unsplash, Google
    // Images results, your own CDN, etc.) works without editing this file
    // every time you swap a project screenshot.
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;