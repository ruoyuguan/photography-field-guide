import type { Copy } from './index';
import { en } from './en';

/**
 * Simplified Chinese copy table. Unused optional ScrewFast modules inherit
 * English strings from `en`; every string rendered by the photography site is
 * translated explicitly below.
 */
export const zhCN: Copy = {
  ...en,
  site: {
    description:
      '通过清晰的中英双语教程、图示和互动实验，理解画幅、焦距、光圈、快门与 ISO 等摄影基础。',
    descriptionShort: '以清晰讲解和视觉实验学习摄影基础的中英双语指南。',
    ogTitle: '摄影入门指南：真正理解你的相机',
    ogDescription:
      '通过实用教程理解全画幅、APS-C、等效焦距、光圈、快门和 ISO，为摄影打下扎实基础。',
  },
  layout: {
    skipToContent: '跳到主要内容',
    changeLanguage: '切换语言',
    toggleNavigation: '打开或关闭导航',
    darkTheme: '切换到深色主题',
    lightTheme: '切换到浅色主题',
    toggleTheme: '切换主题',
  },
  nav: {
    ...en.nav,
    labels: {
      ...en.nav.labels,
      cameras: '相机分类',
      home: '首页',
      learn: '学习',
      practice: '练习',
      explore: '探索',
      glossary: '术语',
      tools: '工具',
      gear: '器材',
      galleries: '样片',
      resources: '资源',
      about: '关于',
    },
    footer: {
      ...en.nav.footer,
      sectionTitles: {
        learn: '开始学习',
        project: '项目资源',
      },
      links: {
        orientation: '从这里开始',
        practice: '摄影实拍任务',
        sensorFormats: '传感器与画幅',
        equivalentFocalLength: '等效焦距',
        exposureTriangle: '曝光三角',
        cropFactorTool: '画幅系数计算器',
        exposureStopsTool: '曝光档位计算器',
        glossary: '双语术语词典',
        gear: '相机与镜头指南',
        galleries: '外部样片画廊',
        resources: '已核查学习资源',
        about: '关于这个项目',
        repository: 'GitHub 仓库',
      },
      stayUpToDate: '摄影入门指南',
      stayUpToDateContent:
        '以中英双语讲解实用的摄影基础，通过清晰图示帮助新手真正理解相机与光线。',
      craftedBy: '一个开放学习项目。',
    },
  },
  notFound: {
    title: '找不到这个页面',
    content:
      '这个链接可能已失效。你可以在教程目录里找到相关主题，或从首页重新开始。',
    browse: '浏览教程',
    goHome: '返回首页',
    goBack: '返回上一页',
  },
  home: {
    heroAlt: {
      title: '用图示理解摄影。',
      subTitle: '学习影响每一张照片的相机基础知识。',
      btn: '开始学习',
    },
    eyebrow: '给摄影新手的中英双语指南',
    hero: {
      title:
        '理解你的相机。<br /><span class="text-amber-700 dark:text-amber-400">看见光线。</span>',
      subTitle:
        '拍两张照片，只改一个设置。看看明暗、运动的痕迹或背景有什么变化。',
      primaryBtn: '开始学习',
      secondaryBtn: '比较其他画幅',
    },
    questions: {
      heading: '从照片里的问题开始',
      blur: '照片拍糊了？',
      brightness: '太暗或太亮？',
      colour: '颜色偏了？',
      background: '背景太清楚？',
    },
    sensor: {
      title: '左边的灯塔拍得进来吗？',
      caption: '同一支镜头，焦距和机位不变。切换画框，留意左边缘。',
      fullFrame: '全画幅',
      apsc: 'APS-C',
      switchLabel: '选择要显示的记录范围',
      both: '叠加画框',
      only: '只看 X-T5',
      description:
        '湖景示意图。外侧实线框里有左边的灯塔和靠近中央的帆船，内侧虚线框只留住了帆船。',
      note: 'X-T5 只记录中央较小的一块区域。帆船还在，灯塔落到了画面外，镜头的焦距没有变。',
      learn: '了解画幅与视角',
    },
    directoryHeading: '按栏目浏览',
    camerasIntro:
      '无反相机也可以是全画幅吗？看懂每个名称描述的是相机的哪一面。',
    cta: {
      title: '试拍第一组对照照片',
      subTitle:
        '把杯子放在窗边，后面立一本书。先拍一张，再向旁边挪一步重拍。书的边缘移到哪里了？',
      button: '开始窗边练习',
    },
  },
};
