# Photography Field Guide

**[English](README.md)** | **简体中文**

[打开中文网站](https://ruoyuguan.github.io/photography-field-guide/zh-cn/) · [从头学摄影](https://ruoyuguan.github.io/photography-field-guide/zh-cn/learn/) · [照片为什么拍糊了？](https://ruoyuguan.github.io/photography-field-guide/zh-cn/learn/exposure/shutter-speed/#blur-check) · [开始练习](https://ruoyuguan.github.io/photography-field-guide/zh-cn/practice/)

一个面向摄影新手的中英双语学习网站，使用 Astro、Starlight 和 Tailwind CSS 构建。英文为默认语言。简体中文内容位于 `/zh-cn/`。

本项目基于开源的 [ScrewFast](https://github.com/mearashadowfax/ScrewFast) 模板构建，并保留其 MIT 许可证。

## 贡献者

- [@ruoyuguan](https://github.com/ruoyuguan) — 项目负责人，负责产品方向、内容决策与发布。

### AI 辅助开发

- **Kimi（Moonshot AI）** — 功能实现、调试、自动化检查、文档编写与工程交付。
- **ChatGPT（OpenAI）** — 产品架构、内容设计、技术审查与 MVP 完善。

AI 助手为本项目的开发提供支持。项目负责人主导工作，并对已发布的变更作最终决定。

## 当前范围

- 英文与简体中文学习路径包含 26 篇主题教程和 1 篇导览，按 27 组双语配对维护，共 54 份 MDX 文档。
- 按学习意图提供共享起点链接、精简的六任务路线图、基于浏览器进度的建议与情境化返回入口；所有任务均可自由进入。
- 六个双语实践任务：光线方向、主体与背景取景、用三张照片讲述街区故事、照片筛选与复盘、安全备份与导出，以及轻量后期。任务包括预测、解释性反馈、本地观察或操作、自我复盘和无需账号的浏览器进度，不进行审美评分。C5 与 C6 相连；后期练习分别比较亮度、白平衡与裁切，并允许保留未修改的最终版本。
- 三个互动工具分别解释画幅系数与等效焦距、曝光档位，以及不同画幅的物理尺寸。曝光工具可接着教材中的例子比较，分开显示单位面积受光量与标称输出亮度。
- 遇到照片拍糊，可以从快门课检查静止边缘，比较运动位移，在近杯和远卡之间切换对焦，再回到照片复盘。整个过程无需提交照片。
- 相机分类总览介绍 16 个维度，均已提供详情，并包含 X-T5／GFX100RF／D200 案例对照、Pentax 17 半格示例和原创取景光路图的入口。D13 把 16 类摄影用途转化为任务说明，提供三组原生自测及 C1–C4 练习入口。D14 以五个测量问题组织 17 类特殊成像系统，提供三组原生自测和 12 条已核查技术来源。D15 用五个阶段组织 16 个文件与工作流概念，提供三组原生自测、12 条已核查技术来源和四篇既有工作流教程入口。D16 连接 14 个有来源的历史节点与九条交汇的系统主线，提供三组原生自测、12 条已核查史料来源、四篇相关教程和画幅比较工具入口。
- 可搜索的双语术语词典收录 42 个术语，其中 8 个有独立详情页。
- 同一个白杯换灯拍和换白平衡拍，结果有什么不同？同一张照片要发到网上或送去冲印，裁完还剩多少像素？教程提供对照图和自测，无需上传照片。
- 相机与镜头指南、13 个公开资源，以及同一厂商样片页的三种读法。图注信息、文件内嵌 EXIF 和原始文件可用性分别记录。
- 本地化导航、语言切换、文档搜索、404 页面、元数据，以及根路径／子路径部署检查。

当前的 80 条结构化记录中有 79 条公开，1 条资料待复查。构建生成 150 个内容页面和 2 个错误页文件。可以从[照片模糊排查](https://ruoyuguan.github.io/photography-field-guide/zh-cn/learn/exposure/shutter-speed/#blur-check)进入复拍练习，也可以尝试[相机分类挑战](https://ruoyuguan.github.io/photography-field-guide/zh-cn/cameras/)。[学习路径复核](docs/BLUR_REVIEW.md)记录了设计依据，[当前项目状态](docs/STATUS.md)记录了发布与验证范围。另见[分类覆盖计划](docs/CAMERA_TAXONOMY_PLAN.md)、[首批分类验收](docs/CAMERA_TAXONOMY_REVIEW.md)和[轻量后期练习集成](docs/C6_INTEGRATION_REVIEW.md)。

### 路由

| 板块     | 英文                        | 简体中文                          |
| -------- | --------------------------- | --------------------------------- |
| 首页     | `/`                         | `/zh-cn/`                         |
| 学习     | `/learn/`                   | `/zh-cn/learn/`                   |
| 练习     | `/practice/`                | `/zh-cn/practice/`                |
| 工具     | `/tools/`                   | `/zh-cn/tools/`                   |
| 画幅系数 | `/tools/crop-factor/`       | `/zh-cn/tools/crop-factor/`       |
| 曝光档位 | `/tools/exposure-stops/`    | `/zh-cn/tools/exposure-stops/`    |
| 画幅比较 | `/tools/format-comparison/` | `/zh-cn/tools/format-comparison/` |
| 相机分类 | `/cameras/`                 | `/zh-cn/cameras/`                 |
| 术语     | `/glossary/`                | `/zh-cn/glossary/`                |
| 器材     | `/gear/`                    | `/zh-cn/gear/`                    |
| 样片     | `/galleries/`               | `/zh-cn/galleries/`               |
| 资源     | `/resources/`               | `/zh-cn/resources/`               |
| 关于     | `/about/`                   | `/zh-cn/about/`                   |

## 本地开发

2026 年 12 月 30 日起暂停新功能开发，已发布的指南仍可使用。恢复开发时先看[交接说明](docs/STATUS.md)和最近一次成功的 [Pages 发布](https://github.com/ruoyuguan/photography-field-guide/actions/workflows/pages.yml)。

约定的本地检出目录为 `/Users/ruoyu/photography-field-guide`。请在此目录运行开发命令和检查。

使用 Node.js **22.23.4 或更高版本**以及 pnpm **10.34.9**。对于支持 `.node-version` 的版本管理器，该文件会选择 Node 24.22.1。

```bash
cd /Users/ruoyu/photography-field-guide
pnpm install --frozen-lockfile
pnpm dev
```

开发服务仅限本机使用。当前锁定的 Vite 8.3.4 受[开发服务器对外开放时的安全问题](https://github.com/advisories/GHSA-p4f5-76q4-ffq7)影响。给他人预览请分享已发布的网站。如需指定本机端口，可运行下面的命令。

```bash
pnpm dev --host 127.0.0.1 --port 4321
```

如果未全局安装 pnpm，以下经过验证的等效命令会使用锁定版本，且不会更改项目依赖：

```bash
npm exec --yes --package=pnpm@10.34.9 -- pnpm dev
```

## 检查

```bash
pnpm format:check
pnpm test:unit
pnpm build
pnpm test:smoke
pnpm test:build
```

`pnpm test:unit` 覆盖摄影公式、单位与边界输入、分类关系、任务反馈、练习进度保存与重置，以及 C1–C6 综合目录。执行结果以当前验证记录为准。`pnpm build` 会运行类型检查、验证内容、在 `dist/` 中生成静态网站，并压缩 HTML。smoke 测试检查所有当前公开页面及已停用／未知路由。产物测试检查内部链接与资源、canonical／hreflang URL、404 `noindex`、manifest、robots、sitemap 和搜索产物。

完成根路径生产构建后，可选的真实浏览器检查会验证语言菜单、中文导航、中英文搜索、按比例绘制的画幅图、计算器结果、滑块与输入同步、键盘操作、重置与错误状态、无 JavaScript 回退、移动端溢出、任务反馈、本地进度、备份／导出学习、受限存储下的主题控件、六任务目录、C5 → C6 导航、两个进度命名空间，共享的后期练习场景几何、分类阅读路径和画幅比较。

```bash
pnpm build
pnpm test:browser
```

浏览器检查使用已安装的 Google Chrome（必要时通过 `CHROME_BIN` 覆盖）和临时生产预览。它在系统临时目录中使用用户配置文件，并且只关闭自己启动的 Chrome 与预览进程。正常完成、错误、SIGINT 和 SIGTERM 共用清理流程。SIGKILL 或系统崩溃无法执行 JavaScript 清理。该检查不属于 CI；Starlight 会在开发服务器中禁用实际的 Pagefind 搜索。

单独验证失效链接、无脚本说明和交互恢复时，可在根路径构建后执行 `PFG_BROWSER_SCOPE=recovery pnpm test:browser`。

测试 GitHub Pages 项目子路径：

```bash
SITE_BASE=/photography-field-guide pnpm build
SITE_BASE=/photography-field-guide pnpm test:smoke
SITE_BASE=/photography-field-guide pnpm test:build
SITE_BASE=/photography-field-guide PFG_BROWSER_SCOPE=project pnpm test:browser
```

子路径测试后，再次运行普通的根路径构建，使 `dist/` 与默认本地配置一致。CI 会运行两种构建和相应的静态检查。浏览器检查在本地运行。

## 项目结构

- `src/pages/` 和 `src/pages/zh-cn/` — 营销页面路由；Starlight 提供 Learn 路由。
- `src/content/docs/learn/` 和 `src/content/docs/zh-cn/learn/` — 双语配对文章。
- `src/content/{taxonomy,glossary,cameras,lenses,resources,galleries}/` — 结构化记录。
- `src/utils/content-schema.ts` — 共享 Zod schema 和严格的 ISO 日期验证。
- `src/utils/content-validation.ts` 和 `src/utils/taxonomy-validation.ts` — 双语配对、发表状态、跨实体引用、前置条件、卡口与资源核查。
- `src/content/i18n/zh-CN.yml` — 本地化 Starlight／Pagefind 界面文本。
- `src/components/tools/` 和 `src/views/ToolsIndexView.astro` — 本地化工具界面和客户端控制器。
- `src/utils/photography/` 和 `tests/photography/` — 纯摄影计算与公式测试。
- `src/data_files/practice-catalog.ts` 和 `src/utils/practice/index-progress.ts` — C1–C6 导航和进度摘要。C6 保留现有专用存储键；目录读取两个存储，不做迁移。“清除所有练习进度”只删除这两个练习键，保留主题和其他浏览器数据。
- `src/utils/deployment.ts` 和 `src/utils/locale.ts` — 感知部署环境的 URL 与语言路由。
- `scripts/smoke.mjs` 和 `scripts/check-build.mjs` — 本地生产输出检查。
- `scripts/browser-check.mjs` 和 `scripts/browser-tool-checks.mjs` — 临时预览浏览器检查。
- `docs/` — 原始需求、仓库审查、架构、内容、资源和路线图文档。

已发布的非导览文章必须具有真实来源和审查日期。未发布草稿必须使用 `draft: true`；它们不会成为生产路由。公开的外部资源必须具有经过核查的目标和证据。网络可用性与离线构建被明确区分。

## 部署

输出为静态网站，适合部署到 GitHub Pages、Vercel 或 Netlify 等服务。`SITE_ORIGIN` 控制公开源站（默认 `https://ruoyuguan.github.io`）；`SITE_BASE` 独立控制部署前缀（默认 `/`）。不要将前缀合并进源站。

摄影网站使用 GitHub Pages 项目路径 `/photography-field-guide/`。发布需要手动运行[发布工作流](.github/workflows/pages.yml)。普通推送只触发检查。历次发布见[项目状态](docs/STATUS.md)，初次配置见 [MVP 发布说明](docs/MVP_RELEASE.md)。

Pages 为失效网址返回共用的 `404.html`。脚本按地址中的语言前缀选择菜单、说明与返回链接，保留原网址和 HTTP 404。关闭脚本时，英文错误页上也有直达中文首页的链接。`/zh-cn/404/` 是独立的中文错误页。

旧的 `/start-here/` 与 `/basics/...` 路由在发布准备阶段已停用，未设置重定向。今后改动读者已使用的网址前，先评估是否需要重定向。

直接分享本页顶部的网站链接即可。仓库的可见性和网站的发布状态分别管理。

## 品牌资源

仓库中的栅格资源可以使用安装了 Pillow 的 Python 环境重新生成：

```bash
python scripts/generate_brand_assets.py
```

## 许可证

MIT。见 [`LICENSE`](LICENSE)。保留 ScrewFast 的原始版权与许可证声明。

关于早期考虑过的私有仓库方案，参阅[分享方式对照](docs/SHARING_WITHOUT_GITHUB_ACCESS.md)。

内容审查日期采用维护者在 Asia/Shanghai 时区的创作日期，包括 UTC 环境下的 CI 构建。当前入口路径审查与限制见 [学习路径 UX 审查](docs/LEARNING_PATH_UX_REVIEW.md)。可用 `PFG_BROWSER_SCOPE=learning-paths pnpm test:browser` 检查学习路径，或用 `PFG_BROWSER_SCOPE=taxonomy pnpm test:browser` 检查相机分类。默认命令运行完整套件。
