import type { MarketingLocale } from '@utils/locale';

interface WorkflowCopy {
  title: string;
  intro: string;
  stagesTitle: string;
  stagesIntro: string;
  actionLabel: string;
  outputLabel: string;
  stages: readonly {
    id: string;
    name: string;
    action: string;
    output: string;
  }[];
  questionsTitle: string;
  questionsIntro: string;
  questions: readonly {
    id: string;
    title: string;
    prompt: string;
    example: string;
  }[];
  fieldsTitle: string;
  fieldsIntro: string;
  roleLabel: string;
  limitLabel: string;
  groups: readonly {
    id: string;
    title: string;
    intro: string;
    fields: readonly {
      id: string;
      name: string;
      role: string;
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

export const imageWorkflowCopy: Record<MarketingLocale, WorkflowCopy> = {
  en: {
    title: 'Follow the image, not just the file extension',
    intro:
      'A filename tells you only part of the story. Separate what the camera recorded, how the image was rendered, which copy is your recovery master, and what was changed for delivery. This is a workflow map, not a ranking of formats.',
    stagesTitle: 'One image, five distinct jobs',
    stagesIntro:
      'The stages can overlap in a camera or an app, but naming them makes hidden conversions easier to spot. Keep the original and your editing decisions recoverable before making a purpose-specific copy.',
    actionLabel: 'Do this',
    outputLabel: 'Keep track of',
    stages: [
      {
        id: 'capture',
        name: 'Capture',
        action:
          'Choose the recording mode and inspect the actual camera options for raw development, compression and rendered output.',
        output:
          'The original capture files and the recording conditions that distinguish sensor data from a developed image.',
      },
      {
        id: 'develop',
        name: 'Develop',
        action:
          'Interpret the capture with demosaicing where needed, white balance, tone, color and other rendering decisions.',
        output:
          'The source plus its develop settings, recipe or look—not merely a flattened visual result.',
      },
      {
        id: 'master',
        name: 'Master',
        action:
          'Preserve the best recovery copy and the information needed to reproduce your approved result.',
        output:
          'A use-neutral or production master as appropriate, with its source, edit instructions and color context.',
      },
      {
        id: 'deliver',
        name: 'Deliver',
        action:
          'Export a copy for the actual destination: screen, sharing, print or another editor.',
        output:
          'The intended size, encoding, color handling and metadata or privacy choices for that use.',
      },
      {
        id: 'preserve',
        name: 'Preserve',
        action:
          'Keep originals and necessary masters in a verified backup workflow; delivery copies do not replace them.',
        output:
          'Recoverable files, their relationships and enough documentation to interpret them later.',
      },
    ],
    questionsTitle: 'Five questions before choosing a file',
    questionsIntro:
      'These questions prevent a container name, a color look or a convenient export from being mistaken for the whole workflow.',
    questions: [
      {
        id: 'capture',
        title: 'Capture',
        prompt: 'Is this sensor data or an already rendered image?',
        example:
          'A raw file needs development. A camera JPEG already embodies rendering choices, even if you have not edited it on a computer.',
      },
      {
        id: 'container-codec',
        title: 'Container and codec',
        prompt:
          'What are the actual container, encoding and compression settings?',
        example:
          'HEIF can carry more than one image encoding; TIFF can wrap different encodings; a raw extension alone does not establish lossless recording.',
      },
      {
        id: 'color-transform',
        title: 'Color and rendering',
        prompt: 'Which color space, profile and rendering transform apply?',
        example:
          'White balance, a film simulation, a color profile and a LUT answer different questions; Log video also needs a defined transform to its target display space.',
      },
      {
        id: 'master-delivery',
        title: 'Master and delivery',
        prompt:
          'Which file is the recovery master, and which is a delivery copy?',
        example:
          'A small sharing JPEG is useful for its destination but should not silently become the only copy of an important photograph.',
      },
      {
        id: 'process',
        title: 'Process',
        prompt:
          'What did scanning, editing or computational photography actually do?',
        example:
          'A scan samples a physical original, nondestructive software stores edit instructions, and a multi-frame pipeline may align and merge separate captures.',
      },
    ],
    fieldsTitle: 'Sixteen terms placed in the workflow',
    fieldsIntro:
      'For each term, read both its job and its limit. Some are formats or containers, others are metadata, color descriptions, transforms or complete processes; they should not be compared as if they were interchangeable file extensions.',
    roleLabel: 'Its job',
    limitLabel: 'Do not infer',
    groups: [
      {
        id: 'capture-containers',
        title: 'Capture data and file containers',
        intro:
          'Start with what is stored and how much development has already occurred. Container, encoding and compression are related but separate checks.',
        fields: [
          {
            id: 'raw',
            name: 'RAW',
            role: 'A broad category for camera sensor data intended for later development rather than one universal finished-image format. Camera options can include uncompressed, losslessly compressed or lossy raw recording.',
            limit:
              'The label RAW does not itself prove lossless compression, unrestricted editing latitude or a particular manufacturer’s file structure. Check the exact camera mode and software support.',
          },
          {
            id: 'dng',
            name: 'DNG',
            role: 'An openly published raw-file specification. Adobe’s converter can preserve mosaic data or write linear demosaiced data, and offers an uncompressed option; the original raw file can also be embedded.',
            limit:
              'Converting to DNG is a transformation with options. Mosaic-to-linear conversion is not reversible, and Adobe notes that the converter may omit some proprietary metadata. DNG does not mean every original detail is automatically retained.',
          },
          {
            id: 'jpeg',
            name: 'JPEG',
            role: 'A widely supported, lossy compressed raster-image format. A camera JPEG is already developed with rendering choices and is convenient for immediate viewing and delivery.',
            limit:
              'It is not a raw sensor record or a neutral archival guarantee. Do not infer its quality solely from its extension; recording settings, processing and subsequent exports matter.',
          },
          {
            id: 'heif',
            name: 'HEIF / HEIC',
            role: 'HEIF is a container system for images, sequences and metadata. It can carry HEVC, AVC or JPEG encodings; the HEIC and HEIX brands identify particular HEVC-encoded image items.',
            limit:
              'HEIF is not one codec, and HEIC is not a synonym for every HEIF file. Identify the container, brand and actual encoding instead of assuming that all implementations have identical support or quality.',
          },
          {
            id: 'tiff',
            name: 'TIFF',
            role: 'A tag-based raster container used for capture, production and master files. It can wrap different image encodings and color representations, including uncompressed and lossless variants.',
            limit:
              'TIFF does not automatically mean raw, uncompressed or visually perfect. Inspect its actual encoding, bit depth, color information and compatibility with the intended reader.',
          },
        ],
      },
      {
        id: 'encoding-context',
        title: 'Compression and descriptive context',
        intro:
          'A file can be compact without being lossless, and it can contain extensive metadata without proving that the metadata is complete or unchanged.',
        fields: [
          {
            id: 'compression',
            name: 'Lossless / lossy compression',
            role: 'Lossless compression reconstructs the encoded data exactly; lossy compression deliberately gives up some information to reduce size. The format and compression method need to be evaluated together.',
            limit:
              'Small size, a familiar extension or a pleasing preview does not establish the compression method. “Looks the same” is not the technical definition of lossless.',
          },
          {
            id: 'metadata-exif',
            name: 'Image metadata / EXIF',
            role: 'Structured tags can describe camera settings, image properties, date and time, copyright, geographic data and thumbnails. They help organise, interpret and review a file.',
            limit:
              'Metadata may be absent, edited or removed and is not a proof of authenticity. Location and other fields can also be sensitive, so inspect what a delivery copy retains.',
          },
        ],
      },
      {
        id: 'color-render',
        title: 'Color description and rendering transforms',
        intro:
          'These terms operate at different points in image interpretation. A neutral white, an intended color gamut, an embedded profile and a creative look are not substitutes for one another.',
        fields: [
          {
            id: 'color-space',
            name: 'Color space',
            role: 'Defines the coordinate system and gamut context in which color values are interpreted or reproduced. Camera and export choices can specify a working or output space.',
            limit:
              'A color-space label does not set white balance, add colors that were never captured or guarantee correct display on an unmanaged device.',
          },
          {
            id: 'color-profile',
            name: 'Color profile',
            role: 'An ICC profile describes a device or color transformation so a color-management system can relate native colors through a Profile Connection Space. Embedded profiles help a recipient interpret image values.',
            limit:
              'Embedding or converting a profile cannot expand the destination device’s gamut or make every rendering intent identical. A profile is not a white-balance preset or film look.',
          },
          {
            id: 'white-balance',
            name: 'White balance',
            role: 'Adjusts the rendering for the light source or a deliberate creative result. Raw development can revisit the recorded setting, while a rendered camera image already incorporates its chosen treatment.',
            limit:
              'A white-balance setting is not a color space or a guarantee of neutral color under mixed illumination. Custom choices may intentionally depart from neutral.',
          },
          {
            id: 'film-simulation',
            name: 'Film simulation',
            role: 'A manufacturer-defined rendering palette that can combine color, contrast and related image settings to produce an intended look. It is a creative development choice, not a physical film process.',
            limit:
              'The name of a film stock does not make the digital rendering chemically or visually identical to that film. A simulation is not automatically a transferable LUT or a raw file property that every editor interprets identically.',
          },
          {
            id: 'lut',
            name: 'LUT',
            role: 'A lookup table maps input values to output values. Depending on its design, it can communicate a technical color transform or apply a repeatable creative grade across compatible applications.',
            limit:
              'A LUT has an intended input, output and purpose. An arbitrary creative LUT does not guarantee a correct display transform, and a lookup table is not the same thing as an ICC device profile.',
          },
          {
            id: 'log-video',
            name: 'Log video',
            role: 'Logarithmic scene-based encoding allocates code values to exposure in a defined way, often with a flat, low-contrast preview. ARRI Log C, for example, pairs its encoding with a wide-gamut color space.',
            limit:
              'Log is neither raw sensor data nor a finished display image. Check the exact log version and gamut; appropriate tone mapping and target-color conversion are required, and LogC3 and LogC4 transforms are not interchangeable.',
          },
        ],
      },
      {
        id: 'scanning-finishing',
        title: 'Digitisation, editing and computation',
        intro:
          'These are processes, not containers. Record their inputs and transformations so that a finished preview does not erase the distinction between source, master and derivative.',
        fields: [
          {
            id: 'film-scanning',
            name: 'Film scanning',
            role: 'Digitises a photographic print, transparency or negative through a controlled sampling process. Archival guidance separates minimally adjusted masters from derivatives optimised for access.',
            limit:
              'A scan is not the physical original and a high nominal resolution alone does not ensure fidelity. Geometry, illumination, tonal response, color handling, cleanliness and negative inversion all need appropriate control.',
          },
          {
            id: 'digital-darkroom',
            name: 'Digital darkroom',
            role: 'Software-based development and finishing: tone, color, crop, retouching, sharpening and output preparation. In Lightroom Classic, for example, edits are stored as instructions rather than written into the original file.',
            limit:
              'Nondestructive editing is a property of a particular workflow, not every save button. Exporting renders a usable copy, and the catalog or edit instructions may be necessary to reproduce the result.',
          },
          {
            id: 'computational-photography',
            name: 'Computational photography',
            role: 'Uses computation as part of image formation. One documented mobile pipeline captures a Bayer raw burst, aligns and merges frames to reduce noise and increase dynamic range, then applies HDR tone mapping.',
            limit:
              'A computational result is not necessarily a single exposure or an untouched sensor record. The number of frames, alignment, merge, motion handling and output rendering all shape the result.',
          },
        ],
      },
    ],
    practiceTitle: 'Check the actual transform, not the label',
    practiceIntro:
      'Open either answer to read its reasoning. Both answers remain available for comparison, including with JavaScript disabled.',
    cases: [
      {
        id: 'raw-compression',
        prompt:
          'A camera menu offers several raw recording modes. Does the raw filename extension establish that the chosen file is lossless?',
        choices: [
          {
            id: 'extension-proves-lossless',
            label: 'Yes—the raw extension itself proves lossless recording',
            result: 'That reads too much into the extension.',
            feedback:
              'The FUJIFILM X-T5 manual separately lists uncompressed, lossless compressed and lossy compressed raw options. Inspect the camera’s actual recording method instead of treating RAW as a compression guarantee.',
          },
          {
            id: 'check-recording-method',
            label:
              'No—check the recording mode, conversion choices and actual compression method',
            result: 'That fits.',
            feedback:
              'The format family, the selected recording mode and any later conversion are separate pieces of evidence. The same caution applies when converting DNG: mosaic or linear data, compression and embedded-original options need to be checked explicitly.',
          },
        ],
      },
      {
        id: 'heif-codec',
        prompt:
          'A device delivers a HEIF-family file. What must you identify before describing its encoding?',
        choices: [
          {
            id: 'heif-always-hevc',
            label: 'Nothing else—every HEIF file always contains HEVC',
            result: 'That confuses the container with one possible codec.',
            feedback:
              'The Library of Congress describes HEIF as a container that can encapsulate HEVC, AVC and JPEG. HEIC and HEIX are HEVC-specific brands, not a definition of every possible HEIF payload.',
          },
          {
            id: 'identify-container-and-codec',
            label:
              'Identify the container, its brand or extension, and the actual image encoding',
            result: 'That fits.',
            feedback:
              'This separates the wrapper from the encoded image and its support requirements. It also avoids extrapolating one phone or camera implementation to every HEIF-family file.',
          },
        ],
      },
      {
        id: 'log-lut',
        prompt:
          'Log footage looks flat. Can any creative LUT be treated as its correct display transform?',
        choices: [
          {
            id: 'any-lut-fixes-log',
            label: 'Yes—any attractive LUT correctly converts any Log footage',
            result: 'That leaves out the input and target conditions.',
            feedback:
              'A creative grade is not automatically a technical transform. ARRI distinguishes LogC3 from LogC4 and explains that display requires tone mapping and conversion to a target color space.',
          },
          {
            id: 'identify-transform',
            label:
              'No—identify the Log version, input and output spaces, and the LUT’s technical or creative purpose',
            result: 'That fits.',
            feedback:
              'Use a transform designed for the actual source and destination. A creative look can follow that technical transform, but neither the filename nor a pleasing screenshot establishes compatibility.',
          },
        ],
      },
    ],
    nextTitle: 'Continue into the existing workflow tutorials',
    nextText:
      'Use the four related tutorials below for a practical RAW / JPEG / EXIF comparison, film simulations and LUT distinctions, lightweight editing, and safe backup and export. This page supplies the map; those guides supply the steps.',
  },
  'zh-cn': {
    title: '沿着影像流程看，不只看扩展名',
    intro:
      '文件名只能说明一部分情况。请分别弄清相机记录了什么、图像怎样显影、哪份是用于恢复的主文件，以及交付副本做了哪些改变。这里是一张工作流地图，不是格式优劣排行榜。',
    stagesTitle: '同一张影像，五项不同任务',
    stagesIntro:
      '这些阶段可能在相机或软件里重叠，但把它们分开命名，更容易发现隐藏的转换。在制作用于特定用途的副本前，先让原始文件与编辑决定保持可恢复。',
    actionLabel: '要做什么',
    outputLabel: '需要记录',
    stages: [
      {
        id: 'capture',
        name: '拍摄 Capture',
        action: '选择记录模式，实际检查相机中的显影、压缩与已渲染输出选项。',
        output: '原始拍摄文件，以及能区分传感器数据与已显影图像的记录条件。',
      },
      {
        id: 'develop',
        name: '显影 Develop',
        action: '按需要进行去马赛克，并解释白平衡、影调、色彩和其他渲染决定。',
        output: '源文件及其显影设置、配方或风格，而不只是压平后的视觉结果。',
      },
      {
        id: 'master',
        name: '主文件 Master',
        action: '保留最佳恢复副本，以及重现已确认结果所需的信息。',
        output:
          '视用途而定的用途中立主文件或制作主文件，以及它的来源、编辑指令和色彩上下文。',
      },
      {
        id: 'deliver',
        name: '交付 Deliver',
        action: '为真实目的地导出副本：屏幕、分享、打印或另一款编辑软件。',
        output: '该用途要求的尺寸、编码、色彩处理，以及元数据或隐私选择。',
      },
      {
        id: 'preserve',
        name: '保存 Preserve',
        action:
          '在经过验证的备份流程中保留原片与必要主文件；交付副本不能替代它们。',
        output:
          '可恢复的文件、文件之间的关系，以及以后正确解读它们所需的记录。',
      },
    ],
    questionsTitle: '选择文件之前的五个问题',
    questionsIntro:
      '这些问题能避免把容器名称、色彩风格或一次方便导出，误认为完整工作流。',
    questions: [
      {
        id: 'capture',
        title: '拍摄',
        prompt: '这是传感器数据，还是已经渲染的图像？',
        example:
          'RAW 需要显影；相机 JPEG 已包含渲染决定，即使你还没有在电脑上编辑它。',
      },
      {
        id: 'container-codec',
        title: '容器与编码',
        prompt: '实际的容器、编码与压缩设置分别是什么？',
        example:
          'HEIF 可承载多种图像编码，TIFF 可包裹不同编码；RAW 扩展名本身也不能证明记录无损。',
      },
      {
        id: 'color-transform',
        title: '色彩与渲染',
        prompt: '适用哪种色彩空间、色彩配置和渲染变换？',
        example:
          '白平衡、胶片模拟、色彩配置与 LUT 分别回答不同问题；Log 视频还需要明确变换到目标显示空间。',
      },
      {
        id: 'master-delivery',
        title: '主文件与交付',
        prompt: '哪个文件用于恢复，哪个文件是交付副本？',
        example:
          '较小的分享 JPEG 适合它的目的地，但不应在不知不觉中成为一张重要照片的唯一副本。',
      },
      {
        id: 'process',
        title: '处理过程',
        prompt: '扫描、编辑或计算摄影实际执行了什么处理？',
        example:
          '扫描采样物理原件，非破坏软件保存编辑指令，多帧流程则可能分别对齐与合并多次拍摄。',
      },
    ],
    fieldsTitle: '把十六个术语放进工作流',
    fieldsIntro:
      '每个术语都同时读它的作用与边界。其中一些是格式或容器，另一些是元数据、色彩描述、变换或完整流程，不能把它们当成可以互换的扩展名来比较。',
    roleLabel: '承担的作用',
    limitLabel: '不能据此保证',
    groups: [
      {
        id: 'capture-containers',
        title: '拍摄数据与文件容器',
        intro:
          '先看存储了什么，以及已经进行了多少显影。容器、编码与压缩彼此相关，但需要分开检查。',
        fields: [
          {
            id: 'raw',
            name: 'RAW',
            role: '泛指供后续显影的相机传感器数据，不是单一通用的成品图像格式。相机可以提供不压缩、无损压缩或有损压缩的 RAW 记录选项。',
            limit:
              'RAW 标签本身不证明无损压缩、不限量的编辑空间或某个厂商的具体文件结构。应检查确切相机模式与软件支持。',
          },
          {
            id: 'dng',
            name: 'DNG',
            role: '一种公开发布的 RAW 文件规范。Adobe 转换器可以保留马赛克数据或写入线性去马赛克数据，并提供不压缩选项；原始 RAW 文件也可以嵌入。',
            limit:
              '转换为 DNG 是带选项的变换。马赛克转为线性不可逆，Adobe 也说明转换器可能忽略部分厂商私有元数据。DNG 不等于自动保留原文件的一切细节。',
          },
          {
            id: 'jpeg',
            name: 'JPEG',
            role: '广泛支持的有损压缩栅格图像格式。相机 JPEG 已经过显影并包含渲染选择，适合立即观看与交付。',
            limit:
              '它不是 RAW 传感器记录，也不是中立的存档保证。不能只凭扩展名判断质量；记录设置、处理与后续导出都会影响结果。',
          },
          {
            id: 'heif',
            name: 'HEIF／HEIC',
            role: 'HEIF 是承载图像、序列与元数据的容器体系，可以装入 HEVC、AVC 或 JPEG 编码；HEIC 与 HEIX 品牌标识特定的 HEVC 编码图像项。',
            limit:
              'HEIF 不是单一编码器，HEIC 也不是所有 HEIF 文件的同义词。应分别识别容器、品牌与实际编码，不能假定不同实现具有相同支持或质量。',
          },
          {
            id: 'tiff',
            name: 'TIFF',
            role: '用于拍摄、制作与主文件的标签式栅格容器。它能包裹不同图像编码与色彩表示，包括不压缩和无损变体。',
            limit:
              'TIFF 不自动等于 RAW、不压缩或视觉上完美。应检查实际编码、位深、色彩信息与目标读取软件的兼容性。',
          },
        ],
      },
      {
        id: 'encoding-context',
        title: '压缩与描述上下文',
        intro:
          '文件可以很小却不是无损，也可以带有大量元数据，却不能证明这些信息完整或从未改变。',
        fields: [
          {
            id: 'compression',
            name: '无损／有损压缩',
            role: '无损压缩能够精确还原所编码的数据；有损压缩为减小体积主动舍弃部分信息。需要把文件格式与压缩方法作为一个组合来评估。',
            limit:
              '体积小、扩展名熟悉或预览好看，都不能证明压缩方式。「看起来一样」不是无损的技术定义。',
          },
          {
            id: 'metadata-exif',
            name: '图像元数据／EXIF',
            role: '结构化标签可以描述相机设置、图像属性、日期时间、版权、地理数据与缩略图，帮助整理、解读与检查文件。',
            limit:
              '元数据可能缺失、被编辑或移除，不是真实性的证明。位置等字段也可能敏感，交付前应检查副本实际保留的内容。',
          },
        ],
      },
      {
        id: 'color-render',
        title: '色彩描述与渲染变换',
        intro:
          '这些术语作用于图像解释的不同位置。中性白、目标色域、嵌入配置与创意风格不能相互替代。',
        fields: [
          {
            id: 'color-space',
            name: '色彩空间',
            role: '定义解释或重现色彩数值时使用的坐标系统与色域上下文。相机和导出选项可以指定工作或输出空间。',
            limit:
              '色彩空间标签不会设置白平衡，不会增加拍摄时没有捕获的颜色，也不能保证未做色彩管理的设备正确显示。',
          },
          {
            id: 'color-profile',
            name: '色彩配置（Color Profile）',
            role: 'ICC 配置描述设备或色彩变换，使色彩管理系统能通过配置连接空间（PCS）关联原生色彩。嵌入配置帮助接收方解释图像数值。',
            limit:
              '嵌入或转换配置不能扩大目标设备的色域，也不能让所有渲染意图得到相同结果。配置不是白平衡预设或胶片风格。',
          },
          {
            id: 'white-balance',
            name: '白平衡',
            role: '针对光源调整渲染，或有意创造某种效果。RAW 显影可以重新处理已记录的设置，已渲染的相机图像则已包含所选处理。',
            limit:
              '白平衡设置不是色彩空间，也不能保证混合光源下的颜色完全中性。自定义选择还可以有意偏离中性。',
          },
          {
            id: 'film-simulation',
            name: '胶片模拟',
            role: '厂商定义的渲染风格，可以组合色彩、反差与相关图像设置，产生预期观感。它是一种创意显影选择，不是物理胶片工艺。',
            limit:
              '使用某款胶片的名称，不意味着数字渲染在化学或视觉上与该胶片完全一致。模拟不自动等于可迁移的 LUT，也不能保证所有编辑器对 RAW 中的设置作同样解释。',
          },
          {
            id: 'lut',
            name: 'LUT',
            role: '查找表把输入值映射为输出值。根据设计目的，它可以表达技术色彩变换，也可以在兼容应用之间重复应用某种创意调色。',
            limit:
              'LUT 有预期输入、输出与用途。任意创意 LUT 不保证得到正确显示变换，查找表也不等于 ICC 设备配置。',
          },
          {
            id: 'log-video',
            name: 'Log 视频',
            role: '对数场景编码按明确方式把曝光分配到码值，预览通常平坦、低反差。例如 ARRI Log C 将其编码与宽色域色彩空间配合。',
            limit:
              'Log 既不是 RAW 传感器数据，也不是完成显示的图像。应确认具体 Log 版本与色域；显示需要适当的影调映射和目标色彩转换，LogC3 与 LogC4 的变换不能混用。',
          },
        ],
      },
      {
        id: 'scanning-finishing',
        title: '数字化、编辑与计算',
        intro:
          '这些是处理过程，不是容器。应记录它们的输入与变换，避免成品预览抹去源文件、主文件与派生文件的区别。',
        fields: [
          {
            id: 'film-scanning',
            name: '胶片扫描',
            role: '通过受控采样，把照片、透明片或负片数字化。档案指南把尽量少调整的主文件与为访问优化的派生文件分开。',
            limit:
              '扫描件不是物理原件，高标称分辨率本身也不保证忠实。几何、照明、影调响应、色彩处理、清洁与负片反相都需要适当控制。',
          },
          {
            id: 'digital-darkroom',
            name: '数字暗房',
            role: '用软件完成显影与修整：影调、色彩、裁切、修饰、锐化和输出准备。例如在 Lightroom Classic 中，编辑以指令保存，而不是写进原始文件。',
            limit:
              '非破坏编辑是特定工作流的性质，不是每个保存按钮的保证。导出才会渲染可用副本，重现结果还可能需要目录或编辑指令。',
          },
          {
            id: 'computational-photography',
            name: '计算摄影',
            role: '把计算作为成像过程的一部分。一个已公开的移动设备流程从 Bayer RAW 连拍开始，对齐并合并多帧以降低噪声、提高动态范围，再进行 HDR 影调映射。',
            limit:
              '计算结果不一定是单次曝光或未改动的传感器记录。帧数、对齐、合并、运动处理与输出渲染都会影响结果。',
          },
        ],
      },
    ],
    practiceTitle: '检查实际变换，不看标签猜答案',
    practiceIntro:
      '展开任一选项即可阅读解释。两个选项都可展开比较，关闭 JavaScript 后同样适用。',
    cases: [
      {
        id: 'raw-compression',
        prompt:
          '相机菜单提供多种 RAW 记录模式，RAW 文件扩展名能否确定当前文件采用无损记录？',
        choices: [
          {
            id: 'extension-proves-lossless',
            label: '能——RAW 扩展名本身就证明无损记录',
            result: '这过度解读了扩展名。',
            feedback:
              '富士 X-T5 手册分别列出不压缩、无损压缩与有损压缩的 RAW 选项。应检查相机实际记录方法，不能把 RAW 当成压缩保证。',
          },
          {
            id: 'check-recording-method',
            label: '不能——检查记录模式、转换选择与实际压缩方法',
            result: '这个方向合适。',
            feedback:
              '格式类别、所选记录模式与后续转换是不同证据。转换 DNG 时也一样：马赛克或线性数据、压缩与嵌入原片等选项都需要明确检查。',
          },
        ],
      },
      {
        id: 'heif-codec',
        prompt: '设备交付了一个 HEIF 系列文件，描述它的编码之前必须识别什么？',
        choices: [
          {
            id: 'heif-always-hevc',
            label: '不用再查——所有 HEIF 文件都一定装入 HEVC',
            result: '这把容器与一种可能的编码混淆了。',
            feedback:
              '美国国会图书馆把 HEIF 描述为可以封装 HEVC、AVC 与 JPEG 的容器。HEIC 与 HEIX 是 HEVC 特定品牌，不能定义所有可能的 HEIF 内容。',
          },
          {
            id: 'identify-container-and-codec',
            label: '分别识别容器、品牌或扩展名，以及实际图像编码',
            result: '这个方向合适。',
            feedback:
              '这样可以把封装方式、编码图像与支持要求分开，也避免把某一部手机或相机的实现外推到所有 HEIF 系列文件。',
          },
        ],
      },
      {
        id: 'log-lut',
        prompt: 'Log 素材看起来平坦，能否把任何创意 LUT 都当成正确的显示变换？',
        choices: [
          {
            id: 'any-lut-fixes-log',
            label: '能——任何好看的 LUT 都能正确转换任何 Log 素材',
            result: '这遗漏了输入与目标条件。',
            feedback:
              '创意调色不自动等于技术变换。ARRI 区分 LogC3 与 LogC4，并说明显示需要影调映射和到目标色彩空间的转换。',
          },
          {
            id: 'identify-transform',
            label:
              '不能——确认 Log 版本、输入与输出空间，以及 LUT 的技术或创意用途',
            result: '这个方向合适。',
            feedback:
              '应使用针对实际源与目标设计的变换。创意风格可以接在技术变换之后，但文件名或一张好看的截图都不能证明兼容性。',
          },
        ],
      },
    ],
    nextTitle: '继续阅读现有工作流教程',
    nextText:
      '通过下方四篇相关教程，继续实践 RAW／JPEG／EXIF 对照、胶片模拟与 LUT 的区别、轻量后期，以及安全备份与导出。本页提供地图，那些教程提供具体步骤。',
  },
};
