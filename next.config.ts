import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Prevent Next from walking up to a higher directory with a different lockfile.
    root: __dirname,
  },
};

export default nextConfig;
