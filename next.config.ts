import type { NextConfig } from "next";
import { routeRedirects, routeRewrites } from "./lib/routes";

const nextConfig: NextConfig = {
  // Localized URLs (/fr/a-propos → app/[locale]/about); see lib/routes.ts.
  async redirects() {
    return routeRedirects();
  },
  async rewrites() {
    return { beforeFiles: [], afterFiles: routeRewrites(), fallback: [] };
  },
  images: {
    // Cloudinary resizes and converts images on its CDN; see lib/cloudinary-loader.ts.
    loader: "custom",
    loaderFile: "./lib/cloudinary-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    staleTimes: {
      dynamic: 30,
      static: 180,
    },
  },
  logging: {
    fetches: {
      fullUrl: process.env.NODE_ENV === 'development',
    },
  },
};

export default nextConfig;
