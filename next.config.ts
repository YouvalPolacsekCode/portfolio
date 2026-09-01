import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export so the site drops onto Vercel, GitHub Pages, Fly, S3, or any
  // plain web server without a Node runtime.
  output: "export",
  images: {
    // The export target has no image optimisation server. Assets in
    // public/shots are pre-resized and compressed at build-prep time instead.
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
