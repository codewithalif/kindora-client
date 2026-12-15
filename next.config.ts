import type { NextConfig } from "next";
const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }, { protocol: "http", hostname: "**" }] },
  async rewrites(){ return [{ source:"/api/auth/:path*", destination:`${api}/api/auth/:path*` }]; },
};
export default nextConfig;
