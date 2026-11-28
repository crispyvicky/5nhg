/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
    unoptimized: false,
  },
  experimental: {
    serverActions: true,
  },
};

module.exports = nextConfig;
