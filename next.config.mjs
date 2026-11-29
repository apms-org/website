import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The homepage animations were written without StrictMode's double effects.
  reactStrictMode: false,
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
  // Pages that moved keep their old address.
  redirects() {
    return [{ source: "/docs/cli/health-and-audit", destination: "/docs/cli/watchtower", permanent: true }];
  }
};

export default nextConfig;
