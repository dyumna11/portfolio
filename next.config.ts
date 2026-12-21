import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the static portfolio page (public/home.html) at the site root.
  // The previous React version still lives in src/ and can be restored by removing this rewrite.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/home.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
