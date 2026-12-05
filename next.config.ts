
import type { NextConfig } from "next";

const backendUrl =
  process.env.BACKEND_URL || "http://localhost:5000";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      afterFiles: [
        {
          // Proxy backend API requests, excluding Better Auth routes.
          source: "/api/:path((?!auth(?:/|$)).*)",
          destination: `${backendUrl}/api/:path`,
        },
        {
          // Proxy backend health checks.
          source: "/backend-health",
          destination: `${backendUrl}/health`,
        },
      ],
    };
  },
};

export default nextConfig;
