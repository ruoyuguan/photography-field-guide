import type { MarketingLocale } from '@utils/locale';

const en = {
  index: {
    metaTitle: 'Interactive Photography Tools',
    metaDescription:
      'Explore crop factor, equivalent focal length, angle of view, and exposure stops with bilingual, keyboard-friendly photography calculators.',
    eyebrow: 'Learn by changing one variable at a time',
    title: 'Interactive photography tools',
    intro:
      'Use small, transparent models to connect camera settings with their effects. Every result includes its assumptions; none of these tools predicts a real camera JPEG.',
    cropTitle: 'Crop factor & equivalent focal length',
    cropDescription:
      'Compare real sensor dimensions, calculate equivalent focal length, and see horizontal, vertical, and diagonal angles of view.',
    exposureTitle: 'Exposure stops comparison',
    exposureDescription:
      'Compare what changes the light reaching the sensor and what changes the output.',
    open: 'Open tool',
    formula: 'Model',
  },
  common: {
    back: 'Back to tools',
    learn: 'Try it with your camera',
    reset: 'Reset example',
    millimeters: 'mm',
    meters: 'm',
    degrees: '°',
    advanced: 'Advanced settings',
    dimensions: 'Custom sensor dimensions',
    moreResults: 'More measurements and model notes',
    errors: {
      required: 'Enter a value; this field cannot be empty.',
      invalid: 'Use a decimal number or a simple fraction such as 1/125.',
      positive: 'Enter a number greater than zero.',
      nonFinite: 'Enter a finite number; NaN and Infinity are not supported.',
      range: (min: number, max: number) =>
        `Enter a value from ${min} to ${max} for this tool.`,
      calculation:
        'Check the highlighted field. Results are hidden until every input is valid.',
    },
  },
  crop: {
    metaTitle: 'Crop Factor & Equivalent Focal Length Calculator',
    metaDescription:
      'Calculate crop factor from real sensor dimensions, equivalent focal length, three axes of angle of view, and an approximate distant field width.',
    title: 'Crop factor & equivalent focal length',
    intro:
      'Use the crop factor calculator to find which focal length on the reference format matches the diagonal view of your lens on the target sensor. The lens itself keeps its focal length.',
    searchAliases:
      'crop factor calculator equivalent focal length calculator angle of view',
    experiment:
      'Keep the camera in one place. Compare a 16 mm shot cropped to the central two-thirds of its width and height with an uncropped 24 mm shot on the same camera. Look for similar framing and the same near–far alignment.',
    interactiveTitle: 'Match the angle of view',
    referenceHeading: 'Reference sensor',
    targetHeading: 'Target sensor',
    preset: 'Sensor preset',
    presets: {
      fullFrame: 'Full frame — 36 × 24 mm',
      fujifilmApsC: 'APS-C example — 23.5 × 15.6 mm',
      xT5: 'X-T5 — 23.5 × 15.7 mm',
      canonApsC: 'Canon APS-C example — 22.3 × 14.9 mm',
      microFourThirds: 'Micro Four Thirds — 17.3 × 13 mm',
      custom: 'Custom dimensions',
    },
    width: 'Width',
    height: 'Height',
    focalLength: 'Actual lens focal length',
    distance: 'Subject distance (distant-field estimate)',
    axis: 'Angle shown in the diagram',
    axes: {
      horizontal: 'Horizontal',
      vertical: 'Vertical',
      diagonal: 'Diagonal',
    },
    results: 'Calculated results',
    cropFactor: 'Diagonal crop factor',
    equivalent: 'Reference-equivalent focal length',
    angleHorizontal: 'Target horizontal angle of view',
    angleVertical: 'Target vertical angle of view',
    angleDiagonal: 'Target diagonal angle of view',
    fieldWidth: 'Approximate horizontal field width at the subject',
    fieldTooClose:
      'Too close for this estimate. Use a distance of at least 10 times the focal length.',
    nominal: 'Separate nominal APS-C shortcut',
    nominalNote:
      'This line estimates a full-frame equivalent for 1.5× APS-C. Only the result above uses your selected sensor dimensions.',
    physical:
      'The actual focal length does not change. Keep the camera in the same position when comparing perspective; cropping is not optical magnification.',
    aspect:
      'Crop factor uses the diagonal. If aspect ratios differ, matching the diagonal angle does not match horizontal and vertical angles at the same time.',
    sensorDiagram: 'Sensor dimensions — proportional geometry',
    sensorDiagramDescription:
      'Both rectangles use the same scale and are centered for comparison. Labels identify the reference and target.',
    referenceLegend: 'Reference',
    targetLegend: 'Target',
    angleDiagram: 'Angle of view — geometric schematic',
    angleDiagramDescription:
      'The selected axis is calculated with a rectilinear lens model. Triangle length is adjusted only to fit the diagram; its angle follows the result.',
    camera: 'Camera position',
    noScript:
      'If JavaScript is unavailable, try this calculation. A 16 mm lens on 1.5× APS-C gives roughly the same diagonal angle of view as a 24 mm lens on full frame (16 × 1.5 = 24). The lens stays at 16 mm. To find the crop factor, divide the reference diagonal by the target diagonal.',
    formulaTitle: 'How the calculation works',
    formulas: [
      'crop factor c = √(wᵣ² + hᵣ²) ÷ √(wₜ² + hₜ²)',
      'equivalent focal length = actual focal length × c',
      'angle of view = 2 × atan(sensor dimension ÷ (2 × focal length))',
      'distant field width ≈ subject distance × sensor width ÷ focal length',
    ],
    assumptionsTitle: 'Assumptions and limits',
    assumptions: [
      'Ideal rectilinear projection and distant-focus geometry; fisheye lenses, focus breathing, close-focus behavior, and distortion correction are not simulated.',
      'Sensor dimensions are in millimetres. The tool accepts 1–200 mm dimensions and 1–2000 mm focal lengths; these are calculator limits, not claims about what equipment exists.',
      'The horizontal width estimate assumes a distant subject. This tool hides it for distances under ten focal lengths. This cutoff is a precaution for the approximation. Actual close-focus limits depend on the lens.',
    ],
  },
  exposure: {
    metaTitle: 'Exposure Stops Calculator',
    metaDescription:
      'Compare two aperture, shutter-speed, and ISO settings. Separate sensor light exposure from simplified nominal ISO output mapping.',
    title: 'Exposure stops comparison',
    intro:
      'Try a lesson example or enter your own settings. The exposure stops calculator compares light per unit area and a simple model of output brightness. Keep scene light and lens transmission fixed.',
    searchAliases: 'exposure stops calculator stop comparison',
    experiment:
      'Try the motion example in steady light. Keep F4 fixed. Shoot at 1/125 s and ISO 400, then 1/500 s and ISO 1600. Compare a moving detail with a fixed edge. Check the shadows at the same size.',
    tryExample: 'Try a comparison',
    examples: {
      iso: {
        title: 'Change ISO only',
        hint: 'Keep aperture and time fixed. Which number changes when ISO doubles?',
      },
      motion: {
        title: 'Shorten a motion trail',
        hint: 'Try 1/500 s instead of 1/125 s and raise ISO. Did you regain the lost light?',
      },
      aperture: {
        title: 'Bring more into focus',
        hint: 'Close from F4 to F8 and expose four times longer. What happens to a moving subject?',
      },
    },
    manual:
      'Your numbers stay on this page. Switching languages reloads the default example.',
    restore: 'Reset to ISO example',
    jumpResults: 'View results',
    backToSettings: 'Edit settings',
    keyboard:
      'Enter seconds or a fraction such as 1/125. Arrow keys on a slider change one third of a stop, up to its limits.',
    compareEqual:
      'The model gives the same output with a different amount of light. Check for changes in motion and noise.',
    lightEqual:
      'Light per unit area stays the same. ISO changes the nominal output.',
    bothEqual:
      'Both totals match. Check shutter time and depth of field before assuming the photos will look alike.',
    compareCustom:
      'Check the light first. Then compare the output after allowing for ISO.',
    stopsDetail: 'See how the settings add up',
    interactiveTitle: 'Compare two settings',
    before: 'Before',
    after: 'After',
    aperture: 'Aperture f-number',
    shutter: 'Shutter time (seconds or fraction)',
    iso: 'ISO setting',
    apertureSlider: 'Aperture — logarithmic f-number scale',
    shutterSlider: 'Shutter — logarithmic time scale',
    isoSlider: 'ISO — logarithmic scale',
    results: 'Comparison results',
    sensorExposure: 'Light exposure per unit sensor area',
    sensorExposureNote:
      'Only aperture and time count here. A positive change means more light.',
    nominalOutput: 'Nominal output',
    nominalOutputNote:
      'Light change in stops plus the ISO change in stops. JPEG processing can change the result.',
    isoMapping: 'Nominal ISO mapping change',
    apertureChange: 'Aperture contribution',
    shutterChange: 'Shutter contribution',
    ratio: 'After ÷ before',
    stops: 'stops',
    isoTruth:
      'Raising ISO alone cannot recover light lost to a shorter exposure. Look at noise and highlight detail in a real photograph.',
    scale: 'Scale',
    scaleNote:
      'The scale ends at ±4 stops. For larger changes, read the number above each line.',
    sensorTrack: 'Light exposure',
    outputTrack: 'Nominal output',
    noScript:
      'Read the three comparisons below. For example, doubling only ISO leaves light exposure unchanged.',
    formulaTitle: 'Keep the two calculations separate',
    formulas: [
      '1 = before, 2 = after. N = f-number, t = seconds, H = exposure per unit area.',
      'light exposure ratio H₂/H₁ = (t₂/t₁) × (N₁/N₂)²',
      'light exposure stops = log₂(H₂/H₁)',
      'nominal ISO mapping stops = log₂(ISO₂/ISO₁)',
      'nominal output stops = light exposure stops + ISO mapping stops',
    ],
    assumptionsTitle: 'Assumptions and limits',
    assumptions: [
      'Scene luminance, lens transmission, and other optical conditions are fixed. The light-exposure result is per unit sensor area, not total light over differently sized sensors.',
      'Common f-numbers are rounded labels: f/2.8 to f/4 is approximately, not exactly, one stop less light exposure.',
      'The ISO term describes only a nominal linear output-mapping comparison. It does not estimate photons, noise, clipping, or real JPEG brightness.',
    ],
  },
};

export type ToolsCopy = typeof en;

const zhCN: ToolsCopy = {
  index: {
    metaTitle: '交互摄影工具',
    metaDescription:
      '通过中英双语、支持键盘操作的摄影计算器，探索画幅系数、等效焦距、视角与曝光档位。',
    eyebrow: '每次只改变一个变量，观察因果关系',
    title: '交互摄影工具',
    intro:
      '用透明、简明的模型理解相机设置与成像结果。每项结果都附有模型条件，这些工具不用于预测真实相机 JPEG。',
    cropTitle: '画幅系数与等效焦距',
    cropDescription:
      '比较真实传感器尺寸，计算等效焦距，并观察水平、垂直与对角线视角。',
    exposureTitle: '曝光档位比较',
    exposureDescription:
      '对比两组光圈、快门和 ISO，看看收到的光和画面亮度分别怎么变。',
    open: '打开工具',
    formula: '模型',
  },
  common: {
    back: '返回工具目录',
    learn: '把结果用到实拍中',
    reset: '重置示例',
    millimeters: 'mm',
    meters: 'm',
    degrees: '°',
    advanced: '高级设置',
    dimensions: '自定义传感器尺寸',
    moreResults: '更多数值与模型说明',
    errors: {
      required: '请输入数值，此字段不能为空。',
      invalid: '请输入十进制数值或 1/125 这样的简单分数。',
      positive: '请输入大于零的数值。',
      nonFinite: '请输入有限数值，不支持 NaN 或 Infinity。',
      range: (min: number, max: number) =>
        `请输入本工具支持的 ${min} 至 ${max} 范围内的数值。`,
      calculation: '请检查标出的字段；所有输入有效后才会显示计算结果。',
    },
  },
  crop: {
    metaTitle: '画幅系数与等效焦距计算器',
    metaDescription:
      '根据真实传感器尺寸计算画幅系数、等效焦距、三个方向的视角，以及远距离取景宽度近似值。',
    title: '画幅系数与等效焦距',
    intro:
      '镜头的实际焦距不变。用画幅系数计算器看看，在参考画幅上需要多长的焦距，才能匹配这支镜头在目标画幅上的对角线视角。',
    searchAliases: '画幅 系数 裁切 系数 等效 焦距 计算器 计算 器 视角',
    experiment:
      '固定机位，用同一台相机分别在 16 mm 和 24 mm 拍一张照片。把 16 mm 照片居中裁到原宽、原高的三分之二，与完整的 24 mm 照片比较。取景范围是否接近？远近物体的相对位置是否一致？',
    interactiveTitle: '怎样得到相同的视角？',
    referenceHeading: '参考传感器',
    targetHeading: '目标传感器',
    preset: '传感器预设',
    presets: {
      fullFrame: '全画幅——36 × 24 mm',
      fujifilmApsC: 'APS-C 示例——23.5 × 15.6 mm',
      xT5: 'X-T5——23.5 × 15.7 mm',
      canonApsC: '佳能 APS-C 示例——22.3 × 14.9 mm',
      microFourThirds: 'M4/3——17.3 × 13 mm',
      custom: '自定义尺寸',
    },
    width: '宽度',
    height: '高度',
    focalLength: '镜头实际焦距',
    distance: '拍摄距离（远距离近似）',
    axis: '图示显示的视角方向',
    axes: { horizontal: '水平', vertical: '垂直', diagonal: '对角线' },
    results: '计算结果',
    cropFactor: '对角线画幅系数',
    equivalent: '相对于参考画幅的等效焦距',
    angleHorizontal: '目标画幅水平视角',
    angleVertical: '目标画幅垂直视角',
    angleDiagonal: '目标画幅对角线视角',
    fieldWidth: '主体距离处的近似水平取景宽度',
    fieldTooClose:
      '距离太近，无法估算远景宽度。请把拍摄距离增至焦距的 10 倍或以上。',
    nominal: '单独列出的 APS-C 常用近似',
    nominalNote:
      '这一行固定按 1.5× APS-C 估算全画幅等效焦距。想比较所选的两个画幅，请看上方按尺寸计算的结果。',
    physical:
      '镜头实际焦距不会改变。比较透视关系时应保持相机位置不变；裁切不是镜头的光学放大。',
    aspect:
      '画幅系数按对角线定义。宽高比不同时，即使对角线视角一致，水平和垂直视角也不会同时一致。',
    sensorDiagram: '传感器尺寸——按比例几何图',
    sensorDiagramDescription:
      '两个矩形采用相同缩放并居中叠放，文字标签分别标出参考与目标画幅。',
    referenceLegend: '参考画幅',
    targetLegend: '目标画幅',
    angleDiagram: '视角——几何示意图',
    angleDiagramDescription:
      '所选方向按直线投影模型计算。三角形长度仅为适应画面而调整，夹角跟随计算结果。',
    camera: '相机位置',
    noScript:
      '如果当前无法使用 JavaScript，可以这样算。16 mm 镜头用于 1.5× APS-C 传感器时，对角线视角与全画幅上的 24 mm 镜头相近（16 × 1.5 = 24）。镜头的实际焦距仍是 16 mm。画幅系数等于参考画幅的对角线长度除以目标画幅的对角线长度。',
    formulaTitle: '模型公式',
    formulas: [
      '画幅系数 c＝√(wᵣ²＋hᵣ²)÷√(wₜ²＋hₜ²)',
      '等效焦距＝实际焦距 × c',
      '视角＝2 × atan（传感器方向尺寸÷（2 × 焦距））',
      '远距离取景宽度≈拍摄距离 × 传感器宽度÷焦距',
    ],
    assumptionsTitle: '模型条件与限制',
    assumptions: [
      '采用理想直线投影和远距离对焦几何，不模拟鱼眼、呼吸效应、近摄行为或畸变校正。',
      '传感器尺寸单位为毫米。本工具接受 1–200 mm 尺寸和 1–2000 mm 焦距，这是计算器范围，不表示超出范围的设备不存在。',
      '水平取景宽度只适合估算远景。为避免近摄误读，本工具在拍摄距离小于焦距的 10 倍时不显示宽度。镜头的实际最近对焦距离请查规格表。',
    ],
  },
  exposure: {
    metaTitle: '曝光档位计算器',
    metaDescription:
      '比较前后两组光圈、快门和 ISO 设置，分清传感器光曝光与简化的 ISO 标称输出映射。',
    title: '曝光档位比较',
    intro:
      '在曝光档位计算器里选择课文示例，或输入两组参数。固定场景亮度和镜头透光率，分别看传感器单位面积收到的光和模型中的输出亮度怎样变化。',
    searchAliases: '曝光 档位 档 位 比较 计算器 计算 器 光圈 快门 ISO',
    experiment:
      '试拍“缩短拖影”这一组。光线稳定时固定 F4，先用 1/125 秒、ISO 400，再用 1/500 秒、ISO 1600。比较一处移动的细节和一处静止边缘，再按相同大小查看暗部。',
    interactiveTitle: '比较两组设置',
    tryExample: '试一组参数',
    examples: {
      iso: {
        title: '只改 ISO',
        hint: '光圈和时间不变。ISO 翻倍，下面哪个结果会变？',
      },
      motion: {
        title: '缩短拖影',
        hint: '把 1/125 秒缩短到 1/500 秒，同时提高 ISO。少收的光补回来了吗？',
      },
      aperture: {
        title: '扩大景深',
        hint: '从 F4 收到 F8，曝光时间延长到四倍。移动的主体会怎样？',
      },
    },
    manual: '自定义数值只留在这一页。切换语言会回到默认示例。',
    restore: '恢复只改 ISO 的示例',
    jumpResults: '查看结果',
    backToSettings: '调整参数',
    keyboard:
      '快门可填秒数，也可以写成 1/125。滑块上按一次方向键调三分之一档，到达边界时停下。',
    compareEqual:
      '标称输出相同，收到的光量却不同。比较照片时，请留意拖影和噪点。',
    lightEqual: '单位面积收到的光量相同。改变 ISO 会影响标称输出。',
    bothEqual: '两个结果都相同。再看快门时间和景深，照片仍可能有区别。',
    compareCustom: '先看收到的光量，再看计入 ISO 后的标称输出。',
    stopsDetail: '展开每个参数的档位变化',
    before: '调整前',
    after: '调整后',
    aperture: '光圈系数（F 数值）',
    shutter: '快门时间（秒或分数）',
    iso: 'ISO 设置',
    apertureSlider: '光圈——对数 F 数值刻度',
    shutterSlider: '快门——对数时间刻度',
    isoSlider: 'ISO——对数刻度',
    results: '比较结果',
    sensorExposure: '单位传感器面积的光曝光',
    sensorExposureNote:
      '这里只计算光圈和快门的影响。正数表示多收了光，负数表示少收了光。',
    nominalOutput: '标称输出',
    nominalOutputNote:
      '受光量的档位变化加上 ISO 的档位变化。实际 JPEG 亮度还受处理影响。',
    isoMapping: 'ISO 标称映射变化',
    apertureChange: '光圈贡献',
    shutterChange: '快门贡献',
    ratio: '调整后 ÷ 调整前',
    stops: '档',
    isoTruth:
      '单独提高 ISO 补不回缩短曝光时间少收的光。噪点和高光细节还要看实际照片。',
    scale: '刻度',
    scaleNote: '刻度显示到正负 4 档。变化更大时，请读每条线上方的数字。',
    sensorTrack: '单位面积受光量',
    outputTrack: '标称输出',
    noScript:
      '当前无法使用 JavaScript，仍可查看下面三组示例。只将 ISO 加倍时，光曝光保持不变。',
    formulaTitle: '把两项计算分开',
    formulas: [
      '1 代表调整前，2 代表调整后。N 是光圈 F 值，t 是曝光秒数，H 是单位面积受光量。',
      '光曝光比例 H₂/H₁＝(t₂/t₁) × (N₁/N₂)²',
      '光曝光档位＝log₂(H₂/H₁)',
      'ISO 标称映射档位＝log₂(ISO₂/ISO₁)',
      '标称输出档位＝光曝光档位＋ISO 映射档位',
    ],
    assumptionsTitle: '模型条件与限制',
    assumptions: [
      '场景亮度、镜头透光率和其他光学条件保持不变。光曝光结果按单位传感器面积计算，不是不同尺寸传感器的总进光量。',
      '常见光圈数值经过取整：f/2.8 到 f/4 约减少一档光曝光，并非严格等于一档。',
      'ISO 项只描述简化的线性标称输出映射，不估算光子、噪声、截断或真实 JPEG 亮度。',
    ],
  },
};

export const toolsCopy: Record<MarketingLocale, ToolsCopy> = {
  en,
  'zh-cn': zhCN,
};
