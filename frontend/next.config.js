const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  // Keep production builds out of the live .next folder while next start is serving.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  turbopack: {
    root: __dirname,
  },
  outputFileTracingRoot: path.join(__dirname),
  async rewrites() {
    const api = process.env.YOJANA_API_URL || "http://127.0.0.1:8000";
    return {
      beforeFiles: [
        { source: "/en", destination: "/" },
        { source: "/en/", destination: "/" },
        { source: "/en/:path*", destination: "/:path*" },
        { source: "/mr", destination: "/" },
        { source: "/mr/", destination: "/" },
        { source: "/mr/:path*", destination: "/:path*" },
      ],
      afterFiles: [{ source: "/media/:path*", destination: `${api}/media/:path*` }],
    };
  },
};

module.exports = nextConfig;
