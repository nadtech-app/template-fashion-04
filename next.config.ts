import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  rewrites: async () => [
    { source: "/index.html", destination: "/" },
    { source: "/:path*/:slug.html", destination: "/:path*/:slug" },
    { source: "/:slug.html", destination: "/:slug" },
  ],
};

export default nextConfig;
