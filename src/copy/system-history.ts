import type { MarketingLocale } from '@utils/locale';

interface HistoryCopy {
  title: string;
  intro: string;
  timelineTitle: string;
  timelineIntro: string;
  timeline: readonly {
    id: string;
    year: string;
    kind: string;
    title: string;
    detail: string;
  }[];
  topicsTitle: string;
  topicsIntro: string;
  changeLabel: string;
  continuesLabel: string;
  limitLabel: string;
  topics: readonly {
    id: string;
    title: string;
    change: string;
    continues: string;
    limit: string;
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

export const systemHistoryCopy: Record<MarketingLocale, HistoryCopy> = {
  en: {
    title: 'Read camera history as branching systems',
    intro:
      'A launch date does not explain every camera that came before or after it. Use the timeline to locate documented milestones, then follow nine parallel routes to see what changed, what continued, and which conclusions the date alone cannot support.',
    timelineTitle: 'Fourteen milestones, each with its own meaning',
    timelineIntro:
      'These are selected anchors, not a contest for “firsts” or a complete history. Prototype, public launch, market release, technology transfer and later adoption describe different events; widespread use rarely belongs to one date.',
    timeline: [
      {
        id: 'roll-film',
        year: '1889',
        kind: 'Commercial film',
        title: 'Transparent roll film reaches the market',
        detail:
          'Kodak records commercial transparent roll film in 1889 and a daylight-loading camera in 1891. Flexible film and easier loading were related but separate developments alongside continuing plate systems.',
      },
      {
        id: 'ur-leica',
        year: '1914',
        kind: 'Prototype',
        title: 'Ur-Leica demonstrates a compact 35mm-camera direction',
        detail:
          'Leica dates Oskar Barnack’s prototype to 1914. This is an experimental milestone, not the 1925 public launch or proof that 35mm still photography had already become widespread.',
      },
      {
        id: 'leica-i',
        year: '1925',
        kind: 'Public launch',
        title: 'Leica I enters the market as a series-produced camera',
        detail:
          'The Leica I was presented at the Leipzig Spring Fair. Leica describes it as its first series-produced 35mm camera, helping establish the 24 × 36mm compact-camera format.',
      },
      {
        id: 'leica-ii',
        year: '1932',
        kind: 'Product launch',
        title: 'Leica II adds a rangefinder',
        detail:
          'The Leica II introduced a rangefinder to the Leica line for faster, more precise focusing. This does not turn every earlier viewfinder camera—or every later mirrorless camera—into a coupled rangefinder.',
      },
      {
        id: 'retina-135',
        year: '1934',
        kind: 'Commercial film system',
        title: 'Kodak Retina introduces daylight-loading 135 cartridges',
        detail:
          'The Science Museum Group identifies the Retina Type 117 as the first camera to use daylight-loading 135 cartridges. Earlier still cameras had already used 35mm cine film; the cartridge was a separate packaging milestone.',
      },
      {
        id: 'nikon-f',
        year: '1959',
        kind: 'Market release',
        title: 'Nikon F develops the 35mm SLR as a system',
        detail:
          'Nikon announced the F in March and began domestic sales in June 1959. Its lenses, finders and accessories were important, but Nikon’s own account places earlier 35mm SLRs and subsequent mechanical refinements before it.',
      },
      {
        id: 'kodak-digital-prototype',
        year: '1975',
        kind: 'Experimental prototype',
        title: 'A self-contained CCD digital camera records to cassette',
        detail:
          'Steven Sasson’s Kodak prototype used a 100 × 100-pixel CCD and cassette storage. It was not a commercial camera; a 1978 patent and any later digital product are different milestones.',
      },
      {
        id: 'canon-ae1',
        year: '1976',
        kind: 'Market release',
        title: 'Canon AE-1 combines electronics with shutter-priority AE',
        detail:
          'The AE-1 used microcomputer-centred control and TTL shutter-speed-priority auto-exposure. It documents exposure automation, not the invention of autofocus or the disappearance of manual metering.',
      },
      {
        id: 'konica-c35af',
        year: '1977',
        kind: 'Commercial AF milestone',
        title: 'Konica C35AF brings autofocus into a compact camera',
        detail:
          'Konica Minolta records the C35AF launch and calls it the world’s first autofocus camera. Read “first” as the manufacturer’s scoped claim, not as a date for every autofocus experiment or SLR implementation.',
      },
      {
        id: 'cmos-active-pixel',
        year: '1990–1995',
        kind: 'Research → technology transfer',
        title: 'CMOS active-pixel work moves toward commercialisation',
        detail:
          'NASA records JPL research after Eric Fossum joined in 1990 and the 1995 Photobit licence. Earlier CMOS imagers existed; this sequence concerns active-pixel improvements, noise reduction and technology transfer.',
      },
      {
        id: 'nikon-d1',
        year: '1999',
        kind: 'Professional DSLR release',
        title: 'Nikon D1 connects digital capture with professional workflows',
        detail:
          'Nikon presents the D1 as a 1999 release that changed professional practice through immediate review, raw shooting and faster transmission. Earlier digital cameras and professional digital systems still belong to the story.',
      },
      {
        id: 'lumix-g1',
        year: '2008',
        kind: 'Mirrorless system launch',
        title: 'LUMIX G1 removes the reflex mirror box',
        detail:
          'Panasonic unveiled the G1 in September 2008 and launched Micro Four Thirds with it. Full-time live view replaced the DSLR viewing path in this interchangeable-lens system; other viewing systems remained valid.',
      },
      {
        id: 'hdr-plus',
        year: '2014',
        kind: 'Computational feature',
        title: 'HDR+ aligns and combines a burst of short exposures',
        detail:
          'Google Research documents HDR+ on Nexus 5 and Nexus 6. It aligned and averaged multiple frames to reduce noise while limiting blur, making computation part of image formation rather than merely a later filter.',
      },
      {
        id: 'gfx-50s',
        year: '2017',
        kind: 'Digital medium-format release',
        title: 'GFX 50S offers a modern 43.8 × 32.9mm system',
        detail:
          'FUJIFILM released this medium-format mirrorless camera in February 2017. It is a modern example of a sensor larger than 36 × 24mm, not the beginning of digital medium format or a promise of one universal medium-format size.',
      },
    ],
    topicsTitle: 'Nine routes that still intersect',
    topicsIntro:
      'Read each route as a design and workflow history. “Continues” means the older approach can still offer a distinct process or capability; it is not a claim that market share, price or popularity stayed unchanged.',
    changeLabel: 'What changed',
    continuesLabel: 'What continues',
    limitLabel: 'Do not infer',
    topics: [
      {
        id: 'sheet-roll-cartridge',
        title: 'Large format, 120 and 135',
        change:
          'Sheet-film view and technical cameras support direct ground-glass work and camera movements. Flexible roll film made transport more repeatable, while 120 rolls and 135 cartridges created different film-handling systems around multiple possible frame sizes.',
        continues:
          'Sheet film, roll film and 35mm cartridges can still be chosen for their cameras, processes and output. A historical shift toward smaller, convenient systems did not erase large-format movements or medium-format film areas.',
        limit:
          '120 is not a 120mm exposure width, and 135 is not the date when 35mm film was invented. Film labels and nominal frame names do not by themselves provide an exact exposed area or a quality ranking.',
      },
      {
        id: 'film-slr',
        title: 'The rise of the film SLR',
        change:
          'Early 35mm SLRs already existed before post-war pentaprism, automatic-diaphragm and quick-return-mirror refinements. The 1959 Nikon F then combined through-the-lens viewing with an extensive lens, finder and accessory system.',
        continues:
          'The single-lens-reflex viewing principle survives in film SLRs and DSLRs. Rangefinders also remained useful; Nikon’s own history explains that standard and wide-angle rangefinder cameras had different advantages.',
        limit:
          'SLR describes a viewing and focusing path, not film or digital recording by itself. The Nikon F was not the first SLR, and its success does not prove that every earlier or alternative design became unusable.',
      },
      {
        id: 'rangefinder',
        title: 'Rangefinder development',
        change:
          'The 1914 Ur-Leica, 1925 series-produced Leica I and 1932 Leica II are separate prototype, launch and focusing milestones. A coupled rangefinder supports focus without viewing through the taking lens in the SLR manner.',
        continues:
          'Direct-view and coupled-rangefinder approaches remain distinct ways to compose and focus. Some digital cameras retain an optical rangefinder; others merely borrow a “rangefinder-style” body shape.',
        limit:
          'Mirrorless does not mean rangefinder, and an optical-looking window does not prove coupled focusing. A rangefinder is not a universal solution for every focal length, close-focus distance or framing requirement.',
      },
      {
        id: 'automation',
        title: 'Auto-exposure and autofocus',
        change:
          'The 1976 AE-1 documents electronically controlled shutter-priority auto-exposure; the 1977 C35AF is a commercial autofocus milestone. One automates exposure settings, while the other automates focus distance, with separate technical histories.',
        continues:
          'Manual exposure, meter-guided settings and manual focus remain available in many systems. Automation added choices and changed operation rather than making photographic judgement unnecessary.',
        limit:
          'AE is not AF, and an “automatic” label does not establish that every parameter is automatic. A manufacturer’s “world first” statement must be read with its product category and claim scope.',
      },
      {
        id: 'early-digital',
        title: 'Early digital cameras and CCD',
        change:
          'The 1975 Kodak prototype combined a CCD, digital conversion, memory and cassette storage in a self-contained portable system. It demonstrated an electronic workflow years before broad consumer digital adoption.',
        continues:
          'CCD-equipped cameras and scientific imaging workflows remain part of photography’s usable legacy. Older files, lenses and cameras can still serve a purpose even after newer sensor technologies become common.',
        limit:
          'The 1975 prototype did not enter production, and its 1978 patent was not a commercial launch. CCD invention, a digital-camera prototype and a later retail product should not share one simplified “invention date”.',
      },
      {
        id: 'cmos',
        title: 'CMOS development',
        change:
          'NASA describes earlier CMOS attempts followed by JPL’s 1990s active-pixel work. Intra-pixel charge transfer with correlated double sampling reduced noise, while per-pixel amplification and integration supported lower-voltage, compact designs and technology transfer.',
        continues:
          'CCD and CMOS coexisted through many product generations, and CCD still matters in scientific contexts and existing equipment. CMOS’s later prevalence does not rewrite the image-making value of earlier captures.',
        limit:
          'CMOS was not created from nothing in a single year, and “active pixel sensor” here is not the APS-C format label. Sensor technology alone does not determine the look or quality of every photograph.',
      },
      {
        id: 'dslr-mirrorless',
        title: 'From DSLR to modern mirrorless',
        change:
          'The 1999 D1 illustrates digital capture entering professional SLR workflows. The 2008 G1 then removed the reflex viewing mirror in an interchangeable-lens system, using full-time live view and a new mount standard.',
        continues:
          'DSLRs, film SLRs, rangefinders and mirrorless cameras can coexist. Optical viewing, electronic preview, lens compatibility, handling and an existing workflow remain legitimate reasons to choose different systems.',
        limit:
          'Mirrorless describes the absence of a reflex viewing mirror, not necessarily a mechanical shutter, a smaller body or better images. The G1’s milestone does not make every DSLR instantly obsolete.',
      },
      {
        id: 'digital-medium-format',
        title: 'Digital medium format',
        change:
          'Digital systems brought sensors larger than 36 × 24mm into several camera forms. The 2017 GFX 50S is one modern mirrorless example, with a 43.8 × 32.9mm sensor approximately 1.7 times the full-frame reference area.',
        continues:
          'Medium format includes different sensor dimensions, aspect ratios, mounts and working methods, alongside continuing medium-format film systems. Larger recording areas still need to be compared with measured dimensions.',
        limit:
          '“Medium format” is not one fixed digital size and does not automatically equal a 6 × 4.5, 6 × 6 or 6 × 7 film frame. A larger sensor alone does not guarantee a better photograph for every purpose.',
      },
      {
        id: 'computational-photography',
        title: 'Phones and computational photography',
        change:
          'The 2014 HDR+ implementation captured short-exposure bursts, aligned them and merged them to reduce noise and manage dynamic range. Image formation now included multi-frame decisions as well as lens and sensor exposure.',
        continues:
          'Single-exposure photography and dedicated cameras still offer important control and working methods. Computation can also appear in dedicated cameras, so “computational” and “phone” are related examples, not synonyms.',
        limit:
          'HDR+ is not simply one longer exposure or an unrestricted recovery of motion and highlights. A rendered computational result should not be assumed to be one untouched sensor record.',
      },
    ],
    practiceTitle: 'Check the milestone before drawing a conclusion',
    practiceIntro:
      'Open either answer to read its reasoning. Both answers remain available for comparison, including with JavaScript disabled.',
    cases: [
      {
        id: 'prototype-release',
        prompt:
          'A working camera prototype was demonstrated in 1975. What does that establish about its commercial release?',
        choices: [
          {
            id: 'prototype-proves-release',
            label: 'It proves that customers could buy the camera in 1975',
            result: 'That confuses a prototype with a product launch.',
            feedback:
              'IEEE records that Sasson’s 1975 prototype was never put into production. A patent, public demonstration, commercial release and later popularity require separate evidence.',
          },
          {
            id: 'verify-release-separately',
            label:
              'It establishes feasibility; commercial release must be verified separately',
            result: 'That fits.',
            feedback:
              'The same distinction explains the 1914 Ur-Leica and 1925 Leica I. Naming the kind of milestone prevents an experimental date from becoming a misleading market date.',
          },
        ],
      },
      {
        id: 'systems-coexist',
        prompt:
          'A mirrorless interchangeable-lens system appeared in 2008. Must DSLRs and rangefinders now be considered obsolete?',
        choices: [
          {
            id: 'mirrorless-erases-systems',
            label: 'Yes—one newer viewing system replaces every older one',
            result:
              'That turns a product milestone into an unsupported extinction claim.',
            feedback:
              'The G1 changed one viewing and system-design route. Optical viewing, DSLRs, film SLRs and coupled rangefinders still offer different operations and compatibility.',
          },
          {
            id: 'compare-coexisting-systems',
            label:
              'No—compare viewing, lenses, handling and the intended workflow',
            result: 'That fits.',
            feedback:
              'A system can be historically older without being useless. Evaluate the whole camera and photographic task rather than treating the calendar as a quality ranking.',
          },
        ],
      },
      {
        id: 'technology-value',
        prompt:
          'Did CMOS and multi-frame computational photography make CCD, film and large-format systems meaningless?',
        choices: [
          {
            id: 'newer-erases-meaning',
            label:
              'Yes—newer sensor and processing technology removes all older uses',
            result: 'That confuses prevalence with photographic meaning.',
            feedback:
              'NASA’s account itself includes continuing scientific imaging contexts, while film and large-format cameras still provide distinct recording areas and working methods. Older equipment also retains its images and workflows.',
          },
          {
            id: 'choose-by-process',
            label:
              'No—sensor, medium and processing route still serve different processes',
            result: 'That fits.',
            feedback:
              'CMOS active-pixel development and HDR+ multi-frame merging are important changes, but neither sets a universal expiry date for CCD captures, sheet film, roll film or view-camera movements.',
          },
        ],
      },
    ],
    nextTitle: 'Connect the history to current camera decisions',
    nextText:
      'Use the related tutorials below to compare sensor dimensions, inspect viewing paths, follow digital capture and understand autofocus. The format comparison tool supplies measured areas and ratios; history explains why those specifications and names exist, not which camera automatically wins.',
  },
  'zh-cn': {
    title: '把相机史读成分支并行的系统',
    intro:
      '一个发布日期无法解释在它之前和之后的所有相机。先用时间线定位有来源的节点，再沿九条并行主线理解发生了什么变化、哪些系统仍在延续，以及不能只凭年代得出的结论。',
    timelineTitle: '十四个节点，各自具有不同含义',
    timelineIntro:
      '以下是精选定位点，不是“世界第一”竞赛，也不是完整通史。原型、公开发布、商业上市、技术转移和后续普及描述不同事件；广泛使用通常无法归属于单一日期。',
    timeline: [
      {
        id: 'roll-film',
        year: '1889',
        kind: '商业化胶片',
        title: '透明卷片进入市场',
        detail:
          '柯达记录了 1889 年商业透明卷片与 1891 年日光装片相机。柔性胶片与更便于装片是相关但不同的发展，并与继续使用的干板系统并存。',
      },
      {
        id: 'ur-leica',
        year: '1914',
        kind: '实验原型',
        title: 'Ur-Leica 展示紧凑型 35mm 相机方向',
        detail:
          '徕卡把 Oskar Barnack 的原型追溯到 1914 年。这是实验节点，不是 1925 年公开发布，也不能证明 35mm 静态摄影当时已经普及。',
      },
      {
        id: 'leica-i',
        year: '1925',
        kind: '公开发布',
        title: 'Leica I 以量产相机身份进入市场',
        detail:
          'Leica I 在莱比锡春季博览会公开亮相。徕卡将其称为自己的首款量产 35mm 相机，它帮助确立了 24×36mm 紧凑相机格式。',
      },
      {
        id: 'leica-ii',
        year: '1932',
        kind: '产品发布',
        title: 'Leica II 加入联动测距器',
        detail:
          'Leica II 把测距器引入徕卡产品线，以支持更快、更精确的对焦。这不会把所有早期取景相机或后来的无反都变成联动测距旁轴。',
      },
      {
        id: 'retina-135',
        year: '1934',
        kind: '商业胶片系统',
        title: 'Kodak Retina 引入日光装片 135 暗盒',
        detail:
          '英国科学博物馆集团把 Retina Type 117 记录为首款使用日光装片 135 暗盒的相机。早期静态相机已经使用 35mm 电影胶片；暗盒是另一项封装节点。',
      },
      {
        id: 'nikon-f',
        year: '1959',
        kind: '上市销售',
        title: 'Nikon F 把 35mm 单反发展为完整系统',
        detail:
          '尼康于 1959 年 3 月发布 Nikon F，6 月开始在日本销售。镜头、取景器与附件很重要，但尼康自己的史料把早期 35mm 单反和后续机械改进列在它之前。',
      },
      {
        id: 'kodak-digital-prototype',
        year: '1975',
        kind: '实验原型',
        title: '独立便携式 CCD 数码相机记录到磁带',
        detail:
          'Steven Sasson 的柯达原型使用 100×100 像素 CCD 与磁带存储。它不是商业产品；1978 年专利和之后的数码产品属于不同节点。',
      },
      {
        id: 'canon-ae1',
        year: '1976',
        kind: '上市销售',
        title: 'Canon AE-1 将电子控制与快门优先 AE 结合',
        detail:
          'AE-1 使用以微电脑为中心的控制与 TTL 快门优先自动曝光。它记录的是曝光自动化，不是自动对焦的发明，也不表示手动测光消失。',
      },
      {
        id: 'konica-c35af',
        year: '1977',
        kind: '商业自动对焦节点',
        title: 'Konica C35AF 把自动对焦带入便携相机',
        detail:
          '柯尼卡美能达记录了 C35AF 的上市，并称其为世界首款自动对焦相机。“第一”应按厂商限定的主张阅读，不能代表所有自动对焦实验或单反实现的日期。',
      },
      {
        id: 'cmos-active-pixel',
        year: '1990–1995',
        kind: '研究 → 技术转移',
        title: 'CMOS 有源像素研究走向商业化',
        detail:
          'NASA 记录了 Eric Fossum 于 1990 年加入 JPL 后的研究，以及 1995 年 Photobit 技术许可。更早的 CMOS 成像器已经存在；这段序列关注有源像素改进、降噪与技术转移。',
      },
      {
        id: 'nikon-d1',
        year: '1999',
        kind: '专业数码单反上市',
        title: 'Nikon D1 将数字记录接入专业工作流',
        detail:
          '尼康把 D1 记录为 1999 年上市的产品，即时查看、RAW 拍摄与更快传输改变了专业实践。更早的数码相机与专业数字系统仍属于这段历史。',
      },
      {
        id: 'lumix-g1',
        year: '2008',
        kind: '无反系统发布',
        title: 'LUMIX G1 移除反光取景镜箱',
        detail:
          '松下于 2008 年 9 月发布 G1，并同时启动微型四三系统。全时实时取景在这一可换镜系统中取代了数码单反取景光路，其他取景系统仍然有效。',
      },
      {
        id: 'hdr-plus',
        year: '2014',
        kind: '计算摄影功能',
        title: 'HDR+ 对齐并合并短曝光连拍',
        detail:
          'Google Research 记录了 Nexus 5 与 Nexus 6 上的 HDR+。它对齐并平均多帧以降低噪声，同时限制模糊，使计算进入成像过程，而不只是后期滤镜。',
      },
      {
        id: 'gfx-50s',
        year: '2017',
        kind: '数码中画幅上市',
        title: 'GFX 50S 提供现代 43.8×32.9mm 系统',
        detail:
          '富士于 2017 年 2 月发布这款中画幅无反相机。它是传感器大于 36×24mm 的现代例子，不是数码中画幅的起点，也不保证中画幅只有一种尺寸。',
      },
    ],
    topicsTitle: '九条仍然交汇的主线',
    topicsIntro:
      '请把每条主线读成设计与工作流历史。「仍在延续」表示旧方法仍能提供不同的过程或能力，并不表示市场份额、价格或流行程度从未改变。',
    changeLabel: '发生了什么变化',
    continuesLabel: '哪些系统仍在延续',
    limitLabel: '不能据此推断',
    topics: [
      {
        id: 'sheet-roll-cartridge',
        title: '大画幅、120 与 135',
        change:
          '页片观景相机与技术相机支持直接毛玻璃取景和机身移轴。柔性卷片让过片更可重复，120 卷片与 135 暗盒则围绕多种可能画框形成不同的胶片操作系统。',
        continues:
          '页片、卷片与 35mm 暗盒仍可因其相机、工艺和输出而被选择。小型、便利系统的兴起，没有抹去大画幅移轴或中画幅胶片面积的价值。',
        limit:
          '120 不是 120mm 的曝光宽度，135 也不是 35mm 胶片的发明年份。胶片名称与名义画框本身不能提供精确曝光面积，更不能直接排出画质高低。',
      },
      {
        id: 'film-slr',
        title: '胶片单反的兴起',
        change:
          '早期 35mm 单反在战后五棱镜、自动光圈与瞬时回弹反光镜改进之前已经存在。1959 年 Nikon F 又把通过镜头取景与广泛的镜头、取景器和附件系统结合起来。',
        continues:
          '单镜头反光取景原理仍存在于胶片单反与数码单反中。旁轴也持续发挥作用；尼康自己的史料说明，搭配标准或广角镜头的旁轴具有不同优势。',
        limit:
          'SLR 描述取景与对焦光路，本身不决定胶片或数字记录。Nikon F 不是第一台单反，它的成功也不能证明所有早期或其他结构都无法使用。',
      },
      {
        id: 'rangefinder',
        title: '旁轴的发展',
        change:
          '1914 年 Ur-Leica、1925 年量产 Leica I 与 1932 年 Leica II 分别是原型、上市和对焦节点。联动测距旁轴不以单反方式通过摄影镜头取景，也能辅助对焦。',
        continues:
          '直接取景与联动测距仍是不同的构图和对焦方式。一些数码相机保留光学联动测距，另一些只是借用了“旁轴造型”的机身外观。',
        limit:
          '无反不等于旁轴，看似光学的窗口也不能证明联动对焦。旁轴不是所有焦距、近摄距离或构图要求的通用解法。',
      },
      {
        id: 'automation',
        title: '自动曝光与自动对焦',
        change:
          '1976 年 AE-1 记录电子控制快门优先自动曝光，1977 年 C35AF 则是商业自动对焦节点。前者自动处理曝光设置，后者自动处理对焦距离，两者有不同的技术史。',
        continues:
          '许多系统仍提供手动曝光、测光辅助设置与手动对焦。自动化增加了选择、改变了操作，并没有让摄影判断失去意义。',
        limit:
          'AE 不是 AF，“自动”标签也不证明所有参数都自动。厂商的“世界第一”主张需要结合产品类别和声明范围来读。',
      },
      {
        id: 'early-digital',
        title: '早期数码与 CCD',
        change:
          '1975 年柯达原型把 CCD、数字转换、存储器与磁带记录组合为独立便携系统。在消费数码广泛普及之前，它已经展示了电子工作流的可行性。',
        continues:
          'CCD 相机与科学成像流程仍是摄影可用遗产的一部分。即使新传感器技术普及，旧文件、镜头和相机依然能服务特定目的。',
        limit:
          '1975 年原型没有投入生产，1978 年专利也不是商业上市。CCD 的发明、数码相机原型与后来的零售产品，不能压缩成同一个简化“发明日期”。',
      },
      {
        id: 'cmos',
        title: 'CMOS 的发展',
        change:
          'NASA 记录了早期 CMOS 尝试之后 JPL 在 20 世纪 90 年代的有源像素研究。像素内电荷转移结合相关双采样降低噪声，像素内放大与集成则支持低电压、紧凑设计和技术转移。',
        continues:
          'CCD 与 CMOS 经历了许多产品世代的共存，CCD 在科学语境和现有设备中仍然重要。CMOS 后来的普及不会改写早期照片的价值。',
        limit:
          'CMOS 不是在某一年凭空出现的，这里的“有源像素传感器”也不是 APS-C 画幅标签。传感器技术本身不决定每张照片的风格或质量。',
      },
      {
        id: 'dslr-mirrorless',
        title: '从数码单反到现代无反',
        change:
          '1999 年 D1 展示数字记录进入专业单反工作流。2008 年 G1 又在可换镜系统中移除反光取景镜，使用全时实时取景与新的卡口标准。',
        continues:
          '数码单反、胶片单反、旁轴与无反可以共存。光学取景、电子预览、镜头兼容、操控与既有工作流，都是选择不同系统的合理原因。',
        limit:
          '无反指没有反光取景镜，不必然表示没有机械快门、机身更小或照片更好。G1 的节点不会让所有数码单反立即过时。',
      },
      {
        id: 'digital-medium-format',
        title: '数码中画幅',
        change:
          '数字系统把大于 36×24mm 的传感器带入多种机身形态。2017 年 GFX 50S 是一个现代无反例子，其 43.8×32.9mm 传感器面积约为全画幅参照的 1.7 倍。',
        continues:
          '中画幅包含不同传感器尺寸、长宽比、卡口与工作方式，也包含延续至今的中画幅胶片系统。比较更大记录面积时仍应使用实际尺寸。',
        limit:
          '“中画幅”不是单一固定数码尺寸，也不自动等于 6×4.5、6×6 或 6×7 胶片画框。更大的传感器本身不保证适合所有用途。',
      },
      {
        id: 'computational-photography',
        title: '手机与计算摄影',
        change:
          '2014 年 HDR+ 实现捕获短曝光连拍、对齐并合并，以降低噪声和处理动态范围。成像从此不仅包含镜头与传感器曝光，也包含多帧决策。',
        continues:
          '单次曝光摄影与专用相机仍提供重要控制和工作方式。计算也能出现在专用相机中，所以“计算摄影”与“手机”相关，但不是同义词。',
        limit:
          'HDR+ 不是简单延长一次曝光，也不能无限制恢复运动与高光。计算渲染结果不能被假定为一张未经处理的传感器记录。',
      },
    ],
    practiceTitle: '先核对节点，再得出结论',
    practiceIntro:
      '展开任一选项即可阅读解释。两个选项都可展开比较，关闭 JavaScript 后同样适用。',
    cases: [
      {
        id: 'prototype-release',
        prompt:
          '一台可工作的相机原型于 1975 年展示，这能证明它的商业上市时间吗？',
        choices: [
          {
            id: 'prototype-proves-release',
            label: '能——这证明顾客在 1975 年就能买到它',
            result: '这把原型与产品上市混淆了。',
            feedback:
              'IEEE 记录 Sasson 的 1975 年原型从未投入生产。专利、公开展示、商业发布与后续普及都需要独立证据。',
          },
          {
            id: 'verify-release-separately',
            label: '不能——它证明可行性，商业上市需要另外核查',
            result: '这个方向合适。',
            feedback:
              '1914 年 Ur-Leica 与 1925 年 Leica I 也体现了同样区别。标明节点类型，能避免把实验日期误写为市场日期。',
          },
        ],
      },
      {
        id: 'systems-coexist',
        prompt:
          '2008 年出现无反可换镜系统后，数码单反与旁轴就必须被视作过时吗？',
        choices: [
          {
            id: 'mirrorless-erases-systems',
            label: '是——一种更新的取景系统会替代所有旧系统',
            result: '这把产品节点变成了没有依据的消亡结论。',
            feedback:
              'G1 改变的是一种取景与系统设计路线。光学取景、数码单反、胶片单反和联动测距旁轴仍提供不同操作与兼容性。',
          },
          {
            id: 'compare-coexisting-systems',
            label: '不是——比较取景、镜头、操控与预期工作流',
            result: '这个方向合适。',
            feedback:
              '系统在历史上更早，不等于没有用途。应评估完整相机与摄影任务，而不是把日历当成质量排名。',
          },
        ],
      },
      {
        id: 'technology-value',
        prompt: 'CMOS 与多帧计算摄影是否让 CCD、胶片和大画幅系统失去了意义？',
        choices: [
          {
            id: 'newer-erases-meaning',
            label: '是——更新的传感器与处理技术消除了所有旧用途',
            result: '这把普及程度与摄影意义混淆了。',
            feedback:
              'NASA 的叙述本身也包含持续存在的科学成像语境，胶片和大画幅相机仍提供不同记录面积与工作方式，旧设备也保留其影像和流程。',
          },
          {
            id: 'choose-by-process',
            label: '不是——传感器、介质与处理路线仍服务不同过程',
            result: '这个方向合适。',
            feedback:
              'CMOS 有源像素发展和 HDR+ 多帧合并都很重要，但它们没有为 CCD 影像、页片、卷片或观景相机移轴设定统一失效日期。',
          },
        ],
      },
    ],
    nextTitle: '把历史连接到当前相机选择',
    nextText:
      '通过下方相关教程比较传感器尺寸、检查取景光路、理解数字记录与自动对焦。画幅比较工具提供实测面积与比例；历史解释这些规格和名称为何存在，而不是宣布哪台相机自动获胜。',
  },
};
