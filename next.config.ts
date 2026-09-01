import type { NextConfig } from "next";

// The site is published to https://youvalpolacsekcode.github.io/portfolio/,
// which is a subdirectory rather than a domain root, so every internal link and
// asset URL needs the prefix. Next applies it to <Link>, next/image and the
// build output automatically once it is set here.
//
// This is deliberately hardcoded rather than read from an env var: `npm run dev`
// then serves from http://localhost:3000/portfolio too, so local and production
// paths are identical and a path bug cannot hide until deploy.
//
// Moving to a custom domain later means deleting these two lines and adding a
// public/CNAME file. Nothing else changes.
const BASE_PATH = "/portfolio";

const nextConfig: NextConfig = {
  // Static export so the site drops onto Vercel, GitHub Pages, Fly, S3, or any
  // plain web server without a Node runtime.
  output: "export",
  basePath: BASE_PATH,
  assetPrefix: BASE_PATH,
  // Exposed to the client so src/lib/asset.ts can prefix image sources.
  // next/image does not apply basePath when the optimiser is disabled.
  env: { NEXT_PUBLIC_BASE_PATH: BASE_PATH },
  images: {
    // The export target has no image optimisation server. Assets in
    // public/shots are pre-resized and compressed at build-prep time instead.
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
