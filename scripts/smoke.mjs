import { cameraGearRoutes, taxonomyRoutes } from './taxonomy-routes.mjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve } from 'node:path';

const DIST = resolve(new URL('../dist/', import.meta.url).pathname);
const BASE = process.env.SITE_BASE
  ? `/${process.env.SITE_BASE.replace(/^\/+|\/+$/g, '')}`
  : '/';
const withBase = route =>
  BASE === '/' ? route : `${BASE}${route === '/' ? '/' : route}`;
const LOCALIZED_ROUTES = [
  ...taxonomyRoutes,
  '/',
  '/learn/',
  '/learn/getting-started/what-is-photography/',
  '/learn/getting-started/digital-camera-works/',
  '/learn/sensor-lens/sensor-formats/',
  '/learn/sensor-lens/equivalent-focal-length/',
  '/learn/sensor-lens/depth-of-field/',
  '/learn/exposure/aperture/',
  '/learn/exposure/shutter-speed/',
  '/learn/exposure/iso/',
  '/learn/exposure/exposure-stops/',
  '/learn/exposure/pasm-modes/',
  '/learn/exposure/exposure-compensation/',
  '/learn/exposure/metering-modes/',
  '/learn/exposure/dynamic-range-histograms/',
  '/learn/exposure/exposure-triangle/',
  '/learn/image-quality/raw-jpeg-exif/',
  '/learn/image-quality/resolution-and-image-quality/',
  '/learn/image-quality/autofocus/',
  '/learn/image-quality/white-balance/',
  '/learn/image-quality/film-simulations/',
  '/learn/composition/understanding-light/',
  '/learn/composition/subject-and-background/',
  '/learn/field-practice/neighborhood-story/',
  '/learn/field-practice/photo-review/',
  '/practice/',
  '/practice/light-direction/',
  '/practice/subject-background/',
  '/practice/neighborhood-story/',
  '/practice/photo-review/',
  '/practice/backup-and-export/',
  '/learn/workflow/lightweight-editing/',
  '/practice/lightweight-editing/',
  '/learn/workflow/backup-and-export/',
  '/tools/',
  '/tools/crop-factor/',
  '/tools/exposure-stops/',
  '/glossary/',
  '/gear/',
  ...cameraGearRoutes,
  '/gear/fujifilm-xf16-50/',
  '/galleries/',
  '/resources/',
  '/about/',
];
const ROUTES = [
  ...LOCALIZED_ROUTES,
  '/zh-cn/',
  ...LOCALIZED_ROUTES.filter(route => route !== '/').map(
    route => `/zh-cn${route}`
  ),
  '/404',
  '/zh-cn/404/',
];
const MISSING_ROUTES = [
  '/does-not-exist/',
  '/zh-cn/does-not-exist/',
  '/start-here/',
  '/basics/sensor-formats/',
  '/basics/equivalent-focal-length/',
  '/basics/exposure-triangle/',
  '/zh-cn/start-here/',
  '/zh-cn/basics/sensor-formats/',
];
const EXPECTATIONS = {
  '/': [
    '<html lang="en"',
    'content="en_US"',
    'hreflang="zh-CN"',
    'Photography Field Guide',
    'Understand your camera.',
    'data-photo-questions',
    `href="${withBase('/learn/exposure/shutter-speed/#blur-check')}"`,
    `href="${withBase('/learn/sensor-lens/sensor-formats/')}"`,
    'data-sensor-diagram="36x24:23.5x15.7"',
    'width="360" height="240"',
    'width="235" height="157"',
  ],
  '/zh-cn/': [
    '<html lang="zh-CN"',
    'content="zh_CN"',
    'hreflang="en"',
    '理解你的相机。',
    'data-sensor-diagram="36x24:23.5x15.7"',
    'data-landmark="lighthouse"',
    'data-landmark="boat"',
    `href="${withBase('/zh-cn/learn/image-quality/white-balance/#kelvin-pair')}"`,
    `href="${withBase('/zh-cn/tools/format-comparison/')}"`,
  ],
  '/cameras/': [
    '60-second classification challenge',
    `href="${withBase('/gear/pentax-17/#format-example')}"`,
    'classification-challenge-format-and-viewfinder',
    `href="${withBase('/glossary/dslr/')}"`,
  ],
  '/zh-cn/cameras/': [
    '60 秒分类挑战',
    `href="${withBase('/zh-cn/gear/pentax-17/#format-example')}"`,
    'classification-challenge-fixed-lens-and-focus',
    `href="${withBase('/zh-cn/glossary/fixed-lens/')}"`,
  ],
  '/cameras/recording-medium/': [
    'Three ways to record a photo',
    'instax mini 99',
    'instax mini Evo',
    '62 × 46 mm',
    '86 × 54 mm',
    'data-recording-self-check',
    `href="${withBase('/gear/pentax-17/#format-example')}"`,
  ],
  '/zh-cn/cameras/recording-medium/': [
    '一张照片的三种记录方式',
    'instax mini 99',
    'instax mini Evo',
    '62 × 46 mm',
    '86 × 54 mm',
    'data-recording-self-check',
    `href="${withBase('/zh-cn/gear/pentax-17/#format-example')}"`,
  ],
  '/cameras/film-process/': [
    'Five films you might send to a lab',
    'data-film-process-example="xp2-super"',
    'C-41',
    'E-6',
    'ECN-2',
    'data-film-process-self-check',
    `href="${withBase('/cameras/recording-medium/#instant-film-comparison')}"`,
  ],
  '/zh-cn/cameras/film-process/': [
    '五种胶片的送洗示例',
    '黑白负片',
    'data-film-process-self-check',
    `href="${withBase('/zh-cn/cameras/recording-medium/#instant-film-comparison')}"`,
  ],
  '/cameras/shutter/': [
    'Rolling and global shutter timing',
    'Mechanical curtains and flash sync',
    'href="#flash-sync"',
    'data-flash-panel="traveling-slit"',
    'data-flash-self-check',
    'data-shutter-panel="rolling-short"',
    'data-shutter-panel="global-short"',
    'data-shutter-self-check',
    `href="${withBase('/learn/exposure/shutter-speed/')}"`,
  ],
  '/zh-cn/cameras/shutter/': [
    '滚动快门与全局快门的曝光时序',
    '机械帘幕与闪光同步',
    'href="#flash-sync"',
    'data-flash-panel="traveling-slit"',
    'data-flash-self-check',
    'data-shutter-panel="rolling-short"',
    'data-shutter-panel="global-short"',
    'data-shutter-self-check',
    `href="${withBase('/zh-cn/learn/exposure/shutter-speed/')}"`,
  ],
  '/cameras/focusing/': [
    'Three ways to set focus distance',
    'data-focus-method="manual-zones"',
    'name="focus-check-approaching"',
    'data-focus-choice="af-c"',
    `href="${withBase('/gear/pentax-17/#classification')}"`,
  ],
  '/zh-cn/cameras/focusing/': [
    '三种设定对焦距离的方式',
    'data-focus-method="manual-zones"',
    'name="focus-check-approaching"',
    'data-focus-choice="af-c"',
    `href="${withBase('/zh-cn/gear/pentax-17/#classification')}"`,
  ],
  '/cameras/form-factor/': [
    'Three ways to carry a camera and lens',
    '24–2,000 mm',
    'data-camera-form-mass="797"',
    'name="camera-form-check-small-bag"',
    `href="${withBase('/gear/fujifilm-x-t5/#classification')}"`,
    `href="${withBase('/gear/fujifilm-xf16-50/')}"`,
  ],
  '/zh-cn/cameras/form-factor/': [
    '三套相机，分别要带什么？',
    '光学变焦范围（35 mm 等效）',
    'data-camera-form-mass="797"',
    'name="camera-form-check-small-bag"',
    `href="${withBase('/zh-cn/gear/fujifilm-x-t5/#classification')}"`,
    `href="${withBase('/zh-cn/gear/fujifilm-xf16-50/')}"`,
  ],
  '/cameras/applications/': [
    'Start with the photographic brief',
    'data-application-field="documentary"',
    'data-application-field="cinematography"',
    'name="application-check-wildlife-distance"',
    `href="${withBase('/learn/field-practice/neighborhood-story/')}"`,
    `href="${withBase('/practice/neighborhood-story/')}"`,
  ],
  '/zh-cn/cameras/applications/': [
    '先写清拍摄任务',
    'data-application-field="documentary"',
    'data-application-field="cinematography"',
    'name="application-check-wildlife-distance"',
    `href="${withBase('/zh-cn/learn/field-practice/neighborhood-story/')}"`,
    `href="${withBase('/zh-cn/practice/neighborhood-story/')}"`,
  ],
  '/cameras/specialized-imaging/': [
    'Five questions before interpreting the output',
    'data-specialized-field="panoramic"',
    'data-specialized-field="light-field"',
    'data-specialized-field="thermal"',
    'data-specialized-field="time-of-flight"',
    'data-specialized-field="event"',
    'data-specialized-field="tdi"',
    'data-specialized-field="photon-counting"',
    'name="specialized-check-spectral-leaf"',
    `href="${withBase('/learn/getting-started/digital-camera-works/')}"`,
    'https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-false-color-satellite-image/',
  ],
  '/zh-cn/cameras/specialized-imaging/': [
    '解读输出之前的五个问题',
    'data-specialized-field="panoramic"',
    'data-specialized-field="light-field"',
    'data-specialized-field="thermal"',
    'data-specialized-field="time-of-flight"',
    'data-specialized-field="event"',
    'data-specialized-field="tdi"',
    'data-specialized-field="photon-counting"',
    'name="specialized-check-spectral-leaf"',
    `href="${withBase('/zh-cn/learn/getting-started/digital-camera-works/')}"`,
    'https://pmc.ncbi.nlm.nih.gov/articles/PMC9414578/',
  ],
  '/cameras/workflow/': [
    'Follow the image, not just the file extension',
    'Five questions before choosing a file',
    'data-workflow-stage="preserve"',
    'data-workflow-field="dng"',
    'data-workflow-field="metadata-exif"',
    'data-workflow-field="log-video"',
    'data-workflow-field="computational-photography"',
    'name="workflow-check-raw-compression"',
    'That reads too much into the extension.',
    'That leaves out the input and target conditions.',
    `href="${withBase('/learn/image-quality/raw-jpeg-exif/')}"`,
    `href="${withBase('/learn/image-quality/film-simulations/')}"`,
    `href="${withBase('/learn/workflow/lightweight-editing/')}"`,
    `href="${withBase('/learn/workflow/backup-and-export/')}"`,
    'https://www.arri.com/en/learn/camera-systems/image-science/log-c',
  ],
  '/zh-cn/cameras/workflow/': [
    '沿着影像流程看，不只看扩展名',
    '选择文件之前的五个问题',
    'data-workflow-stage="preserve"',
    'data-workflow-field="dng"',
    'data-workflow-field="metadata-exif"',
    'data-workflow-field="log-video"',
    'data-workflow-field="computational-photography"',
    'name="workflow-check-raw-compression"',
    '这过度解读了扩展名。',
    '这遗漏了输入与目标条件。',
    `href="${withBase('/zh-cn/learn/image-quality/raw-jpeg-exif/')}"`,
    `href="${withBase('/zh-cn/learn/image-quality/film-simulations/')}"`,
    `href="${withBase('/zh-cn/learn/workflow/lightweight-editing/')}"`,
    `href="${withBase('/zh-cn/learn/workflow/backup-and-export/')}"`,
    'https://research.google/pubs/burst-photography-for-high-dynamic-range-and-low-light-imaging-on-mobile-cameras/',
  ],
  '/cameras/history/': [
    'Read camera history as branching systems',
    'Fourteen milestones, each with its own meaning',
    'Nine routes that still intersect',
    'data-history-era="roll-film"',
    'data-history-era="gfx-50s"',
    'data-history-topic="sheet-roll-cartridge"',
    'data-history-topic="computational-photography"',
    'name="history-check-prototype-release"',
    'That confuses a prototype with a product launch.',
    'That turns a product milestone into an unsupported extinction claim.',
    `href="${withBase('/learn/sensor-lens/sensor-formats/')}"`,
    `href="${withBase('/learn/sensor-lens/camera-viewfinding/')}"`,
    `href="${withBase('/learn/getting-started/digital-camera-works/')}"`,
    `href="${withBase('/learn/image-quality/autofocus/')}"`,
    `href="${withBase('/tools/format-comparison/')}"`,
    'https://spectrum.ieee.org/first-digital-camera-history',
  ],
  '/zh-cn/cameras/history/': [
    '把相机史读成分支并行的系统',
    '十四个节点，各自具有不同含义',
    '九条仍然交汇的主线',
    'data-history-era="roll-film"',
    'data-history-era="gfx-50s"',
    'data-history-topic="sheet-roll-cartridge"',
    'data-history-topic="computational-photography"',
    'name="history-check-prototype-release"',
    '这把原型与产品上市混淆了。',
    '这把产品节点变成了没有依据的消亡结论。',
    `href="${withBase('/zh-cn/learn/sensor-lens/sensor-formats/')}"`,
    `href="${withBase('/zh-cn/learn/sensor-lens/camera-viewfinding/')}"`,
    `href="${withBase('/zh-cn/learn/getting-started/digital-camera-works/')}"`,
    `href="${withBase('/zh-cn/learn/image-quality/autofocus/')}"`,
    `href="${withBase('/zh-cn/tools/format-comparison/')}"`,
    'https://research.google/blog/hdr-low-light-and-high-dynamic-range-photography-in-the-google-camera-app/',
  ],
  '/glossary/dslr/': [
    `href="${withBase('/cameras/#classification-challenge-format-and-viewfinder')}"`,
  ],
  '/zh-cn/glossary/fixed-lens/': [
    `href="${withBase('/zh-cn/cameras/#classification-challenge-fixed-lens-and-focus')}"`,
  ],
  '/learn/': [
    '<html lang="en"',
    'Start Here',
    `href="${withBase('/learn/sensor-lens/sensor-formats/')}"`,
  ],
  '/zh-cn/learn/': [
    '<html lang="zh-CN"',
    '从这里开始',
    '传感器与镜头',
    '曝光基础',
    `href="${withBase('/zh-cn/learn/sensor-lens/sensor-formats/')}"`,
  ],
  '/learn/sensor-lens/sensor-formats/': ['Sensor Formats', '36 × 24 mm'],
  '/zh-cn/learn/sensor-lens/sensor-formats/': [
    '全画幅、APS-C 与传感器画幅',
    '36 × 24 mm',
  ],
  '/learn/sensor-lens/equivalent-focal-length/': ['50 mm × 1.5 = 75 mm'],
  '/zh-cn/learn/sensor-lens/equivalent-focal-length/': [
    '50 mm × 1.5 = 全画幅上的 75 mm',
  ],
  '/learn/exposure/exposure-triangle/': ['The Exposure Triangle'],
  '/zh-cn/learn/exposure/exposure-triangle/': ['曝光三角'],
  '/learn/exposure/metering-modes/': [
    'Metering Modes and Auto ISO',
    'data-metering-mode="multi"',
    'data-metering-mode="center-weighted"',
    'data-metering-mode="spot"',
    'data-metering-mode="average"',
    'data-metering-check="focus-link"',
    'data-metering-check="minimum-shutter"',
    'may select a slower shutter speed',
    'https://cdn.cambridgeincolour.com/tutorials/camera-metering.htm',
    'https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/photometry/',
    'https://fujifilm-dsc.com/en/manual/x-t5/menu_shooting/af_mf_setting/',
    'https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/iso/',
    'href="../../../practice/photo-review/"',
  ],
  '/zh-cn/learn/exposure/metering-modes/': [
    '测光模式与自动 ISO',
    'data-metering-mode="multi"',
    'data-metering-mode="center-weighted"',
    'data-metering-mode="spot"',
    'data-metering-mode="average"',
    'data-metering-check="focus-link"',
    'data-metering-check="minimum-shutter"',
    '可能选择更慢的快门',
    'https://cdn.cambridgeincolour.com/tutorials/camera-metering.htm',
    'https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/photometry/',
    'https://fujifilm-dsc.com/en/manual/x-t5/menu_shooting/af_mf_setting/',
    'https://fujifilm-dsc.com/en/manual/x-t5/taking_photo/iso/',
    'href="../../../practice/photo-review/"',
  ],
  '/learn/exposure/dynamic-range-histograms/': [
    'Dynamic Range and Histograms',
    'data-histogram-example="dark-dominant"',
    'data-histogram-example="broad-tonal"',
    'data-histogram-example="light-dominant"',
    'data-histogram-check="right-edge"',
    'data-histogram-check="shadow-recovery"',
    'ISO 250–12800',
    'https://cdn.cambridgeincolour.com/tutorials/histograms1.htm',
    'https://cdn.cambridgeincolour.com/tutorials/histograms2.htm',
    'https://cdn.cambridgeincolour.com/tutorials/dynamic-range.htm',
    'https://fujifilm-dsc.com/en/manual/x-t5/about_this_camera/display/',
    'href="../../../practice/photo-review/"',
  ],
  '/zh-cn/learn/exposure/dynamic-range-histograms/': [
    '动态范围与直方图',
    'data-histogram-example="dark-dominant"',
    'data-histogram-example="broad-tonal"',
    'data-histogram-example="light-dominant"',
    'data-histogram-check="right-edge"',
    'data-histogram-check="shadow-recovery"',
    'ISO 250–12800',
    'https://cdn.cambridgeincolour.com/tutorials/histograms1.htm',
    'https://cdn.cambridgeincolour.com/tutorials/histograms2.htm',
    'https://cdn.cambridgeincolour.com/tutorials/dynamic-range.htm',
    'https://fujifilm-dsc.com/en/manual/x-t5/about_this_camera/display/',
    'href="../../../practice/photo-review/"',
  ],
  '/learn/image-quality/resolution-and-image-quality/': [
    'Resolution and Real Image Quality',
    '40.2 million effective pixels',
    '7728 × 5152',
    'data-image-quality-chain',
    'data-image-quality-stage="scene"',
    'data-image-quality-stage="optics"',
    'data-image-quality-stage="sensor"',
    'data-image-quality-stage="rendering"',
    'data-image-quality-stage="output"',
    'data-resolution-check="pixel-count"',
    'data-resolution-check="small-aperture"',
    'https://cdn.cambridgeincolour.com/tutorials/lens-quality-mtf-resolution.htm',
    'https://cdn.cambridgeincolour.com/tutorials/diffraction-photography.htm',
    'https://www.edmundoptics.com/knowledge-center/application-notes/imaging/modulation-transfer-function-mtf-and-mtf-curves/',
    'https://helpx.adobe.com/ph_fil/lightroom-cc/how-to/sharpen-photos.html',
    'href="../../../practice/photo-review/"',
  ],
  '/zh-cn/learn/image-quality/resolution-and-image-quality/': [
    '分辨率与真实画质',
    '4020 万有效像素',
    '7728 × 5152',
    'data-image-quality-chain',
    'data-image-quality-stage="scene"',
    'data-image-quality-stage="optics"',
    'data-image-quality-stage="sensor"',
    'data-image-quality-stage="rendering"',
    'data-image-quality-stage="output"',
    'data-resolution-check="pixel-count"',
    'data-resolution-check="small-aperture"',
    'https://cdn.cambridgeincolour.com/tutorials/lens-quality-mtf-resolution.htm',
    'https://cdn.cambridgeincolour.com/tutorials/diffraction-photography.htm',
    'https://www.edmundoptics.com/knowledge-center/application-notes/imaging/modulation-transfer-function-mtf-and-mtf-curves/',
    'https://helpx.adobe.com/ph_fil/lightroom-cc/how-to/sharpen-photos.html',
    'href="../../../practice/photo-review/"',
  ],
  '/learn/image-quality/white-balance/': [
    'White Balance and Color Temperature',
    '2500–10000 K',
    'data-lesson-diagram="white-balance"',
    'data-wb-variable="light"',
    'data-wb-variable="camera"',
    'data-clarity-choice="wb-raise"',
  ],
  '/zh-cn/learn/image-quality/white-balance/': [
    '白平衡与色温',
    'data-lesson-diagram="white-balance"',
    'data-wb-variable="light"',
    'data-wb-variable="camera"',
    'data-clarity-choice="wb-raise"',
    '只比较冷暖方向，图中颜色没有经过测量。',
  ],
  '/learn/image-quality/film-simulations/': [
    'Film Simulations, Recipes, and RAW Development',
    'A recipe is a hypothesis to test',
    'data-clarity-choice="style-ab"',
    'data-version="C"',
    'RAW CONVERSION',
  ],
  '/zh-cn/learn/image-quality/film-simulations/': [
    '胶片模拟、配方与 RAW 显影',
    '配方是一个待检验的假设',
    'data-clarity-choice="style-ab"',
    'data-version="C"',
    'RAW CONVERSION',
  ],
  '/learn/composition/understanding-light/': [
    'Understanding Light',
    'Concept model only',
  ],
  '/zh-cn/learn/composition/understanding-light/': [
    '看懂光线',
    '不是实测光照模拟',
  ],
  '/learn/composition/subject-and-background/': [
    'Subject and Background',
    'not an exact perspective simulation',
  ],
  '/zh-cn/learn/composition/subject-and-background/': [
    '主体与背景',
    '不是精确透视模拟',
    '<strong>简短回答：</strong>',
  ],
  '/learn/field-practice/neighborhood-story/': [
    'Tell a Place in Three Photos',
    'not sample photographs',
    'Environment',
  ],
  '/zh-cn/learn/field-practice/neighborhood-story/': [
    '用三张照片讲一个地方',
    '不是实拍样片',
    '<strong>简短回答：</strong>',
  ],
  '/learn/field-practice/photo-review/': [
    'Select Photos and Review a Shoot',
    'not sample photographs or real EXIF',
    'data-review-model',
  ],
  '/zh-cn/learn/field-practice/photo-review/': [
    '照片筛选与复盘',
    '不是实拍样片或真实 EXIF',
    '<strong>简短回答：</strong>',
  ],
  '/practice/': [
    'Photography missions',
    'Three photos, one place',
    'Select, review, reshoot',
    'data-practice-index',
  ],
  '/zh-cn/practice/': [
    '摄影任务',
    '三张照片，一个地方',
    '筛选、复盘、再拍',
    'data-practice-index',
  ],
  '/practice/light-direction/': [
    'Light detective',
    'Suggested next practice',
    'data-practice-mission',
    'data-prediction-form',
  ],
  '/zh-cn/practice/light-direction/': ['光线侦探', 'data-direction-control'],
  '/practice/subject-background/': [
    'Frame cleanup',
    'Mission 02',
    'data-framing-model',
    'Suggested next practice',
  ],
  '/zh-cn/practice/subject-background/': [
    '整理画面',
    '任务 02',
    'data-framing-model',
  ],
  '/practice/neighborhood-story/': [
    'Three photos, one place',
    'Mission 03',
    'data-story-model',
    'data-prediction-form',
    'Suggested next practice',
  ],
  '/zh-cn/practice/neighborhood-story/': [
    '三张照片，一个地方',
    '任务 03',
    'data-story-model',
    '建议的下一项练习',
  ],
  '/practice/photo-review/': [
    'Select, review, reshoot',
    'Mission 04',
    'data-review-model',
    'data-prediction-form',
  ],
  '/zh-cn/practice/photo-review/': [
    '筛选、复盘、再拍',
    '任务 04',
    'data-review-model',
  ],
  '/tools/': [
    'Interactive photography tools',
    `href="${withBase('/tools/crop-factor/')}"`,
    `href="${withBase('/tools/exposure-stops/')}"`,
  ],
  '/zh-cn/tools/': [
    '交互摄影工具',
    `href="${withBase('/zh-cn/tools/crop-factor/')}"`,
    `href="${withBase('/zh-cn/tools/exposure-stops/')}"`,
  ],
  '/tools/crop-factor/': [
    'Crop factor &amp; equivalent focal length',
    'data-crop-tool',
    'data-interactive hidden',
    'data-field="focalLength"',
    'crop factor c =',
  ],
  '/zh-cn/tools/crop-factor/': [
    '画幅系数与等效焦距',
    'data-crop-tool',
    '当前无法使用 JavaScript',
  ],
  '/tools/exposure-stops/': [
    'Exposure stops comparison',
    'data-exposure-tool',
    'data-field="before.fNumber"',
    'nominal ISO mapping stops',
    'data-results hidden',
  ],
  '/zh-cn/tools/exposure-stops/': [
    '曝光档位比较',
    'data-exposure-tool',
    '当前无法使用 JavaScript',
  ],
  '/404': [
    '<html lang="en"',
    'Page not found',
    'noindex, nofollow',
    `data-recovery-prefix="${withBase('/zh-cn/')}"`,
    `href="${withBase('/learn/')}"`,
    'Browse lessons',
    '页面未找到，返回中文首页',
  ],
  '/zh-cn/404/': [
    '<html lang="zh-CN"',
    '找不到这个页面',
    `href="${withBase('/zh-cn/learn/')}"`,
    '浏览教程',
    'noindex, nofollow',
  ],
  '/glossary/': [
    'Photography glossary',
    'data-filter-item',
    'half the full-frame area',
  ],
  '/zh-cn/glossary/': ['摄影术语词典', 'data-filter-query', '全画幅的一半'],
  '/gear/': [
    'Camera and lens guides',
    'FUJIFILM X mount',
    `href="${withBase('/galleries/#fujifilm-x-t5-xf16-50-official')}"`,
  ],
  '/zh-cn/gear/': [
    '相机与镜头指南',
    '富士 X 卡口，可以直接安装',
    `href="${withBase('/zh-cn/galleries/#fujifilm-x-t5-xf16-50-official')}"`,
  ],
  '/gear/fujifilm-x-t5/': [
    '23.5 × 15.7 mm',
    'https://fujifilm-dsc.com/en/manual/x-t5/',
  ],
  '/zh-cn/gear/fujifilm-x-t5/': ['五轴传感器位移防抖', '传感器与画幅'],
  '/gear/fujifilm-gfx100rf/': [
    '43.8 × 32.9 mm',
    'Built-in lens',
    '35 mm · f/4',
  ],
  '/zh-cn/gear/fujifilm-gfx100rf/': [
    '43.8 × 32.9 mm',
    '一体式镜头',
    '拜耳彩色滤光阵列',
  ],
  '/gear/pentax-17/': [
    'Film image area',
    '17 × 24 mm',
    '25 mm · f/3.5',
    '35 mm film (135)',
    `href="${withBase('/cameras/recording-medium/#instant-film-comparison')}"`,
  ],
  '/zh-cn/gear/pentax-17/': [
    '胶片曝光画面',
    '17 × 24 mm',
    '35 mm 胶卷（135）',
    '手动选对焦档',
    `href="${withBase('/zh-cn/cameras/recording-medium/#instant-film-comparison')}"`,
  ],
  '/tools/format-comparison/half-frame-vs-aps-c/': [
    'Half-frame film and digital APS-C',
    '17 × 24 mm',
    '23.5 × 15.7 mm',
    '368.95 mm²',
    '0.904',
    `href="${withBase('/gear/pentax-17/#format-example')}"`,
  ],
  '/zh-cn/tools/format-comparison/half-frame-vs-aps-c/': [
    '胶片半格与数码 APS-C',
    '17 × 24 mm',
    '23.5 × 15.7 mm',
    '408 mm²',
    '0.904',
    `href="${withBase('/zh-cn/gear/pentax-17/#format-example')}"`,
  ],
  '/gear/nikon-d200/': ['23.6 × 15.8 mm', 'Nikon F mount', 'CCD'],
  '/zh-cn/gear/nikon-d200/': ['23.6 × 15.8 mm', '尼康 F 卡口', 'CCD'],
  '/gear/fujifilm-xf16-50/': ['16–50 mm', 'F2.8–F4.8', '24–76 mm'],
  '/zh-cn/gear/fujifilm-xf16-50/': ['实际焦距', '最小光圈', '等效焦距'],
  '/galleries/': [
    'External sample galleries',
    'data-filter-key="scope"',
    'specifically captioned sample',
    'Embedded EXIF',
    'data-caption="yes"',
    'data-exif="unknown"',
  ],
  '/zh-cn/galleries/': [
    '外部样片画廊',
    '具体机身／镜头证据',
    '文件内的 EXIF',
    '图注列出参数',
    '不主张转载或再分发许可',
  ],
  '/resources/': [
    'Learning resources',
    'data-filter-key="audience"',
    'Auto ISO on the FUJIFILM X-T5',
    'data-resource-lesson',
  ],
  '/zh-cn/resources/': [
    '摄影学习资源',
    '核查日期',
    'Lightroom Classic',
    '富士 X-T5 的自动 ISO',
  ],
  '/about/': [
    'About this project',
    'Quality and scientific limits',
    'link-only',
  ],
  '/zh-cn/about/': ['关于这个项目', '质量原则与科学边界', '仅提供链接'],
};
const WORKFLOW_COUNTS = {
  'data-workflow-stage=': 5,
  'data-workflow-question=': 5,
  'data-workflow-group=': 4,
  'data-workflow-field=': 16,
  'data-workflow-case=': 3,
  'data-workflow-choice=': 6,
};
const HISTORY_COUNTS = {
  'data-history-era=': 14,
  'data-history-topic=': 9,
  'data-history-case=': 3,
  'data-history-choice=': 6,
};
const EXPECTED_COUNTS = Object.fromEntries(
  [
    ['/cameras/workflow/', '/zh-cn/cameras/workflow/'].map(route => [
      route,
      WORKFLOW_COUNTS,
    ]),
    ['/cameras/history/', '/zh-cn/cameras/history/'].map(route => [
      route,
      HISTORY_COUNTS,
    ]),
  ].flat()
);
const FORBIDDEN = [
  'Equip Your Projects',
  'Construction Industry Blog',
  '/start-here/',
  '/basics/',
  `${BASE}${BASE}/`,
];
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
};

function resolvePath(urlPath) {
  let pathname = decodeURIComponent(urlPath.split('?')[0]);
  if (BASE !== '/') {
    if (pathname !== BASE && !pathname.startsWith(`${BASE}/`)) return null;
    pathname = pathname.slice(BASE.length) || '/';
  }
  if (pathname.includes('\0') || /(?:^|[/\\])\.\.(?:[/\\]|$)/.test(pathname))
    return null;
  if (pathname.endsWith('/')) pathname += 'index.html';
  else if (!extname(pathname)) pathname += '/index.html';
  if (pathname === '/404/index.html') pathname = '/404.html';
  const filePath = resolve(DIST, pathname.replace(/^[/\\]+/, ''));
  const rel = relative(DIST, filePath);
  if (rel.startsWith('..') || isAbsolute(rel)) return null;
  return filePath;
}

const server = createServer(async (req, res) => {
  try {
    const filePath = resolvePath(req.url || '/');
    if (!filePath) throw new Error('Invalid or outside-base URL');
    const data = await readFile(filePath);
    res.writeHead(200, {
      'Content-Type': MIME[extname(filePath)] || 'application/octet-stream',
    });
    res.end(data);
  } catch {
    try {
      const data = await readFile(resolve(DIST, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  }
});

try {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address();
  const origin = `http://127.0.0.1:${port}`;
  const errors = [];
  for (const route of ROUTES) {
    const res = await fetch(`${origin}${withBase(route)}`);
    const expectedError = route === '/404';
    const statusOkay = expectedError ? res.status === 404 || res.ok : res.ok;
    if (!statusOkay) {
      errors.push(
        `${route}: expected ${expectedError ? '200 or 404' : 200}, got ${res.status}`
      );
      continue;
    }
    const html = await res.text();
    const missing = (EXPECTATIONS[route] ?? []).filter(
      needle => !html.includes(needle)
    );
    const forbidden = FORBIDDEN.filter(needle => html.includes(needle));
    for (const [attribute, expected] of Object.entries(
      EXPECTED_COUNTS[route] ?? {}
    )) {
      const actual = html.split(attribute).length - 1;
      if (actual !== expected)
        errors.push(
          `${route}: ${attribute} expected ${expected}, got ${actual}`
        );
    }
    if (missing.length || forbidden.length)
      errors.push(
        `${route}: missing [${missing.join(', ')}], forbidden [${forbidden.join(', ')}]`
      );
    else console.log(`OK   ${withBase(route)} → ${res.status}`);
  }
  for (const route of MISSING_ROUTES) {
    const res = await fetch(`${origin}${withBase(route)}`);
    const html = await res.text();
    if (res.status !== 404 || !html.includes('noindex, nofollow'))
      errors.push(`${route}: expected a noindex 404, got ${res.status}`);
    else if (
      route.startsWith('/zh-cn/') &&
      (!html.includes(`data-recovery-prefix="${withBase('/zh-cn/')}"`) ||
        !html
          .match(/<p data-static-help>\s*<a [^>]*lang="zh-CN"[^>]*>/)?.[0]
          .includes(`href="${withBase('/zh-cn/')}"`))
    )
      errors.push(
        `${route}: shared 404 needs a Chinese recovery link without scripts`
      );
    else console.log(`OK   ${withBase(route)} → 404 noindex`);
  }
  if (errors.length) throw new Error(errors.join('\n'));
  console.log(
    `OK smoke: ${ROUTES.length} pages and ${MISSING_ROUTES.length} missing/retired routes (base ${BASE}).`
  );
} finally {
  await new Promise(resolve => server.close(resolve));
}
