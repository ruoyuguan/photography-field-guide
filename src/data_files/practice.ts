import { backupAndExportMission } from './missions/backup-and-export.ts';
import { neighborhoodStoryMission } from './missions/neighborhood-story.ts';
import { photoReviewMission } from './missions/photo-review.ts';
import { subjectBackgroundMission } from './missions/subject-background.ts';

export type PracticeLocale = 'en' | 'zh-cn';

export interface PracticeMission {
  id: string;
  number: number;
  version: number;
  visual: 'direction' | 'framing' | 'story' | 'review' | 'backup';
  articlePath: string;
  nextId?: string;
  copy: Record<
    PracticeLocale,
    {
      metaTitle: string;
      metaDescription: string;
      title: string;
      lessonTitle: string;
      intro: string;
      duration: string;
      goal: string;
      equipment: string[];
      prerequisites: string;
      prediction: {
        title: string;
        question: string;
        choices: { id: string; label: string; explanation?: string }[];
        correctChoiceId: string;
        hint: string;
        correct: string;
        incorrect: string;
        explanation: string;
      };
      observation: {
        heading?: string;
        title: string;
        intro: string;
        modelTitle: string;
        modelNote: string;
        steps: {
          id: string;
          title: string;
          detail: string;
          autoTip?: string;
          followUp?: { anchor: string; path: string; label: string };
        }[];
        checklist: string[];
      };
      reflection: {
        title: string;
        intro: string;
        checks: { id: string; label: string }[];
        note: string;
      };
    }
  >;
}

export const practiceCopy = {
  en: {
    metaTitle: 'Photography practice missions',
    metaDescription:
      'Short bilingual photography missions with predictions, visual models, field observation, and private self-review.',
    eyebrow: 'Learn by doing',
    title: 'Photography missions',
    intro:
      'Predict one change, test it, and review what you see. No account, upload, score, or forced unlock.',
    open: 'Open mission',
    progress: 'Your progress in this browser',
    notStarted: 'Not started',
    inProgress: 'In progress',
    completed: 'Marked complete',
    clearAll: 'Clear all practice progress',
    confirmClear:
      'Clear only Photography Field Guide practice progress in this browser? Your theme and other site data will not change.',
    cleared: 'Practice progress cleared.',
    clearedMemory:
      'Progress is cleared on this page. Some saved progress could not be removed and may return after a reload.',
    noScript:
      'Without JavaScript you can still read each task and open the answer. Keep track of your progress yourself.',
  },
  'zh-cn': {
    metaTitle: '摄影练习任务',
    metaDescription:
      '通过预测、图示、实拍观察与私密自评完成简短的中英双语摄影任务。',
    eyebrow: '在做中学',
    title: '摄影任务',
    intro:
      '先预测一个变化，再动手验证并复盘。无需账号或上传，不打分，也不强制解锁。',
    open: '开始任务',
    progress: '本浏览器中的进度',
    notStarted: '尚未开始',
    inProgress: '进行中',
    completed: '已标记完成',
    clearAll: '清除全部练习进度',
    confirmClear:
      '只清除此浏览器中摄影指南的练习进度吗？主题和其他网站数据不会改变。',
    cleared: '练习进度已清除。',
    clearedMemory:
      '本页进度已清除。部分已保存的进度未能移除，刷新后可能再次出现。',
    noScript:
      '无法使用 JavaScript 时，你仍可查看任务目标、步骤和答案。请自行记录进度。',
  },
} as const;

export const practiceUiCopy = {
  en: {
    missionLabel: 'Mission 01',
    back: 'All missions',
    readLesson: 'Read Understanding Light',
    goal: 'Your goal',
    duration: 'Time',
    equipment: 'What you need',
    prerequisites: 'Before you start',
    autoLabel: 'Using auto exposure?',
    prediction: '1 · Predict',
    observation: '2 · Observe and make two photos',
    reflection: '3 · Review it yourself',
    checkAnswer: 'Check answer',
    retry: 'Try another answer',
    hint: 'Need a hint?',
    answerTitle: 'Answer and explanation',
    chooseFirst: 'Choose one prediction before checking.',
    correct: 'That prediction fits the model.',
    incorrect: 'Not quite. Compare which surfaces face the lamp, then retry.',
    modelTitle: 'Compare the direction model',
    modelFront: 'Front light',
    modelSide: 'Light from camera-left',
    directionControl: 'Move the lamp between front and camera-left',
    directionValue: 'Current model',
    frontDescription:
      'The lamp is near the camera axis. The camera-facing surface is lit; the cast shadow extends behind the object.',
    sideDescription:
      'The lamp is at camera-left. Left-facing surfaces receive direct light; the cast shadow extends generally to camera-right.',
    camera: 'Camera, fixed',
    object: 'Object, fixed',
    lamp: 'Same lamp, similar distance',
    lightRays: 'Light travel',
    shadow: 'Cast shadow',
    view: 'Top-down concept view',
    observationChecklist: 'What to compare in your photos',
    markStep: 'Mark this action done',
    reflectionIntro:
      'There is no aesthetic score. Choose the observations you can support.',
    complete: 'Mark mission complete',
    completed: 'You marked this mission complete.',
    keepGoing:
      'You can revise any answer or reset without losing access to the lesson.',
    reset: 'Reset this mission',
    confirmReset: 'Reset only this mission in this browser?',
    resetDone: 'This mission was reset.',
    resetMemory:
      'This mission is reset for this page only. Earlier saved progress may return after a reload because browser storage refused the change.',
    status: 'Mission status',
    notStarted: 'Not started',
    inProgress: 'In progress',
    storagePersistent: 'Progress is saved only in this browser.',
    storageMemory:
      'Browser storage is unavailable. Progress will last only for this page visit.',
    storageRecovered:
      'Invalid or older saved progress was reset safely. New progress can be saved.',
    noScript:
      'Without JavaScript you can still predict the result, open the answer and follow the steps. Print the page or keep your own checklist. Progress will not be saved.',
    returnToLesson: 'Return to the lesson for the full explanation',
    privacy:
      'No photos, EXIF, location, or free-text reflections are collected or saved.',
  },
  'zh-cn': {
    missionLabel: '任务 01',
    back: '全部任务',
    readLesson: '阅读《看懂光线》',
    goal: '你的目标',
    duration: '用时',
    equipment: '需要准备',
    prerequisites: '开始前',
    autoLabel: '只能自动曝光？',
    prediction: '1 · 先预测',
    observation: '2 · 观察并拍两张照片',
    reflection: '3 · 自己复盘',
    checkAnswer: '检查答案',
    retry: '换个答案重试',
    hint: '需要提示？',
    answerTitle: '答案与解释',
    chooseFirst: '请先选择一个预测，再检查。',
    correct: '这个预测符合图中的条件。',
    incorrect: '还差一点。比较哪些表面朝向台灯，然后再试一次。',
    modelTitle: '比较光线方向模型',
    modelFront: '正面光',
    modelSide: '来自画面左侧的光',
    directionControl: '在正面与画面左侧之间移动台灯',
    directionValue: '当前模型',
    frontDescription:
      '台灯靠近相机轴线。朝向相机的表面被照亮，投影延伸到物体后方。',
    sideDescription:
      '台灯位于画面左侧。朝左的表面接收直射光，投影大致向画面右侧延伸。',
    camera: '相机，固定',
    object: '物体，固定',
    lamp: '同一台灯，近似距离',
    lightRays: '光的传播方向',
    shadow: '投影',
    view: '俯视概念图',
    observationChecklist: '照片中要比较什么',
    markStep: '这一步做完了',
    reflectionIntro: '这里没有审美评分。只勾选你有画面依据的观察。',
    complete: '将任务标记为完成',
    completed: '你已将此任务标记为完成。',
    keepGoing: '可以修改答案或重置，教程与任务始终可以访问。',
    reset: '重置此任务',
    confirmReset: '只重置此浏览器中的当前任务吗？',
    resetDone: '当前任务已重置。',
    resetMemory:
      '仅重置了本页任务。浏览器拒绝修改存储，刷新后可能恢复此前保存的记录。',
    status: '任务状态',
    notStarted: '尚未开始',
    inProgress: '进行中',
    storagePersistent: '进度只保存在当前浏览器中。',
    storageMemory: '浏览器存储不可用。进度仅在本次页面访问期间保留。',
    storageRecovered: '损坏或旧版进度已安全重置，可以保存新的进度。',
    noScript:
      '无法使用 JavaScript 时，你仍可先预测结果，再展开答案，照着步骤练习。可以打印本页或自行记录，本页不会保存进度。',
    returnToLesson: '返回教程，阅读完整解释',
    privacy: '不收集或保存照片、EXIF、位置或自由文本反思。',
  },
} as const;

export const missions: PracticeMission[] = [
  {
    id: 'light-direction',
    number: 1,
    version: 1,
    visual: 'direction',
    articlePath: '/learn/composition/understanding-light/',
    nextId: 'subject-background',
    copy: {
      en: {
        metaTitle: 'Light detective: front versus side light',
        metaDescription:
          'Move a lamp from the front to the side. Predict which way the shadow will fall, then check your two photographs.',
        title: 'Light detective',
        lessonTitle: 'Understanding Light',
        intro: 'Move one lamp. Which way will the shadow go?',
        duration: 'About 15 minutes',
        goal: 'Take two photos. Point to the side of the object that catches the light, then trace its shadow.',
        equipment: [
          'A camera or phone, propped up so the frame stays still',
          'One small, stable object such as a mug, and one movable lamp',
          'A dim room with a clear path for moving the lamp. Keep its base and cable secure.',
        ],
        prerequisites:
          'Auto mode is fine. Watch the shadow on a plain surface. If you can lock focus and exposure, do that for both shots.',
        prediction: {
          title: 'Before you move the lamp',
          question:
            'Imagine the camera, object and exposure settings stay fixed. Move the same lamp from near the camera to its left, keeping the lamp about as far from the object. What do you expect?',
          choices: [
            {
              id: 'longer-focal-length',
              label:
                'The lens focal length increases, so the object appears larger.',
              explanation:
                'This choice treats a lighting change as a lens change. The focal length and camera position stay fixed, so moving the lamp does not magnify the object. Look instead for a different lit surface and a shadow that falls away from the new lamp position.',
            },
            {
              id: 'left-surfaces-right-shadow',
              label:
                'Left-facing surfaces receive more direct light, and the cast shadow extends generally to camera-right.',
              explanation:
                'With the camera, object, exposure, and approximate lamp distance fixed, a lamp at camera-left favors left-facing surfaces. The object blocks light on the opposite side, so the cast shadow extends generally to camera-right. Reflected room light can soften that shadow; this predicts direction rather than identical overall brightness.',
            },
            {
              id: 'always-brighter',
              label:
                'Every part of the scene must become brighter because the lamp moved.',
              explanation:
                'This choice assumes that moving a light adds illumination everywhere. At a similar lamp distance, changing direction can brighten some surfaces and darken others as the angle of the incoming light and the shadows change. Compare particular surfaces instead of expecting the whole scene to brighten.',
            },
          ],
          correctChoiceId: 'left-surfaces-right-shadow',
          hint: 'Trace a line from the lamp to the object. Ask which visible surfaces face it and where the object blocks the light.',
          correct:
            'The lamp now illuminates a different set of surfaces. The shadow falls away from it, generally toward camera-right in this top-down model.',
          incorrect:
            'Changing direction does not change the lens or guarantee a universal brightness change. Look at surface orientation and occlusion instead.',
          explanation:
            'With the camera and object fixed, moving the lamp to camera-left favors surfaces that face left. A simple cast shadow extends away from the lamp, generally to camera-right. Real rooms add reflected light and other sources, so a shadow need not be black. Keeping exposure fixed makes the comparison clearer; it does not promise identical overall brightness.',
        },
        observation: {
          title: 'See the model, then test it with a real object',
          intro:
            'The diagram compares direction only. It is not a rendered photograph or a lighting simulation.',
          modelTitle: 'Compare the direction model',
          modelNote:
            'Concept model: one identical lamp at a similar distance; fixed object, camera, framing, and exposure. Brightness and shadow shape are schematic, not measured.',
          steps: [
            {
              id: 'compare-model',
              title: 'Compare the two diagram positions',
              detail:
                'Compare both lamp positions. Which surface faces the lamp? Where does the shadow fall?',
            },
            {
              id: 'make-front-photo',
              title: 'Light the mug from the front',
              detail:
                'Steady the camera and put a mug on a plain table. Aim the lamp at the mug from beside the camera, just above the rim. Take the first photo. Can the mug itself hide part of its shadow?',
              autoTip:
                'Use ordinary photo mode, with flash off if possible. Look for the shadow on the table first. The camera may change brightness, so follow the shadow and the lit side of the mug.',
            },
            {
              id: 'make-side-photo',
              title: 'Move only the lamp to camera-left',
              detail:
                'Keep the mug and camera still. Swing the lamp to your left as you face the mug. Keep power, height and distance to the mug about the same. Aim it back at the mug and take the second photo. If flash fired, try switching it off. If other lights hid the shadow, dim them. Repeat both shots after a change.',
            },
          ],
          checklist: [
            'At the same viewing size, which side of the mug catches direct light in each photo?',
            'Where does the cast shadow point, and what actually blocks the light?',
            'Did distance, room light, exposure, or framing also change? Note that before drawing a conclusion.',
          ],
        },
        reflection: {
          title: 'Use your photographs as evidence',
          intro:
            'Look at your pair of photos. Check only what you can point to.',
          checks: [
            {
              id: 'surface-evidence',
              label:
                'I can point to a visible surface whose illumination changed with lamp direction.',
            },
            {
              id: 'shadow-evidence',
              label:
                'I can trace the shadow or explain where the mug hides it and what I would check next.',
            },
            {
              id: 'controlled-variables',
              label:
                'I checked what else changed and marked any settings I could not verify as unknown.',
            },
          ],
          note: 'Unsure what changed? Return the lamp to the first spot. If the first shadow comes back, that supports your observation. If flash keeps firing, compare the two positions by eye and leave the photo steps unchecked.',
        },
      },
      'zh-cn': {
        metaTitle: '光线侦探：正面光与侧光',
        metaDescription:
          '把台灯从正面移到左侧。先猜影子会往哪边落，再拍两张照片验证。',
        title: '光线侦探',
        lessonTitle: '看懂光线',
        intro: '把台灯挪到左边。影子会往哪边落？',
        duration: '约 15 分钟',
        goal: '拍两张照片。指出物体哪一面照到了光，再沿着影子看它伸向哪边。',
        equipment: [
          '相机或手机，找个稳当的位置支好',
          '一个稳定的小物体，例如马克杯，以及一盏可移动的台灯',
          '其他光线较弱的房间，给灯留出移动的地方，放稳灯座、理好电线',
        ],
        prerequisites:
          '可以用自动模式。把杯子放在素色桌面上，让投影看得清。能锁定对焦和曝光的话，两张都用同一组设置。',
        prediction: {
          title: '移动台灯之前',
          question:
            '假设相机、物体和曝光设置都不变。把同一盏灯从相机旁移到画面左侧，灯与物体的距离大致不变。你觉得会发生什么？',
          choices: [
            {
              id: 'longer-focal-length',
              label: '镜头焦距变长，所以物体看起来更大。',
              explanation:
                '这个选项把光线变化当成了镜头变化。焦距与机位都保持不变，移动台灯不会把物体放大。应观察哪个表面改为受光，以及投影如何背向新的灯位延伸。',
            },
            {
              id: 'left-surfaces-right-shadow',
              label: '朝左的表面接收更多直射光，投影大致向画面右侧延伸。',
              explanation:
                '相机、物体、曝光和近似灯距固定时，画面左侧的台灯更容易直接照亮朝左的表面。物体在另一侧挡住光，因此投影大致向画面右侧延伸。房间反射光可能让阴影变浅；这个预测说明方向，不保证整体亮度相同。',
            },
            {
              id: 'always-brighter',
              label: '因为台灯移动了，画面每个部分都一定更亮。',
              explanation:
                '这个选项假设移动光源会让所有地方都增加受光。灯距近似不变时，光线照向表面的角度和被挡住的部分会改变，某些表面可能变亮，另一些可能变暗。应比较具体表面，而不是预期整幅画面都变亮。',
            },
          ],
          correctChoiceId: 'left-surfaces-right-shadow',
          hint: '从台灯向物体画一条线：哪些可见表面朝向它？物体又在哪里挡住了光？',
          correct:
            '台灯现在照亮了另一组表面。在这幅俯视模型中，阴影背向台灯，大致向画面右侧延伸。',
          incorrect:
            '改变方向不会改变镜头，也不保证整体亮度必然变化。应观察表面朝向与遮挡。',
          explanation:
            '相机和物体固定时，把台灯移到画面左侧，会让朝左的表面更容易被直接照亮。简单投影背向台灯，大致向画面右侧延伸。真实房间还有反射光和其他光源，所以阴影不一定是黑的。固定曝光能让比较更清楚，但不意味着整体亮度一定相同。',
        },
        observation: {
          title: '先看模型，再用真实物体验证',
          intro: '图示只比较方向，不是渲染照片，也不是光照模拟。',
          modelTitle: '比较光线方向模型',
          modelNote:
            '概念模型：同一盏灯、近似距离；物体、相机、构图和曝光固定。亮度与阴影形状仅为示意，不是实测结果。',
          steps: [
            {
              id: 'compare-model',
              title: '比较图中的两个灯位',
              detail: '比较两个灯位。哪一面朝着灯？投影落在哪里？',
            },
            {
              id: 'make-front-photo',
              title: '从正面照亮杯子',
              detail:
                '把杯子放在素色桌面上，支稳相机。把灯放在相机旁，略高于杯口，照向杯子。拍第一张，看看杯子本身有没有挡住一部分投影。',
              autoTip:
                '用普通拍照模式，能关闪光灯就关掉。先用眼睛找桌上的影子。相机可能自己调整亮度，比较时看影子指向哪边、杯子哪一面受光。',
            },
            {
              id: 'make-side-photo',
              title: '只把灯移到相机左侧',
              detail:
                '相机和杯子不动。面向杯子，把灯移到你的左手边，保持功率、高度和灯到杯子的距离大致不变。让灯仍照向杯子，拍第二张。若闪光灯亮了，试着关掉它。若其他灯冲淡了影子，调暗那些灯。改变条件后重拍两张。',
            },
          ],
          checklist: [
            '用同样大小看两张照片。每张里，杯子的哪一面直接照到了光？',
            '投影指向哪里？究竟是什么挡住了光？',
            '灯距、环境光、曝光或构图是否也改变了？下结论前先检查。',
          ],
        },
        reflection: {
          title: '用自己的照片寻找证据',
          intro: '把两张照片放在一起。只勾选你能指出依据的观察。',
          checks: [
            {
              id: 'surface-evidence',
              label: '我能指出一个可见表面，它的受光随灯位方向发生了变化。',
            },
            {
              id: 'shadow-evidence',
              label:
                '我能指出影子的方向，或说明杯子挡住了哪一段、下一次要怎样看清。',
            },
            {
              id: 'controlled-variables',
              label: '我检查了还有什么发生了变化，不知道的设置也照实记下了。',
            },
          ],
          note: '还不确定？把灯放回原位，看影子能否也回到原来的位置。若闪光灯始终会亮，直接用眼睛比较两个灯位，实拍步骤可以不勾。',
        },
      },
    },
  },
  subjectBackgroundMission,
  neighborhoodStoryMission,
  photoReviewMission,
  backupAndExportMission,
];

export function missionById(id: string): PracticeMission | undefined {
  return missions.find(mission => mission.id === id);
}
