import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  //Allow every image domain
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
