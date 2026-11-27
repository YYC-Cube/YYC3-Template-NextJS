import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// cn 工具：模版内组合类名的唯一入口（与 @yyc3/ui 同款实现）
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
