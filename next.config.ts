import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — `npm run build` now produces an `out/` folder of plain
  // HTML/CSS/JS that can be uploaded to any static host (IONOS Web Hosting
  // Premium, an S3 bucket, GitHub Pages, etc.). Required for hosting
  // outside of Vercel.
  output: "export",
  // next/image's runtime optimization needs a Node server. With static
  // export, images are served as-is from /public.
  images: { unoptimized: true },
  // Generates /page/index.html instead of /page.html. More compatible
  // with shared-hosting platforms that map directory URLs to index.html
  // automatically.
  trailingSlash: true,
};

export default nextConfig;
