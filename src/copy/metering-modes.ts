export interface MeteringMode {
  id: 'multi' | 'center-weighted' | 'spot' | 'average';
  title: string;
  description: string;
  diagramLabel: string;
}

export const meteringModesCopy = {
  en: {
    caption: 'Four ways to interpret the same framed scene',
    description:
      'The frame and lighting stay unchanged. Only the conceptual metering regions or weighting change.',
    sceneLabel: 'Bright background and a darker central subject',
    modes: [
      {
        id: 'multi',
        title: 'Multi / evaluative / matrix',
        description:
          'The camera analyzes multiple regions and may use composition, color, brightness, or subject information. It is a useful starting point, not a simple average or a promise to recognize your priority.',
        diagramLabel:
          'A grid across the frame represents analysis of multiple scene regions',
      },
      {
        id: 'center-weighted',
        title: 'Center-weighted',
        description:
          'The whole frame contributes, but the center receives greater emphasis. This can be predictable when the important subject is centrally placed; it still includes the rest of the scene.',
        diagramLabel:
          'Concentric contours represent greater conceptual weight near the center',
      },
      {
        id: 'spot',
        title: 'Spot',
        description:
          'A small, model-defined region dominates the reading. Metering a face, a gray card, and a bright background are different decisions; spot metering does not make every surface render identically.',
        diagramLabel:
          'A small outlined region represents a spot reading near the center',
      },
      {
        id: 'average',
        title: 'Average',
        description:
          'Where offered, this approach averages light across the whole frame. It can support repeatable readings for fixed framing and light, but changes in subject reflectance or composition still matter.',
        diagramLabel:
          'An evenly outlined frame represents an average across the entire scene',
      },
    ] satisfies MeteringMode[],
    note: 'Original conceptual maps, not camera screenshots, measured weights, or a universal spot-area specification. Labels and patterns carry the meaning; color alone does not.',
  },
  'zh-cn': {
    caption: '同一取景画面的四种测光解释方式',
    description: '画面与光线保持不变，只改变概念上的测光区域或权重。',
    sceneLabel: '明亮背景与位于中央的较暗主体',
    modes: [
      {
        id: 'multi',
        title: '多重／评价／矩阵测光',
        description:
          '相机分析多个区域，也可能利用构图、颜色、亮度或主体信息。它适合作为常见起点，但不是简单平均，也不保证识别你的表达重点。',
        diagramLabel: '覆盖画面的网格表示对多个场景区域进行分析',
      },
      {
        id: 'center-weighted',
        title: '中央重点测光',
        description:
          '整个画面都参与，但中央区域获得更大权重。重要主体位于中央时，这种方式较易预测；画面其他部分仍会影响结果。',
        diagramLabel: '同心轮廓表示中央区域在概念上获得更大权重',
      },
      {
        id: 'spot',
        title: '点测光',
        description:
          '由机型定义的较小区域主导读数。对人脸、灰卡和明亮背景测光分别是不同决定；点测光不会把所有表面都呈现成同一种影调。',
        diagramLabel: '中央的小范围轮廓表示一个点测光区域',
      },
      {
        id: 'average',
        title: '平均测光',
        description:
          '在提供此模式的相机上，它对整个画面的光进行平均。固定构图与光线时，读数可以较易重复；主体反射率或构图变化仍然重要。',
        diagramLabel: '均匀突出的完整画框表示对整个场景进行平均',
      },
    ] satisfies MeteringMode[],
    note: '本站原创概念图，不是相机截屏、实测权重或通用点测光面积规格。含义同时由文字和图形表达，不只依赖颜色。',
  },
} as const;
