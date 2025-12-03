/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react"], // ✅ Fixes the Lucide error
  },
};

export default nextConfig;
