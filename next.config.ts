import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
      {
        source: "/python-runner.worker.mjs",
        headers: [{
          key: "Content-Security-Policy",
          value: "default-src 'none'; script-src 'self' https://cdn.jsdelivr.net 'wasm-unsafe-eval'; connect-src https://cdn.jsdelivr.net",
        }],
      },
      {
        source: "/java-runner.worker.js",
        headers: [{
          key: "Content-Security-Policy",
          value: "default-src 'none'; script-src 'self' https://cjrtnc.leaningtech.com 'unsafe-eval' 'wasm-unsafe-eval' blob:; connect-src 'self' https://cjrtnc.leaningtech.com; worker-src blob:",
        }],
      },
      {
        source: "/tools.jar",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/sql-runner.worker.js",
        headers: [{
          key: "Content-Security-Policy",
          value: "default-src 'none'; script-src https://cdn.jsdelivr.net 'unsafe-eval' 'wasm-unsafe-eval'; connect-src https://cdn.jsdelivr.net",
        }],
      },
    ];
  },
};
export default nextConfig;
