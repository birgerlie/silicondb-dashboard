import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SiliconDB API proxy — avoids CORS issues
  async rewrites() {
    return [
      {
        source: "/api/sdb/:path*",
        destination: `${process.env.SILICONDB_API_URL || "http://127.0.0.1:8642"}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
