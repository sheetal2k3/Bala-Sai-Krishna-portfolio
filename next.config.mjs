const isProd = process.env.NODE_ENV === 'production';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: isProd ? '/Bala-Sai-Krishna-portfolio' : '',
  assetPrefix: isProd ? '/Bala-Sai-Krishna-portfolio/' : '',
};

export default nextConfig;
