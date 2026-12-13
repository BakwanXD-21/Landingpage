/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: process.env.NODE_ENV === 'production' ? '/nama-repo' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/nama-repo/' : '',
};

module.exports = nextConfig;
