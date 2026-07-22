import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd1yskfo7hb5xe5.cloudfront.net',
      },
    ],
  },
};

export default nextConfig;