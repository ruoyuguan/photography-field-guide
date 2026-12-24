export interface HistogramExample {
  id: 'dark-dominant' | 'broad-tonal' | 'light-dominant';
  title: string;
  description: string;
  bars: number[];
}

export const histogramExamplesCopy = {
  en: {
    caption: 'A histogram shows distribution, not a target shape',
    description:
      'Three conceptual photographs can produce different distributions without one being universally correct.',
    verticalAxis: 'Relative pixel count',
    shadows: 'Shadows',
    midtones: 'Midtones',
    highlights: 'Highlights',
    examples: [
      {
        id: 'dark-dominant',
        title: 'Dark-dominant frame',
        description:
          'Many dark pixels can suit a night or low-key intention. Check whether important shadows still contain usable detail.',
        bars: [92, 70, 42, 22, 10, 4, 1],
      },
      {
        id: 'broad-tonal',
        title: 'Broad tonal distribution',
        description:
          'Dark and bright regions both occupy substantial areas. Inspect either edge for important detail rather than assuming a balanced graph is safe.',
        bars: [48, 10, 4, 3, 4, 10, 48],
      },
      {
        id: 'light-dominant',
        title: 'Light-dominant frame',
        description:
          'Many bright pixels can suit snow or a high-key intention. Check important highlights and individual color channels.',
        bars: [1, 4, 10, 22, 42, 70, 92],
      },
    ] satisfies HistogramExample[],
    note: 'Original conceptual diagrams, not photographs or measurements. Heights are normalized separately for shape comparison; the horizontal axis is tonal value, not exposure stops. These examples alone cannot diagnose clipping.',
  },
  'zh-cn': {
    caption: '直方图显示分布，不提供目标山形',
    description: '三张概念照片可以形成不同分布，其中没有一种普遍正确的形状。',
    verticalAxis: '相对像素数量',
    shadows: '阴影',
    midtones: '中间调',
    highlights: '高光',
    examples: [
      {
        id: 'dark-dominant',
        title: '暗部为主的画面',
        description:
          '大量暗像素可以适合夜景或低调表达。仍需检查重要阴影是否保留可用细节。',
        bars: [92, 70, 42, 22, 10, 4, 1],
      },
      {
        id: 'broad-tonal',
        title: '分布较宽的画面',
        description:
          '暗部和亮部都占据较大面积。不要因为图看起来均衡就默认安全，要检查两端的重要细节。',
        bars: [48, 10, 4, 3, 4, 10, 48],
      },
      {
        id: 'light-dominant',
        title: '亮部为主的画面',
        description:
          '大量亮像素可以适合雪景或高调表达。仍需检查重要高光与各个颜色通道。',
        bars: [1, 4, 10, 22, 42, 70, 92],
      },
    ] satisfies HistogramExample[],
    note: '本站原创概念图，不是照片或测量结果。各图高度分别归一化，只供比较形状；横轴是影调值，不是曝光档位。仅凭这些示例不能诊断裁切。',
  },
} as const;
