import type { MarketingLocale } from '@utils/locale';
import type { FormatId } from '@utils/photography/format-comparison';

interface FilmFormatCopy {
  title: string;
  intro: string;
  layersTitle: string;
  layersIntro: string;
  layers: readonly {
    id: string;
    title: string;
    examples: string;
    detail: string;
  }[];
  rollsTitle: string;
  rollsIntro: string;
  constructionLabel: string;
  consequenceLabel: string;
  rolls: readonly {
    id: string;
    title: string;
    construction: string;
    consequence: string;
  }[];
  compatibility: string;
  pentaxExample: string;
  framesTitle: string;
  framesIntro: string;
  diagramDescription: string;
  frames: readonly {
    id: FormatId;
    label: string;
    source: string;
    note: string;
  }[];
  orientation: string;
  variationTitle: string;
  variationText: string;
  standardTitle: string;
  standardText: string;
  practiceTitle: string;
  practiceIntro: string;
  cases: readonly {
    id: string;
    prompt: string;
    choices: readonly {
      id: string;
      label: string;
      result: string;
      feedback: string;
    }[];
  }[];
  nextTitle: string;
  nextText: string;
  nextTool: string;
  nextLesson: string;
  nextProcess: string;
  nextHistory: string;
}

export const filmFormatsCopy: Record<MarketingLocale, FilmFormatCopy> = {
  en: {
    title: 'Film labels are not frame dimensions',
    intro:
      'Start with three separate questions: how the film is packaged, what the nominal frame is called, and how large the camera’s actual exposure opening is. The numbers 135, 120 and 220 are not exposure widths, while names such as 645 and 6×7 do not guarantee one exact millimetre gate across cameras.',
    layersTitle: 'Separate the stock, the nominal frame and the actual gate',
    layersIntro:
      'A complete description can include all three layers. Keeping them apart prevents a film-box label from being mistaken for a measurement of every photograph.',
    layers: [
      {
        id: 'stock',
        title: '1 · Film stock and packaging',
        examples: '135 cartridge · 120 roll · 220 roll',
        detail:
          'This tells you which loading system and film length the equipment must accept. It does not, by itself, state the exposed width and height of each picture.',
      },
      {
        id: 'nominal-frame',
        title: '2 · Nominal frame name',
        examples: '36 × 24 mm · half-frame · 645 · 6×6 · 6×7 · 6×9',
        detail:
          'This describes the intended picture format. Historical names are useful conventions, not a promise that the numbers can be converted directly into an exact exposure opening.',
      },
      {
        id: 'actual-gate',
        title: '3 · Actual exposed area',
        examples: 'Check the camera, back, insert or mask',
        detail:
          'The gate or mask determines the documented image area. Use its manufacturer specification or manual when exact dimensions matter; another camera with the same nominal label may differ.',
      },
    ],
    rollsTitle: '120 and 220 change the roll, not automatically the frame',
    rollsIntro:
      'Both are roll-film systems with the same nominal film width. Their length and backing-paper construction differ. A compatible camera can expose the same nominal frame on either, usually fitting more exposures on 220; it is not a universal rule that every camera doubles its count.',
    constructionLabel: 'Construction',
    consequenceLabel: 'Practical consequence',
    rolls: [
      {
        id: '120',
        title: '120 roll film',
        construction: 'Backing paper runs along the full length of the film.',
        consequence:
          'Check the camera’s supported frame settings and stated exposure count for 120.',
      },
      {
        id: '220',
        title: '220 roll film',
        construction:
          'The longer roll has backing paper at the leading and trailing ends rather than along its full length.',
        consequence:
          'Use it only with a compatible body, back or insert, and follow the specified pressure-plate or film-type setting.',
      },
    ],
    compatibility:
      'Compatibility is a mechanical requirement, not just a shopping label. Original manuals for the Mamiya 7 II and Fujifilm GW690III require the correct film-type or pressure-plate setting; the Fujifilm manual connects this to the different backing-paper thickness and film-plane position.',
    pentaxExample:
      'A concrete counterexample to “220 means a bigger picture”: the PENTAX 645NII specification lists the same 56 × 41.5 mm image size with 120 or 220. It offers documented settings for 15 or 16 exposures on 120 and 32 or 33 on 220, using the corresponding film holder. Those counts belong to this camera and its settings, not to every 645 system.',
    framesTitle: 'One roll family, several actual frame examples',
    framesIntro:
      'These four outlines use one shared scale within each layout. They are documented camera or mask examples, not universal conversions from nominal centimetre names. Exact values are printed below every outline.',
    diagramDescription:
      'Four actual frame outlines at one shared scale: PENTAX 645NII 56 by 41.5 millimetres; Fujifilm GX680III 6 by 6 mask 56 by 56 millimetres; GX680III 6 by 7 mask 55 by 69 millimetres; Fujifilm GW690III 56 by 82.6 millimetres.',
    frames: [
      {
        id: 'film-645',
        label: '645',
        source: 'PENTAX 645NII',
        note: 'Actual image size; 120 or 220 with the corresponding holder.',
      },
      {
        id: 'film-6x6',
        label: '6×6',
        source: 'FUJIFILM GX680III optional mask',
        note: 'Actual frame for this mask, not a universal 6×6 opening.',
      },
      {
        id: 'film-6x7',
        label: '6×7',
        source: 'FUJIFILM GX680III optional mask',
        note: '55 × 69 mm here; another 6×7 camera can use a different gate.',
      },
      {
        id: 'film-6x9',
        label: '6×9',
        source: 'FUJIFILM GW690III',
        note: 'The archival original manual specifies 56 × 82.6 mm on PDF page 8.',
      },
    ],
    orientation:
      'The outlines follow the listed width × height values for comparison. Rotating a camera rotates the recorded orientation; it does not change the physical area.',
    variationTitle: 'Even 6×7 is not one universal millimetre size',
    variationText:
      'The GX680III 6×7 mask is specified as 55 × 69 mm, while the Mamiya 7 II manual specifies 56 × 69.5 mm with 120 or 220. Both carry the nominal 6×7 label. Neither should be silently rewritten as an exact 60 × 70 mm exposure.',
    standardTitle: '135 also allows more than one frame',
    standardText:
      'The familiar standard 35 mm still-camera frame is nominally 36 × 24 mm. The PENTAX 17 instead exposes a 17 × 24 mm half-frame in its normal horizontal hold. “35 mm” identifies the film format and “half-frame” describes the area used for each picture; neither “135” nor “35 mm” means a 135 mm or 35 mm exposure width.',
    practiceTitle: 'Check the label before you infer the picture',
    practiceIntro:
      'Choose an answer, then open its explanation. Each option works with native keyboard controls and remains readable without JavaScript.',
    cases: [
      {
        id: 'roll-220',
        prompt:
          'A compatible camera uses the same gate with 120 and 220. Must 220 produce a larger picture?',
        choices: [
          {
            id: 'larger-frame',
            label: 'Yes. The 220 label means a larger exposure frame.',
            result: 'That confuses the roll with the gate.',
            feedback:
              '120 and 220 differ in roll length and backing-paper arrangement. The PENTAX 645NII lists the same 56 × 41.5 mm image size for both. Check the actual camera or back specification instead of deriving dimensions from the roll name.',
          },
          {
            id: 'check-gate',
            label:
              'No. Check the actual gate, compatible holder and camera settings.',
            result: 'That fits the evidence.',
            feedback:
              'The same camera and gate can record the same image size on either roll. The 645NII’s 15／16 versus 32／33 exposure settings concern capacity on this model; they do not enlarge the 56 × 41.5 mm frame.',
          },
        ],
      },
      {
        id: 'nominal-6x7',
        prompt:
          'Does a 6×7 label guarantee an exposed area of exactly 60 × 70 mm?',
        choices: [
          {
            id: 'exact-centimetres',
            label: 'Yes. Multiply both nominal numbers by ten.',
            result: 'That treats a nominal name as an exact gate measurement.',
            feedback:
              'The GX680III mask is 55 × 69 mm and the Mamiya 7 II is 56 × 69.5 mm. Both are documented as 6×7 equipment, so the nominal label alone cannot supply an exact millimetre opening.',
          },
          {
            id: 'actual-gate',
            label:
              'No. Find the stated actual image size for the specific equipment.',
            result: 'That fits the evidence.',
            feedback:
              'Use the manufacturer’s specification or original manual for the camera, back or mask. The two checked 6×7 examples have different actual dimensions even though they share the same nominal family name.',
          },
        ],
      },
      {
        id: 'stock-process',
        prompt:
          'A listing says only “120 color film.” Do you now know both its development process and actual exposed frame?',
        choices: [
          {
            id: 'both-known',
            label: 'Yes. “120 color” determines both answers.',
            result: 'That combines three separate pieces of information.',
            feedback:
              '120 describes a roll-film format. “Color” does not identify the exact stock and specified process, and the frame still depends on the camera, back or mask. Check the film box or technical sheet and the equipment manual separately.',
          },
          {
            id: 'identify-separately',
            label:
              'No. Identify the exact film stock and the actual camera gate separately.',
            result: 'That fits the evidence.',
            feedback:
              'Give the lab the exact stock and its specified process; consult the camera documentation for the frame. The same 120 packaging can accompany different films, processes and nominal frame sizes.',
          },
        ],
      },
    ],
    nextTitle: 'Continue with a measurement or a real workflow',
    nextText:
      'Compare the sourced frame examples at one scale, revisit digital and film format basics, or follow the film label into processing and camera history.',
    nextTool: 'Open the format comparison tool',
    nextLesson: 'Read Sensor & film formats',
    nextProcess: 'Continue to Film types & processes',
    nextHistory: 'Place formats in camera history',
  },
  'zh-cn': {
    title: '胶片编号不等于画框尺寸',
    intro:
      '先分开回答三个问题：胶片怎样包装、标称画框叫什么、机身实际曝光窗口有多大。135、120、220 中的数字不是曝光宽度；645、6×7 等名称也不保证不同相机使用完全相同的毫米画框。',
    layersTitle: '分开看胶片规格、标称画幅和实际曝光窗口',
    layersIntro:
      '完整描述可以同时包含这三层。把它们分开，就不会把胶卷盒上的标记误当成每张照片的精确尺寸。',
    layers: [
      {
        id: 'stock',
        title: '1 · 胶片规格与包装',
        examples: '135 暗盒 · 120 卷片 · 220 卷片',
        detail:
          '它说明设备需要接受哪种装片系统和胶片长度，但本身不给出每张照片的曝光宽高。',
      },
      {
        id: 'nominal-frame',
        title: '2 · 标称画框名称',
        examples: '36 × 24 mm · 半格 · 645 · 6×6 · 6×7 · 6×9',
        detail:
          '它描述预期的照片画幅。历史名称是有用的约定，不表示名称里的数字能直接换算成精确曝光窗口。',
      },
      {
        id: 'actual-gate',
        title: '3 · 实际曝光区域',
        examples: '核查机身、后背、片夹或遮幅框',
        detail:
          '曝光窗口或遮幅框决定有资料记录的实际成像区域。需要精确尺寸时，应查厂商规格或说明书；相同标称名称的另一台相机可能不同。',
      },
    ],
    rollsTitle: '120 与 220 改变卷片，不自动改变画框',
    rollsIntro:
      '两者是标称胶片宽度相同的卷片系统，长度与背纸结构不同。兼容相机可以在两者上曝光相同的标称画框，220 通常能容纳更多张；但不能据此宣称每台相机的张数都严格翻倍。',
    constructionLabel: '结构',
    consequenceLabel: '实际影响',
    rolls: [
      {
        id: '120',
        title: '120 卷片',
        construction: '背纸沿胶片全长铺设。',
        consequence: '查看相机支持的画框设置，以及厂商为 120 标出的拍摄张数。',
      },
      {
        id: '220',
        title: '220 卷片',
        construction: '卷片较长，背纸位于头尾，而不是沿全长铺设。',
        consequence:
          '只在机身、后背或片夹明确兼容时使用，并按照说明设置压片板或胶片类型。',
      },
    ],
    compatibility:
      '兼容性是机械要求，不只是购买时的标签。Mamiya 7 II 与 Fujifilm GW690III 的原版说明书都要求正确的胶片类型或压片板设置；富士说明书进一步把它与背纸厚度及焦平面位置的差异联系起来。',
    pentaxExample:
      '一个反驳「220 画面更大」的实例：PENTAX 645NII 规格对 120 和 220 都列出 56 × 41.5 mm 成像尺寸。使用对应片夹时，它提供 120 拍 15 或 16 张、220 拍 32 或 33 张的设置。这些张数属于该机身及其设置，不是所有 645 系统的通用换算。',
    framesTitle: '同一卷片家族，可以有多种实际画框',
    framesIntro:
      '以下四个边框在每种布局内共用同一比例。它们是有资料支持的机身或遮幅框实例，不是从标称厘米名称得到的通用换算；准确数值印在每个边框下方。',
    diagramDescription:
      '四个采用同一比例的实际画框：PENTAX 645NII 为 56 × 41.5 mm；富士 GX680III 的 6×6 遮幅框为 56 × 56 mm，6×7 遮幅框为 55 × 69 mm；富士 GW690III 为 56 × 82.6 mm。',
    frames: [
      {
        id: 'film-645',
        label: '645',
        source: 'PENTAX 645NII',
        note: '实际成像尺寸；配合对应片夹使用 120 或 220。',
      },
      {
        id: 'film-6x6',
        label: '6×6',
        source: '富士 GX680III 选配遮幅框',
        note: '此遮幅框的实际画框，不代表所有 6×6 设备。',
      },
      {
        id: 'film-6x7',
        label: '6×7',
        source: '富士 GX680III 选配遮幅框',
        note: '此处为 55 × 69 mm；其他 6×7 相机可采用不同曝光窗口。',
      },
      {
        id: 'film-6x9',
        label: '6×9',
        source: '富士 GW690III',
        note: '存档的原版说明书在 PDF 第 8 页标明 56 × 82.6 mm。',
      },
    ],
    orientation:
      '边框按资料所列的宽 × 高绘制以便比较。转动机身会改变记录画面的方向，但不会改变物理面积。',
    variationTitle: '即使同为 6×7，也没有统一的毫米尺寸',
    variationText:
      'GX680III 的 6×7 遮幅框标为 55 × 69 mm，Mamiya 7 II 说明书则为使用 120 或 220 时的画框标出 56 × 69.5 mm。两者都使用 6×7 标称名称，都不应被默默改写成精确的 60 × 70 mm 曝光区域。',
    standardTitle: '135 也能记录不止一种画框',
    standardText:
      '常见的 35 mm 静态摄影标准画幅标称 36 × 24 mm。PENTAX 17 在正常横持时改为曝光 17 × 24 mm 的半格画面。「35 mm」指胶片规格，「半格」描述每张照片使用的区域；无论「135」还是「35 mm」，都不表示曝光宽度是 135 mm 或 35 mm。',
    practiceTitle: '先核查标签，再推断照片',
    practiceIntro:
      '选择一个答案，再展开它的解释。每个选项都支持原生键盘操作，关闭 JavaScript 后仍可阅读。',
    cases: [
      {
        id: 'roll-220',
        prompt:
          '兼容相机使用同一曝光窗口装 120 和 220，220 一定会拍出更大的画面吗？',
        choices: [
          {
            id: 'larger-frame',
            label: '会。220 标记表示更大的曝光画框。',
            result: '这把卷片与曝光窗口混淆了。',
            feedback:
              '120 与 220 的卷片长度和背纸安排不同。PENTAX 645NII 对两者都列出 56 × 41.5 mm 成像尺寸。应查具体机身或后背规格，不能从卷片名称推导画框尺寸。',
          },
          {
            id: 'check-gate',
            label: '不一定。应核查实际曝光窗口、兼容片夹和机身设置。',
            result: '这个方向合适。',
            feedback:
              '同一机身和曝光窗口可以在两种卷片上记录相同尺寸。645NII 的 15／16 与 32／33 张设置描述该机的容量，不会把 56 × 41.5 mm 画框放大。',
          },
        ],
      },
      {
        id: 'nominal-6x7',
        prompt: '6×7 标签是否保证实际曝光区域恰好是 60 × 70 mm？',
        choices: [
          {
            id: 'exact-centimetres',
            label: '是。把标称的两个数字都乘以十即可。',
            result: '这把标称名称当成了精确曝光窗口尺寸。',
            feedback:
              'GX680III 遮幅框为 55 × 69 mm，Mamiya 7 II 为 56 × 69.5 mm。两者资料都使用 6×7 标称，因此仅凭名称无法得到精确的毫米画框。',
          },
          {
            id: 'actual-gate',
            label: '不是。应查具体设备标出的实际成像尺寸。',
            result: '这个方向合适。',
            feedback:
              '应查机身、后背或遮幅框的厂商规格或原版说明书。本次核查的两个 6×7 实例尺寸不同，尽管它们共享同一个标称类别名称。',
          },
        ],
      },
      {
        id: 'stock-process',
        prompt:
          '商品信息只写「120 彩色胶片」，能据此知道冲洗工艺和实际曝光画框吗？',
        choices: [
          {
            id: 'both-known',
            label: '能。「120 彩色」同时确定了这两个答案。',
            result: '这把三类独立信息合并了。',
            feedback:
              '120 描述卷片规格。「彩色」不能确定具体片种及指定工艺，画框还取决于机身、后背或遮幅框。应分别核查胶卷盒或技术资料，以及设备说明书。',
          },
          {
            id: 'identify-separately',
            label: '不能。应分别确认具体片种和相机实际曝光窗口。',
            result: '这个方向合适。',
            feedback:
              '把具体片种及其指定工艺告诉冲洗店，查相机资料确认画框。同样的 120 包装可以对应不同胶片、冲洗工艺和标称画框。',
          },
        ],
      },
    ],
    nextTitle: '继续比较尺寸，或进入实际工作流',
    nextText:
      '用统一比例比较有来源的画框实例，复习数码与胶片画幅基础，或沿着胶片标记继续了解冲洗工艺与相机历史。',
    nextTool: '打开画幅比较工具',
    nextLesson: '阅读《传感器与胶片画幅》',
    nextProcess: '继续了解胶片类型与工艺',
    nextHistory: '在相机历史中理解画幅',
  },
};
