import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  // Keep dev chunks separate so a production build cannot invalidate an open dev preview.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};
export default nextConfig;
