import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // YYC³ 模版约定：RSC 优先，use client 最小边界；输出 Standalone 供 Docker 多阶段
  output: "standalone",
}

export default nextConfig
