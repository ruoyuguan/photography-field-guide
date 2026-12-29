import type { MarketingLocale } from '@utils/locale';

export const blurRoutes = {
  motion: '#motion-lab',
  shake: '#steady-camera',
  focus: '/learn/image-quality/autofocus/#focus-test',
  uncertain: '/learn/image-quality/resolution-and-image-quality/#detail-check',
} as const;
type Clue = keyof typeof blurRoutes;
type ClueCopy = {
  observation: string;
  possible: string;
  change: string;
  inspect: string;
  link: string;
};
type BlurCopy = {
  title: string;
  intro: string;
  tryLabel: string;
  compareLabel: string;
  clues: Record<Clue, ClueCopy>;
  motion: {
    title: string;
    premise: string;
    control: string;
    slower: string;
    faster: string;
    reference: string;
    test: string;
    scale: string;
    ratio: string;
    note: string;
    reset: string;
    timeUnit: string;
  };
};

export const blurCopy: Record<MarketingLocale, BlurCopy> = {
  en: {
    title: 'Why is my photo blurry?',
    intro:
      'Compare the detail you wanted with a stationary edge at the same viewing size. Open the closest match. More than one cause can be at work.',
    tryLabel: 'Try',
    compareLabel: 'Check',
    clues: {
      motion: {
        observation: 'Only the moving subject leaves a trail',
        possible:
          'If a nearby sign is sharp but a passing wheel streaks, the wheel moved across the frame during the exposure. A steadier camera alone won’t stop it.',
        change:
          'Keep the camera still and halve the exposure time on a similar pass. Keep focus on the same spot.',
        inspect:
          'Is the trail shorter with the sign just as clear? Check the light you gave up.',
        link: 'Compare shutter times',
      },
      shake: {
        observation: 'Stationary edges streak in the same direction',
        possible:
          'If you weren’t panning, the camera may have moved. Check several fixed edges, including ones near the center.',
        change:
          'Repeat a few frames with your elbows braced and a few without. Keep shutter time, focus and stabilization fixed.',
        inspect:
          'Do the stationary edges look clearer more often with support? A moving hand may still blur.',
        link: 'See what stabilization can do',
      },
      focus: {
        observation: 'Something at another distance looks sharper',
        possible:
          'A soft cup and a sharp card behind it suggest checking where focus landed. If the cup rim is sharp but the handle is soft, the sharp range may just be too narrow.',
        change:
          'Keep the camera and cup still. Place a single focus point on the lettering and refocus without changing the aperture.',
        inspect:
          'Did the clearest detail move from the card to the cup? If you need both sharp, check depth of field next.',
        link: 'Try the near cup and far card',
      },
      uncertain: {
        observation: 'No clear pattern, or only the shared copy looks soft',
        possible:
          'A small preview can hide detail. A resized copy or a heavily processed file can lose texture even when the original looks clear.',
        change:
          'Compare the original with the shared copy at the same displayed size. If both are soft, try a supported shot of stationary printed text in steady light.',
        inspect:
          'If only the copy lost detail, check export size and compression first. Otherwise compare focus, light and motion one at a time.',
        link: 'Trace detail from capture to output',
      },
    },
    motion: {
      title: 'How far does one point travel?',
      premise:
        'Imagine a point moving across the image at 1,500 pixels per second. Leave its speed and direction fixed. Try a shorter exposure.',
      control: 'Exposure time',
      slower: 'Longer',
      faster: 'Shorter',
      reference: 'Reference',
      test: 'Your setting',
      scale: 'Distance in the image, 0–50 px',
      ratio: 'light',
      note: 'Each bar shows distance on the same scale. The light ratio compares a stationary patch with the reference at fixed aperture, lens transmission and steady light. These are model values, not a sharpness threshold.',
      reset: 'Reset to 1/500 s',
      timeUnit: 's',
    },
  },
  'zh-cn': {
    title: '照片为什么拍糊了？',
    intro:
      '用相同的显示大小，对比你想拍清的细节和一处静止边缘。展开最接近的情况。同一张照片里可能有几个原因。',
    tryLabel: '复拍',
    compareLabel: '看结果',
    clues: {
      motion: {
        observation: '只有移动的主体拖出一条尾巴',
        possible:
          '旁边的招牌很清楚，经过的车轮却有拖影。曝光期间，车轮在画面里移动了。光靠拿稳相机，车轮仍会动。',
        change:
          '固定相机，对准同一个位置。下次主体以相近速度经过时，把曝光时间减半。',
        inspect: '招牌依然清晰，车轮的拖影变短了吗？再检查少收了多少光。',
        link: '对比快门时间',
      },
      shake: {
        observation: '好几处静止边缘都朝相似方向拖影',
        possible:
          '如果没有主动追随拍摄，先怀疑相机在动。找几处固定边缘比较，别漏掉画面中央。',
        change:
          '拍几张手持照片，再把双肘支稳拍几张。保持快门时间、焦点和防抖设置不变。',
        inspect:
          '有支撑时，静物边缘清楚的次数变多了吗？画面里正在挥动的手仍可能模糊。',
        link: '看看防抖能帮什么忙',
      },
      focus: {
        observation: '主体发虚，另一个距离反而更清楚',
        possible:
          '杯子模糊，后面的卡片很清楚，先看焦点落在哪里。若杯口清楚、杯柄模糊，也可能只是景深不够。',
        change:
          '固定相机和杯子，保持光圈不变。把单个对焦点移到杯身的字上，重新对焦。',
        inspect:
          '最清楚的位置从卡片移到杯子了吗？如果两处都要清楚，再检查景深。',
        link: '试拍近处的杯子和远处的卡片',
      },
      uncertain: {
        observation: '看不出规律，或只有分享后的图发糊',
        possible:
          '小预览会藏住细节。原片清楚，缩小或处理后的副本也可能丢失纹理。',
        change:
          '用相同显示大小比较原片和分享版。两张都糊，就在稳定的光线下，支稳相机拍静止的印刷文字。',
        inspect:
          '只有副本丢失细节，先查导出尺寸和压缩。否则再分别检查焦点、光线和运动。',
        link: '从拍摄到输出逐步排查细节',
      },
    },
    motion: {
      title: '曝光期间，一个点移动多远？',
      premise:
        '假设一个点在画面中每秒水平移动 1,500 像素。保持速度和方向不变，试着缩短曝光时间。',
      control: '曝光时间',
      slower: '时间长',
      faster: '时间短',
      reference: '参考',
      test: '你的设置',
      scale: '画面内的移动距离，0–50 像素',
      ratio: '受光量',
      note: '条长按同一比例表示移动距离。受光量与参考组相比，观察同一块静止区域，固定光圈、透光率和光线。图示用于比较，不能预测清晰的临界值。',
      reset: '恢复到 1/500 秒',
      timeUnit: '秒',
    },
  },
};
