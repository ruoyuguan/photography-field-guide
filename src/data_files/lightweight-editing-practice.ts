import type { MarketingLocale } from '@utils/locale';

export const LIGHTWEIGHT_EDITING_MISSION_ID = 'lightweight-editing';
export const LIGHTWEIGHT_EDITING_VERSION = 1;

/**
 * C6 content with its original independent progress key. practice-catalog exposes
 * it alongside shared tasks without duplicating or migrating saved progress.
 */
export const lightweightEditingMission = {
  id: LIGHTWEIGHT_EDITING_MISSION_ID,
  version: LIGHTWEIGHT_EDITING_VERSION,
  copy: {
    en: {
      metaTitle: 'Lightweight Editing Practice: Three Comparisons',
      metaDescription:
        'Predict an editing outcome, protect an original, compare three changes separately, and inspect an exported copy without uploading a photograph.',
      title: 'Lightweight editing: three comparisons, one photograph',
      intro:
        'What happens to a bright window if you lighten a face? Try the prediction here. Then use a copy of your own photo in an editor you trust.',
      goal: 'Keep the original. Compare brightness, color and crop one at a time. Reopen the exported copy and decide whether it suits your purpose.',
      duration: '15–20 minutes',
      equipment: [
        'A photo with an original and a separate backup you have checked.',
        'An editor with undo. Work on a duplicate or a virtual copy.',
        'Paper or a private note for the purpose of the photo.',
      ],
      prerequisites:
        'You can try the prediction and diagrams right away. Check the original and an independent backup before editing a copy. No previous task, account or upload is required.',
      prediction: {
        title: 'Predict before you adjust',
        question:
          'In the preview, a face is dark and the window looks white. You raise Exposure on a copy until you can see the face. What should you check next?',
        choices: [
          {
            id: 'brighter-adds-captured-light',
            label:
              'Look for the extra light now captured. That light should bring back the view outside.',
            feedback:
              'The editor changes the rendering. It cannot give the sensor more light after the shot. Look at the face and window separately.',
          },
          {
            id: 'compare-without-assuming-recovery',
            label:
              'Compare the face and window before and after. A clearer face does not tell me how much detail the file kept outside.',
            feedback:
              'Yes. On a separate copy, try reducing the highlights to see whether the window holds detail hidden by the preview. Detail missing from the capture cannot be recovered this way.',
          },
          {
            id: 'neutralize-and-crop-together',
            label:
              'Also neutralize the color and crop out the window. Then I can tell exactly what the exposure adjustment did.',
            feedback:
              'A tighter frame may suit your purpose, but it hides the window you need to compare. Undo the crop and the color change, then compare brightness alone.',
          },
        ],
        correctChoiceId: 'compare-without-assuming-recovery',
        hint: 'The face and window started at different brightness levels. What could a white preview hide?',
        explanation:
          'The exposure control changes the rendered image. It can make the face easier to see, but it cannot add photons to the completed capture or promise shapes in an entirely blank window. Recovery depends on the actual file. Keep the original, inspect important highlights and shadows, and judge the comparison rather than the slider position.',
      },
      modelTitle: 'See the three comparisons first',
      modelIntro:
        'These drawings show what to compare. Exact colors and brightness will vary with the file, editor and screen.',
      steps: [
        {
          id: 'protect-source-state-purpose',
          title: 'Keep the original and choose a purpose',
          detail:
            'Keep the original and its verified backup untouched. Make a duplicate or virtual copy. Finish this sentence in your own notes. “I want people to notice …”',
          check:
            'I kept the original and backup, made a copy and chose what I want people to notice.',
        },
        {
          id: 'compare-and-undo-separately',
          title: 'Compare three variables, one at a time',
          detail:
            'Lighten the subject on a copy. Check detail in the brightest areas, then undo. Try white balance and check a familiar color, then undo. Finally try a crop. What disappeared at the edges? Compare each pair at the same size.',
          check:
            'I compared all three changes separately and undid each one before trying the next.',
        },
        {
          id: 'export-and-inspect-derivative',
          title: 'Export a separate copy and inspect its actual size',
          detail:
            'Choose the unchanged picture or your edit. Export a separate copy and reopen it. Compare its actual pixel dimensions with the request. Check crop, brightness, color and detail at the intended size. Review the picture, filename and metadata for private information before sharing.',
          check:
            'I checked the exported copy at its intended size and confirmed that the original is still intact.',
        },
      ],
      reflection: {
        title: 'Which changes would you keep?',
        intro: 'Check only what you verified. You can keep the original look.',
        checks: [
          {
            id: 'source-and-purpose',
            label:
              'I know how the photo will be used. I still have the original and backup if I want to try another version.',
          },
          {
            id: 'comparison-evidence',
            label:
              'I can point to what each change helped and what it cost in detail, context or mood.',
          },
          {
            id: 'derivative-fit',
            label:
              'I can say whether the exported copy fits its purpose and explain why a tight crop can leave too few pixels.',
          },
        ],
      },
    },
    'zh-cn': {
      metaTitle: '轻量后期练习：一张照片，三组对照',
      metaDescription:
        '先预测后期结果，再保护原片、分别比较三种调整，并检查导出副本；网站不会读取或上传照片。',
      title: '轻量后期练习：一张照片，三组对照',
      intro:
        '把人脸调亮，窗外会怎样？先在这里猜一猜。再打开自己熟悉的编辑软件，用一张照片的副本试试。',
      goal: '保留原片，分别试试明暗、颜色和裁切。重新打开导出的副本，看看它是否适合这次用途。',
      duration: '15–20 分钟',
      equipment: [
        '一张照片，已检查过原片和独立备份。',
        '支持撤销的编辑软件。用文件副本或虚拟副本练习。',
        '一张纸或自己的笔记，用来写下照片的用途。',
      ],
      prerequisites:
        '预测题和图示现在就能看。要动手编辑副本，先检查原片和独立备份。无需完成其他任务、注册或上传照片。',
      prediction: {
        title: '调整之前先预测',
        question:
          '预览里人脸偏暗，窗外一片白。你在副本上把“曝光”调高，直到能看清人脸。接下来该检查什么？',
        choices: [
          {
            id: 'brighter-adds-captured-light',
            label: '看看补拍到的光线。调亮之后，窗外的景色应该能找回来。',
            feedback:
              '快门早已关闭。调亮副本不会给拍摄时的传感器补光。分别查看人脸和窗外，再选一次。',
          },
          {
            id: 'compare-without-assuming-recovery',
            label:
              '对照调整前后的人脸和窗外。脸看清了，还得单独看文件里有没有窗外的细节。',
            feedback:
              '对。可以在另一份副本上试着压低高光，看看预览里没显示的窗外细节是否还在。拍摄时没有记录的细节，这样也找不回来。',
          },
          {
            id: 'neutralize-and-crop-together',
            label: '同时校正白平衡，把窗户裁掉。这样就知道单独调亮的效果了。',
            feedback:
              '裁掉窗户也许符合你的构图意图，但这时就看不到调亮怎样影响窗外了。撤销裁切和颜色调整，再单独比较明暗。',
          },
        ],
        correctChoiceId: 'compare-without-assuming-recovery',
        hint: '人脸和窗外原本就有明暗差别。预览里一片白，原文件里也一定没有细节吗？',
        explanation:
          '曝光控制改变渲染后的图像，可以让人脸更容易看清，却不能为已经完成的拍摄增加光子，也不能保证全空白窗户出现形状。能否恢复取决于实际文件。保留原片，检查重要高光和阴影，根据对照而不是滑块位置作判断。',
      },
      modelTitle: '先看三组示意图',
      modelIntro:
        '用这三组示意图看看该比较什么。实际颜色和明暗还会受文件、软件和屏幕影响。',
      steps: [
        {
          id: 'protect-source-state-purpose',
          title: '保留原片，写下用途',
          detail:
            '保留原片和核对过的独立备份，另做一个文件副本或虚拟副本。在自己的笔记里补完这句话——“我希望大家先看到……”',
          check: '我保留了原片和备份，做了副本，也写下了希望大家先看到什么。',
        },
        {
          id: 'compare-and-undo-separately',
          title: '三个变量，每次只比较一个',
          detail:
            '先在副本上调亮主体，看看亮处还剩哪些细节，然后撤销。再调白平衡，看看熟悉的颜色，撤销。最后试着裁切，画面边缘少了什么？每一组都用相同的显示大小比较。',
          check: '我分别比较了明暗、白平衡和裁切，试下一项前先撤销上一项。',
        },
        {
          id: 'export-and-inspect-derivative',
          title: '导出独立副本，检查实际尺寸',
          detail:
            '可以保留原来的样子，也可以用调整后的版本。另存一份副本，重新打开，把实际像素尺寸和对方的要求对照。在预期观看大小下检查裁切、明暗、颜色和细节。分享前，检查画面、文件名和元数据里有没有私人信息。',
          check: '我重新打开副本，按用途检查了大小和画面，也确认原片还在。',
        },
      ],
      reflection: {
        title: '哪些调整值得留下？',
        intro:
          '只勾选你亲自检查过的项目。对照后觉得原来的版本更合适，也可以不改。',
        checks: [
          {
            id: 'source-and-purpose',
            label:
              '我知道照片要用在哪里。原片和备份都还在，想换一种处理方式时可以重来。',
          },
          {
            id: 'comparison-evidence',
            label:
              '每次调整后，我都能说出哪里更合意，又少了哪些细节、环境线索或氛围。',
          },
          {
            id: 'derivative-fit',
            label:
              '我能说明导出副本是否合用，也能解释裁切后为什么可能剩不下足够的像素。',
          },
        ],
      },
    },
  },
} as const;

export const LIGHTWEIGHT_EDITING_STEP_IDS =
  lightweightEditingMission.copy.en.steps.map(step => step.id);
export const LIGHTWEIGHT_EDITING_REFLECTION_IDS =
  lightweightEditingMission.copy.en.reflection.checks.map(check => check.id);

export function lightweightEditingPredictionFeedback(
  locale: MarketingLocale,
  choiceId: string | undefined
): string | null {
  if (!choiceId) return null;
  return (
    lightweightEditingMission.copy[locale].prediction.choices.find(
      choice => choice.id === choiceId
    )?.feedback ?? null
  );
}
