import type { NextConfig } from "next";

/**
 * Next.js configuration.
 * - Use default server mode so `next build` produces a server bundle in `.next/` compatible with `next start`.
 * - Apply small CI-friendly optimizations to reduce build times and avoid timeouts.
 */
// PUBLIC_INTERFACE
const nextConfig: NextConfig = {
  // Disable generation of production source maps to reduce build time/size in CI.
  productionBrowserSourceMaps: false,
  // Compiler options to help reduce bundle size and speed up minification.
  compiler: {
    removeConsole: { exclude: ["error", "warn"] },
  },
  // Use SWC minify (default in Next 15, but explicitly set for clarity).
  swcMinify: true,
};

export default nextConfig;
