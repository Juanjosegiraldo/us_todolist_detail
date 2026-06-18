import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root: a stray lockfile higher up in the filesystem
  // makes Next.js infer the wrong root otherwise.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
