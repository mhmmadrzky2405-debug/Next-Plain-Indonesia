import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/layanan", destination: "/#layanan", permanent: false },
      { source: "/visi-misi", destination: "/#visi-misi", permanent: false },
      { source: "/kontak", destination: "/#kontak", permanent: false },
    ];
  },
};

export default nextConfig;
