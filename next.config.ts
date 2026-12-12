import type { NextConfig } from "next";
import { noIndexHeaders } from "./lib/indexing";

const nextConfig: NextConfig = {
  // Azure Static Web Apps runs hybrid Next.js from the standalone server output.
  output: "standalone",
  // NOINDEX is read at build time: the staging deploy workflow sets it.
  async headers() {
    return noIndexHeaders();
  },
};

export default nextConfig;
