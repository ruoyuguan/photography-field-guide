export interface ImageQualityStage {
  id: 'scene' | 'optics' | 'sensor' | 'rendering' | 'output';
  title: string;
  description: string;
}

export const imageQualityChainCopy = {
  en: {
    caption: 'Visible detail is a chain, not a megapixel score',
    description:
      'Five opportunities to preserve—or lose—the detail your photograph needs.',
    stages: [
      {
        id: 'scene',
        title: 'Scene',
        description: 'Detail and contrast exist in the subject and light.',
      },
      {
        id: 'optics',
        title: 'Lens & capture',
        description: 'Aperture, focus and motion shape the projected detail.',
      },
      {
        id: 'sensor',
        title: 'Sensor sampling',
        description:
          'Photosites sample the image; pixels do not create detail.',
      },
      {
        id: 'rendering',
        title: 'Processing',
        description:
          'RAW development, noise reduction and sharpening change the result.',
      },
      {
        id: 'output',
        title: 'Output & viewing',
        description:
          'Resize, compression, display size and distance shape perception.',
      },
    ] satisfies ImageQualityStage[],
    note: 'Conceptual chain, not a measurement or a photograph. Several stages can contribute at once; improving only one does not guarantee a visible gain.',
  },
  'zh-cn': {
    caption: '可见细节是一条链，不是像素分数',
    description: '照片需要的细节，在这五个环节都可能被保留或损失。',
    stages: [
      {
        id: 'scene',
        title: '场景',
        description: '主体与光线中先要有可分辨的细节和反差。',
      },
      {
        id: 'optics',
        title: '镜头与拍摄',
        description: '光圈、对焦与运动改变投射到传感器上的细节。',
      },
      {
        id: 'sensor',
        title: '传感器采样',
        description: '感光单元对图像采样；像素本身不会创造细节。',
      },
      {
        id: 'rendering',
        title: '显影与处理',
        description: 'RAW 处理、降噪与锐化会改变最终呈现。',
      },
      {
        id: 'output',
        title: '输出与观看',
        description: '缩放、压缩、显示尺寸和距离影响可感细节。',
      },
    ] satisfies ImageQualityStage[],
    note: '这是概念链路，不是测量结果或实拍照片。多个环节可能共同起作用；只改善其中一项，不保证一定看见提升。',
  },
} as const;
