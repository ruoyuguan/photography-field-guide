# 当前项目状态

更新于 2026-12-30（Asia/Shanghai）。**本阶段交付完成，暂停新增功能与内容。** [英文首页](https://ruoyuguan.github.io/photography-field-guide/)和[中文首页](https://ruoyuguan.github.io/photography-field-guide/zh-cn/)继续开放。静态站点由 GitHub Pages 托管，关闭本地预览不影响访问。

## 恢复开发时从这里开始

- **先确认版本。** 最近一次改变网站行为的提交是 [`c02cba1`](https://github.com/ruoyuguan/photography-field-guide/commit/c02cba12e7f7fbded8346831858223f77d563a37)，已由 [Pages #17](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52510105655) 验证。之后仅修改文档。[Pages #18](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52690171193) 已发布交接提交 `0e0638c`，线上 152 份 HTML 与 213 份资源逐项匹配。随后在中英 README 中将开发服务示例限定到本机。查[发布历史](https://github.com/ruoyuguan/photography-field-guide/actions/workflows/pages.yml)中最近一次成功的 `deploy` 及其提交。推送到 `main` 会运行 CI，发布需单独触发。
- **再核对工作区。** 在下方正式目录运行 `git status -sb`、`git log -3 --oneline`、`git stash list` 和 `git ls-remote origin refs/heads/main`。以当时实际版本为准，保留本地改动。旧副本已归档，历史 stash 仅供按需恢复。按[本地开发说明](../README.zh-CN.md#本地开发)安装锁定依赖，按[检查步骤](../README.zh-CN.md#检查)验证根路径和项目子路径。
- **走通一条读者路径。** 在[中文导览](https://ruoyuguan.github.io/photography-field-guide/zh-cn/learn/)搜索“手机拍照”，打开入门课并切到英文。用 `phone camera` 找到同一课。再从[光线侦探](https://ruoyuguan.github.io/photography-field-guide/zh-cn/practice/light-direction/)尝试答错、看提示、修改答案，刷新并切换语言核对进度。确认从教程返回练习后能用键盘接着操作。使用独立浏览器配置，保留原有练习进度。
- **先处理影响读者的问题。** 有真机时用默认相机比较两张只改变灯位的照片，用读屏软件检查灯位变化、错误反馈和缺项提示。浏览器检查范围见[实拍与操作顺序](PRACTICE_ORDER_REVIEW.md)。真实读者试用暂缓。其余画幅、器材、进阶物理和 Phase 4 工具按[路线图](ROADMAP.md)保留，不自动开工。

### 暂停期间与恢复维护时的注意事项

请让开发服务只监听 `127.0.0.1`，对外分享使用 [Pages 站点](https://ruoyuguan.github.io/photography-field-guide/)。本次修改启动示例，未升级依赖。恢复维护时先执行 `pnpm audit` 并检查锁文件。2026-12-30 的审计报告有 1 项严重和 4 项高风险提示，均需结合实际使用方式判断。

- [Vite 公告](https://github.com/advisories/GHSA-p4f5-76q4-ffq7)涉及可从网络访问的开发服务器。当前锁定 8.3.4，8.3 分支的修复版本为 8.3.7。优先更新到兼容且已修复的版本，核对实际解析的依赖，再做双路径回归。静态 Pages 部署只上传 `dist/`，不运行开发服务器。
- 高风险提示涉及 `domutils` 和 `html-minifier-terser`。[构建脚本](../process-html.mjs)会处理本站生成的 HTML。复查上游修复或替代方案，并保持构建输入可信。依赖审计的计数不能直接推断线上受影响的页面数。

交接时有五个[依赖更新提案](https://github.com/ruoyuguan/photography-field-guide/pulls)（#6–#10）。恢复维护时先复查告警和 Actions 运行环境，再逐项评估更新，在当时的主分支上重新验证。此前访问受阻的 [Photography Life ISO 资料](../src/content/resources/photography-life-iso.json)继续留在待复查列表，确认原文后再决定是否重新公开。

## 自动模式实拍与辅助操作顺序（2026-12-29，已发布）

- 从 `68a7e4b` 开始，在原有 18 对教程中补上自动相机能做的对照或替代练习。光线看影子，构图看两条边，组照看每张增加了什么。两张就能进入复盘，看不出差别也可以保留两张。没有新增栏目或存储字段。
- 窗边入门课、构图课和任务都从书的右边碰到杯口左侧开始。向左平移后再对准杯沿中点，不需要杯子上有字。用“手机拍照”和 `phone camera` 搜索，第一项就是入门课。
- 练习目录的入口能读出任务名。六个任务共用作答与反馈界面，动作说明关联到勾选项。从提示可以带着选择返回，换答案后须重新检查。复盘、备份与轻量后期从教程回到对应步骤后，第一次 Tab 就到该步勾选项。另一页重置同一任务时，只有原操作失效才转移焦点。
- “跳到主要内容”直接把焦点移入正文。语言按钮的可读名称从当前语言开始，另一页切换明暗时保留原操作位置。两种语言、有无脚本的 24 个页面状态均核对浏览器提供的阅读顺序和折叠内容。
- 另测 20、24 和 32 像素默认字号，修复练习目录超宽、焦点落在屏幕下缘、展开语言菜单后标题移出屏幕的问题。短屏不再把导航固定在顶部。目录和六个任务的 210 个放大显示状态复测通过。
- 代码 [`c02cba1`](https://github.com/ruoyuguan/photography-field-guide/commit/c02cba12e7f7fbded8346831858223f77d563a37) 通过 [CI #40](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52509865580) 和 [Pages #17](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52510105655)。GitHub 于北京时间 19:24 确认部署成功。发布包的 SHA-256 与 GitHub 提供的摘要一致。上传与部署各有一条 Node.js 20 弃用提醒，两步均已成功。
- 逐一读取公网的 150 个站点地图页面、2 份错误页和 213 份静态资源。解压 HTTP 响应后，365 份文件均与发布包逐字节一致。另测中英文无效路径均返回 404。个人主页根地址的 HTML 在发布前后保持一致。
- 公网 Chrome 复测了两种语言的入门搜索、从教程返回复盘时的焦点、轻量后期的重试和进度恢复。图文对照 18 组、辅助功能树与折叠内容 24 组、灯位按键操作 10 次均通过。检查范围与复测过程见[自动模式与操作顺序验收](PRACTICE_ORDER_REVIEW.md)。实机拍摄、读屏软件的具体播报和读者试用仍待验证。

## 练习中的键盘操作（2026-12-29）

- 重置练习或从轻量后期的清单回到题目时，原先只有焦点位置改变，读者看不到标题的焦点框。修改两套练习模板，让标题、答案和操作按钮在两种主题中都有清晰的焦点框。给输入控件预留滚动空间，避免只看到圆点或方框却读不完旁边的文字。练习答案、完成条件和存储方式保持不变。
- Chrome 在 320 × 640、390 × 844、683 × 384 和 1366 × 768 视口中按键。只修正标题时，396 次移动中有 20 次单选和 18 次勾选的文字显示不全。补齐滚动留白后，默认动效、减少动效及公网复测各 396 次，均可读完整条文字。另比较普通与强制色彩模式各 24 组。两种部署路径都把重置、Tab、方向键、三步观察和三项自评纳入 `scripts/browser-recovery-checks.mjs`。
- macOS WKWebView 的首个测试窗口处于隐藏状态，页面没有获得焦点。改用可接收焦点的临时窗口后，12 页的标题和 108 个选项、勾选项都能完整显示。WebKit 用程序设置焦点，Chrome 用模拟按键。未用读屏软件或实体手机验证。
- 根路径和项目子路径各构建 152 个页面，115 项单测、两套静态检查、根路径完整 Chrome 回归和子路径浏览器检查均通过。额外检查了 152 页两种主题的 33,636 个纯色背景文字节点，未发现低于脚本阈值的页面。54 篇教程在五档宽度下通过 200 处图示文字和 120 个表格布局检查。覆盖范围不含所有背景、字号和辅助技术。
- [CI #38](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52451333191) 和 [Pages #16](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52451498949) 成功，部署提交为 `5aa1efa`。重新比对 152 个线上 HTML 文档的标题、语言、正文和对应网址，逐页确认 12 个练习页面的焦点样式已更新，浏览器核对搜索、双语切换、照片排查、六个练习、静态说明与失效链接。个人主页根路径的 HTML 与本轮发布前一致。截图及临时浏览器记录保存在本地。

## 读者入口与发布核对（2026-12-29）

- `e7566dd` 将画幅、光圈和景深对照接到教程与计算器。`da1ac13` 把读者从[照片模糊排查](https://ruoyuguan.github.io/photography-field-guide/zh-cn/learn/exposure/shutter-speed/#blur-check)带到复拍、筛选、[导出检查](https://ruoyuguan.github.io/photography-field-guide/zh-cn/learn/workflow/backup-and-export/#export-size)和练习。两批随 [Pages #14](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52443282022) 发布。未新增栏目、存储键或照片处理权限。
- 公网复查发现搜索结果显示标题分词和别名字段，失效的中文网址也会显示英文菜单。新断言在修复前的构建上复现了两项问题。`f3732a7` 保留索引中的检索词，隐藏内部标签。Pages 仍返回真实的 404 和 `noindex`。中文路径在原网址显示中文标题、导航与返回链接。禁用脚本时，共用错误页提供中英首页入口。
- macOS WKWebView 限制页面脚本时，`noscript` 内的说明没有显示。26 个中英目录、任务和工具页面改为先提供可读说明，在对应交互启动后隐藏。Chrome 在两种部署路径上分别检查这 26 页的静态与交互状态，也单独测试了画幅系数工具和轻量后期练习的外部脚本加载失败。根路径可用 `PFG_BROWSER_SCOPE=recovery pnpm test:browser` 复测。
- 本地使用 Node.js 24.24.0 和 pnpm 10.34.9。`pnpm format:check`、`git diff --check`、115 项单测全部通过。根路径与 `/photography-field-guide` 各生成 152 个 HTML 文件，类型检查 0 错误、0 警告、3 个旧模板提示。两套 smoke 和产物检查覆盖 8 个失效或停用地址、旧锚点、资源、语言链接与搜索。226 处引用涉及 74 个不同地址，本次只检查引用结构，未重审外部原文。
- 根路径完整 Chrome 回归、项目子路径检查、两个轻量后期独立脚本通过。两种路径各 54 个 Learn 标题均首位命中。本机临时 WKWebView 在 390 × 844 下复测搜索、快门示例、双语错误页，在 320 × 640 下限制页面脚本，复查静态入口和说明。没有开展真机拍摄、真实读者试用或全面 WCAG 审核。
- [CI #37](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52447268232) 与 [Pages #15](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52447448790) 均通过。部署记录与工作流的 SHA 一致。公网核对了 150 个站点地图条目和两个可直接访问的错误页文件，逐一比对标题、语言、正文文本及对应地址。两份错误页文件直接访问返回 200，访问不存在的中英文网址均返回 404。另核对 4 个清单图标、2 个分享图资源及项目路径。个人主页根地址返回的 HTML 与发布前逐字节一致。
- 匿名 Chrome 从公网走查双语搜索及结果的无障碍树、语言切换、快门与曝光、筛选返回、备份导出与轻量后期的重试和刷新。复查了 1366 × 768 桌面、390 × 844 深色触控模拟和 320 × 640 禁用脚本视口。检查只使用临时浏览器数据。项目首页实测 `Cache-Control: max-age=600`，带有 `ETag` 和 `Strict-Transport-Security`。Pages 的上传与部署步骤各有一条 Node.js 20 弃用提示，两步实际均成功。

<details>
<summary>截至 2026-12-25 的历史发布记录</summary>

中文排版与 D11 批次先在隔离副本 `audit-current` 中施工和验收，随后同步到正式开发目录，以 `8052887` 提交并推送至 `origin/main`，由 [GitHub Pages 工作流 #6](https://github.com/ruoyuguan/photography-field-guide/actions/runs/46409616186) 发布。D13 已以 `cf6aaf7` 随 [GitHub Pages 工作流 #7](https://github.com/ruoyuguan/photography-field-guide/actions/runs/46413809421) 发布，中英文用途页均已公网复核。D14 与 D15 直接在正式目录实现，已提交、同步至 `origin/main` 并纳入当前 Pages 发布。D16 已以 `0d25c0f` 提交并同步至 `origin/main`，由 [GitHub Pages 工作流 #9](https://github.com/ruoyuguan/photography-field-guide/actions/runs/46791490719) 发布，中英文专题页均已公网复核。D04 历史画幅第一组、基础学习闭环审查及“分辨率与真实画质”专题、“动态范围与直方图”专题分别保存为 `67b74fe`、`84a75d8` 和 `c3352e0`，三批已一并推送至 `origin/main`，由 [Pages 运行 51609662555](https://github.com/ruoyuguan/photography-field-guide/actions/runs/51609662555) 完成 build 与 deploy。公开中英文动态范围专题及真实画质、D04 页面均已实际读取复核。发布记录补记 `4598870`、测光专题 `78ef774`、既有内容完整度改造 `57ed32a`、发布检查修正 `fcdd35f` 和直方图术语修正 `7b2b6d7` 均已推送至 `origin/main`；最终 [Pages 运行 51730793744](https://github.com/ruoyuguan/photography-field-guide/actions/runs/51730793744) 的 build 与 deploy 均成功。公开首页及本次抽查的中英文内容已复核，当时的公开代码版本为 `7b2b6d735396d4b16ecc9ad635bebbb93e97d26b`；记录时原仓库 `main` 与 `origin/main` 一致。

</details>

## 目录与版本

开发目录为 `/Users/ruoyu/photography-field-guide`。相机分类首批以 `de29771` 提交并推送至 `origin/main`，随后由 [GitHub Pages 工作流 #3](https://github.com/ruoyuguan/photography-field-guide/actions/runs/42144652423) 发布。第二批源码以 `93d0ed3` 推送。三机对照与分类挑战随 `3adad67` 由 [GitHub Pages 工作流 #4](https://github.com/ruoyuguan/photography-field-guide/actions/runs/42214912860) 发布。Pentax 17 案例以 `93c65be` 推送至 `origin/main`。本次发布批次包含 Pentax 17 档案和半格预设，以及即显流程、胶片工艺、快门、对焦和机身形态详情。发布记录见 [GitHub Pages 工作流](https://github.com/ruoyuguan/photography-field-guide/actions/workflows/pages.yml)。更早的交接基线为 `95f19f4`，MVP 提交为 `e6087c5`。

Pages 工作流限定摄影仓库的 `main` 分支，采用手动触发。首发步骤见 [MVP 发布说明](MVP_RELEASE.md)。

## 当前内容与工具

- 54 份中英 Learn 文档，包含 26 组主题教程和一组导览。
- 80 条结构化记录，其中 79 条公开。包括 42 个术语、16 个相机知识维度、14 个资源（13 个公开，1 个待复查）、4 台相机、1 支镜头和 3 条样片范围记录。
- 152 个静态 HTML 页面，英文默认，中文位于 `/zh-cn/`。16 个相机知识维度均有双语详情；三个工具分别解释等效焦距、曝光档位和画幅尺寸。
- 六个双语练习任务依次覆盖光线、主体与背景、城市三张照片、筛选复盘、备份导出和轻量后期。目录建议基于当前浏览器的完成状态，读者可以直接进入任意任务。

## 从照片拍糊到复拍与交付（2026-12-26，本地验收）

`1ee61cd` 补记上次发布。`main` 在这个基线上已有光学检查点 `e7566dd`，远端 `main` 核对时仍为 `1ee61cd`。12 月 26 日验收时，这组修订尚在本地，旧 stash 未应用，当时公开版本为 `7b2b6d7`。12 月 29 日以 `da1ac13` 提交并发布。

- 从首页和导览按照片现象直达双语教程。保留 152 页、3 种工具和 6 个任务。读者可以先看示意或做预测，再选择一次实际复拍，也可以从筛选步骤往返查看原因。
- 校准快门位移、曝光工具初值和键盘档差。区分受光、成片明暗与噪声。补上自动模式和固定光圈设备的替代操作、白平衡与风格比较、备份恢复失败时的处理、冲印与网页尺寸判断。修复轻量后期改选后沿用旧反馈的问题。
- 修复小屏图注、表格、深色文字、章节遮挡、双语深层跳转和中文检索。442 个旧章节地址均有唯一目标，其中 156 个保留旧名。两种构建的 54 个完整标题检索均首位命中。样片仅按可见图注说明组合，访问受限的旧 ISO 资料保留复查记录。[来源核对](REFERENCE_LINKS.md)涵盖 74 个不同的教程引用网址。
- `pnpm test:unit` 115 项通过。根路径、项目子路径的构建、smoke、静态检查和两项轻量后期产物检查通过。类型检查 0 错误、0 警告、3 个旧模板提示。完整 Chrome 回归、各专项、独立教程与练习、格式和差异检查通过。独立脚本的默认输出与历史证据分开。`dist/` 已恢复根路径。
- [本轮审查与截图目录](BLUR_REVIEW.md)记录问题、命令和覆盖范围。[学习路径复核](LEARNING_LOOP_REVIEW.md)记录下一轮应观察的读者问题。本轮只做了开发者走查与自动检查，未做真实读者试用、跨设备实拍或全面 WCAG 审核。

## 画幅、等效焦距、光圈与景深（2026-12-26，本地验收）

起点为 `1ee61cd`。开工时 `main` 工作区干净，`origin/main` 与 HEAD 一致，另有一条旧 stash，未应用或改动。验收时 `git ls-remote origin refs/heads/main` 仍为同一提交。以下改动先保存为本地检查点 `e7566dd`，12 月 29 日随 `da1ac13` 推送并发布。

- 修订四组双语教程、两组共享图示及三项原生自测。全画幅和 X-T5 在同一比例下居中叠放。光圈实验固定 ISO，明确使用手动曝光。景深实验先只移背景，再改变光圈并补偿快门时间。相关术语、镜头指南及教程链接同步更新。[十项来源及适用范围](REFERENCE_LINKS.md)和[学习路径复核](LEARNING_LOOP_REVIEW.md)另有记录。
- 导览、侧栏和前后翻页统一。两种语言各 27 个 Learn 页面逐一比较，另核对各自的前置课均排在本课之前。两项基础计算器均可从搜索进入并能返回教程。画幅系数工具保留默认 APS-C 示例，增加 X-T5 预设，修正远景宽度零值和近摄限制。学习页与计算器共用 X-T5 尺寸。
- Node.js 24.24.0、pnpm 10.34.9。运行 `pnpm test:unit` 共 103 项通过。先在 `SITE_BASE=/photography-field-guide` 再在 `SITE_BASE=/` 下执行 `pnpm build`、`pnpm test:smoke`、`pnpm test:build`、`node scripts/check-lightweight-editing-practice.mjs`，两次各 152 页、8 条缺失或退役路由均符合预期。类型检查 0 errors、0 warnings，5 个既有模板 hints。最终 `dist/` 为根路径版本。
- 根路径产物上执行 `PFG_BROWSER_SCOPE=optics pnpm test:browser` 和全站 `pnpm test:browser`。首次专项检查暴露中文页加载时控件尚未就绪、结果详情折叠，以及翻页过渡时文档根节点尚未建立。调整等待条件并展开结果后复测通过。两次最终检查均无未捕获页面异常。覆盖中英文工具全名搜索与教程往返、预设与手动输入、参数重置、图示位置及比例、键盘、触控、深层切换、禁用脚本、320／390／683 px 布局。全站另含分类、练习进度及受限存储等既有回归。
- 复核 `sensor-area`、`depth-comparison` 和 `depth-feedback` 各两张截图，分别为英文 1366 × 768 与中文深色 390 × 844。目标图示、图例和展开答案可读。截图可在上述浏览器命令中设置 `PFG_SCREENSHOT_DIR` 重新生成。本轮未做真实读者试用、真实相机实验或全面 WCAG 审核。

## D04 历史画幅第一组（2026-12-24，本地检查点）

- 双语 `/cameras/format/#historical-film-formats` 分开解释胶片包装、标称画框名称与设备实际曝光窗口，说明 135／120／220 编号不是曝光宽度，120 可对应多种画框，220 的片长与背纸差异不等于更大画框，张数也须以具体机身、后背、片夹及设置为准。
- 四个同比例实例为 645 的 56 × 41.5 mm、6×6 的 56 × 56 mm、6×7 的 55 × 69 mm、6×9 的 56 × 82.6 mm；正文另列 Mamiya 7 II 的 56 × 69.5 mm，避免把同一标称名称当成统一精确尺寸。画幅比较工具新增 645、6×7、6×9 三个预设，现共十种，默认对照和半格专用页保持不变。
- 三组原生 `<details>` 自测共六个独立反馈，无 JavaScript 也可阅读。新指南与画幅教程、胶片工艺、系统历史、画幅比较工具形成双语往返；锚点直接落在可聚焦标题上。
- RICOH 645NII、FUJIFILM GX680III 官方规格，Mamiya 7 II 与 Fujifilm GW690III 原版说明书的第三方存档，以及 The Darkroom 的 220 指南均于 2026-12-24 实际核查。GW690III 的实际文本为 56 × 82.6 mm，未采用候选记录中的 56 × 84 mm；存档说明书未冒充厂商当前网站。Pentax 17 既有官方来源及原核查日保持不变。
- 在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check`、101 项单测、根路径和 `/photography-field-guide` 的 146 页构建、`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 ScrewFast hints；最终 `dist` 已恢复根路径配置。
- 分类专项与完整 Chrome 回归均无页面异常，覆盖四种画框的浏览器实测比例、双语六项反馈、四类学习往返、锚点焦点与可见位置、100 组画幅组合、真实 Pagefind 搜索、深层语言切换、无 JavaScript、320／390／683 px 布局及 390 × 844 中文深色触控。验收中修正了相对链接的测试匹配和 Pagefind 异步占位等待；未改动 D14／D15 内容或放宽其目标断言。
- 人工查看了 `film-formats-zh-1366x768.png`、`film-formats-zh-dark-390x844.png` 与 `film-format-check-zh-dark-390x844.png`：画框共同比例、中文长文、展开反馈与手机布局清晰，无横向溢出。截图目录为 `/Users/ruoyu/Documents/kimi/tasks/2026-10-28/13-30-24-c1663a01/audit-evidence/2026-12-24-d04-film-formats/full-browser`。
- 本批未做真实读者试用或全面 WCAG 审核，自动测试和人工截图检查不代表读者验证。D04 已保存为本地提交 `67b74fe`，已推送至 `origin/main`，并由 Pages 运行 `51609662555` 发布；公开对应内容已复核；其余历史画幅继续保留在覆盖计划中。

## 基础学习闭环审查与分辨率专题（2026-12-24，本地已验收）

- 依据 [基础学习闭环审查](LEARNING_LOOP_REVIEW.md) 盘点既有学习路径，确认 C1–C6 已形成观察、拍摄、筛选、备份和轻量后期的闭环。本批优先补齐“高像素不等于真实细节”的排查链，不重做练习系统或增加第三套进度存储。
- 双语 `/learn/image-quality/resolution-and-image-quality/` 区分像素数量、采样与可辨细节，串联场景、镜头、传感器、处理和输出；解释像差、MTF 条件、衍射、对焦、运动、降噪、锐化、插值、压缩及观看条件。原创静态链路图不是测量结果或实拍样片。
- 两项原生 `<details>` 自测无 JavaScript 也可阅读。专题已接入 Learn 导览，以及画幅、光圈、快门、自动对焦、文件格式、照片复盘六组教程；与 C4 形成双语往返，原片和导出继续由 C5、C6 解释。
- FUJIFILM X-T5 官方规格、Cambridge in Colour 两篇教程、Edmund Optics MTF 资料和 Adobe Lightroom 锐化说明均于 2026-12-24 实际打开阅读；具体支持范围已写入 [重要网址汇总](REFERENCE_LINKS.md)。
- 在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check`、101 项单测、根路径和 `/photography-field-guide` 的 148 页构建、`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 hints；最终 `dist` 已恢复根路径配置。
- 完整 Chrome 回归无页面异常，覆盖中英内容、五阶段链路、1366 × 768 首屏简答、键盘展开、双向深层语言切换、真实 Pagefind 搜索 `resolution`／`真实画质`、专题与 C4 及复盘教程往返、无 JavaScript、320／390／683 px 布局，以及 390 × 844 中文深色可信触控。
- 人工查看了 `resolution-chain-en-1366x768.png`、`resolution-chain-zh-dark-390x844.png` 与 `resolution-check-zh-dark-390x844.png`：英文无硬断词，中文链路、展开答案和手机布局清晰，无横向溢出。证据目录为 `/Users/ruoyu/Documents/kimi/tasks/2026-10-28/13-30-24-c1663a01/audit-evidence/2026-12-24-resolution-image-quality`。
- 本批未做真实读者试用或全面 WCAG 审核。专题与文档已保存为本地提交 `84a75d8`，已推送至 `origin/main`，并由 Pages 运行 `51609662555` 发布；公开对应内容已复核。代表设备档案暂缓；后续依据闭环审查、问题库和已有内容完整度选择缺口，不以页面数量作为完成度。

## 动态范围与直方图专题（2026-12-24，本地已验收）

- 双语 `/learn/exposure/dynamic-range-histograms/` 区分场景、相机捕获、已呈现文件和显示／打印四种动态范围语境，解释比值、档位与测量条件；直方图只表示影调值上的像素分布，不提供空间位置或普遍正确的山形。
- 三张原创静态图分别展示暗部为主、分布较宽和亮部为主，柱高独立归一化，明确不是照片、测量结果或截断诊断。正文覆盖偏左／偏右误区、高光与阴影截断、RGB 单通道、重要细节优先级、向右曝光条件，以及呈现预览与 RAW 数据的区别。
- X-T5 实例只按官方英文说明书记录直方图显示、RGB 与过曝闪烁、DYNAMIC RANGE 和 D RANGE PRIORITY 的选项及 ISO 条件。中文菜单名称为功能释义并保留英文，未声称核验中文固件原文。
- `−1 EV／0 EV／+1 EV` 控制变量实验要求记录真实光圈、快门和 ISO，再进入 C4 复盘。两项原生 `<details>` 自测无 JavaScript 也可阅读；专题接入 Learn、曝光补偿、ISO、分辨率、文件格式、照片复盘与轻量后期，没有新增任务、上传或进度存储。
- Cambridge in Colour 四篇教程与 FUJIFILM X-T5 两个说明书页面均于 2026-12-24 实际打开阅读；具体支持范围已写入 [重要网址汇总](REFERENCE_LINKS.md)，没有转载或热链第三方照片、图表、测试图卡或 EXIF。
- 在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check`、101 项单测、根路径和 `/photography-field-guide` 的 150 页构建、`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 hints；最终 `dist` 已恢复根路径配置。
- 专项及完整 Chrome 回归无页面异常，覆盖中英内容、三个图示、1366 × 768 首屏简答、原生键盘展开、双向深层语言切换、真实 Pagefind 搜索 `histogram`／`直方图`、双语“专题 → C4 → 复盘教程 → 专题”往返、无 JavaScript、320／390／683 px 布局，以及 390 × 844 中文深色可信触控。
- 人工查看了 `histogram-examples-en-1366x768.png`、`histogram-examples-zh-dark-390x844.png` 与 `histogram-check-zh-dark-390x844.png`，并浏览完整回归的 71 张截图索引：图示、中文长文、展开答案与手机布局清晰，未发现新增横向裁切、重叠或不可读结果。证据目录为 `/Users/ruoyu/Documents/kimi/tasks/2026-10-28/13-30-24-c1663a01/audit-evidence/2026-12-24-dynamic-range-histograms`。
- 验收中修正了新专题五组相对链接及对应断言，没有放宽既有目标。本批未做真实读者试用或全面 WCAG 审核；改动已保存为 `c3352e0` 并推送至 `origin/main`，由 Pages 运行 `51609662555` 发布，中英文公开专题均已实际读取复核。后续继续依据闭环审查和问题库选择已有体系中的缺口。

## 测光模式与自动 ISO 专题（2026-12-24，本地已验收）

- 完整度审查发现既有 P/A/S/M、曝光补偿、ISO 和直方图教程尚未连成“测光区域 → 补偿目标 → 自动参数 → 结果复核”的基础路径，Auto ISO 最低快门的限制也不够明确。本批因此补齐学习链，而不是增加代表设备档案。
- 双语 `/learn/exposure/metering-modes/` 用四幅原创概念图区分多重／评价／矩阵、中央重点、点和平均测光，说明区域权重、主体反射率、对焦与测光的区别，以及 P/A/S/M 和固定／自动 ISO 的控制权。
- X-T5 实例只按官方英文说明书写明测光选项、对焦联动开关及检测条件，以及 AUTO1／2／3、最高 ISO 和最低快门的限制。最低快门不是绝对保证；中文菜单名称为功能释义并保留英文。
- 控制变量实验要求预测、逐帧记录实际参数并解释一个重要影调或运动取舍。两项原生 `<details>` 自测无 JavaScript 也可阅读。专题接入双语 Learn、P/A/S/M、曝光补偿、ISO、动态范围、D11 和 C4，没有新增任务、上传或进度存储。
- Cambridge in Colour 测光教程与 FUJIFILM X-T5 三个说明书页面均于 2026-12-24 实际打开阅读；支持范围已写入 [重要网址汇总](REFERENCE_LINKS.md)，没有复制或热链第三方照片、图示或 EXIF。
- 在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check`、101 项单测、根路径和 `/photography-field-guide` 的 152 页构建、`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 hints；最终 `dist` 已恢复根路径并再次通过构建、smoke 和产物检查。
- 专项及完整 Chrome 回归无页面异常，覆盖中英内容、四个图示、1366 × 768 首屏简答、键盘展开、双向深层语言切换、真实 Pagefind 搜索 `metering modes`／`测光模式`、双语 D11 及“专题 → C4 → 复盘教程 → 专题”往返、无 JavaScript、320／390／683 px 布局，以及 390 × 844 中文深色可信触控。
- 人工查看了 `metering-modes-en-1366x768.png`、`metering-modes-zh-dark-390x844.png` 与 `metering-check-zh-dark-390x844.png`：图示、中文长文、展开答案与深色手机布局清晰，无横向裁切。验收实际修复了复盘教程返回入口和 13 处中文列表加粗标记，并新增原始 Markdown 防回归断言。证据目录为 `/Users/ruoyu/Documents/kimi/tasks/2026-10-28/13-30-24-c1663a01/audit-evidence/2026-12-24-metering-modes`。
- 本批未做真实读者试用或全面 WCAG 审核。新专题已保存为 `78ef774`，与此前发布记录补记 `4598870` 及后续内容完整度改造一并推送；最终由 Pages 运行 `51730793744` 发布。

## 既有内容完整度改造与最终发布（2026-12-25，已发布）

- 本轮以既有内容的术语、科学表述、自然表达和学习衔接为主，不新增页面或路由。主体改动覆盖 33 个文件：ISO 改以信号与画面亮度组织，曝光三角补全比较条件，RAW／EXIF／TIFF 与轻量后期分清处理边界，导览顺序和练习衔接得到调整；读者界面的 C1–C6 阶段编号及生硬措辞被移除或改写。
- crop factor 的中文正文统一为“画幅系数”，“裁切系数”保留为检索别名；直方图 clipping 统一为“截断”，并说明它不是画面裁切。Adobe、Cambridge in Colour 和 FUJIFILM X-T5 官方规格等相关来源按实际核查范围使用，未机械刷新未重新阅读来源的审核日期。
- `format:check`、101 项单测、根路径与 `/photography-field-guide` 的 152 页构建、`test:smoke`、`test:build` 和完整 Chrome 回归均通过；类型检查为 0 errors、0 warnings、5 个既有 hints。人工抽看中英桌面、中文深色移动端、学习入口、练习目录和教程截图，未做真实读者试用或全面 WCAG 审核。验收证据位于 `/Users/ruoyu/Documents/kimi/tasks/2026-10-28/13-30-24-c1663a01/audit-evidence/2026-12-24-content-quality`。
- 主体改造以 `57ed32a` 提交，并与 `4598870`、`78ef774` 一并推送。首次 Pages 运行 `51729876015` 在发布专用轻量后期检查中失败，原因是旧断言仍要求读者可见的 `Practice C6`／`练习 C6`；部署未执行。`fcdd35f` 只更新两条可见文案断言，保留内部 C6 存储键和进度逻辑，随后 Pages 运行 `51730282120` 成功。
- 公网复核时又发现直方图图注残留“诊断裁切”，以 `7b2b6d7` 修正为“诊断截断”。最终 [Pages 运行 51730793744](https://github.com/ruoyuguan/photography-field-guide/actions/runs/51730793744) 的 build 与 deploy 均成功，公开代码版本为 `7b2b6d735396d4b16ecc9ad635bebbb93e97d26b`。公开首页、ISO、中文词典、轻量后期及直方图页面均已实际读取；最终术语和本地／远端同步状态已复核。工作流仅有上游 Actions 的 Node.js 20 弃用提醒，未影响发布。

## 中文排版与 D11（2026-11-30，已发布）

- 16 份中文 Learn MDX 仅修复实际可见的 Markdown 粗体标记，并扩展构建检查到全部 HTML 页面。干净产物的全站扫描为 138 份 HTML、0 个受影响文件、0 行可见 `**`。
- 双语 `/cameras/exposure-control/` 已覆盖硬件与快门控制、PASM 与 Auto ISO、测光与曝光补偿、IBIS／OIS，以及包围与呈现。两个手持情境分别讨论静止主体和移动人物，三组原生展开自测逐选项解释反馈。
- 内容明确区分手动曝光与纯机械操作、ISO 与入射光子、防抖与主体运动，并说明曝光补偿所依赖的自动变量、包围曝光的运动一致性问题，以及 Dynamic Range 菜单不等于通用测量分数。
- 在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check`、100 项单测、根路径和 `/photography-field-guide` 的 138 页构建、`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 ScrewFast hints。
- 完整 Chrome 回归无页面异常。分类专项覆盖中英文搜索、直达路由、学习链接、键盘操作、无 JavaScript 反馈、320／390／683 px 布局，以及 390 × 844 中文深色触控；人工查看了中文 1366 × 768 和手机截图。
- 旧 `dist` 曾出现 120 份带空格编号的 HTML 副本。旧产物已整体保留，干净重建后只有 138 份正常 HTML、0 份编号副本；根路径 smoke、产物检查和全站可见标记扫描再次通过。未把编号副本计为站点页面，也未将其归因为 Astro 的正常行为。
- 本批以 `8052887ae2e910c9141063a8a59b550a27f8c5ee` 推送，Pages 工作流 #6 的 build／deploy 均成功，中英文首页及双语 `/cameras/exposure-control/` 公网返回 HTTP 200。本批未做真实读者试用；用户暂不安排读者证据，它不作为当前开发前置。

## D13 用途与专业领域（2026-11-30，已发布）

- 双语 `/cameras/applications/` 从目的、主体与接触、运动、现场条件、输出和责任六个问题展开，把纪实、街头、人像、商业、时尚、风景、建筑、野生动物、体育、航拍、科学成像、天文摄影、显微成像、机器视觉、监控成像和电影摄影共 16 类名称转化为任务说明。
- 四个实例分别讨论街区记录、野生鸟类、夜空与机器视觉测量；三组原生 `<details>` 自测的六个选项均提供独立解释，关闭 JavaScript 后仍可阅读。六篇相关教程和 C1–C4 练习入口已实际往返检查。
- Tate、Audubon、NASA 和 A3 四个来源于 2026-11-30 实际打开阅读，分别支持纪实选择与视角、鸟类福祉与后退、稳定支撑与曝光试验、已知参照与测量验收等具体论断。页面不把题材名称写成器材类别、画质等级或通用参数。
- 在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check`、100 项单测、根路径和 `/photography-field-guide` 的 140 页构建、`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 ScrewFast hints；干净产物为 140 份正常 HTML、0 份带空格编号副本。
- 完整 Chrome 回归无页面异常。新页检查包括双语搜索、分类键盘入口、16 个用途与四个实例计数、全部选项反馈、六个教程与四个练习链接、深层语言切换、无 JavaScript、320／390／683 px 布局，以及 390 × 844 中文深色触控。
- 人工查看了 `phase-d13-chrome/applications-zh-1366x768.png` 和 `applications-check-zh-dark-390x844.png`：桌面任务卡排列正常，手机自测反馈完整可见，没有横向裁切。截图目录为 `/Users/ruoyu/Documents/kimi/tasks/2026-10-28/13-30-24-c1663a01/phase-d13-chrome`。
- 本批未做真实读者试用，自动测试和人工截图检查不代表读者验证。改动已以 `cf6aaf7` 提交并同步至 `origin/main`，由 [Pages 工作流 #7](https://github.com/ruoyuguan/photography-field-guide/actions/runs/46413809421) 发布；中英文 `/cameras/applications/` 均已实际打开复核。

## D14 特殊成像（2026-11-30，已发布）

- 双语 `/cameras/specialized-imaging/` 以波段、空间与方向、距离、时间响应、扫描与运动五个问题组织四组共 17 类系统。每组分别说明测量对象和解释边界，并连接数码成像、快门速度、ISO 和等效焦距四篇教程。
- 三组原生 `<details>` 自测的六个选项均有独立反馈，无 JavaScript 时也可展开比较。内容区分近红外反射与热辐射、紫外反射与紫外诱导可见发光、多光谱与高光谱、深度输出与 ToF 方法、高速逐帧与异步事件、线扫描与 TDI、门控强度与公制深度、光子事件与亮度变化事件。
- UBC、Stanford、TI、NASA、AIC、USGS、Teledyne DALSA、MIT、事件视觉综述、NIBIB、Princeton 和 Hamamatsu 共 12 条来源均于 2026-11-30 实际打开阅读。MIT PDF 文本提取质量有限，因此只用于支持帧率、分辨率、曝光和存储取舍等宽泛表述。
- 在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check`、100 项单测、根路径和 `/photography-field-guide` 的 142 页构建、`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 ScrewFast hints。
- 分类专项与完整 Chrome 回归均无页面异常。新页检查包括双语五个问题、四个分组、17 个字段与六个选项反馈、四篇教程往返、分类键盘入口、真实 Pagefind 搜索、深层语言切换、无 JavaScript、320／390／683 px 布局，以及 390 × 844 中文深色触控。
- 人工查看了 `specialized-imaging-zh-1366x768.png` 和 `specialized-check-zh-dark-390x844.png`：桌面长文与五个问题排列正常，手机自测反馈完整可见，没有横向裁切。截图目录为 `/Users/ruoyu/Documents/kimi/tasks/2026-10-28/13-30-24-c1663a01/audit-evidence/2026-11-30-d14-specialized-imaging/taxonomy`。
- 本批未做真实读者试用或全面 WCAG 审核，自动测试和人工截图检查不代表读者验证。改动已提交并同步至 `origin/main`；由 [Pages 工作流 #8](https://github.com/ruoyuguan/photography-field-guide/actions/runs/46436203762) 发布。

## D15 文件与后期（2026-11-30，已发布）

- 双语 `/cameras/workflow/` 以拍摄、显影、主文件、交付和保存五个阶段组织四组共 16 个文件与工作流概念，说明每项记录、转换和恢复条件，并连接 RAW／JPEG／EXIF、胶片模拟、轻量后期、备份与导出四篇教程。
- 三组原生 `<details>` 自测的六个选项均有独立反馈，无 JavaScript 时也可展开比较。内容明确区分 RAW 与无损保证、DNG 线性转换与可逆性、HEIF 容器与编码、TIFF 与 RAW、色彩空间与配置、胶片模拟与真实胶片、Log 与 RAW，以及技术 LUT 与创意 LUT。
- Adobe、FUJIFILM、美国国会图书馆、ICC、ARRI、FADGI 和 Google Research 等 12 条来源均于 2026-11-30 实际打开阅读，分别支持文件格式、转换边界、元数据、色彩管理、Log／LUT、保存和计算摄影等具体论断。
- 在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check`、100 项单测、根路径和 `/photography-field-guide` 的 144 页构建、`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 ScrewFast hints。
- 分类专项与完整 Chrome 回归均无页面异常。新页检查包括双语五个阶段、五个引导问题、四个分组、16 个字段与六个选项反馈、四篇教程往返、分类键盘入口、真实 Pagefind 搜索、深层语言切换、无 JavaScript、320／390／683 px 布局，以及 390 × 844 中文深色触控。
- 人工查看了 `workflow-zh-1366x768.png` 和 `workflow-check-zh-dark-390x844.png`：桌面长文与五阶段卡片排列正常，手机自测反馈完整可见，没有裁切、重叠或横向溢出。截图目录为 `/Users/ruoyu/Documents/kimi/tasks/2026-10-28/13-30-24-c1663a01/audit-evidence/2026-11-30-d15-workflow/taxonomy`。
- 本批未做真实读者试用或全面 WCAG 审核，自动测试和人工截图检查不代表读者验证。改动与 D14 一起提交并同步至 `origin/main`；由 [Pages 工作流 #8](https://github.com/ruoyuguan/photography-field-guide/actions/runs/46436203762) 发布。

## D16 系统与历史（2026-12-02，已发布）

- 双语 `/cameras/history/` 以 14 个时间线节点和九条系统主线展开大画幅与 120／135、胶片单反、旁轴、自动曝光与自动对焦、早期数码／CCD、CMOS、DSLR 到现代无反、数码中画幅，以及手机计算摄影。内容强调不同系统的组合与共存，不把历史写成新技术依次淘汰旧技术的直线。
- 三组原生 `<details>` 自测的六个选项均有独立反馈，无 JavaScript 时也可展开比较。内容区分原型、专利、公开发布、商业上市、技术转移与后续采用，并连接画幅、取景光路、数码成像、自动对焦四篇教程及画幅比较工具。
- Kodak、Science Museum Group、Leica、Nikon、Canon、Konica Minolta、IEEE、NASA、Panasonic、FUJIFILM 与 Google Research 的 12 条来源均于 2026-12-02 实际打开阅读，按具体支持范围记录；厂商“世界第一”只按声明范围表述，不据此补写未经核查的绝对优先权。
- 在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check`、100 项单测、根路径和 `/photography-field-guide` 的 146 页构建、`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 ScrewFast hints。
- 分类专项与完整 Chrome 回归均无页面异常。新页检查包括 14 个有序节点、九条主线、六个选项反馈、四篇教程与画幅工具往返、分类键盘入口、真实 Pagefind 双语搜索、深层语言切换、无 JavaScript 全部反馈、320／390／683 px 布局，以及 390 × 844 中文深色触控。
- 人工查看了 `history-zh-1366x768.png` 和 `history-check-zh-dark-390x844.png`：桌面时间线与正文清晰，手机自测反馈完整可见，没有裁切、重叠或横向溢出。截图目录为 `/Users/ruoyu/Documents/kimi/tasks/2026-10-28/13-30-24-c1663a01/audit-evidence/2026-12-02-d16-history`。
- 本批未做真实读者试用或全面 WCAG 审核，自动测试和人工截图检查不代表读者验证。实现以 `0d25c0f` 提交并同步至 `origin/main`，由 [Pages 工作流 #9](https://github.com/ruoyuguan/photography-field-guide/actions/runs/46791490719) 发布，build 与 deploy 均成功。
- 线上中英文 `/photography-field-guide/cameras/history/` 均实际返回 HTTP 200，并核对专题标题、14 个节点、九条主线、三组自测、规范网址、相关教程和来源链接。工作流另报告两条 Node.js 20 弃用警告，未影响本次部署；后续升级相关 Actions 时单独回归。

## 依赖维护核查（2026-11-30）

- 通过 GitHub 公开只读 API 核对五个以 `a82ca6f` 为基线的开放 PR。#6 Tailwind Vite 插件、#7 Starlight、#9 MDX 和 #10 Prettier 组均显示可干净合并，format／build 检查成功；#8 Astro 7.4.7 虽可合并，但状态不稳定，build 已失败，不能直接合并。
- 只读 `pnpm outdated` 还观察到 Astro 7.4.13、Starlight 0.43.2、MDX 8.1.6、sitemap 3.7.6、Tailwind／Vite 插件 4.3.5、Preline 5.1.0、Prettier 3.10.1、prettier-plugin-astro 1.1.2、TypeScript 7.0.2、sharp 0.35.6、GSAP 3.15.1 和 Lenis 1.3.29 等候选版本。该命令以退出码 1 表示存在更新，不是测试失败。
- 本轮没有修改依赖版本、lockfile 或合并 PR。远端 PR 的检查和兼容结论只覆盖其旧基线，不能代替当前中文排版与 D11 改动的独立验证；后续若升级，须在本批改动基础上单独检查和回归。

## 相机分类首批（2026-11-06）

- `/cameras/` 提供 16 个组织维度。每个维度先用一个问题说明分类依据，再提供边界提示与相关入口。记录介质、取景结构、镜头系统、画幅、传感器技术、传感器结构和彩色采样已有独立的双语详情。
- Glossary 共用原有词库。SLR、DSLR、无反、CCD、CMOS、X-Trans、固定镜头和定焦镜头新增双语详情与交叉链接。其余词条可在原词典中搜索和直接链接。
- X-T5 器材档案用七个维度展示它如何同时属于多种分类，分类标签链接到对应维度或术语。
- Learn 新增取景光路教程，以原创图示解释单反、双反、联动测距旁轴和数码无反的取景光路。
- `/tools/format-comparison/` 按同一毫米比例绘制两个代表性记录区域，显示尺寸、面积、长宽比、面积比和相对 36 × 24 mm 参考框的对角线系数。胶片标称规格、实际曝光开口与数码传感器尺寸分别说明。

[架构与覆盖计划](CAMERA_TAXONOMY_PLAN.md) 保留全部 16 个维度的术语清单、15 项物理主题和 16 个相机案例。总览以短解释覆盖 16 维，深度内容按证据和读者问题分批补充。

最终构建在根路径和 `/photography-field-guide` 子路径各生成 120 个页面，两种路径的 smoke 和产物检查均通过。98 项单元测试通过。根路径的 Chrome 分类专项和整站回归均通过，包含搜索、键盘、触控、双语切换、深色窄屏和无脚本回退。命令、截图和整站回归见 [分类首批验收](CAMERA_TAXONOMY_REVIEW.md)。

发布后，从公网核对了中英文分类、DSLR 术语、取景教程与画幅比较工具，以及 X-T5 档案。九个页面均返回 HTTP 200，并核对了语言、规范网址和对应语言链接。浏览器实际从英文分类页切到中文，并用中文搜索「取景光路」找到对应教程。

## 相机分类第二批

- 新增 GFX100RF 与 Nikon D200 的双语器材档案，按厂商资料记录规格与分类。分类页把两台相机和 X-T5 放在同一个对照区，从取景结构、镜头系统、画幅和传感器技术四个维度比较。
- 对照区与器材档案双向链接。固定镜头、定焦、无反、单反、CCD 和 CMOS 等词条连接到对应例子。固定镜头可记录定焦或变焦范围，只有可换镜头机身参与卡口兼容校验。

本地验收通过 99 项单元测试。根路径和 `/photography-field-guide` 各构建 124 页，`test:smoke` 和 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 hints。根路径整站 Chrome 检查无页面异常，包含双语案例与 CCD 词条往返，以及两个中文档案在 390 × 844、683 × 384 和 320 × 640 视口下的横向溢出检查。

## 60 秒分类挑战

中英文 `/cameras/` 的三机对照下方新增两道题，分别区分 APS-C 与取景方式、固定镜头与自动对焦。每个选项有独立解释，可单题重试。相关词条通过固定锚点返回原题。作答只存在于当前页面；无脚本时可阅读选项、展开解释并往返词条。

分类 Chrome 专项核对了两种语言的六个选项、单题重试、原题定位和键盘焦点、无脚本的答案与往返，以及 390 × 844 中文深色触控下的反馈和重试。根路径和项目子路径各构建 124 页，`test:smoke`、`test:build` 和 99 项单测通过。根路径整站 Chrome 的页面断言均通过，临时预览和浏览器已退出；测试运行器未自行退出，结束进程后命令返回 143。读者试用见 [试用指南](READER_TRIAL_GUIDE.md)。

## Pentax 17 与胶片半格

- 双语档案 `/gear/pentax-17/` 记录胶卷规格、曝光画框、内置定焦镜头、亮框取景和手动选择的距离档。胶片记录使用曝光画框字段，既有数码档案仍使用传感器和数码规格字段。
- 分类页保留三机对照与挑战的相邻位置，在挑战下加入胶片案例。画幅维度和一般画幅比较工具均链接到 `/tools/format-comparison/half-frame-vs-aps-c/`。
- 预设对照以相机正常横持时的方向显示 Pentax 17 的 17 × 24 mm 与 X-T5 的 23.5 × 15.7 mm，同一比例尺。链接可直接分享，切换语言或关闭 JavaScript 仍保留这组起始尺寸。

本地通过 100 项单测。根路径与项目子路径各构建 128 页，`test:smoke` 与 `test:build` 通过。根路径 Chrome 分类专项验证了双语档案往返、预设深层语言切换、无脚本预设、每种语言各 49 组画幅配对，以及 390 × 844、683 × 384 和 320 × 640 中文视口下的新页面布局。390 × 844 深色截图核对了竖幅实线与横幅虚线。

## 胶卷、即显与混合记录流程（本地）

- 现有双语 `/cameras/recording-medium/#instant-film-comparison` 按「什么记录场景、留下什么、怎样看到照片」比较 Pentax 17、instax mini 99 和 instax mini Evo。
- 两台 instax 共用相纸规格。正文区分可见画面与整张相纸尺寸，并把 mini Evo 的 CMOS 拍摄、数码存储与可选打印分成三步。
- 可从「胶片类型与工艺」或 Pentax 17 档案进入对照，对照卡可返回档案。自测答案通过原生展开控件阅读。

100 项单测通过。根路径和 `/photography-field-guide` 各构建 128 页，`test:smoke` 与 `test:build` 通过。根路径 Chrome 分类专项验证了双语切换、键盘焦点与档案往返、关闭 JavaScript 时展开答案，以及 390 × 844 的中文触控。布局通过 320、390 和 683 px 宽度检查。1366 × 768 中文截图核对了三条并排的记录流程。真实读者试用待开展。

## 胶片类型与工艺（本地）

- 双语 `/cameras/film-process/` 分开解释胶片规格、显影后的正负像和厂商指定工艺。五种胶片示例核对了 Kodak 与 ILFORD 的技术资料。
- 自测让读者根据 XP2 Super 的规格和 C-41 标识说明如何送洗。胶片工艺页可与记录介质、画幅两页往返，并可继续阅读数字胶片模拟。

在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check` 和 100 项单测通过。根路径和 `/photography-field-guide` 各构建 130 页，`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 hints。

根路径 Chrome 分类专项验证了站内搜索「XP2 Super」和「胶片类型与工艺」的对应语言落点、深层语言切换、链接往返、键盘和关闭 JavaScript 时的自测。英文页面检查了 320 px 宽度，中文页面检查了 320、390 和 683 px 宽度，并在 390 × 844 深色触控视口展开答案。人工查看了中文 1366 × 768 和 390 × 844 的截图。两种语言的本地预览均返回 HTTP 200。真实读者试用待开展。

## 快门时序（本地）

双语 `/cameras/shutter/` 用同一时间尺度对照长、短两种滚动曝光与短时全局曝光。图中分开标出单行曝光持续时间与首末行曝光起点的间隔。自测用横向移动的竖杆区分拖影与形变，快门速度和数码成像教程可直接跳到图示。

在 Node.js 24.22.1 和 pnpm 10.34.9 下，`format:check` 和 100 项单测通过。根路径和 `/photography-field-guide` 各构建 132 页，`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 hints。

首次 Chrome 分类检查发现英文栏目名无法搜到详情，原因是详情正文没有栏目名。显示栏目名后，`shutter systems` 和「快门系统」均能找到对应语言页面。最终专项还通过了曝光图形关系、教程往返、语言切换、键盘与无脚本自测、双语 320／390／683 px 布局和中文 390 × 844 深色触控。人工核对了中文 1366 × 768 和 390 × 844 的图示截图。两个本地预览地址均返回 HTTP 200。读者试用待开展。

## 机械帘幕与闪光同步（本地）

双语 `/cameras/shutter/#flash-sync` 用同尺度图比较一次短促主闪在整帧敞开和狭缝扫过时的覆盖范围。自测让读者排查闪光暗带并找到机身与快门模式的普通同步上限。图后解释兼容设备的高速同步及有效距离取舍，也说明电子前帘怎样开始和结束曝光。快门详情与快门速度教程都有直达入口。

`format:check` 与 100 项单测通过。根路径和 `/photography-field-guide` 各构建 132 页，`test:smoke`、`test:build` 均通过。Chrome 分类专项通过了受光区几何、键盘跳转与焦点、双语站内搜索、关闭 JavaScript 的自测和 390 × 844 深色触控。人工复核了中文 1366 × 768 与 390 × 844 的图示截图。两个本地预览地址均返回 HTTP 200。

## 对焦系统（本地）

双语 `/cameras/focusing/` 对照固定焦点的 QuickSnap、Pentax 17 标准模式的手动距离档，以及 X-T5 的 AF-S／AF-C。三个情境逐选项反馈拍摄距离、距离档与焦点更新的取舍。页面与 Pentax 17 的分类表及自动对焦教程双向衔接。

`format:check` 和 100 项单测通过。根路径及 `/photography-field-guide` 各构建 134 页，`test:smoke` 和 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 hints。根路径 Chrome 分类专项走过中英各六个选项及反馈、同题切换与不同题独立状态、搜索、语言切换和链接往返。还验证了 320／390／683 px 窄屏、无 JavaScript 的键盘反馈和 390 × 844 深色触控。人工复核中文 1366 × 768 和 390 × 844 截图，两个本地预览均返回 HTTP 200。读者试用待开展。

## 机身与产品形态（本地）

双语 `/cameras/form-factor/` 对照 RX100 VII、COOLPIX P950 与装上 XF16–50 mm 的 X-T5。三张卡片列出含电池、存储卡与镜头的携带重量、35 mm 等效光学变焦范围和拍摄示例。两个情境练习分别判断如何比较装包规格，以及如何查看同一支内置镜头能拍多宽或多窄。页面与镜头系统双向衔接，X-T5 套装可打开机身与镜头档案。

`format:check` 和 100 项单测通过。根路径和 `/photography-field-guide` 各构建 136 页，`test:smoke` 与 `test:build` 均通过。类型检查为 0 errors、0 warnings、5 个既有 hints。首次中文搜索因浏览器与索引对「机身」的切词不同而失败。补上中文搜索别名后，用完整栏目名复测通过。最终 Chrome 分类专项还验证了重量条的比例、双语选项反馈、语言切换、档案与镜头系统往返、320／390／683 px 布局、无 JavaScript 自测与 390 × 844 深色触控。人工复核中文 1366 × 768 和 390 × 844 截图，两种本地预览均返回 HTTP 200。

## 练习与进度

C1–C5 使用 `photography-field-guide:practice:v1`，C6 使用 `photography-field-guide:practice:lightweight-editing:v1`。共享目录读取这两份状态。清除全部练习进度分别删除两个确切键，单任务重置只影响该任务。

C1–C5 客观题提供逐选项反馈。C6 从同一来源分别比较明暗、白平衡和裁切，每次撤销后再比较下一项。完成标记依据正确答案 ID、三项本地操作和三项复盘，是读者对自己操作的记录。照片操作在读者自己的编辑器中完成。

## 既有验收记录

2026-10-30 的学习入口和任务衔接验收覆盖首页与 Learn 的三个学习入口、Practice 的六任务路线图和上下文返回。当时 80 项单元测试、根路径和项目子路径构建、84 页路由、锚点、资源、SEO、C6 和完整根路径 Chrome 检查通过。类型检查为 0 errors、0 warnings、5 个既有 hints。详见 [学习路径改进](LEARNING_PATH_UX_REVIEW.md) 和 [机器记录](audit-evidence/2026-10-30-learning-paths/verification.json)。

内容维护日期使用 Asia/Shanghai 的日历判断当天，相关回归覆盖午夜、年末及闰日。早期 [C6 整合](C6_INTEGRATION_REVIEW.md)、[C5 审查](PHASE_3G_C5_REVIEW.md) 和 [C5 前状态](history/status-before-c5-2026-10-29.md) 继续作为历史记录。

2026-10-30 的 MVP 首发准备使用 `/photography-field-guide` 模拟项目子路径，上传配置指向 `dist/`，当时完成本地生产配置验收。该阶段的机器记录见 [MVP 验收](audit-evidence/2026-10-30-mvp-release/verification.json)。相机分类首批的公网记录见本页「目录与版本」。

## 后续方向

先核对[学习路径复核](LEARNING_LOOP_REVIEW.md)保留的两个问题。有真机条件时，检查默认相机应用能否完成可重复的复拍，以及读屏或键盘使用者能否从缺项提示返回操作。先修复影响理解、操作和反馈的问题，再按[覆盖计划](CAMERA_TAXONOMY_PLAN.md)选择增量。[读者试用指南](READER_TRIAL_GUIDE.md) 保留给将来的可读性复盘；当前不安排真实读者试用，也不把它作为开发前置。若以后取得读者反馈，可再观察读者能否从分类问题追到定义、回到器材实例或教程，并用自己的话区分胶卷规格、每张曝光区域与传感器画幅。
