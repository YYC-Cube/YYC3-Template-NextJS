import { describe, expect, it } from "vitest"
import { cn } from "@/lib/utils"

// ============================================================
// 模版自带最小测试：CI 五段管线示例（lint→type-check→test→build）
// ============================================================

describe("lib/utils cn()", () => {
  it("合并类名并去重冲突（tailwind-merge 语义）", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4")
  })

  it("容忍 falsy 输入", () => {
    expect(cn("a", false && "b", undefined, "c")).toBe("a c")
  })
})
