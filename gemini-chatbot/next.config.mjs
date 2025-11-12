/** @type {import('next').NextConfig} */
const nextConfig = {
  swcMinify: false,
  webpack: (config, { isServer }) => {
    // Add webpack configuration if needed
    return config;
  }
};

export default nextConfig;
