import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { practiceCatalog } from '../src/data_files/practice-catalog.ts';
import { lessonActions } from './browser-lesson-helpers.mjs';

// The index is built per language. Test the text a learner can copy from the
// page after rendering (including punctuation and Chinese word boundaries).
export async function checkTitles(driver, base = '') {
  const { navigate, viewport, evaluate, noOverflow, until, search } = driver;
  await viewport(1366, 768);
  const { key, capture } = lessonActions(driver);
  const autoChecks = [
    [
      'light-direction',
      'make-front-photo',
      /shadow/i,
      /影子/,
      /repeat both shots/i,
      /重拍两张/,
    ],
    [
      'subject-background',
      'make-initial-photo',
      /overlap/i,
      /重叠/,
      /repeat both shots/i,
      /重拍两张/,
    ],
    [
      'neighborhood-story',
      'make-environment-photo',
      /without shutter or focus controls/i,
      /不能调快门或选对焦点/,
      /replace just one/i,
      /只替换其中一张/,
    ],
  ];
  // The window illustration shows the book on the left. The two articles
  // and the mission must describe that same starting pair even without JS.
  function checkBookAndCup(text, zh, path) {
    assert.match(
      text,
      zh
        ? /书的右边.{0,10}杯口左侧/
        : /right edge of the book.{0,25}left edge of the (cup|mug)/i,
      path
    );
    assert.match(text, zh ? /杯沿中点/ : /middle of the rim/i, path);
    assert.match(text, zh ? /左手边/ : /to your left/i, path);
  }
  async function autoGuidance(id, zh, noScript = false) {
    const row = autoChecks.find(([mission]) => mission === id);
    const tip = '[data-auto-tip]';
    const visible = await evaluate(
      `[...document.querySelectorAll('${tip}')].filter(n=>n.checkVisibility()).map(n=>n.innerText)`
    );
    assert.equal(visible.length, row ? 1 : 0, id + ' auto tip');
    if (!row) return;
    assert.match(visible[0], zh ? /自动曝光/ : /auto exposure/i);
    assert.match(visible[0], zh ? row[3] : row[2]);
    // Inspect the actual step, including the plain HTML served without scripts.
    const action = await evaluate(`(() => {
      const first = document.querySelector('[data-observation-step^="make-"]');
      const step = first.closest('section');
      const tip = step.querySelector('[data-auto-tip]');
      const instruction = step.querySelector('[data-step-detail]');
      return {
        id:first.dataset.observationStep,
        before:!!tip && tip.nextElementSibling===instruction && instruction.checkVisibility(),
        retry:[...document.querySelectorAll('[data-step-detail]')].map(el=>el.innerText).join(' '),
      };
    })()`);
    assert.equal(action.id, row[1], id);
    if (id === 'subject-background') checkBookAndCup(action.retry, zh, id);
    assert.ok(
      action.before,
      id + ' needs the auto option before taking any photographs'
    );
    assert.match(action.retry, zh ? row[5] : row[4], id + ' when to repeat');
    await noOverflow(id);
    if (zh)
      await capture(
        tip,
        id + (noScript ? '-noscript-zh-320x640' : '-zh-320x640'),
        { noScript }
      );
  }
  const files = await readdir('dist/learn', { recursive: true });
  const routes = files
    .filter(f => f.endsWith('index.html'))
    .sort()
    .map(f => '/learn/' + f.slice(0, -10));
  assert.ok(routes.length > 1);
  const gearRoutes = (await readdir('dist/gear', { recursive: true }))
    .filter(f => f.endsWith('/index.html'))
    .sort()
    .map(f => '/gear/' + f.slice(0, -10));
  assert.ok(gearRoutes.includes('/gear/fujifilm-x-t5/'));
  let tested = 0,
    visible = 0;
  const failures = [];
  for (const prefix of ['', '/zh-cn']) {
    const lang = base + prefix;
    await navigate(lang + '/learn/');
    const { hits, models, firstShots } = await evaluate(`(async()=>{
      const engine=await import('${base}/pagefind/pagefind.js');
      await engine.init();
      const routes=${JSON.stringify(routes.map(route => lang + route))};
      const models=${JSON.stringify(gearRoutes.map(route => lang + route))};
      async function queryTitle(path, title) {
        if (!title) {
          const html=new DOMParser().parseFromString(await (await fetch(path)).text(),'text/html');
          title=html.querySelector('main h1').textContent.trim().replace(/\\s+/g,' ');
        }
        const query=await engine.search(title);
        const urls=await Promise.all(query.results.slice(0,5).map(async r=>new URL((await r.data()).url,location.href).pathname));
        return {path,title,rank:urls.indexOf(path)+1,total:query.results.length};
      }
      const hits=[], gear=[];
      for (const route of routes) hits.push(await queryTitle(route));
      for (const model of models) gear.push(await queryTitle(model));
      const firstShots=[];
      for (const phrase of ${JSON.stringify(prefix ? ['手机拍照', '自动模式'] : ['phone camera', 'auto mode'])}) {
        firstShots.push(await queryTitle('${lang}/learn/getting-started/what-is-photography/',phrase));
      }
      return { hits, models: gear, firstShots };
    })()`);
    assert.deepEqual(
      models.filter(m => m.rank !== 1),
      [],
      lang + ' full model name should find its gear page first'
    );
    console.log(
      'OK ' + (prefix || 'en') + ' ' + models.length + ' gear titles rank first'
    );
    for (const hit of hits) {
      tested++;
      if (hit.rank === 1) visible++;
      if (hit.rank !== 1) failures.push(hit);
      if (hit.rank !== 1) console.log('TITLE', JSON.stringify(hit));
    }
    // Readers may know what camera mode they have, but not the lesson title.
    for (const { path, title, rank } of firstShots) {
      assert.ok(
        rank > 0 && rank <= 3,
        title + ' should find the window exercise near the top'
      );
      await search(lang + '/learn/', title, path);
    }
    // These headings exposed different CJK tokenisation between build and
    // browser. Also open each result via the real search dialog.
    const examples = prefix
      ? [
          'exposure/exposure-compensation',
          'exposure/exposure-stops',
          'exposure/pasm-modes',
          'workflow/lightweight-editing',
        ]
      : ['exposure/pasm-modes'];
    for (const slug of examples) {
      const target = lang + '/learn/' + slug + '/';
      const hit = hits.find(h => h.path === target);
      assert.ok(hit, target + ' missing from the title check');
      await search(lang + '/learn/', hit.title, target);
    }
    await search(
      lang + '/learn/',
      'PASM',
      lang + '/learn/exposure/pasm-modes/'
    );
    await search(
      lang + '/learn/',
      'FUJIFILM X-T5',
      lang + '/gear/fujifilm-x-t5/'
    );
    const lens = models.find(m => m.path.endsWith('/gear/fujifilm-xf16-50/'));
    assert.ok(lens);
    await search(lang + '/learn/', lens.title, lens.path);
    // Reproduce the exact paper exercise with the linked preset. A generic
    // calculator link can silently point to the wrong pair after a redesign.
    await navigate(lang + '/learn/exposure/iso/');
    await key(
      '.sl-markdown-content a[href$="/tools/exposure-stops/?example=iso"]'
    );
    // The default ISO preset strips its query string once mounted.
    await until(
      `location.pathname==='${lang}/tools/exposure-stops/' && location.search==='' && document.querySelector('[data-exposure-example="iso"]')?.getAttribute('aria-pressed')==='true' && document.querySelector('[data-result="sensor-stops"]')?.textContent==='0.00'`
    );
    const readings = () =>
      evaluate(
        `[...document.querySelectorAll('[data-exposure-tool] [data-result="sensor-stops"], [data-exposure-tool] [data-result="output-stops"]')].map(n=>n.textContent.trim())`
      );
    assert.deepEqual(
      await evaluate(
        `[...document.querySelectorAll('[data-exposure-tool] [data-field]')].map(n=>n.value)`
      ),
      ['2.8', '1/125', '400', '2.8', '1/125', '800']
    );
    assert.deepEqual(await readings(), ['0.00', '+1.00']);
    await evaluate(`(() => {
      const time = document.querySelector('[data-field="after.shutterSeconds"]');
      time.value='1/250';
      time.dispatchEvent(new Event('input',{bubbles:true}));
    })()`);
    await until(
      `document.querySelector('[data-result="sensor-stops"]').textContent==='-1.00'`
    );
    assert.deepEqual(await readings(), ['-1.00', '0.00']);
    console.log(
      'OK ' +
        lang +
        '/learn/exposure/iso/ exact settings, light per unit area and nominal output'
    );
    await viewport(320, 640);
    for (const { id } of practiceCatalog) {
      const path = lang + '/practice/' + id + '/';
      await navigate(path);
      await noOverflow(path);
      const root =
        id === 'lightweight-editing'
          ? '[data-lightweight-editing-practice]'
          : '[data-practice-mission]';
      await until(`document.querySelector('${root}[data-initialized=true]')`);
      const prep = root + ' details:first-of-type > summary';
      await key(prep, 'Space');
      await until(`document.querySelector('${prep}').parentElement.open`);
      const targets = await evaluate(
        `[...document.querySelectorAll('${root} summary, ${root} button')].filter(el=>el.checkVisibility()).map(el=>[el.textContent.trim().slice(0,22),el.getBoundingClientRect().height])`
      );
      assert.ok(
        targets.length >= 3,
        path + ' needs preparation, hint and answer'
      );
      const small = targets.filter(([, height]) => height < 44);
      assert.deepEqual(small, [], path + ' short practice controls');
      await autoGuidance(id, Boolean(prefix));
      if (id !== 'lightweight-editing') {
        const labels = await evaluate(
          `[...document.querySelectorAll('[data-observation-step]')].map(node=>node.getAttribute('aria-label'))`
        );
        assert.ok(labels.length > 1 && labels.every(Boolean));
        assert.equal(
          new Set(labels).size,
          labels.length,
          path + ' duplicate checkbox names'
        );
      }
      if (prefix && id === 'lightweight-editing')
        await capture(prep, 'prepare-editing-zh-320x640');
    }
    await driver.call('Emulation.setScriptExecutionDisabled', { value: true });
    const checkedLessons = new Set();
    try {
      for (const { id } of practiceCatalog) {
        const path = lang + '/practice/' + id + '/';
        await navigate(path);
        await noOverflow(path + ' static');
        assert.equal(
          await evaluate(
            `[...document.querySelectorAll('[data-mission-status],[data-storage-notice],[data-next-check]')].every(n=>!n.checkVisibility())`
          ),
          true,
          path + ' storage cannot be inferred without scripts'
        );
        await autoGuidance(id, Boolean(prefix), true);
        if (id === 'light-direction') {
          assert.deepEqual(
            await evaluate(`[...document.querySelectorAll('[data-direction-model]')].map(el=>[
              getComputedStyle(el).opacity,
              el.hasAttribute('aria-current'),
              getComputedStyle(el.querySelector('[data-current-lamp]')).visibility
            ])`),
            [
              ['1', false, 'hidden'],
              ['1', false, 'hidden'],
            ],
            'A script-free comparison has two full-contrast diagrams with no selection'
          );
        }
      }
      // Each route offers an actual alternative to the manual control.
      const alternatives = [
        [
          'exposure/aperture',
          /fixed aperture/i,
          /光圈是固定的/,
          'a[href*="/sensor-lens/depth-of-field/#"]',
        ],
        [
          'exposure/exposure-stops',
          /no manual settings/i,
          /不能手动设置/,
          'a[href$="/tools/exposure-stops/?example=motion"]',
        ],
        [
          'exposure/pasm-modes',
          /no mode dial/i,
          /没有模式转盘/,
          '[data-clarity-choice="mode-s"]',
        ],
        [
          'exposure/exposure-compensation',
          /no EV scale/i,
          /没有 EV 刻度/,
          '[data-clarity-choice="comp-iso"]',
        ],
        [
          'exposure/metering-modes',
          /no metering menu/i,
          /没有测光模式菜单/,
          '[data-metering-mode="spot"]',
        ],
        [
          'image-quality/white-balance',
          /no manual kelvin/i,
          /没有手动 K 值/,
          'a[href$="/lightweight-editing/#edit-balance"]',
        ],
      ];
      for (const [slug, english, chinese, selector] of alternatives) {
        checkedLessons.add(slug);
        const page = lang + '/learn/' + slug + '/';
        await navigate(page);
        await noOverflow(page);
        assert.match(
          await evaluate(`document.querySelector('main').innerText`),
          prefix ? chinese : english,
          page
        );
        assert.equal(
          await evaluate(
            `document.querySelector(${JSON.stringify('main ' + selector)})?.checkVisibility()`
          ),
          true,
          page + ' alternative not visible'
        );
      }
      // A phone owner should find the alternate route before the manual step.
      for (const [slug, en, zh] of [
        [
          'getting-started/what-is-photography',
          [
            'Using auto mode on a phone camera?',
            'Note where you are holding',
            'repeat both shots',
          ],
          ['用手机拍照，只有自动模式？', '记下机位', '重拍两张'],
        ],
        [
          'exposure/pasm-modes',
          [
            'No mode dial or manual controls?',
            'If you can select A',
            'a pencil at rest and in motion',
          ],
          ['没有模式转盘或手动选项？', '可以选 A 模式时', '静止和滑动的铅笔'],
        ],
        [
          'exposure/exposure-compensation',
          [
            'No slider either?',
            'If you can set compensation',
            'cannot measure exposure compensation',
          ],
          ['也没有滑块？', '能设光圈和曝光补偿时', '不能用来测量曝光补偿'],
        ],
        [
          'exposure/metering-modes',
          [
            'Auto mode only?',
            'If you can set metering',
            'cannot identify the metering mode',
          ],
          [
            '只能自动拍摄？',
            '能选测光模式、光圈和 ISO',
            '仅凭照片判断相机使用了哪种测光模式',
          ],
        ],
        [
          'sensor-lens/equivalent-focal-length',
          [
            'Only one focal length?',
            'If your lens covers 16 mm',
            'same overlap',
          ],
          [
            '只有一个焦段？',
            '镜头能用 16 mm 和 24 mm',
            '只裁切不会改变遮挡关系',
          ],
        ],
        [
          'sensor-lens/sensor-formats',
          [
            'No pixel crop controls?',
            'For a measured crop',
            'without matching an exact sensor size',
          ],
          ['手机上不能按像素裁切？', '能按像素裁切时', '没有模拟具体尺寸'],
        ],
        [
          'exposure/shutter-speed',
          ['No shutter control?', 'With manual controls', 'repeat both shots'],
          ['不能调快门？', '能固定参数时', '再拍两张'],
        ],
        [
          'image-quality/autofocus',
          [
            'No focus-point control?',
            'If you can select a target',
            'the pair cannot prove',
          ],
          ['不能选对焦点？', '可以选目标时', '不能据此断定'],
        ],
        [
          'exposure/iso',
          ['No manual ISO?', 'Support the camera.', 'cannot isolate ISO'],
          ['不能手动调 ISO？', '支稳相机', '不能把差别全归给 ISO'],
        ],
        [
          'sensor-lens/depth-of-field',
          ['Take A and B only.', 'With manual controls', 'repeat the pair'],
          ['只拍 A、B', '能手动控制时', '重新拍一对'],
        ],
        [
          'exposure/dynamic-range-histograms',
          [
            'No EV scale or histogram?',
            'Create a baseline.',
            'cannot prove channel clipping',
          ],
          ['没有 EV 刻度或直方图？', '建立基线', '不等于证实通道截断'],
        ],
        [
          'image-quality/resolution-and-image-quality',
          [
            'Auto mode only?',
            'Establish a repeatable baseline.',
            'same display size',
          ],
          ['只有自动模式？', '建立可重复的基线', '同样显示大小'],
        ],
      ]) {
        checkedLessons.add(slug);
        const page = lang + '/learn/' + slug + '/';
        await navigate(page);
        await noOverflow(page);
        const copy = await evaluate(
          `document.querySelector('main').innerText.replace(/\\s+/g,' ')`
        );
        if (slug === 'getting-started/what-is-photography') {
          const steps = await evaluate(
            `document.querySelector('.sl-markdown-content ol').innerText`
          );
          checkBookAndCup(steps, Boolean(prefix), page);
        }
        const [cue, manual, result] = prefix ? zh : en;
        assert.ok(
          copy.indexOf(cue) >= 0 &&
            copy.indexOf(cue) < copy.indexOf(manual) &&
            copy.includes(result),
          page + ' must explain the alternative before the manual attempt'
        );
      }
      // Let a two-shot comparison flow straight into review without having to
      // shoot nine photos or discard a useful frame to finish the checklist.
      for (const [slug, en, zh] of [
        [
          '/learn/getting-started/what-is-photography/',
          [
            'Do the same two edges still touch?',
            'Keep both photos',
            'start a review',
          ],
          ['刚才那两条边还碰在一起吗？', '两张都可以留', '开始复盘'],
        ],
        [
          '/learn/field-practice/photo-review/',
          [
            'Two photos are enough',
            'Keep both photos',
            'Leave any unknown settings blank',
          ],
          ['两张照片就够了', '两张都可以留', '不知道的设置可以留空'],
        ],
        [
          '/practice/photo-review/',
          [
            'Two comparison shots',
            'keep both sides',
            'Compare shadow direction',
          ],
          ['两张用来对照的照片', '两张可以都留', '比较投影方向'],
        ],
      ]) {
        await navigate(lang + slug);
        const text = await evaluate(`document.querySelector('main').innerText`);
        for (const phrase of prefix ? zh : en)
          assert.ok(text.includes(phrase), lang + slug + ' missing ' + phrase);
        assert.doesNotMatch(
          text,
          /what one unselected near-duplicate|一张未选近似画面/i
        );
      }
      for (const [mission] of autoChecks) {
        const page =
          lang + practiceCatalog.find(item => item.id === mission).articlePath;
        checkedLessons.add(page.slice((lang + '/learn/').length, -1));
        await navigate(page);
        const copy = await evaluate(`document.querySelector('main').innerText`);
        assert.match(copy, prefix ? /只能自动曝光/ : /Using auto exposure/i);
        if (mission === 'subject-background')
          checkBookAndCup(copy, Boolean(prefix), page);
        const target = lang + '/practice/' + mission + '/';
        assert.ok(
          await evaluate(
            `[...document.querySelectorAll('main a')].some(a=>a.pathname===${JSON.stringify(target)}&&a.checkVisibility())`
          ),
          page + ' field exercise link'
        );
      }
    } finally {
      await driver.call('Emulation.setScriptExecutionDisabled', {
        value: false,
      });
    }
    await viewport(1366, 768);
    console.log(
      'OK ' +
        (prefix || 'en') +
        ` alternate exercises in ${checkedLessons.size} tutorials, auto setup and retries in three missions, two-shot review, progress hidden without scripts.`
    );
    console.log(
      'OK ' +
        (prefix || 'en') +
        ' preparation disclosures and 44px actions in six practice pages at 320px.'
    );
  }
  console.log(
    'Pagefind: ' +
      tested +
      ' bilingual article titles, ' +
      visible +
      ' first results, ' +
      failures.length +
      ' not ranked first.'
  );
  assert.deepEqual(
    failures,
    [],
    'The exact visible title should find its own page as the first result'
  );
}
