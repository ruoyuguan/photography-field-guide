import { tap } from './browser-touch.mjs';
import assert from 'node:assert/strict';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { INSTANT_COMPARISON_PATH } from '../src/copy/recording-medium.ts';
import {
  FORMAT_PRESETS,
  HALF_FRAME_COMPARISON_PATH,
  findFormat,
} from '../src/utils/photography/format-comparison.ts';

const closeTo = (actual, expected, tolerance = 1e-8) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `${actual} ≠ ${expected}`
  );

async function publishedTermCount() {
  const directory = new URL('../src/content/glossary/', import.meta.url);
  const files = (await readdir(directory)).filter(file =>
    file.endsWith('.json')
  );
  const records = await Promise.all(
    files.map(async file =>
      JSON.parse(await readFile(new URL(file, directory), 'utf8'))
    )
  );
  return records.filter(record => record.reviewStatus === 'published').length;
}

async function capture(call, evaluate, name, selector) {
  const directory = process.env.PFG_SCREENSHOT_DIR;
  if (!directory) return;
  await evaluate(`(async () => {
    const target = document.querySelector(${JSON.stringify(selector)});
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
    window.scrollBy({ top: -(document.querySelector('header.sticky')?.getBoundingClientRect().bottom ?? 96) - 16, behavior: 'instant' });
    const animations = document.getAnimations().filter(animation => {
      const timing = animation.effect?.getTiming();
      return target.contains(animation.effect?.target) && animation.playState === 'running' && Number.isFinite(timing?.iterations) && Number.isFinite(timing?.duration);
    });
    let timer;
    try {
      await Promise.race([
        (async () => {
          await Promise.all([document.fonts.ready, ...animations.map(animation => animation.finished.catch(() => {}))]);
          if (document.visibilityState === 'visible') {
            await new Promise(requestAnimationFrame);
            await new Promise(requestAnimationFrame);
          }
        })(),
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Taxonomy screenshot did not settle; visibility=' + document.visibilityState)), 3000); }),
      ]);
    } finally { clearTimeout(timer); }
  })()`);
  await mkdir(directory, { recursive: true });
  const { data } = await call('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: false,
  });
  await writeFile(
    resolve(directory, `${name}.png`),
    Buffer.from(data, 'base64')
  );
}

/** Root-path browser regression for camera taxonomy and its linked lessons. */
export async function checkTaxonomy({
  call,
  click,
  evaluate,
  navigate,
  noOverflow,
  search,
  until,
  viewport,
}) {
  const count = await publishedTermCount();
  await viewport(1366, 768);
  await navigate('/cameras/');
  console.log('START taxonomy browser checks: overview loaded');
  const themes = await evaluate(
    `Object.fromEntries(['hs_theme', 'starlight-theme', 'photography-field-guide:theme:v1'].map(key => [key, localStorage.getItem(key)]))`
  );

  async function key(selector, key, code, virtualKey, typedText) {
    await evaluate(`(() => {
      const target = document.querySelector(${JSON.stringify(selector)});
      target.scrollIntoView({ behavior: 'instant', block: 'center' });
      target.focus({ preventScroll: true });
    })()`);
    for (const type of ['keyDown', 'keyUp'])
      await call('Input.dispatchKeyEvent', {
        type,
        key,
        code,
        windowsVirtualKeyCode: virtualKey,
        nativeVirtualKeyCode: virtualKey,
        ...(type === 'keyDown' && typedText ? { text: typedText } : {}),
      });
  }
  async function enter(selector) {
    await key(selector, 'Enter', 'Enter', 13);
  }
  async function toggleSummary(selector) {
    const wasOpen = await evaluate(
      `document.querySelector(${JSON.stringify(selector)}).closest('details').open`
    );
    await key(selector, ' ', 'Space', 32);
    await until(
      `document.querySelector(${JSON.stringify(selector)}).closest('details').open === ${!wasOpen}`
    );
  }
  async function glossaryQuery(value) {
    await evaluate(`(() => {
      const input = document.querySelector('[data-filter-query]');
      input.value = ${JSON.stringify(value)};
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
  }
  async function chooseFormat(side, id) {
    await evaluate(`(() => {
      const select = document.querySelector('[data-format-select="${side}"]');
      select.value = ${JSON.stringify(id)};
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
  }
  async function assertFormat(a, b) {
    await chooseFormat('a', a.id);
    await chooseFormat('b', b.id);
    const actual = await evaluate(`(() => {
      const rect = side => {
        const node = document.querySelector('[data-format-rect="' + side + '"]');
        const style = getComputedStyle(node);
        return {
          ...Object.fromEntries(['width', 'height', 'x', 'y'].map(key => [key, Number(node.getAttribute(key))])),
          stroke: style.stroke,
          dash: style.strokeDasharray,
        };
      };
      const metric = (side, key) => document.querySelector('[data-format-result="' + side + '"] [data-format-metric="' + key + '"]').textContent;
      return { a: rect('a'), b: rect('b'), ratio: Number(document.querySelector('[data-format-ratio]').textContent.replaceAll(',', '')), summary: document.querySelector('[data-format-summary]').textContent, aArea: metric('a', 'area'), bArea: metric('b', 'area'), aCrop: metric('a', 'crop'), bCrop: metric('b', 'crop') };
    })()`);
    const expectedRatio = (b.widthMm * b.heightMm) / (a.widthMm * a.heightMm);
    for (const rect of [actual.a, actual.b])
      assert.notEqual(rect.stroke, 'none');
    assert.notEqual(actual.a.stroke, actual.b.stroke);
    assert.equal(actual.a.dash, 'none');
    assert.notEqual(actual.b.dash, 'none');
    closeTo(actual.a.width / actual.b.width, a.widthMm / b.widthMm);
    closeTo(actual.a.height / actual.b.height, a.heightMm / b.heightMm);
    closeTo(
      (actual.b.width * actual.b.height) / (actual.a.width * actual.a.height),
      expectedRatio
    );
    closeTo(actual.ratio, expectedRatio, 0.00051);
    closeTo(
      Number(actual.aArea.replaceAll(',', '').replace(' mm²', '')),
      a.widthMm * a.heightMm,
      0.0051
    );
    closeTo(
      Number(actual.bArea.replaceAll(',', '').replace(' mm²', '')),
      b.widthMm * b.heightMm,
      0.0051
    );
    closeTo(
      Number(actual.aCrop.replace('×', '')),
      Math.hypot(36, 24) / Math.hypot(a.widthMm, a.heightMm),
      0.00051
    );
    closeTo(
      Number(actual.bCrop.replace('×', '')),
      Math.hypot(36, 24) / Math.hypot(b.widthMm, b.heightMm),
      0.00051
    );
    assert.ok(actual.summary.length > 20);
    assert.equal(
      await evaluate(`document.querySelector('[data-format-error]').hidden`),
      true
    );
  }

  try {
    assert.equal(
      await evaluate(
        `document.querySelectorAll('[data-taxonomy-dimension]').length`
      ),
      16
    );
    assert.equal(
      await evaluate(
        `new Set([...document.querySelectorAll('[data-taxonomy-dimension]')].map(node => node.id)).size`
      ),
      16
    );
    await toggleSummary('[data-taxonomy-dimension] details > summary');
    assert.equal(
      await evaluate(
        `document.querySelector('[data-taxonomy-dimension] details').open`
      ),
      true
    );
    await toggleSummary('[data-taxonomy-dimension] details > summary');
    assert.equal(
      await evaluate(
        `document.querySelector('[data-taxonomy-dimension] details').open`
      ),
      false
    );
    console.log(
      'OK native taxonomy overview disclosure opens and closes with Space'
    );
    await capture(
      call,
      evaluate,
      'taxonomy-en-1366x768',
      '[data-taxonomy-dimension]'
    );
    await enter('a[href="/cameras/lens-system/"]');
    await until(`location.pathname === '/cameras/lens-system/'`);
    await click('a[href="/glossary/fixed-lens/"]');
    await until(`location.pathname === '/glossary/fixed-lens/'`);
    assert.ok(
      await evaluate(`document.body.textContent.includes('zoom and autofocus')`)
    );
    await click('a[href="/glossary/prime-lens/"]');
    await until(`location.pathname === '/glossary/prime-lens/'`);
    assert.ok(
      await evaluate(
        `document.body.textContent.includes('Focus distance and focal length')`
      )
    );
    await click('.language-picker summary');
    await click('a[href="/zh-cn/glossary/prime-lens/"]');
    await until(
      `location.pathname === '/zh-cn/glossary/prime-lens/' && document.documentElement.lang === 'zh-CN'`
    );
    assert.ok(
      await evaluate(`document.body.textContent.includes('定焦不等于不能对焦')`)
    );
    console.log(
      'OK taxonomy16 axes, native keyboard disclosure, fixed-lens→prime distinction and deep Chinese switch'
    );

    for (const query of ['DSLR', '数码单反', '半画幅']) {
      await navigate('/glossary/');
      await until(
        `document.querySelector('[data-filter-form]')?.hidden === false`
      );
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-filter-item]').length`
        ),
        count
      );
      await glossaryQuery(query);
      await until(
        `[...document.querySelectorAll('[data-filter-item]')].filter(item => !item.hidden).length === 1`
      );
      assert.ok(
        await evaluate(
          `document.querySelector('[data-filter-results]').textContent.includes('1')`
        )
      );
      await click('[data-filter-form] button[type="reset"]');
      await until(
        `[...document.querySelectorAll('[data-filter-item]')].filter(item => !item.hidden).length === ${count}`
      );
      assert.equal(
        await evaluate(`document.querySelector('[data-filter-query]').value`),
        ''
      );
    }
    await navigate('/glossary/');
    await until(
      `document.querySelector('[data-filter-form]')?.hidden === false`
    );
    await evaluate(`location.hash = 'full-frame'`);
    await until(`location.hash === '#full-frame'`);
    await glossaryQuery('Full frame');
    assert.deepEqual(
      await evaluate(
        `[...document.querySelectorAll('[data-filter-item]:not([hidden])')].map(item => item.id)`
      ),
      ['full-frame']
    );
    await enter('#full-frame a[href="/glossary/#aps-c"]');
    // The fragment updates before the browser dispatches the hashchange event.
    await until(`location.hash === '#aps-c' &&
      !document.getElementById('aps-c').hidden &&
      document.activeElement.id === 'aps-c' &&
      document.querySelector('[data-filter-query]').value === ''`);

    await evaluate(`history.back()`);
    await until(
      `location.pathname === '/glossary/' && location.hash === '#full-frame' && !document.getElementById('full-frame').hidden`
    );
    console.log(
      'OK filtered glossary link reveals and focuses APS-C, clears its obstructing query, and preserves Back'
    );
    await navigate('/gear/fujifilm-x-t5/');
    assert.equal(
      await evaluate(`document.querySelectorAll('#classification dt').length`),
      7
    );
    assert.equal(
      await evaluate(`document.querySelectorAll('#classification dd').length`),
      7
    );
    assert.equal(
      await evaluate(
        `document.querySelectorAll('[data-camera-classification]').length`
      ),
      7
    );
    assert.ok(
      await evaluate(
        `document.querySelector('#classification a[href="/glossary/x-trans/"]') !== null`
      )
    );
    await click('#classification a[href="/glossary/x-trans/"]');
    await until(`location.pathname === '/glossary/x-trans/'`);
    console.log(
      'OK bilingual abbreviation/alias glossary search and native reset; seven X-T5 dimensions link to concepts'
    );

    async function atCaseLink(path) {
      await until(
        `location.pathname + location.hash === ${JSON.stringify(path)} && document.readyState === 'complete'`
      );
    }
    for (const prefix of ['', '/zh-cn']) {
      await navigate(`${prefix}/cameras/`);
      for (const model of [
        'fujifilm-x-t5',
        'fujifilm-gfx100rf',
        'nikon-d200',
      ]) {
        assert.equal(
          await evaluate(
            `document.querySelectorAll('[data-camera-example="${model}"] dt').length`
          ),
          4
        );
      }
      await click('[data-camera-example="fujifilm-gfx100rf"] a');
      await atCaseLink(`${prefix}/gear/fujifilm-gfx100rf/#classification`);
      assert.ok(
        await evaluate(
          `document.querySelector('main').innerText.includes('35 mm · f/4')`
        )
      );
      assert.ok(
        await evaluate(
          `document.querySelector('main').innerText.includes('43.8 × 32.9 mm')`
        )
      );
      await click('#classification a[href$="/cameras/#camera-examples"]');
      await atCaseLink(`${prefix}/cameras/#camera-examples`);
      await click('[data-camera-example="nikon-d200"] a');
      await atCaseLink(`${prefix}/gear/nikon-d200/#classification`);
      assert.ok(
        await evaluate(
          `document.querySelector('main').innerText.includes('23.6 × 15.8 mm')`
        )
      );
      await click('#classification a[href$="/glossary/ccd/"]');
      await atCaseLink(`${prefix}/glossary/ccd/`);
      await click('main a[href$="/gear/nikon-d200/#classification"]');
      await atCaseLink(`${prefix}/gear/nikon-d200/#classification`);
    }
    console.log('OK bilingual three-camera comparison and CCD example links');

    const challengeQuestions = [
      { id: 'format-and-viewfinder', term: 'dslr', correct: 3 },
      { id: 'fixed-lens-and-focus', term: 'fixed-lens', correct: 1 },
    ];
    const headingId = id => `classification-challenge-${id}`;
    const questionSelector = id =>
      `[data-taxonomy-question]:has(#${headingId(id)})`;
    const formatQuestion = questionSelector(challengeQuestions[0].id);
    const lensQuestion = questionSelector(challengeQuestions[1].id);
    for (const prefix of ['', '/zh-cn']) {
      await navigate(`${prefix}/cameras/`);
      await until(
        `document.querySelector('${formatQuestion} [data-taxonomy-answer-controls]').hidden === false`
      );
      assert.equal(
        await evaluate(
          `document.querySelector('#camera-examples').nextElementSibling.id`
        ),
        'classification-challenge'
      );

      const correct = prefix ? '答对了。' : 'Correct.';
      const incorrect = prefix ? '再想想。' : 'Try again.';
      for (const item of challengeQuestions) {
        const question = questionSelector(item.id);
        assert.equal(
          await evaluate(
            `document.querySelector('${question} [data-static-choices]').hidden`
          ),
          true
        );
        const responses = new Set();
        for (const position of [1, 2, 3]) {
          const choice = `${question} [data-taxonomy-choice]:nth-child(${position})`;
          await key(choice, ' ', 'Space', 32);
          const response = await evaluate(`(() => ({
            feedback: document.querySelector('${question} [role="status"]').textContent,
            selected: document.querySelector('${choice}').getAttribute('aria-pressed'),
            selectedCount: document.querySelectorAll('${question} [aria-pressed="true"]').length,
          }))()`);
          assert.ok(
            response.feedback.startsWith(
              position === item.correct ? correct : incorrect
            ),
            `${prefix || 'en'} ${item.id} choice ${position}: ${JSON.stringify(response)}`
          );
          assert.ok(response.feedback.length > 40);
          assert.equal(response.selected, 'true');
          assert.equal(response.selectedCount, 1);
          responses.add(response.feedback);
        }
        assert.equal(responses.size, 3);
      }

      const lensFeedback = await evaluate(
        `document.querySelector('${lensQuestion} [data-taxonomy-feedback]').textContent`
      );
      await key(`${formatQuestion} [data-taxonomy-retry]`, ' ', 'Space', 32);
      assert.ok(
        await evaluate(`document.activeElement === document.querySelector('${formatQuestion} [data-taxonomy-choice]') &&
        document.querySelector('${formatQuestion} [data-taxonomy-feedback]').textContent === '' &&
        document.querySelector('${formatQuestion} [data-taxonomy-retry]').hidden &&
        !document.querySelector('${formatQuestion} [aria-pressed="true"]')`)
      );
      assert.equal(
        await evaluate(
          `document.querySelector('${lensQuestion} [data-taxonomy-feedback]').textContent`
        ),
        lensFeedback
      );
      await key(
        `${formatQuestion} [data-taxonomy-choice]:nth-child(3)`,
        ' ',
        'Space',
        32
      );
      assert.ok(
        await evaluate(
          `document.querySelector('${formatQuestion} [data-taxonomy-feedback]').textContent.startsWith(${JSON.stringify(correct)})`
        )
      );

      for (const { id, term } of challengeQuestions) {
        await enter(`${questionSelector(id)} [data-taxonomy-reading]`);
        await atCaseLink(`${prefix}/glossary/${term}/`);
        await enter('[data-taxonomy-return]');
        await atCaseLink(`${prefix}/cameras/#${headingId(id)}`);
        await until(`document.activeElement.id === '${headingId(id)}'`);
        assert.ok(
          await evaluate(`document.activeElement.getBoundingClientRect().top >
          (document.querySelector('header.sticky')?.getBoundingClientRect().bottom ?? 0)`)
        );
      }
    }
    console.log(
      'OK bilingual classification questions, all six option explanations, independent retry and keyboard return to each question'
    );

    const halfFrame = findFormat('film-half-frame');
    const apsC = findFormat('aps-c');
    assert.ok(halfFrame && apsC);
    const assertInitialPair = () =>
      evaluate(`(() => {
      const dimensions = side => document.querySelector('[data-format-result="' + side + '"] [data-format-metric="dimensions"]').textContent.trim();
      const rect = side => {
        const element = document.querySelector('[data-format-rect="' + side + '"]');
        return Number(element.getAttribute('width')) / Number(element.getAttribute('height'));
      };
      return dimensions('a') === '17 × 24 mm' && dimensions('b') === '23.5 × 15.7 mm' &&
        rect('a') < 1 && rect('b') > 1 && document.querySelector('[data-format-ratio]').textContent.trim() === '0.904';
    })()`);
    for (const prefix of ['', '/zh-cn']) {
      const gearLink = `${prefix}/gear/pentax-17/#format-example`;
      await navigate(`${prefix}/cameras/`);
      await enter(
        `section:has(#film-half-frame-example) a[href="${gearLink}"]`
      );
      await atCaseLink(gearLink);
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('section[aria-labelledby="gear-specifications"] dt')].map(element => element.textContent.trim())`
        ),
        prefix
          ? ['胶片曝光画面', '一体式镜头', '胶卷规格']
          : ['Film image area', 'Built-in lens', 'Film stock']
      );
      await enter(`main a[href="${prefix}${HALF_FRAME_COMPARISON_PATH}"]`);
      await atCaseLink(`${prefix}${HALF_FRAME_COMPARISON_PATH}`);
      await until(
        `document.querySelector('[data-format-tool]').dataset.initialized === 'true'`
      );
      assert.ok(await assertInitialPair());
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-format-select]')].map(select => select.value)`
        ),
        ['film-half-frame', 'aps-c']
      );
      await assertFormat(halfFrame, apsC);
      await enter(`main a[href="${gearLink}"]`);
      await atCaseLink(gearLink);
      await until(`document.activeElement.id === 'format-example'`);
    }
    await navigate(HALF_FRAME_COMPARISON_PATH);
    await click('.language-picker summary');
    await click(
      `.language-picker a[href="/zh-cn${HALF_FRAME_COMPARISON_PATH}"]`
    );
    await atCaseLink(`/zh-cn${HALF_FRAME_COMPARISON_PATH}`);
    assert.ok(await assertInitialPair());
    console.log(
      'OK bilingual Pentax case, same-scale preset, localized round trip and deep-language switch'
    );

    const filmFormatChoice = (scenario, choice) =>
      `[data-film-format-case="${scenario}"] [data-film-format-choice="${choice}"]`;
    async function readFilmFormatChoice(scenario, choice, expected) {
      const selector = filmFormatChoice(scenario, choice);
      await toggleSummary(`${selector} > summary`);
      const feedback = await evaluate(
        `document.querySelector('${selector} > p').innerText`
      );
      for (const text of expected) assert.ok(feedback.includes(text), feedback);
    }
    async function assertFilmFormatGuide(prefix) {
      for (const [selector, expected] of [
        ['[data-film-layer]', 3],
        ['[data-film-roll]', 2],
        ['[data-film-frame]', 4],
        ['[data-film-format-case]', 3],
        ['[data-film-format-choice]', 6],
      ])
        assert.equal(
          await evaluate(`document.querySelectorAll('${selector}').length`),
          expected
        );
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-film-frame]')].map(node => node.dataset.filmFrame)`
        ),
        ['film-645', 'film-6x6', 'film-6x7', 'film-6x9']
      );
      const frames = await evaluate(`(() => {
        const read = card => {
          const stage = card.querySelector('[data-film-frame-stage]').getBoundingClientRect();
          const outline = card.querySelector('[data-film-frame-outline]').getBoundingClientRect();
          return {
            id: card.dataset.filmFrame,
            widthMm: Number(card.dataset.filmWidth),
            heightMm: Number(card.dataset.filmHeight),
            stageWidth: stage.width,
            width: outline.width,
            height: outline.height,
          };
        };
        return [...document.querySelectorAll('[data-film-frame]')].map(read);
      })()`);
      for (const frame of frames) {
        assert.ok(frame.width > 0 && frame.height > 0);
        closeTo(frame.width / frame.stageWidth, frame.widthMm / 56, 0.002);
        closeTo(
          frame.width / frame.height,
          frame.widthMm / frame.heightMm,
          0.002
        );
      }
      assert.ok(
        await evaluate(`(() => {
          const main = document.querySelector('main').innerText;
          return main.includes('56 × 41.5 mm') && main.includes('55 × 69 mm') &&
            main.includes('56 × 69.5 mm') && main.includes('56 × 82.6 mm') &&
            !document.querySelector('#film-frame-examples').innerText.includes('56 × 84 mm') &&
            main.includes(${JSON.stringify(prefix ? '胶片编号不等于画框尺寸' : 'Film labels are not frame dimensions')});
        })()`)
      );
      for (const url of [
        'https://www.ricoh-imaging.co.jp/english/products/filmcamera/medium/645n2/spec.html',
        'https://fujifilm.jp/personal/filmandcamera/filmcamera/mediumformat/gx680iii/specs.html',
        'https://www.galerie-photo.com/manuels/mamiya_7ii_instructions_manual.pdf#page=43',
        'https://www.cameramanuals.org/fuji_pdf/fujifilm_gw690_iii.pdf#page=8',
        'https://thedarkroom.com/film-formats/220-film/',
      ])
        assert.ok(
          await evaluate(
            `[...document.querySelectorAll('main a')].some(link => link.getAttribute('href') === ${JSON.stringify(url)} && link.target === '_blank' && link.rel.includes('noopener'))`
          ),
          `Missing checked film-format source: ${url}`
        );
    }
    const filmFormatFeedback = prefix =>
      prefix
        ? {
            'larger-frame': ['这把卷片与曝光窗口混淆了。', '56 × 41.5 mm'],
            'check-gate': ['这个方向合适。', '15／16 与 32／33'],
            'exact-centimetres': [
              '这把标称名称当成了精确曝光窗口尺寸。',
              '56 × 69.5 mm',
            ],
            'actual-gate': ['这个方向合适。', '两个 6×7 实例尺寸不同'],
            'both-known': ['这把三类独立信息合并了。', '具体片种及指定工艺'],
            'identify-separately': ['这个方向合适。', '具体片种及其指定工艺'],
          }
        : {
            'larger-frame': [
              'That confuses the roll with the gate.',
              '56 × 41.5 mm',
            ],
            'check-gate': ['That fits the evidence.', '15／16 versus 32／33'],
            'exact-centimetres': [
              'That treats a nominal name as an exact gate measurement.',
              '56 × 69.5 mm',
            ],
            'actual-gate': [
              'That fits the evidence.',
              'different actual dimensions',
            ],
            'both-known': [
              'That combines three separate pieces of information.',
              'exact stock and specified process',
            ],
            'identify-separately': [
              'That fits the evidence.',
              'exact stock and its specified process',
            ],
          };
    for (const prefix of ['', '/zh-cn']) {
      const format = `${prefix}/cameras/format/`;
      await navigate(`${prefix}/cameras/`);
      await enter(`#format a[href="${format}"]`);
      await atCaseLink(format);
      await assertFilmFormatGuide(prefix);
      const feedback = filmFormatFeedback(prefix);
      for (const [scenario, choices] of [
        ['roll-220', ['larger-frame', 'check-gate']],
        ['nominal-6x7', ['exact-centimetres', 'actual-gate']],
        ['stock-process', ['both-known', 'identify-separately']],
      ])
        for (const choice of choices)
          await readFilmFormatChoice(scenario, choice, feedback[choice]);
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-film-format-choice][open]')].map(details => details.dataset.filmFormatChoice)`
        ),
        ['check-gate', 'actual-gate', 'identify-separately']
      );
      for (const { path, back } of [
        {
          path: `${prefix}/learn/sensor-lens/sensor-formats/`,
          back: `${format}#historical-film-formats`,
        },
        { path: `${prefix}/cameras/film-process/`, back: format },
        { path: `${prefix}/cameras/history/`, back: format },
        {
          path: `${prefix}/tools/format-comparison/`,
          back: `${format}#historical-film-formats`,
        },
      ]) {
        try {
          await enter(`main a[href="${path}"]`);
          await atCaseLink(path);
          const backHref = await evaluate(`(() => {
            const expected = ${JSON.stringify(back)};
            return [...document.querySelectorAll('main a')]
              .find(link => link.pathname + link.hash === expected)
              ?.getAttribute('href') ?? null;
          })()`);
          assert.ok(backHref, `Missing resolved return link: ${back}`);
          await enter(`main a[href=${JSON.stringify(backHref)}]`);
          await atCaseLink(back);
          if (back.includes('#')) {
            await until(
              `document.activeElement.id === 'historical-film-formats'`
            );
            assert.ok(
              await evaluate(`(() => {
                const target = document.activeElement.getBoundingClientRect();
                const headerBottom = document.querySelector('header.sticky')?.getBoundingClientRect().bottom ?? 0;
                return target.top >= headerBottom + 4 && target.top < innerHeight - 16;
              })()`)
            );
          }
        } catch (error) {
          error.message += ` (prefix=${JSON.stringify(prefix)}, path=${path}, back=${back})`;
          throw error;
        }
      }
    }
    await navigate('/cameras/format/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/format/"]');
    await atCaseLink('/zh-cn/cameras/format/');
    await assertFilmFormatGuide('/zh-cn');
    await capture(
      call,
      evaluate,
      'film-formats-zh-1366x768',
      '#film-frame-examples'
    );
    await search('/learn/', 'PENTAX 645NII', '/cameras/format/');
    await search('/zh-cn/learn/', '胶片编号', '/zh-cn/cameras/format/');
    console.log(
      'OK D04 film packaging, nominal names, four common-scale actual frames, all bilingual feedback, checked sources, four round trips, deep language switch and search'
    );

    const recordingQuestion = '[data-recording-self-check] > summary';
    const recordingAnswer = '[data-recording-self-check] > p';
    async function assertRecordingFlows() {
      assert.deepEqual(
        await evaluate(`[...document.querySelectorAll('[data-recording-example]')]
        .map(card => [card.dataset.recordingExample, card.querySelectorAll('dt').length])`),
        [
          ['pentax-17', 3],
          ['instax-mini-99', 3],
          ['instax-mini-evo', 3],
        ]
      );
      assert.ok(
        await evaluate(`(() => {
        const section = document.querySelector('section[aria-labelledby="instant-film-comparison"]');
        return section.textContent.includes('62 × 46 mm') && section.textContent.includes('86 × 54 mm') &&
          section.querySelector('[data-recording-example="instax-mini-99"] dl').textContent.includes('instax mini') &&
          section.querySelector('[data-recording-example="instax-mini-evo"] dl').textContent.includes('microSD');
      })()`)
      );
    }
    for (const prefix of ['', '/zh-cn']) {
      const compare = `${prefix}${INSTANT_COMPARISON_PATH}`;
      const pentax = `${prefix}/gear/pentax-17/#format-example`;
      await navigate(`${prefix}/cameras/`);
      await enter(`#film-process a[href="${compare}"]`);
      await atCaseLink(compare);
      await until(`document.activeElement.id === 'instant-film-comparison'`);
      await assertRecordingFlows();
      await toggleSummary(recordingQuestion);
      assert.ok(
        await evaluate(
          `document.querySelector('${recordingAnswer}').innerText.includes(${JSON.stringify(prefix ? '机身内存' : 'internal memory')})`
        )
      );
      await enter(`[data-recording-example="pentax-17"] a[href="${pentax}"]`);
      await atCaseLink(pentax);
      await enter(`main a[href="${compare}"]`);
      await atCaseLink(compare);
    }
    await navigate('/cameras/recording-medium/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/recording-medium/"]');
    await atCaseLink('/zh-cn/cameras/recording-medium/');
    await assertRecordingFlows();
    await capture(
      call,
      evaluate,
      'recording-medium-zh-1366x768',
      '#instant-film-comparison'
    );
    console.log(
      'OK bilingual recording paths, print dimensions, native answer and Pentax round trip'
    );

    const filmQuestion = '[data-film-process-self-check] > summary';
    const filmAnswer = '[data-film-process-self-check] > p';
    async function assertFilmComparison(prefix) {
      const bwNegative = prefix ? '黑白负片' : 'Black-and-white negative';
      const bwDevelopment = prefix ? '黑白冲洗' : 'B&W development';
      assert.deepEqual(
        await evaluate(`['hp5-plus', 'xp2-super'].map(id =>
          [...document.querySelectorAll('[data-film-process-example="' + id + '"] td')]
            .map(cell => cell.textContent.trim())
        )`),
        [
          [bwDevelopment, bwNegative],
          ['C-41', bwNegative],
        ]
      );
    }
    async function assertFilmAnswer(prefix) {
      const answer = await evaluate(
        `document.querySelector('${filmAnswer}').innerText`
      );
      assert.match(answer, /C-41/);
      assert.ok(
        answer.includes(prefix ? '另问扫描服务' : 'Ask for scans separately')
      );
    }
    for (const prefix of ['', '/zh-cn']) {
      const film = `${prefix}/cameras/film-process/`;
      const instant = `${prefix}${INSTANT_COMPARISON_PATH}`;
      await navigate(`${prefix}/cameras/`);
      await enter(`#film-process a[href="${film}"]`);
      await atCaseLink(film);
      await assertFilmComparison(prefix);
      await toggleSummary(filmQuestion);
      await assertFilmAnswer(prefix);
      await enter(`main a[href="${instant}"]`);
      await atCaseLink(instant);
      await enter(`main a[href="${film}"]`);
      await atCaseLink(film);
      const format = `${prefix}/cameras/format/`;
      await enter(`main a[href="${format}"]`);
      await atCaseLink(format);
      await enter(`main a[href="${film}"]`);
      await atCaseLink(film);
    }
    await navigate('/cameras/film-process/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/film-process/"]');
    await atCaseLink('/zh-cn/cameras/film-process/');
    await assertFilmComparison('/zh-cn');
    await capture(
      call,
      evaluate,
      'film-process-zh-1366x768',
      '#film-process-examples'
    );
    console.log(
      'OK film process guide, bilingual deep link, keyboard self-check and round trips with recording medium and format'
    );

    await search('/learn/', 'XP2 Super', '/cameras/film-process/');
    await search(
      '/zh-cn/learn/',
      '胶片类型与工艺',
      '/zh-cn/cameras/film-process/'
    );
    await navigate('/cameras/film-process/');
    await viewport(320, 640);
    await noOverflow('/cameras/film-process/ at 320x640');
    await viewport(1366, 768);

    const shutterQuestion = '[data-shutter-self-check] > summary';
    const flashQuestion = '[data-flash-self-check] > summary';
    async function assertFlashGeometry() {
      const { full, slit } = await evaluate(`(() => {
        const read = id => {
          const panel = document.querySelector('[data-flash-panel="' + id + '"]');
          const attrs = selector => {
            const rect = panel.querySelector(selector);
            return Object.fromEntries(['x', 'y', 'width', 'height'].map(key => [key, Number(rect.getAttribute(key))]));
          };
          const opening = panel.querySelector('[data-flash-opening]');
          return {
            frame: attrs('[data-flash-frame]'),
            opening: attrs('[data-flash-opening]'),
            visible: opening.getBoundingClientRect().width > 0 && opening.getBoundingClientRect().height > 0,
          };
        };
        return { full: read('full-open'), slit: read('traveling-slit') };
      })()`);
      assert.ok(full.visible && slit.visible);
      assert.deepEqual(full.frame, slit.frame);
      assert.deepEqual(full.opening, full.frame);
      assert.equal(slit.opening.x, slit.frame.x);
      assert.equal(slit.opening.width, slit.frame.width);
      assert.ok(slit.opening.y > slit.frame.y);
      assert.ok(
        slit.opening.y + slit.opening.height < slit.frame.y + slit.frame.height
      );
    }
    async function assertFlashAnswer(prefix) {
      const answer = await evaluate(
        `document.querySelector('[data-flash-self-check] > p').innerText`
      );
      assert.ok(answer.includes(prefix ? '普通同步上限' : 'normal sync limit'));
      assert.ok(answer.includes(prefix ? '更慢的设置' : 'a slower one'));
    }
    async function assertShutterTiming() {
      const panels = await evaluate(`Object.fromEntries(
        [...document.querySelectorAll('[data-shutter-panel]')].map(panel => [
          panel.dataset.shutterPanel,
          [...panel.querySelectorAll('[data-shutter-exposure]')].map(bar => ({
            start: Number(bar.getAttribute('x')),
            duration: Number(bar.getAttribute('width')),
            visible: bar.getBoundingClientRect().width > 0,
          })),
        ])
      )`);
      const [long, short, global] = [
        panels['rolling-long'],
        panels['rolling-short'],
        panels['global-short'],
      ];
      for (const rows of [long, short, global]) {
        assert.equal(rows.length, 3);
        assert.ok(
          rows.every(
            row =>
              row.visible &&
              row.duration > 0 &&
              row.duration === rows[0].duration
          )
        );
      }
      assert.ok(long[0].start < long[1].start && long[1].start < long[2].start);
      assert.deepEqual(
        short.map(row => row.start),
        long.map(row => row.start)
      );
      assert.ok(short[0].duration < long[0].duration);
      assert.ok(
        global.every(
          row =>
            row.start === global[0].start && row.duration === short[0].duration
        )
      );
    }
    async function assertShutterAnswer(prefix) {
      const answer = await evaluate(
        `document.querySelector('[data-shutter-self-check] > p').innerText`
      );
      assert.ok(
        answer.includes(prefix ? '边缘可能更清晰' : 'edges can look sharper')
      );
      assert.ok(
        answer.includes(prefix ? '仍可能看起来是斜的' : 'can still lean')
      );
    }
    for (const prefix of ['', '/zh-cn']) {
      const shutter = `${prefix}/cameras/shutter/`;
      await navigate(`${prefix}/cameras/`);
      await enter(`#shutter a[href="${shutter}"]`);
      await atCaseLink(shutter);
      await assertShutterTiming();
      await toggleSummary(shutterQuestion);
      await assertShutterAnswer(prefix);
      for (const lesson of [
        `${prefix}/learn/exposure/shutter-speed/`,
        `${prefix}/learn/getting-started/digital-camera-works/`,
      ]) {
        await enter(`main a[href="${lesson}"]`);
        await atCaseLink(lesson);
        await enter('main a[href$="/cameras/shutter/#shutter-timing"]');
        await atCaseLink(`${shutter}#shutter-timing`);
      }
      await enter('main a[href="#flash-sync"]');
      await atCaseLink(`${shutter}#flash-sync`);
      await until(`document.activeElement.id === 'flash-sync'`);
      await assertFlashGeometry();
      await toggleSummary(flashQuestion);
      await assertFlashAnswer(prefix);
      const lesson = `${prefix}/learn/exposure/shutter-speed/`;
      await enter(`main a[href="${lesson}"]`);
      await atCaseLink(lesson);
      await enter('main a[href$="/cameras/shutter/#flash-sync"]');
      await atCaseLink(`${shutter}#flash-sync`);
    }
    await navigate('/cameras/shutter/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/shutter/"]');
    await atCaseLink('/zh-cn/cameras/shutter/');
    await assertShutterTiming();
    await capture(
      call,
      evaluate,
      'shutter-timing-zh-1366x768',
      '#shutter-timing'
    );
    await capture(call, evaluate, 'flash-sync-zh-1366x768', '#flash-sync');
    await search('/learn/', 'flash sync', '/cameras/shutter/');
    await search('/zh-cn/learn/', '闪光同步', '/zh-cn/cameras/shutter/');
    console.log(
      'OK flash sync coverage geometry, anchored lesson return, keyboard answer and bilingual search'
    );
    await search('/learn/', 'shutter systems', '/cameras/shutter/');
    await search('/zh-cn/learn/', '快门系统', '/zh-cn/cameras/shutter/');
    console.log(
      'OK shutter timing geometry, keyboard self-check, lesson round trips and bilingual search'
    );

    const focusChoice = (scenario, choice) =>
      `[data-focus-case="${scenario}"] [data-focus-choice="${choice}"]`;
    async function readFocusChoice(scenario, choice, expected) {
      const selector = focusChoice(scenario, choice);
      await toggleSummary(`${selector} > summary`);
      const feedback = await evaluate(
        `document.querySelector('${selector} > p').innerText`
      );
      assert.ok(feedback.includes(expected), feedback);
    }
    for (const prefix of ['', '/zh-cn']) {
      const focus = `${prefix}/cameras/focusing/`;
      const pentax = `${prefix}/gear/pentax-17/#classification`;
      const lesson = `${prefix}/learn/image-quality/autofocus/`;
      await navigate(`${prefix}/cameras/`);
      await enter(`#focusing a[href="${focus}"]`);
      await atCaseLink(focus);
      await readFocusChoice(
        'too-close',
        'half-press',
        prefix ? '无法把对焦距离调近' : 'cannot move its focus closer'
      );
      await readFocusChoice(
        'too-close',
        'step-back',
        prefix ? '进入建议的拍摄距离' : 'in the recommended distance range'
      );
      await readFocusChoice(
        'pentax-zone',
        'af-area',
        prefix ? '画面的哪里找主体' : 'where an AF camera looks in the frame'
      );
      await readFocusChoice(
        'pentax-zone',
        'nearer-preset',
        prefix ? '选较近的距离档' : 'Turn the zone ring'
      );
      await readFocusChoice(
        'approaching',
        'af-s',
        prefix ? '保持该距离' : 'holds that distance'
      );
      await readFocusChoice(
        'approaching',
        'af-c',
        prefix
          ? '随主体距离变化更新'
          : 'keeps updating for changes in subject distance'
      );
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-focus-choice][open]')].map(details => details.dataset.focusChoice)`
        ),
        ['step-back', 'nearer-preset', 'af-c']
      );
      await enter(`[data-focus-method="manual-zones"] a[href="${pentax}"]`);
      await atCaseLink(pentax);
      await enter(`[data-camera-classification="focusing"] a[href="${focus}"]`);
      await atCaseLink(focus);
      await enter(`main a[href="${lesson}"]`);
      await atCaseLink(lesson);
      await enter('main a[href$="/cameras/focusing/#focus-distance"]');
      await atCaseLink(`${focus}#focus-distance`);
    }
    await navigate('/cameras/focusing/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/focusing/"]');
    await atCaseLink('/zh-cn/cameras/focusing/');
    await capture(
      call,
      evaluate,
      'focusing-guide-zh-1366x768',
      '#focus-distance'
    );
    await search('/learn/', 'focusing systems', '/cameras/focusing/');
    await search('/zh-cn/learn/', '对焦系统', '/zh-cn/cameras/focusing/');
    console.log(
      'OK focusing guide and both-language option feedback, independent cases, links and search'
    );

    const exposureChoice = (scenario, choice) =>
      `[data-exposure-case="${scenario}"] [data-exposure-choice="${choice}"]`;
    async function readExposureChoice(scenario, choice, expected) {
      const selector = exposureChoice(scenario, choice);
      await toggleSummary(`${selector} > summary`);
      const feedback = await evaluate(
        `document.querySelector('${selector} > p').innerText`
      );
      assert.ok(feedback.includes(expected), feedback);
    }
    for (const prefix of ['', '/zh-cn']) {
      const exposure = `${prefix}/cameras/exposure-control/`;
      const links = [
        `${prefix}/learn/exposure/pasm-modes/`,
        `${prefix}/learn/exposure/exposure-compensation/`,
        `${prefix}/learn/exposure/shutter-speed/`,
        `${prefix}/learn/exposure/iso/`,
        `${prefix}/tools/exposure-stops/`,
      ];
      await navigate(`${prefix}/cameras/`);
      await enter(`#exposure-control a[href="${exposure}"]`);
      await atCaseLink(exposure);
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-exposure-control]').length`
        ),
        5
      );
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-exposure-scenario]').length`
        ),
        2
      );
      await readExposureChoice(
        'moving-blur',
        'stabilize-only',
        prefix ? '不能凝固行走的人' : 'cannot freeze the walking person'
      );
      await readExposureChoice(
        'moving-blur',
        'subject-shutter',
        prefix ? '先按想记录的运动效果' : 'Choose a shutter time'
      );
      await readExposureChoice(
        'automatic-target',
        'positive-compensation',
        prefix ? '正补偿要求更亮' : 'requests a brighter target'
      );
      await readExposureChoice(
        'automatic-target',
        'negative-compensation',
        prefix ? '负补偿要求更暗' : 'requests a darker automatic target'
      );
      await readExposureChoice(
        'moving-bracket',
        'identical-frames',
        prefix ? '不同时刻拍摄' : 'captured at different times'
      );
      await readExposureChoice(
        'moving-bracket',
        'review-alternatives',
        prefix ? '提供备选或后期合成素材' : 'alternatives or material'
      );
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-exposure-choice][open]')].map(details => details.dataset.exposureChoice)`
        ),
        ['subject-shutter', 'negative-compensation', 'review-alternatives']
      );
      for (const path of links) {
        await enter(`main a[href="${path}"]`);
        await atCaseLink(path);
        await navigate(exposure);
      }
      await navigate(exposure);
      assert.ok(
        await evaluate(
          `document.querySelector('main').innerText.includes(${JSON.stringify(prefix ? '手动曝光并不等于整台相机都是纯机械的' : 'Manual exposure therefore does not mean an entirely mechanical camera')})`
        )
      );
    }
    await navigate('/cameras/exposure-control/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/exposure-control/"]');
    await atCaseLink('/zh-cn/cameras/exposure-control/');
    await capture(
      call,
      evaluate,
      'exposure-control-zh-1366x768',
      '#exposure-control-guide'
    );
    await search(
      '/learn/',
      'exposure control stabilization',
      '/cameras/exposure-control/'
    );
    await search(
      '/zh-cn/learn/',
      '曝光 控制 防抖',
      '/zh-cn/cameras/exposure-control/'
    );
    console.log(
      'OK exposure control guide, bilingual native feedback, direct routes, learning links, language switching and search'
    );

    const formChoice = (scenario, choice) =>
      `[data-camera-form-case="${scenario}"] [data-camera-form-choice="${choice}"]`;
    async function readFormChoice(scenario, choice, expected) {
      const selector = formChoice(scenario, choice);
      await toggleSummary(`${selector} > summary`);
      const feedback = await evaluate(
        `document.querySelector('${selector} > p').innerText`
      );
      assert.ok(feedback.includes(expected), feedback);
    }
    async function assertCarryComparison() {
      const comparison =
        await evaluate(`[...document.querySelectorAll('[data-camera-form-example]')].map(card => {
        const bar = card.querySelector('[data-camera-form-mass-bar]');
        const mass = card.querySelector('[data-camera-form-mass]');
        return {
          id: card.dataset.cameraFormExample,
          grams: Number(mass.dataset.cameraFormMass),
          fraction: bar.getBoundingClientRect().width / bar.parentElement.getBoundingClientRect().width
        };
      })`);
      assert.deepEqual(
        comparison.map(({ id, grams }) => [id, grams]),
        [
          ['rx100-vii', 302],
          ['p950', 1005],
          ['x-t5-kit', 797],
        ]
      );
      for (const { grams, fraction } of comparison)
        closeTo(fraction, grams / 1005, 0.002);
    }
    for (const prefix of ['', '/zh-cn']) {
      const form = `${prefix}/cameras/form-factor/`;
      const lensSystem = `${prefix}/cameras/lens-system/`;
      const gear = `${prefix}/gear/fujifilm-x-t5/#classification`;
      const lens = `${prefix}/gear/fujifilm-xf16-50/`;
      await navigate(`${prefix}/cameras/`);
      await enter(`#form-factor a[href="${form}"]`);
      await atCaseLink(form);
      await assertCarryComparison();
      await readFormChoice(
        'small-bag',
        'body-only',
        prefix ? '还要带上镜头' : 'the lens still has to fit'
      );
      await readFormChoice('small-bag', 'assembled-kit', '797 g');
      await readFormChoice(
        'one-lens',
        'form-label',
        prefix ? '也称它为桥式相机' : 'calls it a bridge camera'
      );
      await readFormChoice(
        'one-lens',
        'equivalent-range',
        prefix ? '长焦端能取更窄' : 'gives a tighter view'
      );
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-camera-form-choice][open]')].map(details => details.dataset.cameraFormChoice)`
        ),
        ['assembled-kit', 'equivalent-range']
      );
      await enter(`[data-camera-form-example="x-t5-kit"] a[href="${lens}"]`);
      await atCaseLink(lens);
      await navigate(form);
      await enter(`[data-camera-form-example="x-t5-kit"] a[href="${gear}"]`);
      await atCaseLink(gear);
      await enter(
        `[data-camera-classification="lens-system"] a[href="${lensSystem}"]`
      );
      await atCaseLink(lensSystem);
      await enter(`main a[href="${form}"]`);
      await atCaseLink(form);
    }
    await navigate('/cameras/form-factor/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/form-factor/"]');
    await atCaseLink('/zh-cn/cameras/form-factor/');
    await capture(
      call,
      evaluate,
      'camera-forms-zh-1366x768',
      '#camera-form-examples'
    );
    await search('/learn/', 'body product form', '/cameras/form-factor/');
    await search(
      '/zh-cn/learn/',
      '机身与产品形态',
      '/zh-cn/cameras/form-factor/'
    );
    console.log(
      'OK camera form kit masses and common scale, bilingual options, search and gear links'
    );

    const applicationChoice = (scenario, choice) =>
      `[data-application-case="${scenario}"] [data-application-choice="${choice}"]`;
    async function readApplicationChoice(scenario, choice, expected) {
      const selector = applicationChoice(scenario, choice);
      await toggleSummary(`${selector} > summary`);
      const feedback = await evaluate(
        `document.querySelector('${selector} > p').innerText`
      );
      assert.ok(feedback.includes(expected), feedback);
    }
    for (const prefix of ['', '/zh-cn']) {
      const applications = `${prefix}/cameras/applications/`;
      const lessons = [
        `${prefix}/learn/getting-started/what-is-photography/`,
        `${prefix}/learn/composition/understanding-light/`,
        `${prefix}/learn/composition/subject-and-background/`,
        `${prefix}/learn/exposure/shutter-speed/`,
        `${prefix}/learn/image-quality/autofocus/`,
        `${prefix}/learn/field-practice/neighborhood-story/`,
      ];
      await navigate(`${prefix}/cameras/`);
      await enter(`#applications a[href="${applications}"]`);
      await atCaseLink(applications);
      for (const [selector, expected] of [
        ['[data-application-constraint]', 6],
        ['[data-application-group]', 4],
        ['[data-application-field]', 16],
        ['[data-application-example]', 4],
      ])
        assert.equal(
          await evaluate(`document.querySelectorAll('${selector}').length`),
          expected
        );
      assert.ok(
        await evaluate(
          `document.querySelector('main').innerText.includes(${JSON.stringify(prefix ? '先写清拍摄任务' : 'Start with the photographic brief')})`
        )
      );
      for (const [scenario, choice, expected] of [
        [
          'shared-camera',
          'separate-categories',
          prefix
            ? '同一台相机可以支持两项任务'
            : 'One camera can support both tasks',
        ],
        [
          'shared-camera',
          'define-briefs',
          prefix
            ? '拍故事时观察关系与语境'
            : 'For the story, observe relationships',
        ],
        [
          'wildlife-distance',
          'keep-approaching',
          prefix
            ? '不能消除拍摄者造成的干扰'
            : 'does not remove the disturbance',
        ],
        [
          'wildlife-distance',
          'back-away',
          prefix
            ? '行为改变视为距离过近的信号'
            : 'change in behavior as a sign',
        ],
        [
          'measurement',
          'vivid-image',
          prefix ? '不能证明测量' : 'do not demonstrate that a measurement',
        ],
        [
          'measurement',
          'calibration',
          prefix
            ? '已知参照和有代表性的零件'
            : 'known references and representative parts',
        ],
      ])
        await readApplicationChoice(scenario, choice, expected);
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-application-choice][open]')].map(details => details.dataset.applicationChoice)`
        ),
        ['define-briefs', 'back-away', 'calibration']
      );
      for (const path of lessons) {
        await enter(`main a[href="${path}"]`);
        await atCaseLink(path);
        await navigate(applications);
      }
      for (const id of ['light', 'subject', 'story', 'review']) {
        const practice = `${prefix}/practice/${{ light: 'light-direction', subject: 'subject-background', story: 'neighborhood-story', review: 'photo-review' }[id]}/`;
        await enter(`[data-application-practice="${id}"]`);
        await atCaseLink(practice);
        await navigate(applications);
      }
    }
    await navigate('/cameras/applications/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/applications/"]');
    await atCaseLink('/zh-cn/cameras/applications/');
    await capture(
      call,
      evaluate,
      'applications-zh-1366x768',
      '#application-brief'
    );
    await search(
      '/learn/',
      'photographic applications wildlife',
      '/cameras/applications/'
    );
    await search(
      '/zh-cn/learn/',
      '摄影用途与专业领域',
      '/zh-cn/cameras/applications/'
    );
    console.log(
      'OK application briefs, all16 fields, bilingual native feedback, six lessons, four practices and search'
    );

    const specializedChoice = (scenario, choice) =>
      `[data-specialized-case="${scenario}"] [data-specialized-choice="${choice}"]`;
    async function readSpecializedChoice(scenario, choice, expected) {
      const selector = specializedChoice(scenario, choice);
      await toggleSummary(`${selector} > summary`);
      const feedback = await evaluate(
        `document.querySelector('${selector} > p').innerText`
      );
      for (const text of expected) assert.ok(feedback.includes(text), feedback);
    }
    const specializedFields = [
      'panoramic',
      'stereoscopic',
      'light-field',
      'infrared',
      'thermal',
      'ultraviolet',
      'multispectral',
      'hyperspectral',
      'x-ray',
      'time-of-flight',
      'depth',
      'event',
      'high-speed',
      'gated',
      'photon-counting',
      'line-scan',
      'tdi',
    ];
    for (const prefix of ['', '/zh-cn']) {
      const specialized = `${prefix}/cameras/specialized-imaging/`;
      const lessons = [
        `${prefix}/learn/getting-started/digital-camera-works/`,
        `${prefix}/learn/exposure/shutter-speed/`,
        `${prefix}/learn/exposure/iso/`,
        `${prefix}/learn/sensor-lens/equivalent-focal-length/`,
      ];
      await navigate(`${prefix}/cameras/`);
      await enter(`#specialized-imaging a[href="${specialized}"]`);
      await atCaseLink(specialized);
      for (const [selector, expected] of [
        ['[data-specialized-question]', 5],
        ['[data-specialized-group]', 4],
        ['[data-specialized-field]', 17],
        ['[data-specialized-case]', 3],
        ['[data-specialized-choice]', 6],
      ])
        assert.equal(
          await evaluate(`document.querySelectorAll('${selector}').length`),
          expected
        );
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-specialized-field]')].map(node => node.dataset.specializedField)`
        ),
        specializedFields
      );
      assert.ok(
        await evaluate(
          `document.querySelector('main').innerText.includes(${JSON.stringify(prefix ? '先看测量信息，再看图像效果' : 'Read the measurement before the image')})`
        )
      );
      const feedback = prefix
        ? {
            'temperature-from-near-ir': [
              '这混淆了不同的红外信号。',
              '反射阳光的近红外测量',
            ],
            'reflectance-from-near-ir': ['这个方向合适。', '受控条件'],
            'fixed-rate-high-speed': [
              '这描述的是另一种数据模型。',
              '异步事件流',
            ],
            'asynchronous-events': ['这个方向合适。', '独立、异步'],
            'ordinary-line-scan': ['这遗漏了积分方法。', '空间采样'],
            'synchronized-tdi': [
              '这个方向合适。',
              '累积同一运动物体的多次曝光',
            ],
          }
        : {
            'temperature-from-near-ir': [
              'That mixes different infrared signals.',
              'reflected sunlight',
            ],
            'reflectance-from-near-ir': ['That fits.', 'controlled conditions'],
            'fixed-rate-high-speed': [
              'That describes a different data model.',
              'asynchronous event stream',
            ],
            'asynchronous-events': [
              'That fits.',
              'independently and asynchronously',
            ],
            'ordinary-line-scan': [
              'That leaves out the integration method.',
              'spatial sampling',
            ],
            'synchronized-tdi': [
              'That fits.',
              'accumulating multiple exposures',
            ],
          };
      for (const [scenario, choices] of [
        [
          'spectral-leaf',
          ['temperature-from-near-ir', 'reflectance-from-near-ir'],
        ],
        ['event-or-frame', ['fixed-rate-high-speed', 'asynchronous-events']],
        ['moving-web', ['ordinary-line-scan', 'synchronized-tdi']],
      ])
        for (const choice of choices)
          await readSpecializedChoice(scenario, choice, feedback[choice]);
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-specialized-choice][open]')].map(details => details.dataset.specializedChoice)`
        ),
        ['reflectance-from-near-ir', 'asynchronous-events', 'synchronized-tdi']
      );
      for (const path of lessons) {
        await enter(`main a[href="${path}"]`);
        await atCaseLink(path);
        await navigate(specialized);
      }
    }
    await navigate('/cameras/specialized-imaging/');
    await click('.language-picker summary');
    await click(
      '.language-picker a[href="/zh-cn/cameras/specialized-imaging/"]'
    );
    await atCaseLink('/zh-cn/cameras/specialized-imaging/');
    await capture(
      call,
      evaluate,
      'specialized-imaging-zh-1366x768',
      '#specialized-measurement'
    );
    await search(
      '/learn/',
      'specialized imaging event',
      '/cameras/specialized-imaging/'
    );
    await search(
      '/zh-cn/learn/',
      '特殊成像系统',
      '/zh-cn/cameras/specialized-imaging/'
    );
    console.log(
      'OK specialized-imaging five questions, seventeen fields, all bilingual feedback, four lessons, deep language switch and search'
    );

    const workflowChoice = (scenario, choice) =>
      `[data-workflow-case="${scenario}"] [data-workflow-choice="${choice}"]`;
    async function readWorkflowChoice(scenario, choice, expected) {
      const selector = workflowChoice(scenario, choice);
      await toggleSummary(`${selector} > summary`);
      const feedback = await evaluate(
        `document.querySelector('${selector} > p').innerText`
      );
      for (const text of expected) assert.ok(feedback.includes(text), feedback);
    }
    const workflowStages = [
      'capture',
      'develop',
      'master',
      'deliver',
      'preserve',
    ];
    const workflowQuestions = [
      'capture',
      'container-codec',
      'color-transform',
      'master-delivery',
      'process',
    ];
    const workflowGroups = [
      'capture-containers',
      'encoding-context',
      'color-render',
      'scanning-finishing',
    ];
    const workflowFields = [
      'raw',
      'dng',
      'jpeg',
      'heif',
      'tiff',
      'compression',
      'metadata-exif',
      'color-space',
      'color-profile',
      'white-balance',
      'film-simulation',
      'lut',
      'log-video',
      'film-scanning',
      'digital-darkroom',
      'computational-photography',
    ];
    for (const prefix of ['', '/zh-cn']) {
      const workflow = `${prefix}/cameras/workflow/`;
      const lessons = [
        `${prefix}/learn/image-quality/raw-jpeg-exif/`,
        `${prefix}/learn/image-quality/film-simulations/`,
        `${prefix}/learn/workflow/lightweight-editing/`,
        `${prefix}/learn/workflow/backup-and-export/`,
      ];
      await navigate(`${prefix}/cameras/`);
      await enter(`#workflow a[href="${workflow}"]`);
      await atCaseLink(workflow);
      for (const [selector, expected] of [
        ['[data-workflow-stage]', 5],
        ['[data-workflow-question]', 5],
        ['[data-workflow-group]', 4],
        ['[data-workflow-field]', 16],
        ['[data-workflow-case]', 3],
        ['[data-workflow-choice]', 6],
      ])
        assert.equal(
          await evaluate(`document.querySelectorAll('${selector}').length`),
          expected
        );
      for (const [attribute, expected] of [
        ['workflowStage', workflowStages],
        ['workflowQuestion', workflowQuestions],
        ['workflowGroup', workflowGroups],
        ['workflowField', workflowFields],
      ])
        assert.deepEqual(
          await evaluate(
            `[...document.querySelectorAll('[data-${attribute.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase())}')].map(node => node.dataset.${attribute})`
          ),
          expected
        );
      assert.ok(
        await evaluate(
          `document.querySelector('main').innerText.includes(${JSON.stringify(prefix ? '沿着影像流程看，不只看扩展名' : 'Follow the image, not just the file extension')})`
        )
      );
      const feedback = prefix
        ? {
            'extension-proves-lossless': [
              '这过度解读了扩展名。',
              '无损压缩与有损压缩',
            ],
            'check-recording-method': ['这个方向合适。', '马赛克或线性数据'],
            'heif-always-hevc': [
              '这把容器与一种可能的编码混淆了。',
              'HEVC、AVC 与 JPEG',
            ],
            'identify-container-and-codec': [
              '这个方向合适。',
              '封装方式、编码图像与支持要求',
            ],
            'any-lut-fixes-log': ['这遗漏了输入与目标条件。', 'LogC3 与 LogC4'],
            'identify-transform': ['这个方向合适。', '实际源与目标设计的变换'],
          }
        : {
            'extension-proves-lossless': [
              'That reads too much into the extension.',
              'lossless compressed and lossy compressed',
            ],
            'check-recording-method': ['That fits.', 'mosaic or linear data'],
            'heif-always-hevc': [
              'That confuses the container with one possible codec.',
              'HEVC, AVC and JPEG',
            ],
            'identify-container-and-codec': [
              'That fits.',
              'wrapper from the encoded image',
            ],
            'any-lut-fixes-log': [
              'That leaves out the input and target conditions.',
              'LogC3 from LogC4',
            ],
            'identify-transform': [
              'That fits.',
              'actual source and destination',
            ],
          };
      for (const [scenario, choices] of [
        [
          'raw-compression',
          ['extension-proves-lossless', 'check-recording-method'],
        ],
        ['heif-codec', ['heif-always-hevc', 'identify-container-and-codec']],
        ['log-lut', ['any-lut-fixes-log', 'identify-transform']],
      ])
        for (const choice of choices)
          await readWorkflowChoice(scenario, choice, feedback[choice]);
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-workflow-choice][open]')].map(details => details.dataset.workflowChoice)`
        ),
        [
          'check-recording-method',
          'identify-container-and-codec',
          'identify-transform',
        ]
      );
      for (const path of lessons) {
        await enter(`main a[href="${path}"]`);
        await atCaseLink(path);
        await navigate(workflow);
      }
    }
    await navigate('/cameras/workflow/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/workflow/"]');
    await atCaseLink('/zh-cn/cameras/workflow/');
    await capture(call, evaluate, 'workflow-zh-1366x768', '#image-workflow');
    await search('/learn/', 'image files workflow log', '/cameras/workflow/');
    await search(
      '/zh-cn/learn/',
      '影像文件与工作流',
      '/zh-cn/cameras/workflow/'
    );
    console.log(
      'OK workflow five stages and questions, sixteen ordered fields, all bilingual feedback, four lessons, deep language switch and search'
    );

    const historyChoice = (scenario, choice) =>
      `[data-history-case="${scenario}"] [data-history-choice="${choice}"]`;
    async function readHistoryChoice(scenario, choice, expected) {
      const selector = historyChoice(scenario, choice);
      await toggleSummary(`${selector} > summary`);
      const feedback = await evaluate(
        `document.querySelector('${selector} > p').innerText`
      );
      for (const text of expected) assert.ok(feedback.includes(text), feedback);
    }
    const historyEras = [
      'roll-film',
      'ur-leica',
      'leica-i',
      'leica-ii',
      'retina-135',
      'nikon-f',
      'kodak-digital-prototype',
      'canon-ae1',
      'konica-c35af',
      'cmos-active-pixel',
      'nikon-d1',
      'lumix-g1',
      'hdr-plus',
      'gfx-50s',
    ];
    const historyTopics = [
      'sheet-roll-cartridge',
      'film-slr',
      'rangefinder',
      'automation',
      'early-digital',
      'cmos',
      'dslr-mirrorless',
      'digital-medium-format',
      'computational-photography',
    ];
    const historyFeedback = prefix =>
      prefix
        ? {
            'prototype-proves-release': [
              '这把原型与产品上市混淆了。',
              '从未投入生产',
            ],
            'verify-release-separately': [
              '这个方向合适。',
              '1914 年 Ur-Leica 与 1925 年 Leica I',
            ],
            'mirrorless-erases-systems': [
              '这把产品节点变成了没有依据的消亡结论。',
              '仍提供不同操作与兼容性',
            ],
            'compare-coexisting-systems': [
              '这个方向合适。',
              '完整相机与摄影任务',
            ],
            'newer-erases-meaning': [
              '这把普及程度与摄影意义混淆了。',
              '持续存在的科学成像语境',
            ],
            'choose-by-process': ['这个方向合适。', 'HDR+ 多帧合并'],
          }
        : {
            'prototype-proves-release': [
              'That confuses a prototype with a product launch.',
              'never put into production',
            ],
            'verify-release-separately': [
              'That fits.',
              '1914 Ur-Leica and 1925 Leica I',
            ],
            'mirrorless-erases-systems': [
              'That turns a product milestone into an unsupported extinction claim.',
              'Optical viewing, DSLRs, film SLRs and coupled rangefinders',
            ],
            'compare-coexisting-systems': ['That fits.', 'photographic task'],
            'newer-erases-meaning': [
              'That confuses prevalence with photographic meaning.',
              'continuing scientific imaging contexts',
            ],
            'choose-by-process': ['That fits.', 'HDR+ multi-frame merging'],
          };
    for (const prefix of ['', '/zh-cn']) {
      const history = `${prefix}/cameras/history/`;
      const lessons = [
        `${prefix}/learn/sensor-lens/sensor-formats/`,
        `${prefix}/learn/sensor-lens/camera-viewfinding/`,
        `${prefix}/learn/getting-started/digital-camera-works/`,
        `${prefix}/learn/image-quality/autofocus/`,
      ];
      await navigate(`${prefix}/cameras/`);
      await enter(`#history a[href="${history}"]`);
      await atCaseLink(history);
      for (const [selector, expected] of [
        ['[data-history-era]', 14],
        ['[data-history-topic]', 9],
        ['[data-history-case]', 3],
        ['[data-history-choice]', 6],
      ])
        assert.equal(
          await evaluate(`document.querySelectorAll('${selector}').length`),
          expected
        );
      for (const [attribute, expected] of [
        ['historyEra', historyEras],
        ['historyTopic', historyTopics],
      ])
        assert.deepEqual(
          await evaluate(
            `[...document.querySelectorAll('[data-${attribute.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase())}')].map(node => node.dataset.${attribute})`
          ),
          expected
        );
      assert.ok(
        await evaluate(
          `document.querySelector('main').innerText.includes(${JSON.stringify(prefix ? '把相机史读成分支并行的系统' : 'Read camera history as branching systems')})`
        )
      );
      const feedback = historyFeedback(prefix);
      for (const [scenario, choices] of [
        [
          'prototype-release',
          ['prototype-proves-release', 'verify-release-separately'],
        ],
        [
          'systems-coexist',
          ['mirrorless-erases-systems', 'compare-coexisting-systems'],
        ],
        ['technology-value', ['newer-erases-meaning', 'choose-by-process']],
      ])
        for (const choice of choices)
          await readHistoryChoice(scenario, choice, feedback[choice]);
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-history-choice][open]')].map(details => details.dataset.historyChoice)`
        ),
        [
          'verify-release-separately',
          'compare-coexisting-systems',
          'choose-by-process',
        ]
      );
      for (const path of lessons) {
        await enter(`main a[href="${path}"]`);
        await atCaseLink(path);
        await navigate(history);
      }
      const tool = `${prefix}/tools/format-comparison/`;
      await enter(`main a[href="${tool}"]`);
      await atCaseLink(tool);
      await navigate(history);
    }
    await navigate('/cameras/history/');
    await click('.language-picker summary');
    await click('.language-picker a[href="/zh-cn/cameras/history/"]');
    await atCaseLink('/zh-cn/cameras/history/');
    await capture(call, evaluate, 'history-zh-1366x768', '#system-history');
    await search(
      '/learn/',
      'camera systems history prototype',
      '/cameras/history/'
    );
    await search('/zh-cn/learn/', '系统与历史', '/zh-cn/cameras/history/');
    console.log(
      'OK history fourteen ordered milestones, nine topics, all bilingual feedback, four lessons, format tool, deep language switch and search'
    );

    await search('/learn/', 'DSLR', '/glossary/dslr/');
    await search('/zh-cn/learn/', '单反', '/zh-cn/glossary/slr/');
    await search(
      '/zh-cn/learn/',
      '取景光路',
      '/zh-cn/learn/sensor-lens/camera-viewfinding/'
    );
    console.log(
      'OK actual Pagefind abbreviation, Chinese concept and optical-guide queries reach corresponding pages'
    );

    await evaluate(
      `localStorage.setItem('photography-field-guide:theme:v1', 'light')`
    );
    for (const prefix of ['', '/zh-cn']) {
      await navigate(`${prefix}/tools/format-comparison/`);
      await until(
        `document.querySelector('[data-format-tool]')?.dataset.initialized === 'true' &&
          !document.documentElement.classList.contains('dark')`
      );
      // Native type-ahead selects APS-C in both languages without opening an OS menu.
      await key('[data-format-select="a"]', 'a', 'KeyA', 65, 'a');
      await until(
        `document.querySelector('[data-format-select="a"]').value === 'aps-c' && document.querySelector('[data-format-ratio]').textContent === '3.906'`
      );
      for (const a of FORMAT_PRESETS)
        for (const b of FORMAT_PRESETS) await assertFormat(a, b);
      await noOverflow(`${prefix}/tools/format-comparison/`);
    }
    console.log(
      `OK native keyboard format selection and all ${FORMAT_PRESETS.length ** 2} pairs in both languages: physical dimensions, area, crop factor and two visible outlines at one SVG scale`
    );

    for (const prefix of ['', '/zh-cn']) {
      await navigate(`${prefix}/learn/sensor-lens/camera-viewfinding/`);
      assert.equal(
        await evaluate(
          `new Set([...document.querySelectorAll('[data-optical-kind]')].map(node => node.dataset.opticalKind)).size`
        ),
        4
      );
      assert.equal(
        await evaluate(
          `getComputedStyle(document.querySelector('[data-optical-kind] ol li')).listStyleType`
        ),
        'decimal'
      );
      const exposureDetails = 'details:has([data-optical-state="exposure"])';
      const exposureNode = `document.querySelector(${JSON.stringify(exposureDetails)})`;
      assert.equal(await evaluate(`${exposureNode}.open`), false);
      // Native disclosure may keep the closed child's layout box. Measure its container.
      const collapsedHeight = await evaluate(
        `${exposureNode}.getBoundingClientRect().height`
      );
      await toggleSummary(`${exposureDetails} > summary`);
      assert.equal(await evaluate(`${exposureNode}.open`), true);
      assert.ok(
        await evaluate(
          `${exposureNode}.getBoundingClientRect().height > ${collapsedHeight}`
        )
      );
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-optical-kind] svg title').length`
        ),
        5
      );
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-optical-kind] svg desc').length`
        ),
        5
      );
    }
    console.log(
      'OK all4 optical paths, native SLR exposure disclosure, and text alternatives in both languages'
    );

    await viewport(390, 844);
    await navigate('/zh-cn/tools/format-comparison/');
    await until(
      `document.querySelector('[data-format-tool]')?.dataset.initialized === 'true'`
    );
    await click('[data-main-menu] > summary');
    if (
      !(await evaluate(`document.documentElement.classList.contains('dark')`))
    )
      await click('[data-pfg-theme="dark"]');
    await until(`document.documentElement.classList.contains('dark')`);
    if (await evaluate(`document.querySelector('[data-main-menu]').open`))
      await click('[data-main-menu] > summary');
    const sheetFilm = findFormat('film-4x5');
    assert.ok(sheetFilm);
    await assertFormat(FORMAT_PRESETS[0], sheetFilm);
    await noOverflow('/zh-cn/tools/format-comparison/ dark390x844');
    await capture(
      call,
      evaluate,
      'format-comparison-zh-dark-390x844',
      '[data-format-controls]'
    );
    for (const [width, height] of [
      [390, 844],
      [683, 384],
      [320, 640],
    ]) {
      await viewport(width, height);
      for (const path of [
        '/zh-cn/cameras/',
        '/zh-cn/cameras/lens-system/',
        '/zh-cn/cameras/recording-medium/',
        '/zh-cn/cameras/film-process/',
        '/cameras/format/',
        '/zh-cn/cameras/format/',
        '/cameras/shutter/',
        '/zh-cn/cameras/shutter/',
        '/cameras/focusing/',
        '/zh-cn/cameras/focusing/',
        '/cameras/exposure-control/',
        '/zh-cn/cameras/exposure-control/',
        '/cameras/form-factor/',
        '/zh-cn/cameras/form-factor/',
        '/cameras/applications/',
        '/zh-cn/cameras/applications/',
        '/cameras/specialized-imaging/',
        '/zh-cn/cameras/specialized-imaging/',
        '/cameras/workflow/',
        '/zh-cn/cameras/workflow/',
        '/cameras/history/',
        '/zh-cn/cameras/history/',
        '/zh-cn/glossary/prime-lens/',
        '/zh-cn/gear/fujifilm-gfx100rf/',
        '/zh-cn/gear/nikon-d200/',
        '/zh-cn/gear/pentax-17/',
        `/zh-cn${HALF_FRAME_COMPARISON_PATH}`,
        '/zh-cn/tools/format-comparison/',
        '/zh-cn/learn/sensor-lens/camera-viewfinding/',
      ]) {
        await navigate(path);
        await noOverflow(`${path} at${width}x${height}`);
      }
    }
    await viewport(390, 844);
    await navigate(`/zh-cn${HALF_FRAME_COMPARISON_PATH}`);
    await until(`document.documentElement.classList.contains('dark') &&
      document.querySelector('[data-format-tool]').dataset.initialized === 'true'`);
    assert.ok(await assertInitialPair());
    await capture(
      call,
      evaluate,
      'pentax-half-frame-zh-dark-390x844',
      '[data-format-controls]'
    );
    await navigate('/zh-cn/learn/sensor-lens/camera-viewfinding/');
    await until(`document.documentElement.dataset.theme === 'dark'`);
    await capture(
      call,
      evaluate,
      'optical-paths-zh-dark-390x844',
      '[data-optical-kind="slr"]'
    );
    console.log(
      'OK actual dark mobile format tool with both outlines, 320px and 200%-equivalent layout'
    );

    await call('Emulation.setScriptExecutionDisabled', { value: true });
    await viewport(1366, 768);
    for (const prefix of ['', '/zh-cn']) {
      await navigate(`${prefix}/cameras/`);
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-taxonomy-dimension]').length`
        ),
        16
      );
      await toggleSummary('[data-taxonomy-dimension] details > summary');
      assert.equal(
        await evaluate(
          `document.querySelector('[data-taxonomy-dimension] details').open`
        ),
        true
      );
      for (const { id, term } of challengeQuestions) {
        const question = questionSelector(id);
        assert.ok(
          await evaluate(`document.querySelector('${question} [data-taxonomy-answer-controls]').hidden &&
          !document.querySelector('${question} [data-static-choices]').hidden &&
          document.querySelectorAll('${question} [data-static-choices] li').length === 3`)
        );
        await toggleSummary(`${question} [data-taxonomy-answer] > summary`);
        assert.ok(
          await evaluate(`document.querySelector('${question} [data-taxonomy-answer]').open &&
          document.querySelector('${question} [data-taxonomy-answer] p').textContent.trim().length > 40`)
        );
        await enter(`${question} [data-taxonomy-reading]`);
        await atCaseLink(`${prefix}/glossary/${term}/`);
        await enter('[data-taxonomy-return]');
        await atCaseLink(`${prefix}/cameras/#${headingId(id)}`);
      }
      await navigate(`${prefix}/cameras/recording-medium/`);
      await assertRecordingFlows();
      await toggleSummary(recordingQuestion);
      assert.ok(
        await evaluate(
          `document.querySelector('${recordingAnswer}').innerText.includes(${JSON.stringify(prefix ? '机身内存' : 'internal memory')})`
        )
      );
      await navigate(`${prefix}/cameras/format/`);
      await assertFilmFormatGuide(prefix);
      const noScriptFilmFeedback = filmFormatFeedback(prefix);
      for (const [scenario, choices] of [
        ['roll-220', ['larger-frame', 'check-gate']],
        ['nominal-6x7', ['exact-centimetres', 'actual-gate']],
        ['stock-process', ['both-known', 'identify-separately']],
      ])
        for (const choice of choices)
          await readFilmFormatChoice(
            scenario,
            choice,
            noScriptFilmFeedback[choice]
          );
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-film-format-choice][open]')].map(details => details.dataset.filmFormatChoice)`
        ),
        ['check-gate', 'actual-gate', 'identify-separately']
      );
      await noOverflow(`${prefix}/cameras/format/ without JavaScript`);
      await navigate(`${prefix}/cameras/film-process/`);
      await assertFilmComparison(prefix);
      await toggleSummary(filmQuestion);
      await assertFilmAnswer(prefix);
      await navigate(`${prefix}/cameras/shutter/`);
      await assertShutterTiming();
      await toggleSummary(shutterQuestion);
      await assertShutterAnswer(prefix);
      await toggleSummary(flashQuestion);
      await assertFlashAnswer(prefix);
      await navigate(`${prefix}/cameras/focusing/`);
      await readFocusChoice(
        'pentax-zone',
        'af-area',
        prefix ? '画面的哪里找主体' : 'where an AF camera looks in the frame'
      );
      await readFocusChoice(
        'pentax-zone',
        'nearer-preset',
        prefix ? '选较近的距离档' : 'Turn the zone ring'
      );
      await navigate(`${prefix}/cameras/exposure-control/`);
      await readExposureChoice(
        'moving-blur',
        'stabilize-only',
        prefix ? '不能凝固行走的人' : 'cannot freeze the walking person'
      );
      await readExposureChoice(
        'moving-blur',
        'subject-shutter',
        prefix ? '先按想记录的运动效果' : 'Choose a shutter time'
      );
      assert.ok(
        await evaluate(
          `document.querySelector('[data-exposure-control="hardware"]').innerText.includes(${JSON.stringify(prefix ? '电子控制' : 'electronically controls')})`
        )
      );
      await navigate(`${prefix}/cameras/form-factor/`);
      await readFormChoice(
        'small-bag',
        'body-only',
        prefix ? '还要带上镜头' : 'the lens still has to fit'
      );
      await readFormChoice('small-bag', 'assembled-kit', '797 g');
      await navigate(`${prefix}/cameras/applications/`);
      await readApplicationChoice(
        'wildlife-distance',
        'keep-approaching',
        prefix ? '不能消除拍摄者造成的干扰' : 'does not remove the disturbance'
      );
      await readApplicationChoice(
        'wildlife-distance',
        'back-away',
        prefix ? '行为改变视为距离过近的信号' : 'change in behavior as a sign'
      );
      await navigate(`${prefix}/cameras/specialized-imaging/`);
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-specialized-choice]').length`
        ),
        6
      );
      await readSpecializedChoice('event-or-frame', 'fixed-rate-high-speed', [
        prefix
          ? '这描述的是另一种数据模型。'
          : 'That describes a different data model.',
        prefix ? '异步事件流' : 'asynchronous event stream',
      ]);
      await readSpecializedChoice('event-or-frame', 'asynchronous-events', [
        prefix ? '这个方向合适。' : 'That fits.',
        prefix ? '独立、异步' : 'independently and asynchronously',
      ]);
      await noOverflow(
        `${prefix}/cameras/specialized-imaging/ without JavaScript`
      );
      await navigate(`${prefix}/cameras/workflow/`);
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-workflow-choice]').length`
        ),
        6
      );
      await readWorkflowChoice('log-lut', 'any-lut-fixes-log', [
        prefix
          ? '这遗漏了输入与目标条件。'
          : 'That leaves out the input and target conditions.',
        prefix ? 'LogC3 与 LogC4' : 'LogC3 from LogC4',
      ]);
      await readWorkflowChoice('log-lut', 'identify-transform', [
        prefix ? '这个方向合适。' : 'That fits.',
        prefix ? '实际源与目标设计的变换' : 'actual source and destination',
      ]);
      await noOverflow(`${prefix}/cameras/workflow/ without JavaScript`);
      await navigate(`${prefix}/cameras/history/`);
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-history-choice]').length`
        ),
        6
      );
      const feedback = historyFeedback(prefix);
      for (const [scenario, choices] of [
        [
          'prototype-release',
          ['prototype-proves-release', 'verify-release-separately'],
        ],
        [
          'systems-coexist',
          ['mirrorless-erases-systems', 'compare-coexisting-systems'],
        ],
        ['technology-value', ['newer-erases-meaning', 'choose-by-process']],
      ])
        for (const choice of choices)
          await readHistoryChoice(scenario, choice, feedback[choice]);
      assert.deepEqual(
        await evaluate(
          `[...document.querySelectorAll('[data-history-choice][open]')].map(details => details.dataset.historyChoice)`
        ),
        [
          'verify-release-separately',
          'compare-coexisting-systems',
          'choose-by-process',
        ]
      );
      await noOverflow(`${prefix}/cameras/history/ without JavaScript`);
      await navigate(`${prefix}/tools/format-comparison/`);
      assert.equal(
        await evaluate(
          `document.querySelector('[data-format-controls]').hidden`
        ),
        true
      );
      assert.equal(
        await evaluate(
          `document.querySelectorAll('[data-format-result]').length`
        ),
        2
      );
      assert.ok(
        await evaluate(
          `document.querySelector('[data-format-summary]').textContent.length > 20`
        )
      );
      assert.ok(
        await evaluate(
          `document.querySelector('[data-format-tool] [data-static-help]').checkVisibility() && document.querySelector('[data-format-tool] [data-static-help]').innerText.includes('JavaScript')`
        )
      );
      assert.ok(
        await evaluate(
          `document.body.textContent.includes('120 × 96 mm') && document.body.textContent.includes('56 × 56 mm') && document.body.textContent.includes('56 × 41.5 mm') && document.body.textContent.includes('55 × 69 mm') && document.body.textContent.includes('56 × 82.6 mm')`
        )
      );
      await toggleSummary('[data-format-tool] details > summary');
      assert.equal(
        await evaluate(
          `document.querySelector('[data-format-tool] details').open`
        ),
        true
      );
      await noOverflow(`${prefix}/tools/format-comparison/ without JavaScript`);
      await navigate(`${prefix}${HALF_FRAME_COMPARISON_PATH}`);
      assert.equal(
        await evaluate(
          `document.querySelector('[data-format-controls]').hidden`
        ),
        true
      );
      assert.ok(await assertInitialPair());
      await enter(`main a[href="${prefix}/gear/pentax-17/#format-example"]`);
      await atCaseLink(`${prefix}/gear/pentax-17/#format-example`);
      await navigate(`${prefix}/learn/sensor-lens/camera-viewfinding/`);
      await toggleSummary(
        'details:has([data-optical-state="exposure"]) > summary'
      );
      assert.equal(
        await evaluate(
          `document.querySelector('details:has([data-optical-state="exposure"])').open`
        ),
        true
      );
    }
    console.log(
      'OK no-JavaScript taxonomy disclosure, challenge answers and return links, physical dimensions and optical exposition'
    );

    await call('Emulation.setScriptExecutionDisabled', { value: false });
    await call('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await call('Emulation.setTouchEmulationEnabled', {
      enabled: true,
      maxTouchPoints: 1,
    });
    await navigate('/zh-cn/cameras/');
    await tap(call, evaluate, '[data-taxonomy-dimension] details > summary');
    await until(
      `document.querySelector('[data-taxonomy-dimension] details').open === true`
    );
    await until(
      `document.querySelector('${lensQuestion} [data-taxonomy-answer-controls]').hidden === false`
    );
    await tap(
      call,
      evaluate,
      `${lensQuestion} [data-taxonomy-choice]:nth-child(2)`
    );
    await until(
      `document.querySelector('${lensQuestion} [data-taxonomy-feedback]').textContent.startsWith('再想想。')`
    );
    assert.ok(
      await evaluate(`(() => {
      const rect = document.querySelector('${lensQuestion} [data-taxonomy-feedback]').getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= innerHeight;
    })()`)
    );
    await noOverflow('/zh-cn/cameras/ classification challenge at 390x844');
    await until(`document.documentElement.classList.contains('dark')`);
    await capture(
      call,
      evaluate,
      'classification-challenge-zh-dark-390x844',
      lensQuestion
    );
    await tap(call, evaluate, `${lensQuestion} [data-taxonomy-retry]`);
    await until(
      `document.querySelector('${lensQuestion} [data-taxonomy-feedback]').textContent === ''`
    );
    await navigate('/zh-cn/cameras/recording-medium/');
    await tap(call, evaluate, recordingQuestion);
    await until(`document.querySelector('[data-recording-self-check]').open &&
      document.querySelector('${recordingAnswer}').innerText.includes('机身内存')`);
    await noOverflow('/zh-cn/cameras/recording-medium/ at 390x844');
    await navigate('/zh-cn/cameras/film-process/');
    await tap(call, evaluate, filmQuestion);
    await until(
      `document.querySelector('[data-film-process-self-check]').open`
    );
    await assertFilmAnswer('/zh-cn');
    await noOverflow('/zh-cn/cameras/film-process/ at 390x844');
    await capture(
      call,
      evaluate,
      'film-process-zh-dark-390x844',
      '#film-process-examples'
    );
    await navigate('/zh-cn/cameras/shutter/');
    await tap(call, evaluate, shutterQuestion);
    await until(`document.querySelector('[data-shutter-self-check]').open`);
    await assertShutterAnswer('/zh-cn');
    await noOverflow('/zh-cn/cameras/shutter/ at 390x844');
    await capture(
      call,
      evaluate,
      'shutter-timing-zh-dark-390x844',
      '[data-shutter-panel="rolling-long"]'
    );
    await tap(call, evaluate, flashQuestion);
    await until(`document.querySelector('[data-flash-self-check]').open`);
    await assertFlashAnswer('/zh-cn');
    await noOverflow('/zh-cn/cameras/shutter/#flash-sync at 390x844');
    await capture(
      call,
      evaluate,
      'flash-sync-zh-dark-390x844',
      '[data-flash-panel="full-open"]'
    );
    await navigate('/zh-cn/cameras/focusing/');
    const mobileFocusChoice = focusChoice('approaching', 'af-c');
    await tap(call, evaluate, `${mobileFocusChoice} > summary`);
    await until(`document.querySelector('${mobileFocusChoice}').open &&
      document.querySelector('${mobileFocusChoice} > p').innerText.includes('随主体距离变化更新')`);
    await noOverflow('/zh-cn/cameras/focusing/ at 390x844');
    await capture(
      call,
      evaluate,
      'focusing-check-zh-dark-390x844',
      '[data-focus-case="approaching"]'
    );
    await navigate('/zh-cn/cameras/exposure-control/');
    const mobileExposureChoice = exposureChoice(
      'moving-blur',
      'subject-shutter'
    );
    await tap(call, evaluate, `${mobileExposureChoice} > summary`);
    await until(`document.querySelector('${mobileExposureChoice}').open &&
      document.querySelector('${mobileExposureChoice} > p').innerText.includes('先按想记录的运动效果')`);
    await noOverflow('/zh-cn/cameras/exposure-control/ at 390x844');
    await capture(
      call,
      evaluate,
      'exposure-control-check-zh-dark-390x844',
      '[data-exposure-case="moving-blur"]'
    );
    await navigate('/zh-cn/cameras/form-factor/');
    const mobileFormChoice = formChoice('small-bag', 'assembled-kit');
    await tap(call, evaluate, `${mobileFormChoice} > summary`);
    await until(`document.querySelector('${mobileFormChoice}').open &&
      document.querySelector('${mobileFormChoice} > p').innerText.includes('797 g')`);
    await noOverflow('/zh-cn/cameras/form-factor/ at 390x844');
    await capture(
      call,
      evaluate,
      'camera-forms-check-zh-dark-390x844',
      '[data-camera-form-case="small-bag"]'
    );
    await navigate('/zh-cn/cameras/applications/');
    const mobileApplicationChoice = applicationChoice(
      'wildlife-distance',
      'back-away'
    );
    await tap(call, evaluate, `${mobileApplicationChoice} > summary`);
    await until(`document.querySelector('${mobileApplicationChoice}').open &&
      document.querySelector('${mobileApplicationChoice} > p').innerText.includes('行为改变视为距离过近的信号')`);
    await noOverflow('/zh-cn/cameras/applications/ at 390x844');
    await capture(
      call,
      evaluate,
      'applications-check-zh-dark-390x844',
      '[data-application-case="wildlife-distance"]'
    );
    await navigate('/zh-cn/cameras/specialized-imaging/');
    const mobileSpecializedChoice = specializedChoice(
      'event-or-frame',
      'asynchronous-events'
    );
    await tap(call, evaluate, `${mobileSpecializedChoice} > summary`);
    await until(`document.querySelector('${mobileSpecializedChoice}').open &&
      document.querySelector('${mobileSpecializedChoice} > p').innerText.includes('独立、异步')`);
    await noOverflow('/zh-cn/cameras/specialized-imaging/ at 390x844');
    await capture(
      call,
      evaluate,
      'specialized-check-zh-dark-390x844',
      '[data-specialized-case="event-or-frame"]'
    );
    await navigate('/zh-cn/cameras/workflow/');
    const mobileWorkflowChoice = workflowChoice(
      'log-lut',
      'identify-transform'
    );
    await tap(call, evaluate, `${mobileWorkflowChoice} > summary`);
    await until(`document.querySelector('${mobileWorkflowChoice}').open &&
      document.querySelector('${mobileWorkflowChoice} > p').innerText.includes('实际源与目标设计的变换')`);
    await noOverflow('/zh-cn/cameras/workflow/ at 390x844');
    await capture(
      call,
      evaluate,
      'workflow-check-zh-dark-390x844',
      '[data-workflow-case="log-lut"]'
    );
    await navigate('/zh-cn/cameras/format/');
    await assertFilmFormatGuide('/zh-cn');
    const mobileFilmFormatChoice = filmFormatChoice(
      'nominal-6x7',
      'actual-gate'
    );
    await tap(call, evaluate, `${mobileFilmFormatChoice} > summary`);
    await until(`document.querySelector('${mobileFilmFormatChoice}').open &&
      document.querySelector('${mobileFilmFormatChoice} > p').innerText.includes('两个 6×7 实例尺寸不同')`);
    await noOverflow('/zh-cn/cameras/format/ at 390x844');
    await capture(
      call,
      evaluate,
      'film-formats-zh-dark-390x844',
      '#film-frame-examples'
    );
    await capture(
      call,
      evaluate,
      'film-format-check-zh-dark-390x844',
      '[data-film-format-case="nominal-6x7"]'
    );
    await navigate('/zh-cn/cameras/history/');
    const mobileHistoryChoice = historyChoice(
      'prototype-release',
      'verify-release-separately'
    );
    await tap(call, evaluate, `${mobileHistoryChoice} > summary`);
    await until(`document.querySelector('${mobileHistoryChoice}').open &&
      document.querySelector('${mobileHistoryChoice} > p').innerText.includes('1914 年 Ur-Leica 与 1925 年 Leica I')`);
    await noOverflow('/zh-cn/cameras/history/ at 390x844');
    await capture(
      call,
      evaluate,
      'history-check-zh-dark-390x844',
      '[data-history-case="prototype-release"]'
    );
    await call('Emulation.setTouchEmulationEnabled', { enabled: false });
    console.log(
      'OK native touch disclosures, challenge feedback and retry, and all taxonomy self-checks at 390x844'
    );
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
    await call('Emulation.setTouchEmulationEnabled', { enabled: false });
    await evaluate(
      `(() => { for (const [key, value] of Object.entries(${JSON.stringify(themes)})) { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); } })()`
    );
    await viewport(1366, 768);
  }
}
