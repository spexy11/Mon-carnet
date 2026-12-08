import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["pg", "drizzle-orm"],
  cacheComponents: true, // à garder tant que tu utilises "use cache"
};

export default nextConfig;
