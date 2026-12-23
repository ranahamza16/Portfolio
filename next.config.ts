import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "true";

export default {
  output: pages ? "export" : undefined,
  images: { unoptimized: pages },
  experimental: { optimizePackageImports: ["@phosphor-icons/react"] },
} satisfies NextConfig;
