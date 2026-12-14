import type { NextConfig } from "next";
import { routeRedirects, routeRewrites } from "./lib/routes";
import imageWidths from "./lib/image-widths.json";

const nextConfig: NextConfig = {
  // Localized URLs (/fr/a-propos → app/[locale]/about); see lib/routes.ts.
  async redirects() {
    return routeRedirects();
  },
  async rewrites() {
    return { beforeFiles: [], afterFiles: routeRewrites(), fallback: [] };
  },
  images: {
    // Cloudinary resizes and converts CMS images on its CDN; the site's own
    // photos use WebP copies made at build time. See lib/cloudinary-loader.ts.
    loader: "custom",
    loaderFile: "./lib/cloudinary-loader.ts",
    // The only widths requested, so the build makes a copy for each of them.
    deviceSizes: imageWidths.deviceSizes,
    imageSizes: imageWidths.imageSizes,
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
    // CVs sent with an application (4 MB at most, see lib/schemas/application.ts);
    // Vercel refuses request bodies over 4.5 MB.
    serverActions: {
      bodySizeLimit: "4.4mb",
    },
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
