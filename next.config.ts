import { createRequire } from "node:module";
import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "true";

// Resolve the pinned React wrapper’s own shader source with either pnpm or flat installs.
const paper = createRequire(require.resolve("@paper-design/shaders-react"));
const { ditheringFragmentShader } = paper("@paper-design/shaders") as { ditheringFragmentShader: string };
const clock = "float t = .5 * u_time;";
if (!ditheringFragmentShader.includes(clock)) throw Error("Review Paper Dithering time binding");

export default {
  env: {
    HERO_DITHER: ditheringFragmentShader
      .replace("uniform float u_time;", "uniform float u_time, u_held, u_running;")
      .replace(clock, "float t = .5 * (u_held + u_running * u_time);"),
  },
  output: pages ? "export" : undefined,
  images: { unoptimized: pages },
  experimental: { optimizePackageImports: ["@phosphor-icons/react"] },
} satisfies NextConfig;
