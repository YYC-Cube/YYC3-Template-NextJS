"use client"

// ============================================================
// YYC³（YanYuCloudCube™ · 注册商标）
// 言启象限 | 语枢未来 · Words Initiate Quadrants, Language Serves as Core for Future
// 万象归元于云枢 | 深栈智启新纪元
// ============================================================
// Copyright (c) 2026 YanYuCloudCube™（YYC³）| admin@0379.email
// ============================================================
// 基座能力展示：全部组件来自 @yyc3/ui（单一真值，308 导出实测在架）
// ——模版不自带组件副本，升级走 npm，杜绝复制粘贴传播。
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Separator,
  Skeleton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@yyc3/ui"
import { useState } from "react"

export function UiShowcase() {
  const [on, setOn] = useState(true)

  return (
    <div className="w-full max-w-3xl space-y-6">
      <Tabs defaultValue="base">
        <TabsList>
          <TabsTrigger value="base">基础组件</TabsTrigger>
          <TabsTrigger value="feedback">反馈与骨架</TabsTrigger>
        </TabsList>

        <TabsContent value="base" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Avatar>Y3</Avatar> @yyc3/ui 基座
                <Badge>2.1.2</Badge>
              </CardTitle>
              <CardDescription>
                Button / Input / Label / Switch / Separator —— 单一真值组件库直连
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-4">
              <Button>主按钮</Button>
              <Button variant="outline">次按钮</Button>
              <div className="space-y-1">
                <Label htmlFor="demo-input">示例输入</Label>
                <Input id="demo-input" placeholder="zod 校验入口…" className="w-56" />
              </div>
              <Switch checked={on} onCheckedChange={setOn} aria-label="开关" />
              <Separator className="flex-1" orientation="vertical" />
              <Badge variant="secondary">{on ? "已启用" : "已停用"}</Badge>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="space-y-4 pt-4">
          <Alert>
            <AlertTitle>模版即消费侧验证场</AlertTitle>
            <AlertDescription>
              本页每个组件都是 @yyc3/ui 的真实 import——构建通过 = 包在本模版可用（实测铁律）。
            </AlertDescription>
          </Alert>
          <div className="flex items-center space-x-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
