import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "YYC³ Template · NextJS",
  description: "YYC³ 全栈应用模版——@yyc3/ui 消费基座（L-T 层）",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
