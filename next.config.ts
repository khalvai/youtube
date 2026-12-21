import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents / partialPrefetching are off: they don't run on Cloudflare
  // Workers yet (OpenNext). Pages hang or return 500 with them on.
  images: {
    // Thumbnails come straight from YouTube, already small (480x360), so skip
    // Next's resizing. On Cloudflare that would need the paid Images service.
    unoptimized: true,
    // YouTube thumbnails (plain images, no cookies)
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings locally. Production is unaffected.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
