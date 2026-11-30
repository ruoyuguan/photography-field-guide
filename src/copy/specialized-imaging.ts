import type { MarketingLocale } from '@utils/locale';

interface SpecializedImagingCopy {
  title: string;
  intro: string;
  questionsTitle: string;
  questionsIntro: string;
  questions: readonly {
    id: string;
    title: string;
    prompt: string;
    example: string;
  }[];
  systemsTitle: string;
  systemsIntro: string;
  measureLabel: string;
  limitLabel: string;
  groups: readonly {
    id: string;
    title: string;
    intro: string;
    fields: readonly {
      id: string;
      name: string;
      measurement: string;
      limit: string;
    }[];
  }[];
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
}

export const specializedImagingCopy: Record<
  MarketingLocale,
  SpecializedImagingCopy
> = {
  en: {
    title: 'Read the measurement before the image',
    intro:
      'A specialized camera can measure something other than a familiar visible-light photograph. Start with the information it records and the conditions required to interpret it, not with a dramatic sample image or a quality ranking.',
    questionsTitle: 'Five questions before interpreting the output',
    questionsIntro:
      'These axes overlap. A real instrument can have a particular spectral response, directional sampling and synchronized scan all at once.',
    questions: [
      {
        id: 'spectrum',
        title: 'Wavelength',
        prompt:
          'Which spectral band is detected, and where does that radiation come from?',
        example:
          'Reflected near infrared, thermally emitted longwave infrared and UV-induced visible luminescence describe different signals.',
      },
      {
        id: 'spatial',
        title: 'Space and direction',
        prompt: 'How are positions, viewpoints or ray directions sampled?',
        example:
          'A panorama combines views; stereo compares separated viewpoints; a light field retains directional information.',
      },
      {
        id: 'depth',
        title: 'Distance',
        prompt:
          'Is distance an actual output, and which geometry or timing produces it?',
        example:
          'A depth map is a result. Stereo disparity, time of flight and gated slices are different ways to obtain depth evidence.',
      },
      {
        id: 'time',
        title: 'Temporal response',
        prompt:
          'Does the system integrate frames, select a time window, or report changes asynchronously?',
        example:
          'A high-speed frame sequence, a gated exposure, an event stream and a photon count are not interchangeable data formats.',
      },
      {
        id: 'scanning',
        title: 'Scanning and motion',
        prompt:
          'Does relative motion or a sequence of samples construct the image?',
        example:
          'Line scanning builds the second dimension through motion; TDI additionally integrates repeated exposures of the same moving object.',
      },
    ],
    systemsTitle: 'Seventeen system names, translated into measurements',
    systemsIntro:
      'The groups aid reading; they are not mutually exclusive classes. For any real instrument, check its wavelength response, sampling geometry, timing, calibration, output and test conditions.',
    measureLabel: 'What it measures',
    limitLabel: 'Boundary',
    groups: [
      {
        id: 'views-directions',
        title: 'Views, viewpoints and ray directions',
        intro:
          'Extending a view, presenting depth and measuring depth are related only after the capture geometry and output are specified.',
        fields: [
          {
            id: 'panoramic',
            name: 'Panoramic camera',
            measurement:
              'Captures an extended view directly or aligns and blends overlapping views into a panorama or mosaic.',
            limit:
              'Projection, parallax, registration, exposure differences and scene motion affect the composite. A wide crop alone is not this capture process.',
          },
          {
            id: 'stereoscopic',
            name: 'Stereoscopic camera',
            measurement:
              'Records separated viewpoints. Matching points have disparity; calibrated geometry can turn that disparity into depth estimates.',
            limit:
              'A pair intended for stereo viewing is not automatically a calibrated depth map. Matching, occlusion and calibration still matter.',
          },
          {
            id: 'light-field',
            name: 'Light-field camera',
            measurement:
              'Samples spatial and directional information—for example with a microlens array—so processing can synthesize focus or viewpoints within design limits.',
            limit:
              'Directional sampling consumes sensor and optical resources. Computational refocusing cannot undo motion blur or promise unlimited spatial resolution.',
          },
        ],
      },
      {
        id: 'spectra-materials',
        title: 'Wavelengths and material responses',
        intro:
          'A displayed color may be a mapping of an invisible measurement. Record the actual band, illumination, filtering and display transform before interpreting it.',
        fields: [
          {
            id: 'infrared',
            name: 'Infrared camera',
            measurement:
              'Records a stated infrared response, which may involve reflected or emitted radiation depending on the band and system.',
            limit:
              'Near-infrared reflected photography is not a thermal-temperature image. Sensor response, illumination and filters determine what reaches the detector.',
          },
          {
            id: 'thermal',
            name: 'Thermal camera',
            measurement:
              'Measures radiance in thermal-infrared bands to estimate apparent surface temperature under calibration and radiative assumptions.',
            limit:
              'Emission, reflection and surface properties matter. A thermal palette represents data; it is not the object’s visible color or an unrestricted thermometer reading.',
          },
          {
            id: 'ultraviolet',
            name: 'Ultraviolet camera',
            measurement:
              'Reflected-UV imaging records returned ultraviolet; UV-induced visible luminescence instead records visible emission after excitation.',
            limit:
              'The two methods need different filtering. UV work also requires appropriate eye and skin protection and care for the object being illuminated.',
          },
          {
            id: 'multispectral',
            name: 'Multispectral camera',
            measurement:
              'Measures several selected spectral bands, often broader or separated, to compare responses that visible RGB alone may not distinguish.',
            limit:
              'Check each band’s actual response and calibration. Do not identify a material from one vivid false-color patch alone.',
          },
          {
            id: 'hyperspectral',
            name: 'Hyperspectral camera',
            measurement:
              'Samples many narrow, typically contiguous spectral bands so each measured location can carry a detailed spectrum.',
            limit:
              'There is no universal band-count threshold. More spectral samples do not automatically improve spatial resolution, calibration or measurement accuracy.',
          },
          {
            id: 'x-ray',
            name: 'X-ray camera',
            measurement:
              'Uses an X-ray source and detector to record transmission or attenuation rather than reflected visible light; multiple views can support reconstruction.',
            limit:
              'Projection and reconstruction are different outputs. Ionizing radiation requires qualified equipment, procedures and dose controls, not an ordinary-camera accessory.',
          },
        ],
      },
      {
        id: 'distance-time',
        title: 'Distance, timing and discrete detections',
        intro:
          'Distance estimates and time-resolved signals can be visualized as pictures, but the visualization is not the underlying measurement.',
        fields: [
          {
            id: 'time-of-flight',
            name: 'Time-of-flight camera',
            measurement:
              'Actively illuminates the scene and estimates distance from the timing or phase of returned light, often across a pixel array.',
            limit:
              'Ambient light, surface response, multiple paths and modulation limits affect depth. A depth display is an estimate, not a flawless model of the scene.',
          },
          {
            id: 'depth',
            name: 'Depth camera',
            measurement:
              'Delivers distance estimates or derived spatial points; stereo, time of flight and gated approaches can all supply depth data.',
            limit:
              'Depth describes the output category, not one measurement method. Inspect invalid points, confidence, calibration and coordinate conventions.',
          },
          {
            id: 'event',
            name: 'Event camera',
            measurement:
              'Pixels independently and asynchronously report brightness changes with position, timestamp and polarity instead of exposing a full frame at a fixed rate.',
            limit:
              'An event stream is not ordinary video or a complete static photograph. A still scene may yield few events, and algorithms must suit the event data.',
          },
          {
            id: 'high-speed',
            name: 'High-speed camera',
            measurement:
              'Captures a rapid sequence of frames for later inspection of fast motion; frame interval and each frame’s exposure time remain separate parameters.',
            limit:
              'Higher rates can require more light and strain resolution, bandwidth or memory. It remains frame-based and can still have exposure or readout artifacts.',
          },
          {
            id: 'gated',
            name: 'Gated camera',
            measurement:
              'Accepts light only during selected time windows relative to a synchronized pulse or trigger, enabling time- or range-selective slices.',
            limit:
              'A gated intensity is not automatically metric depth. Calibration and an imaging model are needed, while ambient light, scattering and multiple paths still matter.',
          },
          {
            id: 'photon-counting',
            name: 'Photon-counting camera',
            measurement:
              'Uses a suitable detector and threshold to register discrete individual photon events rather than only measuring an aggregate analog level.',
            limit:
              'Detection efficiency, dark counts, dead time and saturation still apply. These photon events are not the brightness-change events of an event camera.',
          },
        ],
      },
      {
        id: 'scanning-integration',
        title: 'Scanning geometry and synchronized integration',
        intro:
          'For a moving web, conveyor or scanning stage, temporal synchronization becomes part of the image geometry.',
        fields: [
          {
            id: 'line-scan',
            name: 'Line-scan camera',
            measurement:
              'Samples a narrow line while relative motion between subject and sensor builds the second image dimension over successive acquisitions.',
            limit:
              'It is not merely a crop of a full-frame sensor. Motion consistency, triggering and illumination affect geometry and image quality.',
          },
          {
            id: 'tdi',
            name: 'TDI camera',
            measurement:
              'Time delay and integration accumulates repeated exposures of the same moving object across synchronized stages, increasing effective integration time and responsivity.',
            limit:
              'Motion must be synchronized and aligned with the exposures. Line scanning describes the sampling geometry; TDI adds this particular accumulation method.',
          },
        ],
      },
    ],
    practiceTitle: 'Identify the measurement, not the marketing label',
    practiceIntro:
      'Open either answer to read its reasoning. Both answers remain available for comparison, including with JavaScript disabled.',
    cases: [
      {
        id: 'spectral-leaf',
        prompt:
          'A leaf reflects strongly in a near-infrared image. Can that response alone be displayed as the leaf’s surface temperature?',
        choices: [
          {
            id: 'temperature-from-near-ir',
            label:
              'Yes—every infrared brightness is already a temperature reading',
            result: 'That mixes different infrared signals.',
            feedback:
              'NASA describes near-infrared measurements of reflected sunlight separately from thermal longwave radiation emitted as heat. Temperature estimation needs an appropriate thermal measurement and radiative assumptions.',
          },
          {
            id: 'reflectance-from-near-ir',
            label:
              'No—this is near-infrared reflectance evidence, not a thermal measurement',
            result: 'That fits.',
            feedback:
              'The response can support a stated reflectance comparison under controlled conditions. It does not become a calibrated surface temperature merely because the display uses a warm color palette.',
          },
        ],
      },
      {
        id: 'event-or-frame',
        prompt:
          'A sensor asynchronously outputs pixel coordinates, timestamps and polarity when brightness changes. Which description fits?',
        choices: [
          {
            id: 'fixed-rate-high-speed',
            label:
              'A conventional high-speed video sampled as complete fixed-rate frames',
            result: 'That describes a different data model.',
            feedback:
              'High-speed cameras still capture a rapid sequence of frames. The stated coordinates, timestamps and per-pixel change responses instead describe an asynchronous event stream.',
          },
          {
            id: 'asynchronous-events',
            label: 'An event stream reporting per-pixel brightness changes',
            result: 'That fits.',
            feedback:
              'Event cameras respond independently and asynchronously to brightness changes. The output may be processed or aggregated into a visualization, but that does not turn the original samples into ordinary fixed-rate frames.',
          },
        ],
      },
      {
        id: 'moving-web',
        prompt:
          'A dim moving web needs repeated exposures of the same object region to increase effective integration without losing alignment. Which method adds that accumulation?',
        choices: [
          {
            id: 'ordinary-line-scan',
            label:
              'Any line-scan camera—TDI is just another name for line scanning',
            result: 'That leaves out the integration method.',
            feedback:
              'A line-scan sensor describes spatial sampling over relative motion. It does not by itself specify multiple synchronized integrations of the same object region.',
          },
          {
            id: 'synchronized-tdi',
            label:
              'TDI with object motion synchronized to its repeated exposures',
            result: 'That fits.',
            feedback:
              'Teledyne DALSA explains TDI as accumulating multiple exposures of the same moving object. Synchronization is essential so the accumulated signal remains aligned.',
          },
        ],
      },
    ],
    nextTitle: 'Ask for evidence before comparing products',
    nextText:
      'Request the spectral response, sampling geometry, timing, calibration, output data and representative test conditions. The related tutorials below explain ordinary exposure, ISO, focal length and digital capture; those foundations still matter, but they do not replace validation of a specialized system.',
  },
  'zh-cn': {
    title: '先看测量信息，再看图像效果',
    intro:
      '特殊相机记录的信息可能不同于熟悉的可见光照片。先弄清它测量什么、需要什么解释条件，不要从一张醒目的示例图或画质排名开始。',
    questionsTitle: '解读输出之前的五个问题',
    questionsIntro:
      '这些维度可以重叠。一台真实仪器可以同时具有特定的光谱响应、方向采样与同步扫描方式。',
    questions: [
      {
        id: 'spectrum',
        title: '波段',
        prompt: '探测哪个光谱区间，这些辐射从哪里来？',
        example:
          '反射的近红外、以热形式发射的长波红外和紫外诱导的可见发光，分别描述不同信号。',
      },
      {
        id: 'spatial',
        title: '空间与方向',
        prompt: '系统怎样采样位置、视点或光线方向？',
        example: '全景组合多个视图，立体系统比较不同视点，光场则保留方向信息。',
      },
      {
        id: 'depth',
        title: '距离',
        prompt: '距离是否是实际输出，它由什么几何或时间信息产生？',
        example:
          '深度图是结果；立体视差、飞行时间和门控切片是获得深度证据的不同方式。',
      },
      {
        id: 'time',
        title: '时间响应',
        prompt: '系统积分一帧、选择时间窗，还是异步报告变化？',
        example:
          '高速逐帧序列、门控曝光、事件流与光子计数不是可以互换的数据格式。',
      },
      {
        id: 'scanning',
        title: '扫描与运动',
        prompt: '图像是否由相对运动或一系列采样构成？',
        example:
          '线扫描借助运动建立第二维；TDI 还会积分同一运动物体的多次曝光。',
      },
    ],
    systemsTitle: '把十七类系统名称翻译成测量方式',
    systemsIntro:
      '分组只为方便阅读，不是互斥分类。面对真实仪器，应检查其波段响应、采样几何、时序、校准、输出和测试条件。',
    measureLabel: '测量什么',
    limitLabel: '边界',
    groups: [
      {
        id: 'views-directions',
        title: '视图、视点与光线方向',
        intro:
          '扩展视野、呈现深度和测量深度彼此有关，但只有说明采集几何与输出后才能进一步判断。',
        fields: [
          {
            id: 'panoramic',
            name: '全景相机',
            measurement:
              '直接采集扩展视图，或者把重叠视图对齐并混合为全景图或拼接图。',
            limit:
              '投影、视差、配准、曝光差异和场景运动都会影响合成结果。单纯裁成宽画幅不代表经过这种采集流程。',
          },
          {
            id: 'stereoscopic',
            name: '立体相机',
            measurement:
              '记录分开的视点，对应点之间形成视差；经过标定的几何关系可以把视差转化为深度估计。',
            limit:
              '用于立体观看的一对图像不自动等于标定过的深度图。匹配、遮挡和标定仍然重要。',
          },
          {
            id: 'light-field',
            name: '光场相机',
            measurement:
              '采样空间与方向信息，例如利用微透镜阵列，让计算在设计允许的范围内合成焦点或视点。',
            limit:
              '方向采样会占用传感器与光学资源。计算重聚焦不能消除运动模糊，也不能承诺无限空间分辨率。',
          },
        ],
      },
      {
        id: 'spectra-materials',
        title: '波段与材料响应',
        intro:
          '显示颜色可能是不可见测量值的映射。解释前应记录实际波段、照明、滤光与显示变换。',
        fields: [
          {
            id: 'infrared',
            name: '红外相机',
            measurement:
              '记录明确标定的红外响应；根据波段与系统不同，信号可以来自反射或发射辐射。',
            limit:
              '近红外反射摄影不是热温度图。传感器响应、照明与滤镜决定什么信号到达探测器。',
          },
          {
            id: 'thermal',
            name: '热成像相机',
            measurement:
              '测量热红外波段的辐射亮度，并在校准与辐射假设下估计表观表面温度。',
            limit:
              '发射、反射和表面性质都会影响结果。热成像色带表示数据，不是物体可见颜色，也不是不受条件限制的温度读数。',
          },
          {
            id: 'ultraviolet',
            name: '紫外相机',
            measurement:
              '反射紫外成像记录返回的紫外线；紫外诱导可见发光则记录激发后产生的可见发射。',
            limit:
              '两种方法需要不同滤光安排。紫外工作还必须适当保护眼睛和皮肤，并照顾受照物体。',
          },
          {
            id: 'multispectral',
            name: '多光谱相机',
            measurement:
              '测量若干选定、常较宽或彼此分离的光谱波段，比较可见光 RGB 未必能区分的响应。',
            limit:
              '应检查每个波段的实际响应与校准，不能只凭一个鲜艳的假彩色色块认定材料。',
          },
          {
            id: 'hyperspectral',
            name: '高光谱相机',
            measurement:
              '采样许多狭窄且通常连续的光谱波段，使每个测量位置可以带有较详细的光谱。',
            limit:
              '没有普适的波段数量门槛。更多光谱采样不自动改善空间分辨率、校准或测量准确度。',
          },
          {
            id: 'x-ray',
            name: 'X 射线相机',
            measurement:
              '利用 X 射线源与探测器记录透射或衰减，而不是反射可见光；多个视图可以支持重建。',
            limit:
              '投影与重建是不同输出。电离辐射需要合格设备、操作程序与剂量控制，不是普通相机加一个附件。',
          },
        ],
      },
      {
        id: 'distance-time',
        title: '距离、时间与离散探测',
        intro:
          '距离估计和时间分辨信号可以可视化为图像，但可视化图像并不是底层测量本身。',
        fields: [
          {
            id: 'time-of-flight',
            name: '飞行时间相机',
            measurement:
              '主动照亮场景，根据返回光的时间或相位估计距离，常在像素阵列上形成测量。',
            limit:
              '环境光、表面响应、多路径和调制限制都会影响深度。深度显示是估计结果，不是完美场景模型。',
          },
          {
            id: 'depth',
            name: '深度相机',
            measurement:
              '输出距离估计或派生空间点；立体、飞行时间和门控方法都能提供深度数据。',
            limit:
              '深度描述输出类别，不是单一测量方法。要检查无效点、置信度、校准和坐标约定。',
          },
          {
            id: 'event',
            name: '事件相机',
            measurement:
              '像素独立、异步地以位置、时间戳和极性报告亮度变化，而不是按固定帧率曝光整帧。',
            limit:
              '事件流不是普通视频，也不是完整静态照片。静止场景可能只有很少事件，算法需要适配事件数据。',
          },
          {
            id: 'high-speed',
            name: '高速相机',
            measurement:
              '快速拍摄逐帧序列，供之后检查快速运动；帧间隔与每帧曝光时间仍是两个参数。',
            limit:
              '更高帧率可能需要更多光，并给分辨率、带宽或存储带来压力。它仍基于帧，也可能有曝光或读出伪影。',
          },
          {
            id: 'gated',
            name: '门控相机',
            measurement:
              '只在相对于同步脉冲或触发的选定时间窗内接收入光，从而获得按时间或距离选择的切片。',
            limit:
              '门控强度不自动等于公制深度。仍需校准与成像模型，环境光、散射和多路径也不会消失。',
          },
          {
            id: 'photon-counting',
            name: '光子计数相机',
            measurement:
              '使用合适的探测器与阈值记录离散的单个光子事件，而不只是测量累积的模拟信号水平。',
            limit:
              '探测效率、暗计数、死时间和饱和仍然存在。这些光子事件不是事件相机报告的亮度变化事件。',
          },
        ],
      },
      {
        id: 'scanning-integration',
        title: '扫描几何与同步积分',
        intro:
          '对于移动的卷材、传送带或扫描平台，时间同步也是成像几何的一部分。',
        fields: [
          {
            id: 'line-scan',
            name: '线扫描相机',
            measurement:
              '采样一条窄线，通过主体与传感器的相对运动，在连续采集中建立图像的第二维。',
            limit:
              '它不只是把全画幅裁成一条。运动一致性、触发与照明都会影响几何和图像质量。',
          },
          {
            id: 'tdi',
            name: 'TDI 相机',
            measurement:
              '时间延迟积分在多个同步级中累积同一运动物体的重复曝光，提高有效积分时间与响应度。',
            limit:
              '物体运动必须与曝光同步并对齐。线扫描描述采样几何，TDI 则增加这种特定的累积方法。',
          },
        ],
      },
    ],
    practiceTitle: '识别测量方式，不看宣传标签',
    practiceIntro:
      '展开任一选项即可阅读解释。两个选项都可展开比较，关闭 JavaScript 后同样适用。',
    cases: [
      {
        id: 'spectral-leaf',
        prompt:
          '一片叶子在近红外图像中反射很强，能否只凭这个响应把画面显示成叶片表面温度？',
        choices: [
          {
            id: 'temperature-from-near-ir',
            label: '可以——所有红外亮度都已经是温度读数',
            result: '这混淆了不同的红外信号。',
            feedback:
              'NASA 把反射阳光的近红外测量与以热形式发射的长波红外分开解释。温度估计需要合适的热测量和辐射假设。',
          },
          {
            id: 'reflectance-from-near-ir',
            label: '不能——这是近红外反射证据，不是热测量',
            result: '这个方向合适。',
            feedback:
              '在受控条件下，这个响应可以支持明确的反射比较。仅仅把显示色带换成暖色，并不会把它变成经过校准的表面温度。',
          },
        ],
      },
      {
        id: 'event-or-frame',
        prompt:
          '某个传感器在亮度变化时异步输出像素坐标、时间戳和极性，哪种描述符合？',
        choices: [
          {
            id: 'fixed-rate-high-speed',
            label: '按固定帧率采集完整画面的传统高速视频',
            result: '这描述的是另一种数据模型。',
            feedback:
              '高速相机仍快速拍摄逐帧序列。题目给出的坐标、时间戳与逐像素变化响应，描述的是异步事件流。',
          },
          {
            id: 'asynchronous-events',
            label: '报告逐像素亮度变化的事件流',
            result: '这个方向合适。',
            feedback:
              '事件相机独立、异步地响应亮度变化。输出可以经过处理或聚合为可视化，但这不会把原始采样变成普通固定帧率画面。',
          },
        ],
      },
      {
        id: 'moving-web',
        prompt:
          '一条光线较暗的运动卷材，需要重复曝光同一物体区域来提高有效积分，同时保持对齐。哪种方法增加了这种累积？',
        choices: [
          {
            id: 'ordinary-line-scan',
            label: '任何线扫描相机——TDI 只是线扫描的另一个名字',
            result: '这遗漏了积分方法。',
            feedback:
              '线扫描传感器描述随相对运动进行的空间采样，本身并不说明对同一物体区域进行了多次同步积分。',
          },
          {
            id: 'synchronized-tdi',
            label: '让物体运动与重复曝光同步的 TDI',
            result: '这个方向合适。',
            feedback:
              'Teledyne DALSA 把 TDI 解释为累积同一运动物体的多次曝光。要保持累积信号对齐，同步至关重要。',
          },
        ],
      },
    ],
    nextTitle: '比较产品之前，先要求证据',
    nextText:
      '索取光谱响应、采样几何、时序、校准、输出数据与有代表性的测试条件。下方相关教程解释普通曝光、ISO、焦距和数码成像；这些基础仍然有用，但不能替代对特殊系统的验证。',
  },
};
