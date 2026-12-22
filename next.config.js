/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
  images: {
    remotePatterns: [],
    unoptimized: false,
  },
  experimental: {
    serverActions: true,
  },
  async redirects() {
    return ['about', 'products', 'capabilities', 'contact', 'blog', 'blog/:slug'].map((path) => ({
      source: `/${path}`,
      destination: `/v1/${path}`,
      permanent: false,
    }));
  },
};

module.exports = nextConfig;
