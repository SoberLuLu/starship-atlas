# STARSHIP ATLAS · 星舰全息图谱

> **SpaceX 星舰 · 猛禽 3 代 · 星链 V3 · 16 飞直播遥测 · 2016–2026 十年进化史**  
> Obsidian Stage 影院级多篇章交互网站 — 搭载 4 段 SpaceX 官方实拍视频与 20+ 张 2K–5.5K 真实航天摄影。

- **在线访问（GitHub Pages）**：https://soberlulu.github.io/starship-atlas/
- **自动部署**：每次推送 `main` 分支自动触发 `.github/workflows/deploy-pages.yml` 编译并更新线上站点。

## 六大交互篇章
| 篇章 | 路由 | 核心体验 |
| :--- | :--- | :--- |
| `01` 星舰总览 | `/` | 100vh 16 飞实拍点火视频首屏 · 4 组非对称视频/摄影入口 · 实拍影集墙 · 17 飞实时倒计时 |
| `02` 飞船与回收 | `/starship` | 暮色 V3 全箭 6 处准星热点拆解 · 航拍筷子捕箭四阶段遥测 · Block 1/2/3 构型矩阵 |
| `03` 猛禽动力 | `/raptor` | 官方纯黑 360° Raptor 3 实拍旋转舞台 · 4K 麦格雷戈真机画廊 · 33+6 直播引擎点火台 |
| `04` 星链星座 | `/starlink` | 入轨热分离实拍首屏 · V3 / 在轨释放 / 太空激光终端实拍 · `v1.0 → V3`（`20 Gbps → 1 Tbps`）尺度对比 |
| `05` 试飞遥测 | `/missions` | 全幅 16 飞直播弧形进度条回放控制台（实拍背景随阶段动态切换）· `IFT-01 → IFT-16` 完整档案 |
| `06` 发展历程 | `/history` | 5.5K SN15 巨幕首屏 · 2016–2026 六纪元粘性分屏叙事 · 硬件迭代尺度曲线 · 12 张历史底片灯箱墙 |

## 本地开发与构建
```bash
npm install
npm run dev      # http://127.0.0.1:5178/
npm run build    # TypeScript 校验 + Vite 生产打包（含 SPA 404.html 回退）
```
