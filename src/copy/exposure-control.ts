import type { MarketingLocale } from '@utils/locale';

interface ExposureControlCopy {
  title: string;
  intro: string;
  tableCaption: string;
  controlLabel: string;
  decisionLabel: string;
  controls: readonly {
    id: 'hardware' | 'modes' | 'metering' | 'stabilization' | 'bracketing';
    title: string;
    body: string;
  }[];
  separateTitle: string;
  separateBody: string;
  scenariosTitle: string;
  scenariosIntro: string;
  priorityLabel: string;
  cameraLabel: string;
  checkLabel: string;
  scenarios: readonly {
    id: 'handheld-still' | 'handheld-moving';
    title: string;
    priority: string;
    camera: string;
    check: string;
  }[];
  practiceTitle: string;
  practiceIntro: string;
  cases: readonly {
    id: 'moving-blur' | 'automatic-target' | 'moving-bracket';
    prompt: string;
    choices: readonly {
      id: string;
      label: string;
      result: string;
      feedback: string;
    }[];
  }[];
}

export const exposureControlCopy: Record<MarketingLocale, ExposureControlCopy> =
  {
    en: {
      title: 'Give each decision to the right control',
      intro:
        'The goal is not to make everything manual. First decide what the photograph needs, then choose which settings you will control and which automatic helpers may remain active.',
      tableCaption: 'Five controls that answer different questions',
      controlLabel: 'Control',
      decisionLabel: 'What it decides—and what it cannot promise',
      controls: [
        {
          id: 'hardware',
          title: 'Hardware and shutter control',
          body: 'Mechanical and electronic describe how a function is implemented. Manual exposure describes who chooses settings. They are not opposites: Canon’s AE-1 electronically controls every shutter speed while also offering manual match-needle metering; Nikon’s FM3A uses electronic shutter control in A and mechanical control in M.',
        },
        {
          id: 'modes',
          title: 'P / A / S / M and Auto ISO',
          body: 'P lets the camera choose aperture and shutter speed. In A you choose aperture; in S you choose shutter speed; in M you directly choose both. ISO is a separate decision, and Auto ISO can remain active in M on supported cameras. Automatic ranges, warning displays and available combinations depend on the camera and lens.',
        },
        {
          id: 'metering',
          title: 'Metering and exposure compensation',
          body: 'Reflected-light metering evaluates scene regions to inform an exposure proposal. Compensation asks an automatic exposure system for a brighter or darker target. Which setting changes depends on what remains automatic; if aperture, shutter speed and ISO are all fixed, there may be no automatic variable left to adjust. Check the manual, preview and important highlights rather than assuming a fixed dial response.',
        },
        {
          id: 'stabilization',
          title: 'IBIS and lens OIS',
          body: 'In-body stabilization moves the sensor; optical stabilization in a lens moves optical elements. Both compensate for some camera movement, not subject movement, missed focus or every shutter speed. Coordination and switches are model-specific: on the X-T5, a lens stabilization switch takes priority over the body’s IS MODE setting.',
        },
        {
          id: 'bracketing',
          title: 'Bracketing and rendering',
          body: 'AE bracketing records a sequence at different exposures. Cameras may also bracket ISO, white balance, film simulation, dynamic range or focus. On the X-T5, ISO, white-balance and film-simulation bracketing process additional copies from one shot, while AE and dynamic-range bracketing take multiple shots. White balance changes color rendering, not incoming exposure; a Dynamic Range menu option is camera behavior, not a universal measurement score.',
        },
      ],
      separateTitle: 'Keep capture and rendering separate',
      separateBody:
        'Scene light, aperture, exposure time and recording area determine the light captured under a stated comparison. Raising ISO does not add incoming photons. White balance changes color interpretation. Dynamic range can describe a capture property or a model-specific processing option, so read the menu name in its own context instead of treating it as an unconditional image-quality ranking.',
      scenariosTitle: 'Two handheld starting points',
      scenariosIntro:
        'These are decision orders, not universal settings. Review the actual photograph and change one relevant variable at a time.',
      priorityLabel: 'Decide first',
      cameraLabel: 'Let the camera help',
      checkLabel: 'Check the limit',
      scenarios: [
        {
          id: 'handheld-still',
          title: 'A motionless subject in fading light',
          priority:
            'Choose aperture for the depth of field you need, then consider a shutter time you can hold steadily. A support or added light may be more useful than forcing one exposure control.',
          camera:
            'A or M can work. Auto ISO may help maintain an exposure target as light changes, within its configured range. IBIS or OIS can reduce some camera-motion blur.',
          check:
            'No universal “safe shutter speed” exists. Camera movement, focal length, resolution, stabilization and viewing conditions all affect the result.',
        },
        {
          id: 'handheld-moving',
          title: 'A person walking toward you',
          priority:
            'Choose a shutter time for the subject motion you want to freeze or show. Then balance aperture and ISO, and make sure the focus behavior can follow the person.',
          camera:
            'S or M can keep shutter speed under your direct control. Auto ISO may help if supported. Stabilization can still reduce some camera shake while the subject moves.',
          check:
            'IBIS and OIS cannot freeze the person. A brighter image from a higher ISO setting does not mean that more light reached the sensor.',
        },
      ],
      practiceTitle: 'Predict before you change a dial',
      practiceIntro:
        'Open either answer to see the reasoning. The other answer remains available for comparison, even with JavaScript disabled.',
      cases: [
        {
          id: 'moving-blur',
          prompt:
            'Your handheld photo of a walking person is blurred by the person’s movement. What is the best first change to investigate?',
          choices: [
            {
              id: 'stabilize-only',
              label: 'Turn on IBIS and keep the same shutter time',
              result: 'That does not address the cause.',
              feedback:
                'IBIS can compensate for some camera motion, but it cannot freeze the walking person. Investigate a shutter time suited to the subject motion first.',
            },
            {
              id: 'subject-shutter',
              label: 'Choose for the subject motion, then rebalance exposure',
              result: 'That fits.',
              feedback:
                'Choose a shutter time for the motion you want to record, then adjust aperture and ISO as needed. Also check focus; a short exposure cannot correct a missed focus distance.',
            },
          ],
        },
        {
          id: 'automatic-target',
          prompt:
            'In A mode with fixed ISO, the automatic result is brighter than you want and important highlights are losing detail. Which experiment matches that goal?',
          choices: [
            {
              id: 'negative-compensation',
              label:
                'Try negative exposure compensation and review the highlights',
              result: 'That fits.',
              feedback:
                'Negative compensation requests a darker automatic target. With aperture and ISO fixed, the camera will commonly use a shorter shutter time. Inspect the actual response; no single compensation value fits every scene.',
            },
            {
              id: 'positive-compensation',
              label:
                'Add positive compensation to request an even brighter result',
              result: 'That moves the target the other way.',
              feedback:
                'Positive compensation requests a brighter target. It may be useful in another photograph, but it does not match this stated goal of protecting highlights in a result that is already too bright.',
            },
          ],
        },
        {
          id: 'moving-bracket',
          prompt:
            'You use AE bracketing for a moving person. What should you expect from the sequence?',
          choices: [
            {
              id: 'identical-frames',
              label:
                'Every frame will have identical framing and subject position',
              result: 'That is not guaranteed.',
              feedback:
                'The frames are captured at different times. The person or camera can move between them, and the available exposure range still has limits.',
            },
            {
              id: 'review-alternatives',
              label:
                'Exposure alternatives that still need motion and highlight review',
              result: 'That fits.',
              feedback:
                'AE bracketing can provide alternatives or material for a later merge. Review each frame for important highlights, subject motion and alignment rather than assuming a successful composite.',
            },
          ],
        },
      ],
    },
    'zh-cn': {
      title: '把每个决定交给合适的控制项',
      intro:
        '目标不是把所有设置都改成手动。先判断照片需要什么，再决定哪些参数由你控制，哪些自动辅助可以继续工作。',
      tableCaption: '五类控制项，各自回答不同问题',
      controlLabel: '控制项',
      decisionLabel: '它决定什么，又不能保证什么',
      controls: [
        {
          id: 'hardware',
          title: '硬件与快门控制',
          body: '机械和电子描述功能怎样实现，手动曝光描述谁选择参数，两者并不对立。Canon AE-1 的所有快门速度都由电子控制，同时提供手动追针测光；Nikon FM3A 在 A 模式使用电子快门控制，在 M 模式使用机械控制。',
        },
        {
          id: 'modes',
          title: 'P／A／S／M 与 Auto ISO',
          body: 'P 由相机选择光圈和快门；A 由你选择光圈；S 由你选择快门；M 由你直接选择两者。ISO 是另一项决定，在支持的相机上，M 模式仍可保留 Auto ISO。自动范围、警告显示和可用组合取决于具体相机与镜头。',
        },
        {
          id: 'metering',
          title: '测光与曝光补偿',
          body: '反射式测光评估画面区域，为曝光建议提供依据。曝光补偿要求自动曝光系统采用更亮或更暗的目标。实际改变哪个参数，取决于哪些设置仍是自动；若光圈、快门和 ISO 都已固定，可能没有自动变量可供调整。请查说明书、看预览并检查重要高光，不要假定拨盘总有同一种反应。',
        },
        {
          id: 'stabilization',
          title: '机身防抖与镜头光学防抖',
          body: '机身防抖移动传感器，镜头光学防抖移动光学元件。两者补偿部分相机运动，不能阻止主体运动、修复失焦，也不能保证所有快门速度都清晰。协同方式和开关因机型而异：在 X-T5 上，镜头防抖开关优先于机身的 IS MODE 设置。',
        },
        {
          id: 'bracketing',
          title: '包围拍摄与图像呈现',
          body: '自动曝光包围以不同曝光记录一组照片。相机还可能提供 ISO、白平衡、胶片模拟、动态范围或对焦包围。X-T5 的 ISO、白平衡和胶片模拟包围可从一次拍摄处理出额外副本，自动曝光和动态范围包围则拍摄多张。白平衡改变颜色呈现，不改变入射曝光；菜单中的“动态范围”是具体相机行为，不是通用测量分数。',
        },
      ],
      separateTitle: '把光捕获与图像呈现分开',
      separateBody:
        '在明确的比较条件下，场景光、光圈、曝光时间和记录面积决定捕获的光。提高 ISO 不会增加入射光子。白平衡改变颜色解释。动态范围既可以描述捕获特性，也可以指特定机型的处理选项；应结合菜单语境理解，不能把名称当作无条件的画质排名。',
      scenariosTitle: '两种手持拍摄的思考起点',
      scenariosIntro:
        '以下是决策顺序，不是通用参数。检查实际照片，再一次调整一个真正相关的变量。',
      priorityLabel: '先决定',
      cameraLabel: '可以让相机协助',
      checkLabel: '检查限制',
      scenarios: [
        {
          id: 'handheld-still',
          title: '渐暗光线中的静止主体',
          priority:
            '先按所需景深选择光圈，再考虑自己能够稳定手持的快门时间。与其强行拧某一个曝光参数，支撑相机或补光有时更有用。',
          camera:
            'A 或 M 都可以作为起点。Auto ISO 可以在设定范围内，随光线变化协助维持曝光目标。机身或镜头防抖可以减少部分相机运动造成的模糊。',
          check:
            '没有通用“安全快门”。相机运动、焦距、分辨率、防抖和观看条件都会影响结果。',
        },
        {
          id: 'handheld-moving',
          title: '向你走来的人物',
          priority:
            '先按想凝固或表现的主体运动选择快门时间，再平衡光圈和 ISO，并确认对焦方式能跟随人物。',
          camera:
            'S 或 M 可以让你直接控制快门。机型支持时，Auto ISO 可以提供协助；人物移动时，防抖仍可减少部分手抖影响。',
          check:
            '机身和镜头防抖都不能凝固人物。提高 ISO 后图像更亮，并不代表传感器收到了更多光。',
        },
      ],
      practiceTitle: '转动拨盘之前先预测',
      practiceIntro:
        '展开任一选项即可看解释，也可以展开另一个进行比较；关闭 JavaScript 后仍可使用。',
      cases: [
        {
          id: 'moving-blur',
          prompt:
            '手持拍摄行走的人，照片因人物运动而模糊。最值得先检查和改变的是哪一项？',
          choices: [
            {
              id: 'stabilize-only',
              label: '打开机身防抖，保持原来的快门时间',
              result: '这没有针对原因。',
              feedback:
                '机身防抖可以补偿部分相机运动，却不能凝固行走的人。应先研究适合主体运动的快门时间。',
            },
            {
              id: 'subject-shutter',
              label: '先按主体运动选择快门，再重新平衡曝光',
              result: '这个方向合适。',
              feedback:
                '先按想记录的运动效果选择快门时间，再按需调整光圈和 ISO。也要检查对焦；缩短曝光时间不能修正对焦距离错误。',
            },
          ],
        },
        {
          id: 'automatic-target',
          prompt:
            '在固定 ISO 的 A 模式下，自动结果比预期更亮，重要高光正在丢失细节。哪个实验符合这个目标？',
          choices: [
            {
              id: 'negative-compensation',
              label: '尝试负曝光补偿，并检查高光',
              result: '这个方向合适。',
              feedback:
                '负补偿要求更暗的自动目标。光圈和 ISO 固定时，相机通常会缩短快门时间。仍要检查实际反应；没有适合所有场景的固定补偿数值。',
            },
            {
              id: 'positive-compensation',
              label: '增加正补偿，要求更亮的结果',
              result: '这会把目标推向相反方向。',
              feedback:
                '正补偿要求更亮的目标，在另一张照片里可能有用，但不符合当前保护高光、改善过亮结果的目标。',
            },
          ],
        },
        {
          id: 'moving-bracket',
          prompt: '对移动的人物使用自动曝光包围，应该怎样理解这组照片？',
          choices: [
            {
              id: 'identical-frames',
              label: '每张构图和人物位置都会完全相同',
              result: '这没有保证。',
              feedback:
                '各帧在不同时刻拍摄，人物或相机可能在帧间移动，可用曝光范围也仍有限制。',
            },
            {
              id: 'review-alternatives',
              label: '得到不同曝光的备选，仍要检查运动和高光',
              result: '这个理解合适。',
              feedback:
                '自动曝光包围可以提供备选或后期合成素材。仍要逐张检查重要高光、主体运动和画面对齐，不能默认合成一定成功。',
            },
          ],
        },
      ],
    },
  };
