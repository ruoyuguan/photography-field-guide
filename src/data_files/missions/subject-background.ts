import type { PracticeMission } from '../practice.ts';

export const subjectBackgroundMission: PracticeMission = {
  id: 'subject-background',
  number: 2,
  version: 1,
  visual: 'framing',
  articlePath: '/learn/composition/subject-and-background/',
  nextId: 'neighborhood-story',
  copy: {
    en: {
      metaTitle: 'Frame cleanup: subject and background',
      metaDescription:
        'Predict what a small step will change. Make two photos, then check the edges, overlaps and background details.',
      title: 'Frame cleanup',
      lessonTitle: 'Subject and Background',
      intro:
        'Change your viewpoint, inspect the edges, and decide what deserves to remain in the frame.',
      duration: 'About 20 minutes',
      goal: 'Take two photos without zooming. Keep the subject about the same size. Find one overlap that changed or stayed put. Which part of the background would you keep?',
      equipment: [
        'A camera or phone set to one lens and zoom setting',
        'A stationary subject with a visible background, in a safe place where you can take a small sideways step',
        'One background distraction to compare and one contextual element you may want to keep',
      ],
      prerequisites:
        'Auto mode works. Use the same lens for both shots and turn off simulated background blur so you can see the edges.',
      prediction: {
        title: 'Before you change your viewpoint',
        question:
          'Keep the subject and focal length fixed. Take a small, safe step sideways, aim back at the subject, and reframe to approximately the same subject size. Which result is the best prediction?',
        choices: [
          {
            id: 'better-by-rule',
            label:
              'The second photograph must be better because the subject will automatically follow the rule of thirds.',
            explanation:
              'This choice turns a viewpoint change into an automatic quality judgment. Stepping sideways can change an overlap, but it does not place the subject on a thirds line for you. Even deliberate thirds placement is an option to assess against your intention, rather than evidence that the second frame is better.',
          },
          {
            id: 'automatic-blur',
            label:
              'The aperture must open and the background must become blurred, even though no lens setting changed.',
            explanation:
              'This choice treats camera movement as an aperture adjustment. The exercise keeps lens and exposure settings unchanged, so a sideways step does not open the aperture. Small distance changes may affect blur, but they do not guarantee it; the prediction to test here is relative alignment.',
          },
          {
            id: 'relative-alignment',
            label:
              'The subject and background can shift into a different relative alignment, allowing an overlapping distraction to separate.',
            explanation:
              'With a stationary subject and unchanged focal length, a sideways camera move followed by reframing can change near–far alignment. Separation depends on the movement and scene distances. Check the overlap, edges, and useful context afterward; separation alone does not decide which photograph serves your intention.',
          },
        ],
        correctChoiceId: 'relative-alignment',
        hint: 'Imagine lines from two different camera positions through the nearby subject toward a distant pole. Where does that pole appear relative to the subject?',
        correct:
          'A position change followed by reframing changes near–far alignment. That can separate a background element from the subject without changing the lens.',
        incorrect:
          'A sideways move does not automatically improve a photograph, impose a composition rule, or change aperture. Look for the change in relative alignment.',
        explanation:
          'When you move the camera and aim back at a nearby subject, near and far elements project into a different relative alignment. This parallax can move an overlapping pole or bright shape away from the subject. The exact amount depends on camera movement and scene distances, and a small handheld reframe only keeps subject size approximately consistent. The second frame is another compositional possibility, not an automatic aesthetic improvement.',
      },
      observation: {
        title: 'Compare the concept, then make your own pair',
        intro:
          'Both diagram frames are always visible. Compare alignment, edges, and retained context before going out to shoot.',
        modelTitle: 'Compare two framing possibilities',
        modelNote:
          'Concept illustration only: one stationary subject, unchanged focal length, approximately consistent subject size, and a small sideways camera move. It is not an exact perspective simulation or a quality judgment.',
        steps: [
          {
            id: 'compare-frames',
            title: 'Compare the two concept frames',
            detail:
              'Name the overlapping background element, the partial edge detail, and the contextual tree. Explain which changed and which was deliberately retained.',
          },
          {
            id: 'make-initial-photo',
            title: 'Make the initial photograph',
            detail:
              'Focus on a stationary subject. Scan all four edges for a distraction and look for a detail that helps show the place. If possible, fix aperture, shutter speed and ISO. Take the first photo.',
          },
          {
            id: 'make-shifted-photo',
            title: 'Shift safely and make the second photograph',
            detail:
              'Check that you have room. Take a small step sideways and aim back at the subject. Keep its size about the same without zooming. Focus on the same point on the subject and take another photo.',
            autoTip:
              'Compare where the outlines overlap, even if the brightness changed. If your phone switched lenses or the subject grew much larger, step back and repeat the pair with one lens.',
          },
        ],
        checklist: [
          'Did the subject and background become more separated, or did a different overlap appear?',
          'What did you remove or retain at the edges, and why?',
          'What do foreground, background, and negative space contribute? Did subject size, light, or another condition also change?',
        ],
      },
      reflection: {
        title: 'What would you keep?',
        intro:
          'There is no ideal rule-of-thirds placement or background-blur target. Choose only observations you can support in your own pair.',
        checks: [
          {
            id: 'edge-and-space-review',
            label:
              'I checked all four edges and can describe how a layer or the surrounding space affects the subject.',
          },
          {
            id: 'distraction-review',
            label:
              'I can identify a distraction I removed or separated, or explain why the change did not help.',
          },
          {
            id: 'context-review',
            label:
              'I can explain why I kept a particular element, or why I deliberately chose a frame without that context.',
          },
        ],
        note: 'If the second frame introduced a new distraction, keep both and try another safe viewpoint. That is useful evidence, not a failed photograph.',
      },
    },
    'zh-cn': {
      metaTitle: '整理画面：主体与背景',
      metaDescription:
        '向旁边移一步，背景会怎样变？先猜一猜，再拍两张，对照边缘和重叠，决定想留下什么。',
      title: '整理画面',
      lessonTitle: '主体与背景',
      intro: '改变视点、检查边缘，再决定哪些元素值得留在画面中。',
      duration: '约 20 分钟',
      goal: '不变焦，让主体大小大致相同。拍两张，看看重叠的东西有没有错开。背景里有什么值得留下？',
      equipment: [
        '相机或手机，选定一支镜头和一个变焦倍率',
        '一个带可见背景的静止主体，以及可以安全小幅侧移的拍摄位置',
        '一个用于对照的背景干扰，以及一个可能希望保留的环境元素',
      ],
      prerequisites:
        '可以用自动模式。两张都用同一支镜头，先关掉模拟背景虚化，方便比较轮廓。',
      prediction: {
        title: '改变视点之前',
        question:
          '固定主体和焦距。安全地小幅侧移，重新对准主体，并让主体在画面中的大小近似一致。哪个预测最合理？',
        choices: [
          {
            id: 'better-by-rule',
            label: '第二张照片一定更好，因为主体会自动符合三分法。',
            explanation:
              '这个选项把视点变化变成了自动的质量判断。侧移可能改变重叠，却不会替你把主体放到三分线上。即使主动采用三分法，也要根据表达意图判断，不能据此证明第二张更好。',
          },
          {
            id: 'automatic-blur',
            label: '即使没有调整镜头设置，光圈也一定会开大，背景一定会变模糊。',
            explanation:
              '这个选项把相机移动当成了光圈调整。本练习保持镜头与曝光设置不变，侧移不会让光圈开大。微小距离变化可能影响虚化，却不保证背景变模糊；这里要验证的是相对对齐关系。',
          },
          {
            id: 'relative-alignment',
            label: '主体与背景的相对对齐关系可以改变，从而分离原本重叠的干扰。',
            explanation:
              '主体静止、焦距不变时，相机侧移再重新构图，可以改变远近元素的相对对齐关系。能否分离重叠取决于移动量与场景距离。随后要检查重叠、边缘和有用环境；仅仅分离，并不能决定哪张更符合表达意图。',
          },
        ],
        correctChoiceId: 'relative-alignment',
        hint: '想象从两个不同相机位置出发，穿过近处主体、延伸到远处竖杆的直线。竖杆会出现在主体旁边的什么位置？',
        correct:
          '改变机位再重新构图，会改变远近元素的相对对齐关系。不换镜头，也可能让背景元素与主体分离。',
        incorrect:
          '侧移不会自动让照片更好，不会强制套用构图规则，也不会改变光圈。应观察相对对齐关系的变化。',
        explanation:
          '移动相机并重新对准近处主体时，近处与远处元素会形成不同的相对对齐关系。这种视差可以让重叠的竖杆或亮斑从主体旁边移开。具体变化取决于机位移动量与场景距离；手持小幅重新构图只能让主体大小近似一致。第二个画面是另一种构图可能，不自动代表审美上的进步。',
      },
      observation: {
        title: '先比较概念图，再拍自己的对照组',
        intro:
          '两幅图会始终同时保留。实拍之前，先比较对齐关系、边缘和保留的环境。',
        modelTitle: '比较两种构图可能',
        modelNote:
          '仅为概念插图：同一静止主体、焦距不变、主体大小近似一致，相机小幅侧移。不是精确透视模拟，也不是质量评价。',
        steps: [
          {
            id: 'compare-frames',
            title: '比较两幅概念图',
            detail:
              '说出与主体重叠的背景、边缘局部细节和环境小树。解释哪些发生了变化，哪些被有意保留。',
          },
          {
            id: 'make-initial-photo',
            title: '拍摄初始画面',
            detail:
              '对准静止的主体合焦，沿四边找一个干扰，再找一处能交代地点的细节。如能手动设置，固定光圈、快门和 ISO。拍第一张。',
          },
          {
            id: 'make-shifted-photo',
            title: '安全侧移，拍摄第二张',
            detail:
              '先看脚下，确认可以安全移动。向旁边挪一小步，不变焦，重新对准主体，让它看起来差不多大。对焦在同一处，拍第二张。',
            autoTip:
              '即使亮度变了，仍可以比较轮廓在哪里重叠。如果手机自动换了镜头，或主体明显变大，退远一点，用同一支镜头重拍两张。',
          },
        ],
        checklist: [
          '主体与背景是否更分离了，还是出现了新的重叠？',
          '你在边缘移除或保留了什么？为什么？',
          '前景、背景与留白分别贡献了什么？主体大小、光线或其他条件是否也变了？',
        ],
      },
      reflection: {
        title: '你想留下什么？',
        intro:
          '这里没有理想的三分法位置或背景虚化目标。只勾选能在自己的两张照片中找到依据的观察。',
        checks: [
          {
            id: 'edge-and-space-review',
            label: '我检查了四条边，并能说明某个层次或周围留白如何影响主体。',
          },
          {
            id: 'distraction-review',
            label:
              '我能指出移除或分离的一个干扰，或者解释为什么这次变化没有帮助。',
          },
          {
            id: 'context-review',
            label:
              '我能说明为何保留某个元素，或者为何有意选择不含这个环境信息的画面。',
          },
        ],
        note: '如果第二个画面出现新干扰，保留两张照片，再尝试另一个安全机位。这也是有用证据，不代表照片失败。',
      },
    },
  },
};
