import type { MarketingLocale } from '@utils/locale';

interface DepthOfFieldCopy {
  caption: string;
  band: string;
  near: { label: string; alt: string };
  far: { label: string; alt: string };
  note: string;
}

export const depthOfFieldCopy = {
  en: {
    caption: 'Keep the camera still and focused on the cup.',
    band: 'Range of acceptable sharpness',
    near: {
      label: 'Card close to the cup',
      alt: 'Side view. The camera faces a cup within the shaded band. A patterned card stands just beyond the far edge of the band.',
    },
    far: {
      label: 'Same card farther back',
      alt: 'The camera, cup and limits of acceptable sharpness stay in place. Only the patterned card moves farther behind the cup.',
    },
    note: 'Schematic side views. Distances are not to scale. Blur is not simulated.',
  },
  'zh-cn': {
    caption: '固定相机，始终对焦在杯子上。',
    band: '可接受清晰范围',
    near: {
      label: '卡片离杯子较近',
      alt: '从侧面看，相机朝向色带内的杯子，带图案的卡片刚好位于景深远界之外。',
    },
    far: {
      label: '把同一张卡片往后移',
      alt: '相机、杯子和景深的前后边界都保持原位，只有带图案的卡片离杯子更远了。',
    },
    note: '侧视示意图，距离未按比例绘制，也不模拟实际虚化。',
  },
} satisfies Record<MarketingLocale, DepthOfFieldCopy>;
