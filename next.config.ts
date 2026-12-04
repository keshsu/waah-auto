import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Webpack CSS via PostCSS/Tailwind; avoid Turbopack static-paths worker crashes on Windows.
};

export default nextConfig;
