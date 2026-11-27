---
file: README.md
title: YYC3-Template-NextJS — 全栈应用模版（L-T 层通用基座）
description: Next.js 15 + React 19 + Tailwind 4 + @yyc3/ui 2.1.2 的全栈模版——API Routes 就绪、PG/Redis compose、Docker 多阶段、husky+commitlint、CI 五段管线、vitest 示例；首页真实消费 @yyc3/ui 作消费侧验证场
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-27
updated: 2026-11-27
status: stable
tags: [template, nextjs, fullstack, l-t, verified]
category: template
language: zh-CN
audience: developers
complexity: basic
---

# YYC3-Template-NextJS — 全栈应用模版（L-T 层通用基座）

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

## 定位

YYC3-Make L-T 模版层的**通用全栈基座**（行业分化见姊妹仓 `YYC3-Blueprints` T01-T20）。血统源自蓝图 T02（2026-11-27 实测 20/20 通过），按 APP-HUB STD_TEMPLATES 规格增强。

## 与蓝图的关系（关键设计）

| | 本模版 | YYC3-Blueprints T01-T20 |
|---|---|---|
| 角色 | 通用基座（全栈标配） | 行业分化（20 行业骨架） |
| 组件策略 | **首页真实消费 @yyc3/ui**（12 组件直连，消费侧验证场） | 待接线（当前零 ui 引用，见补齐计划 P2） |
| 配套 | PG/Redis compose · Docker 多阶段 · husky/commitlint · CI 五段 | 仅 Next 骨架 |

## 快速开始

```bash
pnpm install
pnpm dev            # :3200 —— 首页即 @yyc3/ui 基座展示
pnpm lint && pnpm type-check && pnpm test && pnpm build   # CI 五段（本地全跑）
docker compose up -d   # 可选：PG16 + Redis7
```

## 规约

- **组件单一真值**：业务组件一律 `import ... from "@yyc3/ui"`（308 导出，npm 2.1.2）；本模版不自带组件副本；
- **版本锚定**：依赖升级以 `~/YYC-Cube/VERSION_ANCHOR.yaml` 为准（先改锚定再升级）；
- **实测铁律**：任何变更合并前五段全绿（lint → type-check → test → build，CI 自动）；
- 变更走分支 + PR（main 保护）。

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.0.0 | 2026-11-27 | 初版：T02 血统 + PG/Redis compose + Docker 多阶段 + husky/commitlint + CI 五段 + vitest 示例 + @yyc3/ui 消费展示页 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
