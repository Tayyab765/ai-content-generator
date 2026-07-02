/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: false,
    domains: ['localhost', 'api.example.com'],
  },
};

module.exports = nextConfig;
