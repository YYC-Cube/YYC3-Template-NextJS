import { UiShowcase } from "@/components/demo/ui-showcase"

// ============================================================
// YYC³（YanYuCloudCube™ · 注册商标）
// 言启象限 | 语枢未来 · Words Initiate Quadrants, Language Serves as Core for Future
// 万象归元于云枢 | 深栈智启新纪元
// ============================================================
// Copyright (c) 2026 YanYuCloudCube™（YYC³）| admin@0379.email
// ============================================================
// 模版首页：真实消费 @yyc3/ui（单一真值组件库），展示「拉起即见基座能力」。
// 页面深度填充由 YYC3-Make ④阶段按 SPEC 生成——本页保持薄、稳、可回归。
export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 p-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">YYC³ Template · NextJS</h1>
        <p className="text-sm opacity-60">
          Next.js 15 · React 19 · Tailwind 4 · @yyc3/ui 2.1.2 —— L-T 层通用全栈基座
        </p>
      </div>
      <UiShowcase />
    </main>
  )
}
