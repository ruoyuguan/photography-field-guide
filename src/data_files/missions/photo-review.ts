import type { PracticeMission } from '../practice.ts';

export const photoReviewMission: PracticeMission = {
  id: 'photo-review',
  number: 4,
  version: 1,
  visual: 'review',
  nextId: 'backup-and-export',
  articlePath: '/learn/field-practice/photo-review/',
  copy: {
    en: {
      metaTitle: 'Select photos, review the shoot, and plan a reshoot',
      metaDescription:
        'Compare a six-frame concept sheet, select your own photos locally, separate technical evidence from editorial choices, and plan one change for the next shoot.',
      title: 'Select, review, reshoot',
      lessonTitle: 'Photo Selection and Review',
      intro:
        'Two comparison shots or three photos from a story are enough. Which would you keep together, and what would you try next time?',
      duration: 'About 20 minutes',
      goal: 'Compare what your photos show and whether the details you need are clear. Keep the originals and choose one change to test next time.',
      equipment: [
        'Photos from the same shoot. If you took many, try a batch of 9–24.',
        'Any local camera, phone, or computer viewer that can show photographs side by side or in a consistent sequence',
        'An optional notebook for reasons and one next action; written notes stay outside this website',
      ],
      prerequisites:
        'No earlier mission is required. Basic exposure and focus vocabulary helps, but you do not need Lightroom, a particular camera, or a finished photo story.',
      prediction: {
        title: 'Before you choose the candidates',
        question:
          'You are selecting photographs for a stated purpose, not judging artistic worth. Which review process is the most defensible?',
        choices: [
          {
            id: 'sharpest-always-wins',
            label:
              'Always choose the sharpest frame, even when it repeats information or misses the intended moment.',
            explanation:
              'This choice gives sharpness the whole decision. A detail-critical use may require precise focus, while another purpose may use intentional motion blur. When a sharp frame repeats information or misses the intended moment, sharpness alone does not show that it serves this selection.',
          },
          {
            id: 'delete-unselected',
            label:
              'Delete every unselected frame during the first pass so that no comparison evidence remains.',
            explanation:
              'This choice treats a first-pass selection as final. An unselected frame can still reveal a timing, focus, or framing difference that helps explain the choice or plan a reshoot. Keep the originals in this exercise and use reversible candidate marks while the comparison is still developing.',
          },
          {
            id: 'purpose-and-evidence',
            label:
              'Compare how each frame serves the intention, check whether focus, motion, and exposure interfere with that use, and keep candidates reversible while deciding.',
            explanation:
              'For a stated use, compare each frame’s contribution and inspect the technical evidence that use requires. Focus, motion, and exposure matter when they support or obstruct it. Reversible marks let you revisit the candidates; this process supports a reasoned selection without ranking artistic worth.',
          },
        ],
        correctChoiceId: 'purpose-and-evidence',
        hint: 'Separate two questions: “Does this frame serve my purpose?” and “Can I see what this use requires?” Then ask whether your choice can be revisited.',
        correct:
          'Editorial fit and technical evidence answer different questions. A reversible candidate marker lets you compare both without prematurely destroying useful evidence.',
        incorrect:
          'Sharpness alone cannot decide what a photograph contributes, and immediate deletion removes evidence that could help the next shoot. Use purpose, technical inspection, and a reversible selection.',
        explanation:
          'A useful review checks both what a photograph means for the current purpose and whether its technical rendering supports that use. A soft frame may fail a detail-critical purpose, while intentional motion blur may be exactly what another photograph needs; neither rule works without context. Conversely, a technically clean frame can still be redundant. Marking candidates, rejects, or an album is different from erasing files. Keep the originals during this exercise so that an unselected frame can still reveal what to change next time.',
      },
      observation: {
        heading: '2 · Select and review your own photographs',
        title: 'Group first, compare second, then choose one next change',
        intro:
          'Use your own local viewer. The six concept frames demonstrate comparison groups, not automatic picks. Do not upload or delete photographs for this mission.',
        modelTitle: 'What changes between the two frames in each pair?',
        modelNote:
          'Original concept illustrations, not sample photographs or real EXIF. Similar frames are grouped to make differences easier to inspect; none is an objectively winning image.',
        steps: [
          {
            id: 'group-similar-frames',
            title: 'Start with a pair or a story',
            detail:
              'Put two shots of the same subject side by side or swipe between them. For a story, name what each photo adds. Group similar frames if you have extras. Keep every original and mark candidates with a flag or a note.',
          },
          {
            id: 'compare-purpose-and-technique',
            title: 'Which details matter in this photo?',
            detail:
              'Compare each group at the same size. What does each photo add? Zoom in only to check focus, motion and important highlights. If a detail is soft, decide whether you needed it sharp. Keep a shortlist. For a three-frame story, pick at most one photo per role. You can leave a role open.',
            followUp: {
              anchor: 'review-sharpness',
              path: '/learn/exposure/shutter-speed/#blur-check',
              label: 'Why is my photo blurry? Check one frame',
            },
          },
          {
            id: 'plan-next-experiment',
            title: 'Choose one change to test',
            detail:
              'For a story, try a different order. For a pair, name one visible difference or say what stayed the same. Pick one change for next time. For example, on auto, hold the framing steady and move the lamp farther to the side. Compare shadow direction even if the camera changes brightness.',
          },
        ],
        checklist: [
          'What would be missing if you left one frame out? You can keep both sides of a comparison.',
          'Which observed issue is technical, which is an editorial choice, and does either prevent the intended use?',
          'What single condition will you change next time, and what visible result will you compare?',
        ],
      },
      reflection: {
        title: 'What did the comparison tell you?',
        intro:
          'Select only statements you can support with your own photographs. There is no automatic aesthetic judgment or requirement to keep a particular number.',
        checks: [
          {
            id: 'explain-selection',
            label:
              'I can explain what each photo adds or repeats and why I made my selection.',
          },
          {
            id: 'review-technical-purpose',
            label:
              'I checked whether focus, motion or brightness gets in the way of what I want to show.',
          },
          {
            id: 'choose-next-change',
            label:
              'I chose one concrete condition to change on the next shoot and one visible result to compare.',
          },
        ],
        note: 'A selection is a decision for this purpose, not a permanent verdict. Keep the originals during this exercise; backup, deletion, and card formatting require a separate, verified workflow.',
      },
    },
    'zh-cn': {
      metaTitle: '筛选照片、复盘拍摄并计划下一次实践',
      metaDescription:
        '比较六格概念接触表，在本地筛选自己的照片，区分技术证据与编辑选择，再为下一次拍摄确定一项改动。',
      title: '筛选、复盘、再拍',
      lessonTitle: '照片筛选与复盘',
      intro:
        '两张用来对照的照片或三张组照就够了。哪几张值得放在一起看？下次想试试什么？',
      duration: '约 20 分钟',
      goal: '比较每张照片拍到了什么、需要看清的地方是否清楚。保留原片，选一项改动留到下次试。',
      equipment: [
        '同一次拍摄的照片。拍得多，可以先选其中的 9–24 张来比较。',
        '任意能并排或按一致顺序显示照片的本地相机、手机或电脑查看器',
        '可选的纸质或本地笔记，用来记录理由和下一步；文字不会写入本网站',
      ],
      prerequisites:
        '不需要先完成其他任务。了解基本曝光与对焦词汇会有帮助，但不需要 Lightroom、特定相机或已经完成的组照。',
      prediction: {
        title: '选择候选照片之前',
        question:
          '你正在为一个明确用途筛选照片，而不是评判艺术价值。哪种复盘过程更有依据？',
        choices: [
          {
            id: 'sharpest-always-wins',
            label: '永远选择最锐利的一张，即使它重复信息或错过了想表达的瞬间。',
            explanation:
              '这个选项把全部决定交给了锐利程度。细节要求高的用途可能需要精确对焦，另一种表达却可能采用有意运动模糊。如果锐利画面只是重复信息或错过预期瞬间，锐利本身不能证明它适合本次筛选。',
          },
          {
            id: 'delete-unselected',
            label: '第一轮就删除全部未选照片，不留下任何可供比较的证据。',
            explanation:
              '这个选项把第一轮筛选当成了最终决定。未选画面仍可能揭示时机、对焦或取景差别，帮助解释选择或计划重拍。本练习保留原片，在比较尚未完成时使用可撤销的候选标记。',
          },
          {
            id: 'purpose-and-evidence',
            label:
              '比较每张图如何服务拍摄意图，检查对焦、运动与曝光是否妨碍这一用途，并在决定期间保留可撤销的候选标记。',
            explanation:
              '用途明确后，比较每张图的贡献，并检查这一用途需要的技术证据。对焦、运动与曝光要看它们如何支持或妨碍表达。可撤销的标记让候选仍可重审；这套过程帮助筛选有理有据，不对艺术价值排名。',
          },
        ],
        correctChoiceId: 'purpose-and-evidence',
        hint: '分开两个问题：“这张是否符合我的用途？”“我能否看清这种用途需要的内容？”再想一想你的选择能否重新修改。',
        correct:
          '照片对本次用途的贡献与技术证据回答的是不同问题。可撤销的候选标记让你同时比较两者，又不提前毁掉有用的证据。',
        incorrect:
          '锐利程度不能独自决定照片的贡献，立即删除又会失去帮助下一次拍摄的证据。应结合用途、技术检查与可撤销的筛选。',
        explanation:
          '有用的复盘既检查照片对当前用途表达了什么，也检查技术呈现是否支持这种用途。一张脱焦照片可能不适合需要细节的任务，有意运动模糊却可能正是另一张照片所需；脱离语境，任何一条规则都不成立。反过来，技术干净的照片也可能只是重复。候选、排除或相册标记不等于抹除文件。本练习保留原片，让未选照片仍能提示下一次要改变什么。',
      },
      observation: {
        heading: '2 · 筛选并复盘自己的照片',
        title: '先分组，再比较，最后只选一项改动',
        intro:
          '使用自己的本地查看器。六格概念图演示比较分组，不是自动入选结果。本任务不要求上传或删除照片。',
        modelTitle: '每一组的两张照片有什么不同？',
        modelNote:
          '原创概念插图，不是实拍样片或真实 EXIF。把近似画面分组，是为了更容易检查差别；没有哪张是客观获胜的照片。',
        steps: [
          {
            id: 'group-similar-frames',
            title: '从一对照片或一组故事开始',
            detail:
              '把同一个主体的两张照片并排放，或来回滑动查看。看组照时，说说每张多讲了什么。还有相似的照片，再把它们放在一起。保留所有原片，用旗标或笔记标出候选。',
          },
          {
            id: 'compare-purpose-and-technique',
            title: '这张照片里哪些细节很重要？',
            detail:
              '按相同大小比较同组照片。每张多讲了什么？需要时再放大检查焦点、运动和重要的亮部。有细节发糊，先问自己这里需不需要清楚。留下几张候选。做三张组照时，每个用途最多选一张，缺一张也可以。',
            followUp: {
              anchor: 'review-sharpness',
              path: '/learn/exposure/shutter-speed/#blur-check',
              label: '照片为什么拍糊了？用一张照片排查',
            },
          },
          {
            id: 'plan-next-experiment',
            title: '选一件下次要试的事',
            detail:
              '组照可以试着换个顺序。两张对照可以指出一处差别，或说说什么没变。选一项下次要试的改动。例如用自动模式试灯位时，固定机位，把灯再往侧面移一点。即使相机自动调了亮度，也可以比较投影方向。',
          },
        ],
        checklist: [
          '少了其中一张，会看不出什么？用来对照的两张可以都留。',
          '哪个问题属于技术表现，哪个属于编辑选择？它们是否真的妨碍本次用途？',
          '下一次只改变哪个条件？准备比较哪一个可见结果？',
        ],
      },
      reflection: {
        title: '对照之后，你发现了什么？',
        intro:
          '只勾选能用自己的照片支持的陈述。没有自动审美判断，也不要求保留固定数量。',
        checks: [
          {
            id: 'explain-selection',
            label: '我能说出每张照片增加或重复了什么，也能解释自己的取舍。',
          },
          {
            id: 'review-technical-purpose',
            label: '我检查了对焦、运动或明暗是否妨碍别人看清我想展示的内容。',
          },
          {
            id: 'choose-next-change',
            label:
              '我确定了下一次拍摄要改变的一个具体条件，以及要比较的一个可见结果。',
          },
        ],
        note: '筛选只是针对本次用途的决定，不是永久判决。本练习保留原片；备份、删除与存储卡格式化需要另一套经过核实的独立流程。',
      },
    },
  },
};
