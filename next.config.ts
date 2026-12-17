import type { NextConfig } from "next";
import { noIndexHeaders } from "./lib/indexing";

const nextConfig: NextConfig = {
  // Azure Static Web Apps runs hybrid Next.js from the standalone server output.
  output: "standalone",
  images: {
    // YouTube video thumbnails only (lib/youtube.ts).
    remotePatterns: [new URL("https://i.ytimg.com/vi/**")],
  },
  // NOINDEX is read at build time: the staging deploy workflow sets it.
  async headers() {
    return noIndexHeaders();
  },
};

export default nextConfig;
