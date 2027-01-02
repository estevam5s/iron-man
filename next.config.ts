import type { NextConfig } from "next";

// Site todo estático: a mesma pasta `out` serve na Vercel e no nginx da VPS.
const nextConfig: NextConfig = { output: "export" };

export default nextConfig;
