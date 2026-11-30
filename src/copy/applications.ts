import type { MarketingLocale } from '@utils/locale';

interface ApplicationsCopy {
  title: string;
  intro: string;
  constraintsTitle: string;
  constraintsIntro: string;
  constraints: readonly {
    id: string;
    title: string;
    question: string;
    example: string;
  }[];
  fieldsTitle: string;
  fieldsIntro: string;
  groups: readonly {
    id: string;
    title: string;
    intro: string;
    fields: readonly {
      id: string;
      name: string;
      task: string;
    }[];
  }[];
  briefsTitle: string;
  briefsIntro: string;
  conditionLabel: string;
  startLabel: string;
  limitLabel: string;
  briefs: readonly {
    id: string;
    title: string;
    condition: string;
    start: string;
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
  nextIntro: string;
  practiceLinks: readonly {
    id: string;
    path: string;
    label: string;
  }[];
}

export const applicationsCopy: Record<MarketingLocale, ApplicationsCopy> = {
  en: {
    title: 'Start with the photographic brief',
    intro:
      'A genre names a conversation around a picture. A useful brief goes further: it states what the image must communicate or measure, under which conditions, and what must be delivered. That brief can reveal a limitation without pretending that one camera category solves it.',
    constraintsTitle: 'Six questions before choosing settings or equipment',
    constraintsIntro:
      'Read from purpose to conditions, then run a small test. The order is a thinking aid, not a compulsory workflow.',
    constraints: [
      {
        id: 'purpose',
        title: 'Purpose',
        question: 'What should the picture or sequence accomplish?',
        example:
          'Explain a place, collaborate on a portrait, sell a product, preserve evidence, or support a measurement.',
      },
      {
        id: 'subject',
        title: 'Subject and access',
        question: 'What is the subject, and how close can you responsibly be?',
        example:
          'A cooperative person, an unpredictable street moment and a wild animal create different working distances and permissions.',
      },
      {
        id: 'motion',
        title: 'Motion and time',
        question:
          'Does the subject move, and do you need one frame or a sequence?',
        example:
          'A building, a runner, a developing news event and a moving-image shot ask different questions about timing and continuity.',
      },
      {
        id: 'conditions',
        title: 'Light and working conditions',
        question:
          'What light, support, weather and setup time are actually available?',
        example:
          'Night-sky work may need stability and exposure tests; a scientific setup may need controlled illumination and recorded conditions.',
      },
      {
        id: 'output',
        title: 'Output and evidence',
        question: 'What must survive selection, editing and delivery?',
        example:
          'A photo story needs connected frames. A measurement workflow needs traceable data. A client brief may specify dimensions, format and usage.',
      },
      {
        id: 'responsibility',
        title: 'Responsibility and limits',
        question: 'Whose safety, privacy, welfare or permission matters?',
        example:
          'Do not disturb wildlife, bypass access rules or treat a person as a prop merely to complete a photograph.',
      },
    ],
    fieldsTitle: 'Sixteen application labels, translated into tasks',
    fieldsIntro:
      'These are overlapping purposes, not mutually exclusive camera types or quality tiers. Use the task description to write your own brief; do not infer a sensor, lens or price from the label.',
    groups: [
      {
        id: 'people-stories',
        title: 'People, stories and communication',
        intro:
          'Timing, relationships, context and collaboration can matter across all of these fields.',
        fields: [
          {
            id: 'documentary',
            name: 'Documentary photography',
            task: 'Build a contextual record of people, places, objects or events while acknowledging selection and point of view.',
          },
          {
            id: 'street',
            name: 'Street photography',
            task: 'Notice unplanned moments, gestures and relationships in shared environments; it can overlap with documentary work.',
          },
          {
            id: 'portrait',
            name: 'Portrait photography',
            task: 'Work with expression, gesture, setting and the person’s participation rather than treating background blur as the whole brief.',
          },
          {
            id: 'commercial',
            name: 'Commercial photography',
            task: 'Solve a communication brief with the client’s intended audience, deliverables and usage clearly stated.',
          },
          {
            id: 'fashion',
            name: 'Fashion photography',
            task: 'Present clothing, styling and a visual concept through people, places, poses and sometimes a coordinated sequence.',
          },
        ],
      },
      {
        id: 'places-motion',
        title: 'Places and changing subjects',
        intro:
          'Camera position, observation, motion and working distance connect these labels, but every assignment has different priorities.',
        fields: [
          {
            id: 'landscape',
            name: 'Landscape photography',
            task: 'Interpret a place through light, weather, depth, framing and timing; no single focal length defines the genre.',
          },
          {
            id: 'architecture',
            name: 'Architecture photography',
            task: 'Describe structures and space while considering camera position, lines, perspective, context and intended use.',
          },
          {
            id: 'wildlife',
            name: 'Wildlife photography',
            task: 'Observe behavior from a responsible working distance; the animal’s welfare comes before a closer frame.',
          },
          {
            id: 'sports',
            name: 'Sports photography',
            task: 'Anticipate action, maintain focus and choose how shutter time should render motion under the actual light.',
          },
          {
            id: 'aerial',
            name: 'Aerial photography',
            task: 'Plan viewpoint, access, weather and safety for a camera above the ground; a dramatic view does not override local rules.',
          },
        ],
      },
      {
        id: 'evidence-measurement',
        title: 'Evidence, science and automated decisions',
        intro:
          'These tasks can produce beautiful images, but visual appeal alone does not establish validity or measurement quality.',
        fields: [
          {
            id: 'scientific',
            name: 'Scientific imaging',
            task: 'Record a phenomenon with controlled conditions, useful metadata and a method another person can inspect or repeat.',
          },
          {
            id: 'astrophotography',
            name: 'Astrophotography',
            task: 'Record faint sky subjects using stability, focus and exposure experiments, often with sequences and processing.',
          },
          {
            id: 'microscopy',
            name: 'Microscopy',
            task: 'Image tiny structures through an optical system while accounting for scale, illumination, focus and preparation.',
          },
          {
            id: 'machine-vision',
            name: 'Machine vision',
            task: 'Acquire images for automated inspection, measurement or control, then validate the complete system for its specified task.',
          },
          {
            id: 'surveillance',
            name: 'Surveillance',
            task: 'Monitor spaces or events with an explicit need, appropriate retention and attention to privacy and applicable rules.',
          },
        ],
      },
      {
        id: 'moving-images',
        title: 'Moving images',
        intro:
          'A still-frame exposure decision becomes part of a longer capture, sound and editing workflow.',
        fields: [
          {
            id: 'cinematography',
            name: 'Cinematography',
            task: 'Design moving images across shots, considering motion, composition, lighting, continuity and the sound and editing workflow.',
          },
        ],
      },
    ],
    briefsTitle: 'Four briefs, four different first questions',
    briefsIntro:
      'These examples teach decision order, not universal camera settings. Start with a test and inspect what actually changes.',
    conditionLabel: 'Conditions',
    startLabel: 'First step',
    limitLabel: 'Do not assume',
    briefs: [
      {
        id: 'story',
        title: 'Document a changing neighborhood',
        condition:
          'People, activities and light change as you walk. A single dramatic frame may not explain the place.',
        start:
          'Write one sentence about the place, then look for environment, subject and detail. Review how the selected frames work together.',
        limit:
          'Documentary does not mean neutral or effortless. Framing, selection, captioning and your presence still shape the record.',
      },
      {
        id: 'wildlife',
        title: 'Photograph a distant wild bird',
        condition:
          'The bird moves, the available working distance is limited, and your approach can alter its behavior.',
        start:
          'Observe without causing disturbance. Only then evaluate framing, focus behavior and a shutter time appropriate to the movement.',
        limit:
          'A longer lens or faster shutter does not make intrusion acceptable. If the bird changes behavior because of you, back away.',
      },
      {
        id: 'night-sky',
        title: 'Record a constellation at night',
        condition:
          'Light is faint, camera stability matters, and the sky’s apparent motion can become visible during an exposure.',
        start:
          'Support the camera, establish focus and make a test exposure. Change one relevant variable at a time and review the result.',
        limit:
          'There is no universal night-sky setting. Solar photography is outside this example and requires dedicated safety instructions.',
      },
      {
        id: 'measurement',
        title: 'Measure parts with machine vision',
        condition:
          'The image feeds a specified inspection or measurement decision rather than serving only as a visual illustration.',
        start:
          'Document the setup, use known references and test accuracy and repeatability under representative conditions.',
        limit:
          'A sharper-looking or more vivid image is not automatically a valid measurement. Validate the complete system.',
      },
    ],
    practiceTitle: 'Choose the brief before the label',
    practiceIntro:
      'Open either answer to read the reasoning. Both answers remain available for comparison, including with JavaScript disabled.',
    cases: [
      {
        id: 'shared-camera',
        prompt:
          'You want to document a weekday market and make a portrait of a vendor. Must you choose a separate camera category for each?',
        choices: [
          {
            id: 'separate-categories',
            label:
              'Yes—documentary and portrait cameras are mutually exclusive',
            result: 'That confuses purposes with hardware categories.',
            feedback:
              'One camera can support both tasks. The context, timing, collaboration, framing and intended output can change without changing the camera’s classification.',
          },
          {
            id: 'define-briefs',
            label: 'No—write two briefs and test the same camera',
            result: 'That fits.',
            feedback:
              'For the story, observe relationships and context. For the portrait, agree on the depiction and review expression and background. The tests will reveal any actual equipment limitation.',
          },
        ],
      },
      {
        id: 'wildlife-distance',
        prompt:
          'A wild bird changes its behavior as you approach for a closer photograph. What should guide the next decision?',
        choices: [
          {
            id: 'keep-approaching',
            label: 'Keep approaching; a fast shutter solves the whole problem',
            result: 'That ignores the subject’s welfare.',
            feedback:
              'Shutter speed can change how motion is recorded, but it does not remove the disturbance caused by the photographer. Stop advancing and back away.',
          },
          {
            id: 'back-away',
            label:
              'Back away and give the bird enough distance to behave naturally',
            result: 'That fits.',
            feedback:
              'Audubon’s guidance treats a change in behavior as a sign that you are too close. Composition and camera settings come after responsible distance and local rules.',
          },
        ],
      },
      {
        id: 'measurement',
        prompt:
          'You need repeatable measurements from machine-vision images. Which evidence matters most?',
        choices: [
          {
            id: 'vivid-image',
            label: 'A vivid image and a camera marketed for professional use',
            result: 'That is not measurement validation.',
            feedback:
              'Marketing and visual appeal do not demonstrate that a measurement is accurate or repeatable under the required conditions.',
          },
          {
            id: 'calibration',
            label:
              'A documented setup, known references and accuracy and repeatability tests',
            result: 'That fits.',
            feedback:
              'Machine-vision acceptance testing examines the specified system against known references and representative parts. Record the conditions rather than judging only the picture.',
          },
        ],
      },
    ],
    nextTitle: 'Turn one purpose into an actual exercise',
    nextIntro:
      'Use the existing missions to observe, shoot and review. They record only your own progress in this browser; they do not score artistic quality or prove professional competence.',
    practiceLinks: [
      {
        id: 'light',
        path: '/practice/light-direction/',
        label: 'C1 · See light and investigate its direction',
      },
      {
        id: 'subject',
        path: '/practice/subject-background/',
        label: 'C2 · Separate subject and background decisions',
      },
      {
        id: 'story',
        path: '/practice/neighborhood-story/',
        label: 'C3 · Tell a place in three photographs',
      },
      {
        id: 'review',
        path: '/practice/photo-review/',
        label: 'C4 · Select and review against your intention',
      },
    ],
  },
  'zh-cn': {
    title: '先写清拍摄任务',
    intro:
      '题材名称描述了围绕照片的一场讨论，真正有用的任务说明还要继续回答：影像要传达或测量什么、在什么条件下完成、最后交付什么。这样能发现实际限制，却不假装某一种相机类别可以包办整个任务。',
    constraintsTitle: '选择参数或器材之前的六个问题',
    constraintsIntro:
      '从目的读到条件，再做一次小规模测试。这个顺序用于整理思路，不是必须照做的流程。',
    constraints: [
      {
        id: 'purpose',
        title: '目的',
        question: '这张照片或这组影像要完成什么？',
        example:
          '解释一个地方、合作完成人像、展示商品、保存证据，或者支持一次测量。',
      },
      {
        id: 'subject',
        title: '主体与接触条件',
        question: '主体是什么，你可以在不影响它的前提下离多近？',
        example:
          '愿意配合的人、难以预测的街头瞬间和野生动物，对应不同的工作距离与许可条件。',
      },
      {
        id: 'motion',
        title: '运动与时间',
        question: '主体是否运动，你需要单张、组照还是连续影像？',
        example:
          '建筑、跑者、发展中的新闻事件和电影镜头，对瞬间与连续性的要求不同。',
      },
      {
        id: 'conditions',
        title: '光线与现场条件',
        question: '实际有哪些光线、支撑、天气和布置时间？',
        example:
          '夜空拍摄可能需要稳定支撑和曝光试验；科学成像可能需要受控照明与条件记录。',
      },
      {
        id: 'output',
        title: '输出与证据',
        question: '经过筛选、后期和交付后，必须保留什么？',
        example:
          '照片故事需要彼此关联的画面，测量流程需要可追踪的数据，客户任务还可能规定尺寸、格式和用途。',
      },
      {
        id: 'responsibility',
        title: '责任与边界',
        question: '谁的安全、隐私、福祉或许可必须被考虑？',
        example:
          '不要为了完成照片而干扰野生动物、绕过场地规定，或把他人当成随意支配的道具。',
      },
    ],
    fieldsTitle: '把十六类用途名称翻译成任务',
    fieldsIntro:
      '这些是可以交叉的目的，不是互斥的相机类型或画质等级。用任务说明来写自己的拍摄简报，不要从名称推断传感器、镜头或价格。',
    groups: [
      {
        id: 'people-stories',
        title: '人物、故事与传达',
        intro: '瞬间、关系、语境和协作，可能同时出现在这些领域。',
        fields: [
          {
            id: 'documentary',
            name: '纪实摄影',
            task: '为人物、地点、物体或事件建立有语境的记录，同时承认取舍和观察者视角的存在。',
          },
          {
            id: 'street',
            name: '街头摄影',
            task: '观察共享环境中自然发生的瞬间、动作与关系；它可以与纪实摄影重叠。',
          },
          {
            id: 'portrait',
            name: '人像摄影',
            task: '处理表情、姿态、环境和被摄者的参与，而不是把背景虚化当成全部任务。',
          },
          {
            id: 'commercial',
            name: '商业摄影',
            task: '围绕明确的受众、交付物和使用方式，完成客户或项目的传达任务。',
          },
          {
            id: 'fashion',
            name: '时尚摄影',
            task: '通过人物、地点、姿态和有时的整组画面，呈现服装、造型与视觉概念。',
          },
        ],
      },
      {
        id: 'places-motion',
        title: '地点与变化中的主体',
        intro:
          '机位、观察、运动和工作距离连接了这些题材，但每项任务的优先级不同。',
        fields: [
          {
            id: 'landscape',
            name: '风景摄影',
            task: '通过光线、天气、层次、取景和时机解释一个地方；没有哪一种焦距定义这个题材。',
          },
          {
            id: 'architecture',
            name: '建筑摄影',
            task: '结合机位、线条、透视、环境和用途，描述建筑与空间。',
          },
          {
            id: 'wildlife',
            name: '野生动物摄影',
            task: '在负责任的工作距离外观察行为，动物的福祉优先于更近的画面。',
          },
          {
            id: 'sports',
            name: '体育摄影',
            task: '预判动作、维持对焦，并根据现场光线选择快门时间如何表现运动。',
          },
          {
            id: 'aerial',
            name: '航拍',
            task: '为离地相机规划视点、准入、天气和安全；特别的视角不能越过当地规则。',
          },
        ],
      },
      {
        id: 'evidence-measurement',
        title: '证据、科学与自动判断',
        intro:
          '这些任务也能产生美观影像，但视觉吸引力本身不能证明结果有效或测量可靠。',
        fields: [
          {
            id: 'scientific',
            name: '科学成像',
            task: '用受控条件、有用的元数据和可检查或可重复的方法记录现象。',
          },
          {
            id: 'astrophotography',
            name: '天文摄影',
            task: '通过稳定支撑、对焦和曝光试验记录暗淡天体，也常涉及序列拍摄与处理。',
          },
          {
            id: 'microscopy',
            name: '显微成像',
            task: '通过光学系统记录微小结构，同时考虑尺度、照明、焦点和样品制备。',
          },
          {
            id: 'machine-vision',
            name: '机器视觉',
            task: '为自动检测、测量或控制采集图像，再围绕指定任务验证完整系统。',
          },
          {
            id: 'surveillance',
            name: '监控成像',
            task: '围绕明确需求监控空间或事件，合理设置保存方式，并考虑隐私与适用规则。',
          },
        ],
      },
      {
        id: 'moving-images',
        title: '连续影像',
        intro: '单帧曝光决定会进入更长的拍摄、声音与剪辑流程。',
        fields: [
          {
            id: 'cinematography',
            name: '电影摄影',
            task: '跨镜头设计连续影像，同时考虑运动、构图、光线、衔接，以及声音与剪辑流程。',
          },
        ],
      },
    ],
    briefsTitle: '四个任务，四个不同的首要问题',
    briefsIntro:
      '这些示例教的是决策顺序，不是通用相机参数。先做测试，再检查实际发生了什么。',
    conditionLabel: '现场条件',
    startLabel: '第一步',
    limitLabel: '不要假定',
    briefs: [
      {
        id: 'story',
        title: '记录一个正在变化的街区',
        condition:
          '人物、活动和光线随行走不断变化，一张有戏剧性的照片未必能解释这个地方。',
        start:
          '先写一句关于这个地方的话，再寻找环境、主体和细节，最后检查选出的照片怎样共同工作。',
        limit:
          '纪实不等于中立或不费力。取景、筛选、文字说明和拍摄者的在场都会影响记录。',
      },
      {
        id: 'wildlife',
        title: '拍摄远处的野生鸟类',
        condition: '鸟类会运动，可用工作距离有限，而你的靠近可能改变它的行为。',
        start:
          '先在不造成干扰的情况下观察，再判断取景、对焦方式，以及适合运动状态的快门时间。',
        limit:
          '更长的镜头或更快的快门不能让侵扰变得合理。如果鸟类因你改变行为，应后退。',
      },
      {
        id: 'night-sky',
        title: '在夜间记录一个星座',
        condition:
          '光线微弱，相机稳定性很重要，曝光期间还可能记录到天空的视运动。',
        start:
          '支撑好相机、确认焦点并做一张测试曝光，再一次改变一个真正相关的变量并检查结果。',
        limit:
          '没有通用夜空参数。太阳摄影不属于这个示例，必须另查专门的安全指引。',
      },
      {
        id: 'measurement',
        title: '用机器视觉测量零件',
        condition: '图像用于明确的检测或测量判断，而不只是作为视觉展示。',
        start:
          '记录装置，使用已知参照，并在有代表性的条件下测试准确度与重复性。',
        limit:
          '看起来更锐利或更鲜艳的图像，不自动等于有效测量。需要验证完整系统。',
      },
    ],
    practiceTitle: '先选任务，再看标签',
    practiceIntro:
      '展开任一选项即可阅读解释。两个选项都可展开比较，关闭 JavaScript 后同样适用。',
    cases: [
      {
        id: 'shared-camera',
        prompt:
          '你想记录工作日的市场，也想为摊主拍一张人像。是否必须为两件事各选一种相机类别？',
        choices: [
          {
            id: 'separate-categories',
            label: '必须——纪实相机与人像相机互斥',
            result: '这把拍摄用途误当成了硬件类别。',
            feedback:
              '同一台相机可以支持两项任务。语境、时机、协作、取景和输出都可以改变，而相机分类不必改变。',
          },
          {
            id: 'define-briefs',
            label: '不必——写出两份任务说明，用同一台相机测试',
            result: '这个方向合适。',
            feedback:
              '拍故事时观察关系与语境，拍人像时先约定如何呈现，再检查表情与背景。实际测试会暴露真正的器材限制。',
          },
        ],
      },
      {
        id: 'wildlife-distance',
        prompt:
          '你为了更近的照片靠近一只野生鸟类，它的行为因此改变。下一步最该考虑什么？',
        choices: [
          {
            id: 'keep-approaching',
            label: '继续靠近，用更快的快门解决整个问题',
            result: '这忽略了主体的福祉。',
            feedback:
              '快门速度能改变运动记录方式，却不能消除拍摄者造成的干扰。停止靠近并后退。',
          },
          {
            id: 'back-away',
            label: '后退，给鸟类足够的距离自然活动',
            result: '这个方向合适。',
            feedback:
              'Audubon 的指南把行为改变视为距离过近的信号。先保证负责任的距离并遵守当地规则，再考虑构图与参数。',
          },
        ],
      },
      {
        id: 'measurement',
        prompt: '你需要从机器视觉图像得到可重复的测量，哪项证据最重要？',
        choices: [
          {
            id: 'vivid-image',
            label: '鲜艳的图像，以及一台宣传为专业用途的相机',
            result: '这不是测量验证。',
            feedback:
              '市场宣传和视觉吸引力不能证明测量在规定条件下准确或可重复。',
          },
          {
            id: 'calibration',
            label: '记录装置，使用已知参照并测试准确度与重复性',
            result: '这个方向合适。',
            feedback:
              '机器视觉验收要用已知参照和有代表性的零件检查指定系统。记录条件，而不是只判断照片是否好看。',
          },
        ],
      },
    ],
    nextTitle: '把一个目的变成实际练习',
    nextIntro:
      '沿用现有任务进行观察、实拍和复盘。它们只记录当前浏览器中由你标记的进度，不进行审美评分，也不证明专业能力。',
    practiceLinks: [
      {
        id: 'light',
        path: '/practice/light-direction/',
        label: 'C1 · 看懂光线并判断方向',
      },
      {
        id: 'subject',
        path: '/practice/subject-background/',
        label: 'C2 · 分开处理主体与背景',
      },
      {
        id: 'story',
        path: '/practice/neighborhood-story/',
        label: 'C3 · 用三张照片讲一个地方',
      },
      {
        id: 'review',
        path: '/practice/photo-review/',
        label: 'C4 · 按拍摄意图筛选与复盘',
      },
    ],
  },
};
