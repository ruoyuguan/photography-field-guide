# 重要网址与引用入口汇总

项目入口更新于 2026-12-29。下列目录和课程记录来自正式项目。第 4 节保留原始候选，文末保留各批次当时的核查记录。每个日期仅适用于注明的检查范围。

## 1. 开发与项目入口

| 入口                                                                                    | 用途与状态                                                           |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [用户仓库](https://github.com/ruoyuguan/photography-field-guide)                        | 项目代码来源；私有／公开、远端CI和发布状态须实际查询，不能由配置推断 |
| [ScrewFast](https://github.com/mearashadowfax/ScrewFast)                                | 模板溯源；本地自定义与真实代码优先                                   |
| [ScrewFast AI_GUIDE](https://github.com/mearashadowfax/ScrewFast/blob/main/AI_GUIDE.md) | 上游开发约定；不能覆盖本地用户要求                                   |
| [Astro GitHub Pages 部署文档](https://docs.astro.build/en/guides/deploy/github/)        | site/base与项目子路径；实施相关任务时查当前文档                      |
| [Starlight 国际化](https://starlight.astro.build/guides/i18n/)                          | root locale、同名译文与回退；自定义Astro页需自己的对应机制           |
| [Starlight 搜索](https://starlight.astro.build/guides/site-search/)                     | Pagefind生产索引；目录存在不等于查询验收通过                         |

唯一开发目录：/Users/ruoyu/photography-field-guide。项目工作状态见 [STATUS.md](STATUS.md)，原始完整需求见 [PROJECT_BRIEF.md](PROJECT_BRIEF.md)。

直接分享[英文首页](https://ruoyuguan.github.io/photography-field-guide/)或[中文首页](https://ruoyuguan.github.io/photography-field-guide/zh-cn/)。个人主页仍在[域名根路径](https://ruoyuguan.github.io/)。本地 `localhost` 地址只供本机预览。2026-12-29 复查了以下入口和[核对入口时的发布记录](https://github.com/ruoyuguan/photography-field-guide/actions/runs/52447448790)。这个日期只适用于网站本身。

| 想做什么               | English                                                                                                                 | 简体中文                                                                                                                 |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 从第一课开始           | [Learn](https://ruoyuguan.github.io/photography-field-guide/learn/)                                                     | [教程导览](https://ruoyuguan.github.io/photography-field-guide/zh-cn/learn/)                                             |
| 查找照片没拍清楚的原因 | [Why is my photo blurry?](https://ruoyuguan.github.io/photography-field-guide/learn/exposure/shutter-speed/#blur-check) | [照片为什么拍糊了？](https://ruoyuguan.github.io/photography-field-guide/zh-cn/learn/exposure/shutter-speed/#blur-check) |
| 选择一项本地练习       | [Practice](https://ruoyuguan.github.io/photography-field-guide/practice/)                                               | [练习目录](https://ruoyuguan.github.io/photography-field-guide/zh-cn/practice/)                                          |
| 比较不同画幅的取景     | [Crop factor](https://ruoyuguan.github.io/photography-field-guide/tools/crop-factor/)                                   | [画幅系数与等效焦距](https://ruoyuguan.github.io/photography-field-guide/zh-cn/tools/crop-factor/)                       |
| 准备网页或冲印副本     | [Export size](https://ruoyuguan.github.io/photography-field-guide/learn/workflow/backup-and-export/#export-size)        | [导出尺寸](https://ruoyuguan.github.io/photography-field-guide/zh-cn/learn/workflow/backup-and-export/#export-size)      |

## 2. 资源目录与复查队列

截至 2026-12-26，13 条公开资料的页面身份、内容和用途已复查，另有 1 条在复查队列。记录中的 `verification` 保存最近尝试、最近成功日期、最终地址和证据。点击课程可查看对应的中文稿及其支持范围。

| 原始资料                                                                                                                                                  | 用来回答的问题                                                  | 关联课程                                                                                                  | 核查记录                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [JPEG 与 RAW 对比](https://www.adobe.com/creativecloud/file-types/image/comparison/jpeg-vs-raw.html)                                                      | 比较方便分享的 JPEG 和可以多次显影的 RAW 文件。                 | [RAW、JPEG、HEIF 与 EXIF](../src/content/docs/zh-cn/learn/image-quality/raw-jpeg-exif.mdx)                | [2026-12-26](../src/content/resources/adobe-jpeg-raw.json)                  |
| [Lightroom Classic 元数据基础与操作](https://helpx.adobe.com/lightroom-classic/desktop/organize-photos-in-lightroom-classic/metadata-basics-actions.html) | 分享前，先在 Lightroom Classic 里找到快门时间、ISO 和位置信息。 | [安全备份与导出：保留原片，分享副本](../src/content/docs/zh-cn/learn/workflow/backup-and-export.mdx)      | [2026-12-26](../src/content/resources/adobe-metadata.json)                  |
| [数码相机传感器教程](https://cdn.cambridgeincolour.com/tutorials/camera-sensors.htm)                                                                      | 跟着一束光，看相机怎样生成彩色像素。                            | [数码相机如何工作？](../src/content/docs/zh-cn/learn/getting-started/digital-camera-works.mdx)            | [2026-12-26](../src/content/resources/cambridge-camera-sensors.json)        |
| [景深教程](https://cdn.cambridgeincolour.com/tutorials/depth-of-field.htm)                                                                                | 看对焦距离和光圈怎样影响看起来清楚的范围。                      | [景深与背景虚化](../src/content/docs/zh-cn/learn/sensor-lens/depth-of-field.mdx)                          | [2026-12-26](../src/content/resources/cambridge-depth-of-field.json)        |
| [相机曝光教程](https://cdn.cambridgeincolour.com/tutorials/camera-exposure.htm)                                                                           | 比较光圈和快门时间变化时，传感器收到的光。                      | [曝光三角](../src/content/docs/zh-cn/learn/exposure/exposure-triangle.mdx)                                | [2026-12-26](../src/content/resources/cambridge-exposure.json)              |
| [相机测光与曝光教程](https://cdn.cambridgeincolour.com/tutorials/camera-metering.htm)                                                                     | 看明亮或暗色主体怎样影响相机的曝光建议。                        | [测光模式与自动 ISO](../src/content/docs/zh-cn/learn/exposure/metering-modes.mdx)                         | [2026-12-26](../src/content/resources/cambridge-metering.json)              |
| [相机快门速度教程](https://cdn.cambridgeincolour.com/tutorials/camera-shutter-speed.htm)                                                                  | 比较主体运动、相机晃动和主动追随拍摄的效果。                    | [快门、运动与相机抖动](../src/content/docs/zh-cn/learn/exposure/shutter-speed.mdx)                        | [2026-12-26](../src/content/resources/cambridge-shutter.json)               |
| [富士 X-T5 的自动 ISO](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/iso/)                                                                         | 找到自动 ISO 的上限和最低快门速度，再看光线不足时会怎样。       | [ISO、信号与画面亮度](../src/content/docs/zh-cn/learn/exposure/iso.mdx)                                   | [2026-12-26](../src/content/resources/fujifilm-x-t5-auto-iso.json)          |
| [富士 X-T5 在线说明书](https://fujifilm-dsc.com/en/manual/x-t5/)                                                                                          | 查询 X-T5 的控制方式、快门类型、对焦设置与防抖。                | [P、A、S、M 拍摄模式](../src/content/docs/zh-cn/learn/exposure/pasm-modes.mdx)                            | [2026-12-26](../src/content/resources/fujifilm-x-t5-manual.json)            |
| [富士 X-T5 官方规格](https://www.fujifilm-x.com/global/products/cameras/x-t5/specifications/)                                                             | 核对 X-T5 的传感器尺寸、卡口、照片文件格式和防抖规格。          | [全画幅、APS-C 与传感器画幅](../src/content/docs/zh-cn/learn/sensor-lens/sensor-formats.mdx)              | [2026-12-26](../src/content/resources/fujifilm-x-t5-specifications.json)    |
| [富士 XF16-50mmF2.8-4.8 R LM WR 官方样片](https://www.fujifilm-x.com/global/products/lenses/xf16-50mmf28-48-r-lm-wr/)                                     | 挑一张样片，读图注，找出机身、焦距和曝光参数。                  | [照片筛选与复盘：从一组照片到下一次实验](../src/content/docs/zh-cn/learn/field-practice/photo-review.mdx) | [2026-12-26](../src/content/resources/fujifilm-xf16-50-samples.json)        |
| [富士 XF16-50mmF2.8-4.8 R LM WR 官方规格](https://www.fujifilm-x.com/global/products/lenses/xf16-50mmf28-48-r-lm-wr/specifications/)                      | 分别找出实际焦距、等效视角和变焦两端的最大光圈。                | [光圈与 F 值](../src/content/docs/zh-cn/learn/exposure/aperture.mdx)                                      | [2026-12-26](../src/content/resources/fujifilm-xf16-50-specifications.json) |
| [Nikon DX 与 FX 画幅说明](https://www.nikonusa.com/learn-and-explore/c/products-and-innovation/the-dx-and-fx-formats)                                     | 用尼康的 24 mm 例子比较 DX 和 FX 的取景范围。                   | [等效焦距与视角](../src/content/docs/zh-cn/learn/sensor-lens/equivalent-focal-length.mdx)                 | [2026-12-26](../src/content/resources/nikon-dx-fx.json)                     |

[Photography Life 的 ISO 条目](../src/content/resources/photography-life-iso.json)于 2026-12-26 返回 403，保留 2026-10-28 的历史成功日期，标为待复查并从公开目录撤下。当前的自动 ISO 入口采用富士说明书，仅解释指定机型的操作。ISO 与光子的关系另看课程引用。

## 3. 教程引用与原文入口

两种语言各有 26 篇主题课。每种语言引用 113 次，双语合计 226 次，去重后共 74 个网址，导览不计入。完整记录位于每篇稿件开头的 `sources`，包含标题、支持的具体内容和 `accessedOn`，读者可从正文打开资料。以下按常见问题定位，便于复查。链接的维护状态与资源目录分开记录。

- [曝光时间与位移](../src/content/docs/zh-cn/learn/exposure/shutter-speed.mdx) · [手持抖动](https://cdn.cambridgeincolour.com/tutorials/camera-shake.htm)、[防抖原理](https://www.nikon.com/company/technology/technology_fields/software_and_systems/image_stabilization/)、[逐行与全局曝光](https://docs.baslerweb.com/electronic-shutter-types)。本站以固定画面速度计算位移，示意条不是厂商实拍结果。
- [自动对焦](../src/content/docs/zh-cn/learn/image-quality/autofocus.mdx) · [区域与模式](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/autofocus/)、[区域选择与检测](https://fujifilm-dsc.com/en/manual/x-t5/menu_shooting/af_mf_setting/)、[手动对焦辅助](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/manual-focus/)。具体控制方式限 X-T5。
- [拍摄模式](../src/content/docs/zh-cn/learn/exposure/pasm-modes.mdx) · [X-T5 的 P、S、A、M](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/shooting_mode/)、[曝光补偿](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/exposure/)、[EOS R5 手动曝光](https://cam.start.canon/en/C003/manual/html/UG-02_ShootingMode_0080.html)。分别核对 Auto ISO 的适用条件。
- [ISO 与信号](../src/content/docs/zh-cn/learn/exposure/iso.mdx) · [曝光和提亮](https://www.dpreview.com/articles/8148042898/exposure-vs-brightening/)、[电子噪声](https://www.dpreview.com/articles/0388507676/sources-of-noise-part-two-electronic-noise/)、[光子统计与其他噪声](https://homes.psd.uchicago.edu/~ejmartin/pix/20d/tests/noise/noise.html)。例题只算光子散粒噪声，不能据此预测一台相机的总噪声。
- [文件与图注](../src/content/docs/zh-cn/learn/image-quality/raw-jpeg-exif.mdx) · 对照 [X-T5 回放菜单](https://fujifilm-dsc.com/en/manual/x-t5/playback/menu_playback/) 与 [GFX100RF 回放菜单](https://fujifilm-dsc.com/en/manual/gfx100rf/playback/menu_playback/) 的 RAW CONVERSION 项。机内转换支持的 TIFF 与拍摄时的存储选项分开记录。
- [主体与背景](../src/content/docs/zh-cn/learn/composition/subject-and-background.mdx) · [尼康构图示例](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/composing-photographs)与 [Adobe 留白说明](https://www.adobe.com/creativecloud/photography/type/negative-space-photography.html)。原来两篇 Photography Life 资料直连受限，已替换。构图选择按意图解释。
- [城市散步](../src/content/docs/zh-cn/learn/field-practice/neighborhood-story.mdx)和[照片复盘](../src/content/docs/zh-cn/learn/field-practice/photo-review.mdx) · [iPhotography](https://www.iphotography.com/blog/photo-stories/) 的 How to Collage Photos Together 和 Frequently Asked Questions，结合 [Adobe 并排比较](https://helpx.adobe.com/lightroom-classic/desktop/viewing-photos/browse-compare-photos.html)、[可撤销标记](https://helpx.adobe.com/lightroom-classic/desktop/organize-photos-in-lightroom-classic/flag-label-rate-photos.html)。三张照片是练习限制。
- [白平衡](../src/content/docs/zh-cn/learn/image-quality/white-balance.mdx) · [尼康示例](https://onlinemanual.nikonimglib.com/z7_z6/en-nsg/05_basic_settings_02.html)、[Cambridge 白平衡](https://cdn.cambridgeincolour.com/tutorials/white-balance.htm)与[美国能源部 LED 资料第 1、3、4 页](https://www.energy.gov/sites/default/files/2016/08/f33/led-color-characteristics-factsheet.pdf)。区分光源变化和相机补偿方向。同一相关色温的光源不保证光谱和物体显色相同。
- [模拟与配方](../src/content/docs/zh-cn/learn/image-quality/film-simulations.mdx) · [X-T5 图像质量菜单](https://fujifilm-dsc.com/en/manual/x-t5/menu_shooting/image_quality_setting/)、[回放转换](https://fujifilm-dsc.com/en/manual/x-t5/playback/menu_playback/)、[第三方配方](https://fujixweekly.com/fujifilm-x-trans-v-recipes/)、[Lightroom 预设](https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/apply-presets.html)与 [Photoshop 查找表](https://helpx.adobe.com/photoshop/desktop/save-and-export/export-files-to-different-formats/export-color-lookup-tables.html)。图中的配色只表示比较条件，没有重现任何厂商的实际效果。
- [备份与导出](../src/content/docs/zh-cn/learn/workflow/backup-and-export.mdx)和[轻量后期](../src/content/docs/zh-cn/learn/workflow/lightweight-editing.mdx) · [Adobe 像素、尺寸与重采样](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html)、[导出与元数据选项](https://helpx.adobe.com/lightroom-classic/desktop/export-photos/export-files-disk-or-cd.html)、[色温与色调](https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/image-tone-color.html)。300 PPI 是本例店家的条件。Lightroom Classic 的移除位置信息选项有格式限制，须检查实际分享副本。
- 完整目录见[英文导览](../src/content/docs/learn/index.mdx)和[中文导览](../src/content/docs/zh-cn/learn/index.mdx)。早期核查过的其他学习资料仍保留各自的访问日期。构建比对来源与成品中可点的正文链接，不连接外网。

2026-12-26 复查了本地 26 对主题课列出的 74 个不同网址，范围限教程所引的章节、图注与例子。项目使用的[搜索元数据](https://pagefind.app/docs/metadata/)另计，检索效果以本地构建后的实际查询为准。

访问方式会影响结果。DPReview 上述两篇文章能通过网页阅读工具读取，直接请求返回 403。iPhotography 和 Cambridge 的[第二篇直方图](https://cdn.cambridgeincolour.com/tutorials/histograms2.htm)、[分辨率](https://cdn.cambridgeincolour.com/tutorials/lens-quality-mtf-resolution.htm)在一种访问方式下没有返回正文，改用原网址普通 HTTP 请求读到相应章节。访问限制不证明资料消失。没有刷新未逐条重新审定的历史日期，也不据此保证所有读者均可访问。

## 4. 用户最初提供的种子入口

保留原始URL以便追踪，不为迁就当前页面而编造替代路径。未进入资源集合或文章证据的入口，发布前须重新打开核对；404、地区限制、重定向、登录和反爬分别记录。

| 原始入口                                                                                                                 | 当前记录关系／待办                                               |
| ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| [X-T5产品主页](https://www.fujifilm-x.com/global/products/cameras/x-t5/)                                                 | 原始候选；与已核查specifications页用途不同                       |
| [X-T5独立官方画廊](https://www.fujifilm-x.com/global/products/cameras/x-t5/gallery/)                                     | 原始候选；不能用其他产品页样片替代其可用性核查                   |
| [X-T5在线说明书](https://fujifilm-dsc.com/en/manual/x-t5/)                                                               | 已有资源记录；本轮未重新核查                                     |
| [XF16–50中文产品页](https://www.fujifilm-x.com/zh-cn/products/lenses/xf16-50mmf28-48-r-lm-wr/)                           | 原始候选；另有global产品页资源记录，语言和路径分别核对           |
| [XF16–50独立sample-images入口](https://www.fujifilm-x.com/global/products/lenses/xf16-50mmf28-48-r-lm-wr/sample-images/) | 原始候选；当前资源指向产品页，不能据此宣称此路径已验证           |
| [X-Photographers](https://www.fujifilm-x.com/global/photographers/)                                                      | 原始候选；摄影师／作品入口，具体设备与版权另查                   |
| [DPReview X-T5样片](https://www.dpreview.com/samples/8778140925/fujifilm-x-t5-production-sample-gallery/)                | 原始候选，待核查标题、范围、EXIF与下载能力                       |
| [DPReview XF16–50样片](https://www.dpreview.com/samples/0574237868/fujifilm-xf16-50mm-f2-8-4-8-r-lm-wr-sample-gallery/)  | 原始候选，镜头范围不等于固定机身组合                             |
| [DPReview X-T5评测](https://www.dpreview.com/reviews/0162052316/fujifilm-x-t5-in-depth-review/)                          | 原始候选，区分测量、规格与编辑判断                               |
| [Flickr Camera Finder](https://www.flickr.com/cameras/)                                                                  | 原始候选；用户社区，不是厂商官方资料                             |
| [Flickr X-T5入口](https://www.flickr.com/cameras/fujifilm/x-t5)                                                          | 原始候选；过滤、元数据和图片范围待核查                           |
| [Cambridge in Colour教程目录](https://www.cambridgeincolour.com/tutorials.htm)                                           | 原始导航入口；具体教程已有部分资源记录                           |
| [Fuji X Weekly X-Trans V配方](https://fujixweekly.com/fujifilm-x-trans-v-recipes/)                                       | 已有胶片模拟文章引用；第三方配方，目录入库与机型兼容仍需单独证据 |
| [Fujifilm X RAW STUDIO](https://www.fujifilm-x.com/global/support/download/software/x-raw-studio/)                       | 原始候选；用途、系统和机型支持在实际介绍前核对                   |
| [Fujifilm XApp](https://www.fujifilm-x.com/global/support/download/software/fujifilm-xapp/)                              | 原始候选；版本、兼容性、权限和实际用途需核对                     |

后续还可按实际选题调查 Photography Life 的其他文章、OpticalLimits、LensTip、CameraLabs、PhotoPills。原始要求只给了部分名称，不在这里猜测具体文章URL。

## 5. 三种样片范围共用同一来源

2026-12-26 阅读[富士 XF16-50mmF2.8-4.8 R LM WR 产品页](https://www.fujifilm-x.com/global/products/lenses/xf16-50mmf28-48-r-lm-wr/)的图注。同一页可以支持下面三个不同问题。

- [机身](../src/content/galleries/fujifilm-x-t5-official-caption.json) · 找到 Nikola Krstic 的照片。图注写着 X-T5、16 mm、f/4.5、1/1250 秒、ISO 400。再读下一张的图注，看看机身是否相同。
- [机身与镜头组合](../src/content/galleries/fujifilm-x-t5-xf16-50-official.json) · 找到 Shiho Kawahara 的照片。同一条图注明确列出 X-T5 和 XF16-50mmF2.8-4.8 R LM WR，使用 50 mm、f/4.8、1/125 秒、ISO 400。
- [镜头](../src/content/galleries/fujifilm-xf16-50-official.json) · 对照 XF16-50mmF2.8-4.8 R LM WR 在 16 mm 和 50 mm 的图注。两张照片可用不同机身拍摄，取景范围还受拍摄位置影响。

同页 Rachel Claire 的一张图注列出 X-T50、50 mm、f/4.8、1/1250 秒、ISO 100，说明不能把全页照片都算到 X-T5 名下。三条均为 `exposureCaption=yes`、`hasExif=unknown`、`hasOriginalFiles=unknown`。本次只核对页面文字，没有下载照片、检查文件或取得转载权。

## 6. 后续维护规则

每次引用或发布前记录：原始URL、最终URL、标题、语言、提供者、用途、范围、支持的具体主张、检查方法与日期。官方身份、可达性、页面身份、科学适用条件、样片范围和图片权利分别判断。

外链应告诉读者为什么值得打开、到哪里能找到相关内容、可能有哪些语言或访问限制；默认文本链接。没有转载许可时不复制、下载或热链照片。

网络检查可独立执行，不把所有离线构建绑定到第三方在线状态。不要自动创建定时监控；如用户未来明确提出，再按其频率和通知要求配置。

## 7. 本轮 C5 官方引用与复查范围

2026-10-29 为 C5 实际打开以下页面；它们是文章主张的来源，不自动新增为资源集合全面 verified 条目，既有 13 条资源的 lastVerified 不变。

| 来源                                                                                                                                            | 本轮支持的具体主张                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [加拿大网络安全中心：备份提示](https://www.cyber.gc.ca/en/guidance/tips-backing-your-information-itsap40002)                                    | 分离存储、离线／异地、3-2-1 与恢复测试               |
| [Apple：管理 iCloud 存储](https://support.apple.com/en-us/108922)                                                                               | iCloud 照片的跨设备删除传播                          |
| [Adobe：目录备份](https://helpx.adobe.com/lightroom-classic/desktop/manage-catalogs-and-files/back-catalog.html)                                | Lightroom Classic 目录备份不包含照片文件             |
| [Adobe：导出到磁盘](https://helpx.adobe.com/lightroom-classic/desktop/export-photos/export-files-disk-or-cd.html)                               | 格式、尺寸、压缩、元数据分开选择；DNG 的位置移除限制 |
| [Adobe：色彩常见问题](https://helpx.adobe.com/lightroom-classic/desktop/technical-support/technical-issues/miscellaneous-issues/color-faq.html) | sRGB 用于普通网页用途的示例，不推广为所有输出标准    |
| [Fujifilm X-T5：存储卡](https://fujifilm-dsc.com/en/manual/x-t5/first_step/insert_card/)                                                        | 不中断写入与卡上原片处理风险                         |
| [Fujifilm X-T5：FORMAT](https://fujifilm-dsc.com/en/manual/x-t5/menu_setup/user_setting/)                                                       | 格式化包含受保护照片也会被移除，先保护重要文件       |

审查中还实际打开 Cambridge 光线、C4 两篇 Adobe、C3 两篇 DPS。C2 的 Photography Life 直接访问受限（402），iPhotography 返回 403；CISA 的候选 PDF 403，未纳入 C5 引用。这些失败不当作新的已验证记录。来源访问不等于对读者文件完成检查，具体引用范围见文章与本轮审查记录。

## 8. C6 与分享方案的本轮核对（2026-10-29）

本轮直接打开并读取 Adobe 的 [Develop 模块](https://helpx.adobe.com/lightroom-classic/desktop/help/applying-adjustments-develop-module-basic.html)、[影调与色彩](https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/image-tone-color.html)、[裁切与拉直](https://helpx.adobe.com/lightroom-classic/desktop/help/crop-rotate-straighten.html)。分别支持 Lightroom Classic 保存编辑指令而不改原文件、呈现亮度与白平衡的操作区别，以及裁切边界／比例与旋转属于不同控制。软件专属行为未扩展为所有编辑器的保证；概念图不是实测变换或恢复效果承诺。

分享方案直接核对 [GitHub 静态发布](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)、[Cloudflare Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) 与 [Vercel Drop](https://vercel.com/changelog/vercel-drop)。这些材料支持可预先构建或手动上传，无须一律把私有开发仓库交给第三方读取；并不证明本站已部署。详见 [分享方案](SHARING_WITHOUT_GITHUB_ACCESS.md)。其他历史资源本轮未逐一重新访问，继续保留其各自核查状态。

## MVP Pages 发布依据（2026-10-30）

直接核对 GitHub 官方的 [账号站与项目站地址规则](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)、[配置发布来源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)、[自定义发布工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) 和 [deploy-pages v4 权限说明](https://github.com/actions/deploy-pages/tree/v4)。支持 MVP 项目子路径、手动 Actions 发布及必要权限，不证明本站已上线。当前域名未发生自定义域名跳转；将来改域名需重新核对继承规则。

## 分辨率与真实画质专题核查（2026-12-24）

本轮实际打开并阅读以下来源，供双语 `resolution-and-image-quality` 文章按限定范围引用。文章核查日期不改写既有 Resources 集合的 `lastVerified`，也不把链接身份扩大为照片转载许可。

| 来源                                                                                                                                                                        | 本轮支持的具体主张                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| [FUJIFILM X-T5 官方规格](https://fujifilm-x.com/global/products/cameras/x-t5/specifications/)                                                                               | 23.5 × 15.7 mm 传感器、40.2 million effective pixels，以及 3:2 L 尺寸的 7728 × 5152 记录像素；不据此保证每张照片的可见细节 |
| [Cambridge in Colour：Camera Lens Quality—MTF, Resolution & Contrast](https://www.cambridgeincolour.com/tutorials/lens-quality-mtf-resolution.htm)                          | 分辨能力与反差的区别、MTF 的比较条件及图表限制，以及镜头、传感器、对焦、运动和处理的共同影响                               |
| [Cambridge in Colour：Lens Diffraction & Photography](https://www.cambridgeincolour.com/tutorials/diffraction-photography.htm)                                              | 衍射的渐进影响及其与采样、观看条件的关系；实际光圈选择还需权衡景深、运动、曝光与镜头表现                                   |
| [Edmund Optics：The Modulation Transfer Function](https://www.edmundoptics.com/knowledge-center/application-notes/imaging/modulation-transfer-function-mtf-and-mtf-curves/) | MTF 表达反差随空间频率变化；工作距离、F 数、传感器范围和波段等测试条件不可省略                                             |
| [Adobe Lightroom：Sharpen your photos](https://helpx.adobe.com/ph_fil/lightroom-cc/how-to/sharpen-photos.html)                                                              | 锐化增加边缘反差而非恢复丢失细节，并可能强化噪声；本次通过该入口读取英文正文，保留实际访问的区域段 URL                     |

本批只使用文本链接。学习链路、排查表、控制变量实验和自测为原创，没有复制、下载或热链第三方照片、测试图卡或许可不明素材。

## 动态范围与直方图专题核查（2026-12-24）

本轮实际打开并阅读以下来源，供双语 `dynamic-range-histograms` 文章按限定范围引用。文章核查日期不改写既有 Resources 集合的 `lastVerified`，也不把文本资料引用扩大为照片或图表转载许可。

| 来源                                                                                                                                     | 本轮支持的具体主张                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [Cambridge in Colour：Understanding Camera Histograms—Tones and Contrast](https://www.cambridgeincolour.com/tutorials/histograms1.htm)   | 直方图按影调值统计像素；主体、照明与表达意图影响分布，没有适合所有照片的理想山形                                     |
| [Cambridge in Colour：Camera Histograms—Luminosity and Color](https://www.cambridgeincolour.com/tutorials/histograms2.htm)               | 明亮度式汇总与 RGB 通道回答不同问题；单个颜色通道可在区域未呈纯白时发生裁切                                          |
| [Cambridge in Colour：Understanding Dynamic Range in Digital Photography](https://www.cambridgeincolour.com/tutorials/dynamic-range.htm) | 场景、捕获设备与输出的动态范围语境不同；饱和、噪声阈值和测量条件不可省略，位深本身不等于动态范围                     |
| [Cambridge in Colour：Digital Exposure Techniques](https://www.cambridgeincolour.com/tutorials/digital-exposure-techniques.htm)          | 曝光选择需要权衡捕获的光、噪声与高光裁切；向右曝光是有条件、有风险的策略，不是普遍规则                               |
| [FUJIFILM X-T5 Owner’s Manual：Camera Displays](https://fujifilm-dsc.com/en/manual/x-t5/about_this_camera/display/)                      | 说明书中的直方图坐标轴、显示自定义、独立 RGB 直方图与过曝区域闪烁显示；只作为该机型实例                              |
| [FUJIFILM X-T5 Owner’s Manual：Image Quality Setting](https://fujifilm-dsc.com/en/manual/x-t5/menu_shooting/image_quality_setting/)      | DYNAMIC RANGE 的选项和 ISO 可用条件，以及 D RANGE PRIORITY 与 Tone Curve／Dynamic Range 的联动；不解释为通用新增档数 |

本批只使用文本链接。三张直方图、排查表、控制变量实验和自测为原创概念内容，没有复制、下载或热链第三方照片、图表、测试图卡或 EXIF。中文菜单名称为功能释义，保留已核查的英文菜单名；未声称另行核验中文固件原文。

## 测光模式与自动 ISO 专题核查（2026-12-24）

本轮实际打开并阅读以下来源，供双语 `metering-modes` 文章按限定范围引用。文章核查日期不改写既有 Resources 集合的 `lastVerified`，也不把厂商单机型行为推广为所有相机的默认设置。

| 来源                                                                                                                | 本轮支持的具体主张                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| [Cambridge in Colour：Camera Metering](https://www.cambridgeincolour.com/tutorials/camera-metering.htm)             | 反射式测光、主体反射率、区域权重、常见测光类别，以及曝光补偿作为自动目标偏移；未把其场景补偿数字采用为通用规则                          |
| [FUJIFILM X-T5 Owner’s Manual：Metering](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/photometry/)          | MULTI、CENTER WEIGHTED、SPOT、AVERAGE 四种选项，SPOT 在该机型说明书中的 2% 画面范围，以及人脸／眼睛和主体检测均关闭时所选测光生效的条件 |
| [FUJIFILM X-T5 Owner’s Manual：AF/MF Setting](https://fujifilm-dsc.com/en/manual/x-t5/menu_shooting/af_mf_setting/) | INTERLOCK SPOT AE & FOCUS AREA 的 ON／OFF 选项；ON 时 SPOT 或 MULTI 可使用当前对焦框测光，这不是通用默认联动                            |
| [FUJIFILM X-T5 Owner’s Manual：Sensitivity](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/iso/)              | AUTO1／2／3、默认与最高感光度、最低快门配置；达到最高 ISO 仍会欠曝时可能使用更慢快门，自动最低值不受防抖选项影响                        |

本批只使用文本链接。四幅测光区域图、决策模型、控制变量实验和自测为原创概念内容，没有复制、下载或热链第三方照片、图示或 EXIF。中文菜单名称为功能释义并保留英文，未声称核验中文固件原文。

## 画幅、等效焦距、光圈与景深核查（2026-12-26）

以下十个链接按具体段落复核。两种语言共用证据。尺寸来自规格，估算及示意图由本站按公开条件计算或绘制，未复制第三方照片。此处记录光学批次的复查范围，之后的资源目录复查见第 2 节。

- [富士 X-T5](https://www.fujifilm-x.com/global/products/cameras/x-t5/specifications/) 的 Image Sensor 列出 23.5 × 15.7 mm。[富士 XF16–50](https://www.fujifilm-x.com/global/products/lenses/xf16-50mmf28-48-r-lm-wr/specifications/) 的 Focal length、Max. aperture、Min. aperture 支持 16–50 mm、标注等效 24–76 mm、两端最大光圈 F2.8／F4.8 和最小光圈 F22。未推断厂商取整过程或中间焦段曲线。
- [尼康 DX 和 FX](https://www.nikonusa.com/learn-and-explore/c/products-and-innovation/the-dx-and-fx-formats) 用约 24 × 16 mm 和 36 × 24 mm 解释 1.5 倍视角换算。此近似值不通用于所有 APS-C。
- Cambridge in Colour 的[传感器](https://cdn.cambridgeincolour.com/tutorials/camera-sensors.htm)开头介绍感光单元，[画幅](https://cdn.cambridgeincolour.com/tutorials/digital-camera-sensor-size.htm)讨论视角与匹配景深，[曝光](https://cdn.cambridgeincolour.com/tutorials/camera-exposure.htm)说明光圈档位和光量，[景深](https://cdn.cambridgeincolour.com/tutorials/depth-of-field.htm)说明弥散圆、观看条件和焦距比较。此次实际读取并引用 CDN 版本。
- Edmund Optics [几何光学图 8 下方](https://www.edmundoptics.com/knowledge-center/application-notes/optics/geometrical-optics-101-paraxial-ray-tracing-calculations/)说明入瞳，[光圈与通光量公式 1、表 1](https://www.edmundoptics.com/knowledge-center/application-notes/imaging/lens-iris-aperture-setting/)支持 F 值、孔径面积与高倍率修正。
- [蔡司《Depth of Field and Bokeh》第 26 页](https://lenspire.zeiss.com/photo/app/uploads/2018/02/cln35_en_web_special_bokeh.pdf#page=26)中 The quantity of blurriness 说明在固定拍摄条件下，背景距离与模糊圆大小的关系。侧视图只标位置和清晰范围，没有模拟具体镜头的散景。

## 自动模式与练习操作核查（2026-12-29）

- [Apple 相机工具](https://support.apple.com/guide/iphone/iph3dc593597/ios)中的手动调整对焦与曝光说明了自动调整、点按和锁定。[Apple 微距说明](https://support.apple.com/guide/iphone/iphfaacf2eb0/ios)只用来举例说明受支持机型可能近距离自动换镜头，画面发糊时可以退开。两条都不能推广为所有手机具备的功能。
- 复核 [X-T5 拍摄模式](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/shooting_mode/)、[自动 ISO](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/iso/)、[测光](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/photometry/)及[曝光补偿](https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/exposure/)。机型示例只能说明该手册所述条件。手机自动调整明暗后，凭照片外观无法反推具体设置。
- [Cambridge in Colour 灯光方向与距离](https://cdn.cambridgeincolour.com/tutorials/portrait-lighting.htm)支持观察受光与投影。[镜头与视点](https://cdn.cambridgeincolour.com/tutorials/camera-lenses.htm)和[尼康构图说明](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/composing-photographs)用于区分机位、焦距和背景安排。[组照叙事示例](https://digital-photography-school.com/shoot-sequence-photos-capture-story/)提供用不同照片补充信息的思路。杯子、书边和阅读角是本站练习设计。
- 操作顺序、状态说明及搜索权重的技术依据见[本轮检查记录](PRACTICE_ORDER_REVIEW.md)。其余旧链接只做构建时的结构比对，本轮没有全部重新访问。
