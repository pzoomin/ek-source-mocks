import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/jpeg', 'image/png'], // Disable WebP/AVIF conversion
    // Or disable optimization entirely:
    // unoptimized: true,
  },
};

export default nextConfig;
