import type { PracticeMission } from '../practice.ts';

export const neighborhoodStoryMission: PracticeMission = {
  id: 'neighborhood-story',
  number: 3,
  version: 1,
  visual: 'story',
  articlePath: '/learn/field-practice/neighborhood-story/',
  nextId: 'photo-review',
  copy: {
    en: {
      metaTitle: 'One city walk: three photos of a place',
      metaDescription:
        'Plan three complementary photographs, compare an original three-frame concept, make your own sequence, and review what each image contributes.',
      title: 'Three photos, one place',
      lessonTitle: 'A City Walk',
      intro:
        'Give three photographs different jobs so that together they reveal more than three near-identical views.',
      duration: 'About 30 minutes',
      goal: 'During one short walk, make an environment photograph, a subject photograph, and a detail photograph. Explain what each contributes, then choose an order that fits your intention.',
      equipment: [
        'Any camera or phone; one familiar lens or focal-length range is enough',
        'A safe, accessible place such as a quiet street, market exterior, park, or an indoor room',
        'A small notebook or mental note for one sentence about what makes the place distinctive',
      ],
      prerequisites:
        'Auto mode works. Try all three with one lens. For the detail, move closer only if it is safe and the camera can still focus. You can tell the story without photographing strangers.',
      prediction: {
        title: 'Before you begin the walk',
        question:
          'You want three photographs to explain a small neighborhood cafe. Which plan is most likely to add useful information across the set?',
        choices: [
          {
            id: 'three-identical-frames',
            label:
              'Three nearly identical frames of the same facade must explain more because there are more files.',
            explanation:
              'This choice counts files rather than new information. Repeated views can serve a deliberate comparison, such as a change over time, but three nearly identical facade frames may leave the same questions about this cafe unanswered. Ask what the second and third photographs add for the stated goal.',
          },
          {
            id: 'complementary-information',
            label:
              'One frame establishes the setting, one shows a particular subject or activity within it, and one reveals a relevant small detail.',
            explanation:
              'For the stated goal of explaining this cafe, setting, a particular subject or activity, and a relevant detail can answer different questions. They still need a shared idea to connect them. This makes the plan useful for this information goal; it does not prescribe the most artistic images or their only valid order.',
          },
          {
            id: 'required-lens-sequence',
            label:
              'The only correct method is to use a wide, normal, and macro lens in that fixed order.',
            explanation:
              'This choice makes equipment and order stand in for information roles. Different lenses can change framing, but their names do not establish what a viewer learns. One familiar lens can serve these roles where access and focusing distance allow; choose the sequence for your idea.',
          },
        ],
        correctChoiceId: 'complementary-information',
        hint: 'Ask what a viewer could learn from the second and third frames that was not already clear in the first.',
        correct:
          'Complementary roles can add setting, a focal point, and evidence that a wider view might miss. The photographs still need a shared idea to connect them.',
        incorrect:
          'More files do not guarantee more information, and equipment names do not create a story. Compare what each planned frame would contribute.',
        explanation:
          'Environment, subject, and detail are useful information roles rather than mandatory lens settings. A setting can orient the viewer, a particular subject can show what happens or belongs there, and a detail can supply evidence or texture. Three complementary frames are not automatically aesthetically better, but they have more potential to communicate different aspects of one place than three near-duplicates. Their order remains an editorial choice.',
      },
      observation: {
        heading: '2 · Make and review three photos',
        title: 'Give each photo a job',
        intro:
          'Start with one sentence about your place. Take the three photos in any order. The steps use a reading corner as an example.',
        modelTitle: 'Three connected views of one cafe corner',
        modelNote:
          'Original concept illustration, not sample photography or an exact perspective simulation. Repeated amber color and the bicycle/bell details connect the frames; these are possible roles, not the only correct template.',
        steps: [
          {
            id: 'make-environment-photo',
            title: 'Where are we?',
            detail:
              'Finish “This place feels … because …” Include enough surroundings to locate it. For a reading corner, show how a chair sits by a window. Check the frame edges before shooting.',
            autoTip:
              'Choose a still scene in steady light. Steady the camera and pause before each shot. Without shutter or focus controls, check the saved photo to see if the clue you need is clear.',
          },
          {
            id: 'make-subject-photo',
            title: 'What happens here?',
            detail:
              'Show the object or activity that matters. In the reading corner, frame an open book on the chair. If movement hides the clue, wait for a pause or choose a still trace of the activity and retake this frame.',
          },
          {
            id: 'make-detail-photo',
            title: 'What did the wider view miss?',
            detail:
              'Try a dog-eared page. Only move closer where safe and permitted. If the crease looks soft, back up, let the camera refocus and try again. If two photos say the same thing, replace just one. Compare two orders for the set.',
          },
        ],
        checklist: [
          'What new information does each photograph supply? Which two are most similar, and could one be replaced?',
          'What visual or conceptual clue connects the three frames without forcing them to look identical?',
          'Try at least two sequences. What changes when the detail opens the set instead of closing it?',
        ],
      },
      reflection: {
        title: 'Review the information and your intention',
        intro:
          'There is no aesthetic score or universally correct sequence. Select only the observations you can support with your own three photographs.',
        checks: [
          {
            id: 'distinct-roles',
            label:
              'I can explain a distinct contribution from each frame, or identify a repeated frame I want to replace.',
          },
          {
            id: 'intentional-sequence',
            label:
              'I compared at least two orders and can explain why my chosen sequence fits the idea, without calling it the only correct order.',
          },
          {
            id: 'technical-review',
            label:
              'I checked whether motion, sharpness, brightness or color hid a clue. I can name a frame to retry or explain why the set works.',
          },
        ],
        note: 'Keep a near-duplicate or an unclear frame while reviewing. It can show you what to change on the next walk; do not delete useful evidence just to make the set look finished.',
      },
    },
    'zh-cn': {
      metaTitle: '一次城市散步：用三张照片讲一个地方',
      metaDescription:
        '规划三张信息互补的照片，比较原创三格概念图，完成自己的实拍序列，再复盘每张图贡献了什么。',
      title: '三张照片，一个地方',
      lessonTitle: '一次城市散步',
      intro: '让三张照片承担不同任务，比三张近乎重复的视角提供更多信息。',
      duration: '约 30 分钟',
      goal: '在一次短散步中，分别拍下环境、主体与细节照片。说明每张图的贡献，再选择符合自己表达意图的排列顺序。',
      equipment: [
        '任意相机或手机；一支熟悉的镜头或一个常用焦段范围就足够',
        '安全、允许拍摄的地点，例如安静街道、市场外部、公园或室内房间',
        '用笔记或心里记下的一句话：这个地方为什么值得被看见',
      ],
      prerequisites:
        '可以用自动模式，一支镜头就够。拍细节时，先看能否安全靠近，再检查是否对得上焦。不拍陌生人也可以讲清楚这个地方。',
      prediction: {
        title: '开始散步之前',
        question:
          '你想用三张照片说明一家社区小店的特点。哪个计划最有可能让整组照片提供更有用的信息？',
        choices: [
          {
            id: 'three-identical-frames',
            label:
              '同一张门面拍三份近乎重复的照片，文件更多，说明的信息就一定更多。',
            explanation:
              '这个选项把文件数量当成了新增信息。重复视角可以用于有意的比较，例如记录时间变化；但三张近乎相同的门面照，可能仍让观者对小店的同一些问题得不到回答。应问第二张与第三张为本题目标补充了什么。',
          },
          {
            id: 'complementary-information',
            label:
              '一张交代环境，一张呈现其中的具体对象或活动，一张揭示与主题有关的小细节。',
            explanation:
              '针对说明这家小店的目标，环境、具体对象或活动、相关细节可以回答不同问题。三张仍需要一个共同想法来连接。这个计划对本题的信息目标有帮助，但不规定哪种照片最有艺术性，也不规定唯一有效的排序。',
          },
          {
            id: 'required-lens-sequence',
            label: '唯一正确的方法是按固定顺序使用广角、中焦和微距镜头。',
            explanation:
              '这个选项用器材和顺序代替了信息角色。不同镜头能改变取景，名称本身却不说明观者学到了什么。在拍摄位置和最近对焦距离允许时，一支熟悉的镜头也能承担这些角色；排序应服务自己的想法。',
          },
        ],
        correctChoiceId: 'complementary-information',
        hint: '想一想：第二张与第三张能让观者知道哪些第一张尚未说清楚的信息？',
        correct:
          '互补的信息角色可以补充环境、视觉重点，以及大画面容易遗漏的证据。三张照片仍需要一个共同想法来连接。',
        incorrect:
          '文件数量不保证信息更多，器材名称也不会自动生成故事。应比较每个计划中的画面能贡献什么。',
        explanation:
          '环境、主体与细节是有用的信息角色，不是强制的镜头设置。环境帮助观者定位，具体主体展示这里有什么或正在发生什么，细节补充证据或质感。三张互补的照片不自动代表审美上更好，但与三张近乎重复的照片相比，它们更有可能表达一个地方的不同方面。排列顺序仍是编辑选择。',
      },
      observation: {
        heading: '2 · 实拍并复盘三张照片',
        title: '让每张照片说一件事',
        intro:
          '先想一句话描述这个地方，再按方便的顺序拍三张。步骤里的读书角只是一个例子。',
        modelTitle: '同一个小店街角的三种视角',
        modelNote:
          '原创概念插图，不是实拍样片或精确透视模拟。重复出现的琥珀色与自行车、车铃线索连接三格；这些只是可能的信息角色，不是唯一正确模板。',
        steps: [
          {
            id: 'make-environment-photo',
            title: '这是哪里？',
            detail:
              '先想一句“这里给我……的感觉，因为……”。拍进足以交代地点的环境。例如拍读书角，先让人看清椅子和窗户的位置。拍前检查四条边。',
            autoTip:
              '选光线稳定的静物场景。每张都先把相机拿稳，稍等再拍。不能调快门或选对焦点也没关系，回看拍好的照片，看看要交代的线索是否清楚。',
          },
          {
            id: 'make-subject-photo',
            title: '这里发生了什么？',
            detail:
              '拍下重要的物件或活动。例如把椅子上摊开的书作为主体。若运动让线索看不清，等动作停下来，或改拍活动留下的静物，只重拍这一张。',
          },
          {
            id: 'make-detail-photo',
            title: '远看漏掉了什么？',
            detail:
              '试试书页的折角。只在安全且允许时靠近。如果折痕发糊，退开一点，等相机重新对焦再拍。若两张照片说的是同一件事，只替换其中一张，再给整组照片试两种顺序。',
          },
        ],
        checklist: [
          '每张照片新增了什么信息？哪两张最接近，能否替换其中一张？',
          '什么视觉或概念线索把三张照片连接起来，又不要求它们看起来完全一样？',
          '至少尝试两种排序。让细节先出现、而不是最后出现，会改变什么？',
        ],
      },
      reflection: {
        title: '复盘信息与表达意图',
        intro:
          '这里没有审美评分，也没有普遍正确的顺序。只勾选能在自己的三张照片里找到依据的观察。',
        checks: [
          {
            id: 'distinct-roles',
            label: '我能说明每张图的不同贡献，或指出一张希望替换的重复画面。',
          },
          {
            id: 'intentional-sequence',
            label:
              '我比较过至少两种顺序，能解释所选顺序为何符合主题，同时不把它称为唯一正确顺序。',
          },
          {
            id: 'technical-review',
            label:
              '我检查了运动、清晰度、明暗或颜色有没有掩盖线索。我能指出要重拍哪一张，或说出这组三张为什么合用。',
          },
        ],
        note: '复盘时先保留近似重复或意思不清的画面。它能提示下一次散步要改变什么；不要只为了让整组看起来完成就删掉有用的证据。',
      },
    },
  },
};
