import { tap } from './browser-touch.mjs';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const EN_PATH = '/learn/exposure/dynamic-range-histograms/';
const ZH_PATH = `/zh-cn${EN_PATH}`;
const EXAMPLES = ['dark-dominant', 'broad-tonal', 'light-dominant'];
const CHECKS = ['right-edge', 'shadow-recovery'];
const SOURCES = [
  'https://www.cambridgeincolour.com/tutorials/histograms1.htm',
  'https://www.cambridgeincolour.com/tutorials/histograms2.htm',
  'https://www.cambridgeincolour.com/tutorials/dynamic-range.htm',
  'https://www.cambridgeincolour.com/tutorials/digital-exposure-techniques.htm',
  'https://fujifilm-dsc.com/en/manual/x-t5/about_this_camera/display/',
  'https://fujifilm-dsc.com/en/manual/x-t5/menu_shooting/image_quality_setting/',
];

async function capture(call, evaluate, name, selector) {
  const directory = process.env.PFG_SCREENSHOT_DIR;
  if (!directory) return;
  await call('Page.bringToFront', {});
  await evaluate(`(async () => {
    const target = document.querySelector(${JSON.stringify(selector)});
    if (!target) throw new Error('Missing screenshot target: ' + ${JSON.stringify(selector)});
    target.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'center' });
    let timer;
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Screenshot fonts did not settle')), 3000); }),
      ]);
      if (document.visibilityState === 'visible') {
        await Promise.race([
          new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))),
          new Promise(resolve => setTimeout(resolve, 100)),
        ]);
      }
    } finally {
      clearTimeout(timer);
    }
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

/** Real-browser checks for the static dynamic-range lesson, not a reader study. */
export async function checkDynamicRange({
  call,
  click,
  evaluate,
  navigate,
  noOverflow,
  search,
  until,
  viewport,
}) {
  async function toggleWithKeyboard(selector) {
    const wasOpen = await evaluate(
      `document.querySelector(${JSON.stringify(selector)}).open`
    );
    await evaluate(`(() => {
      const summary = document.querySelector(${JSON.stringify(selector)} + ' > summary');
      summary.scrollIntoView({ behavior: 'instant', block: 'center' });
      summary.focus({ preventScroll: true });
    })()`);
    for (const type of ['keyDown', 'keyUp'])
      await call('Input.dispatchKeyEvent', {
        type,
        key: ' ',
        code: 'Space',
        windowsVirtualKeyCode: 32,
        nativeVirtualKeyCode: 32,
      });
    await until(
      `document.querySelector(${JSON.stringify(selector)}).open === ${!wasOpen}`
    );
  }

  async function assertContent(prefix, expectClosed = true) {
    const path = `${prefix}${EN_PATH}`;
    const chinese = prefix === '/zh-cn';
    assert.equal(
      await evaluate('document.documentElement.lang'),
      chinese ? 'zh-CN' : 'en'
    );
    assert.equal(
      await evaluate(`document.querySelector('h1')?.textContent.trim()`),
      chinese ? '动态范围与直方图' : 'Dynamic Range and Histograms'
    );
    assert.deepEqual(
      await evaluate(
        `[...document.querySelectorAll('[data-histogram-example]')].map(node => node.dataset.histogramExample)`
      ),
      EXAMPLES
    );
    assert.equal(
      await evaluate(
        `[...document.querySelectorAll('[data-histogram-example]')].every(node => node.querySelector('h3').textContent.trim().length > 0 && node.querySelector('svg').getAttribute('aria-label').length > 0 && node.querySelector('p').textContent.trim().length > 0)`
      ),
      true
    );
    assert.deepEqual(
      await evaluate(
        `[...document.querySelectorAll('[data-histogram-check]')].map(node => node.dataset.histogramCheck)`
      ),
      CHECKS
    );
    if (expectClosed)
      assert.equal(
        await evaluate(
          `[...document.querySelectorAll('[data-histogram-check]')].every(details => !details.open)`
        ),
        true
      );
    assert.ok(
      await evaluate(
        `document.body.textContent.includes('ISO 250–12800') && document.body.textContent.includes('ISO 500–12800') && document.body.textContent.includes(${JSON.stringify(chinese ? '简短回答：' : 'Short answer:')})`
      )
    );
    for (const source of SOURCES)
      assert.ok(
        await evaluate(
          `!!document.querySelector('main a[href=${JSON.stringify(source)}]')`
        ),
        `${path}: missing checked source ${source}`
      );
    for (const target of [
      `${prefix}/practice/photo-review/`,
      `${prefix}/learn/field-practice/photo-review/`,
      `${prefix}/learn/workflow/lightweight-editing/`,
      `${prefix}/learn/image-quality/raw-jpeg-exif/`,
      `${prefix}/learn/image-quality/resolution-and-image-quality/`,
    ])
      assert.ok(
        await evaluate(
          `[...document.querySelectorAll('main a')].some(link => new URL(link.href, location.href).pathname === ${JSON.stringify(target)})`
        ),
        `${path}: missing learning-loop link ${target}`
      );
    assert.equal(
      await evaluate(`!!document.querySelector('[data-practice-mission]')`),
      false,
      `${path}: the lesson must not create another mission or progress store`
    );
    await noOverflow(path);
  }

  async function assertShortAnswerInFirstScreen(prefix) {
    const needle = prefix === '/zh-cn' ? '简短回答：' : 'Short answer:';
    const result = await evaluate(`(() => {
      const paragraph = [...document.querySelectorAll('main p')].find(node => node.textContent.includes(${JSON.stringify(needle)}));
      if (!paragraph) return null;
      const rect = paragraph.getBoundingClientRect();
      const headerBottom = document.querySelector('header.sticky')?.getBoundingClientRect().bottom ?? 0;
      return { top: rect.top, bottom: rect.bottom, headerBottom, viewportHeight: innerHeight };
    })()`);
    assert.ok(result, `${prefix}: missing short answer`);
    assert.ok(
      result.top >= result.headerBottom &&
        result.bottom <= result.viewportHeight,
      `${prefix}: short answer is not readable in the first 1366×768 screen: ${JSON.stringify(result)}`
    );
  }

  async function selectLanguage(path) {
    await evaluate(`(() => {
      const select = [...document.querySelectorAll('starlight-lang-select select')].find(element => element.getClientRects().length > 0);
      if (!select) throw new Error('No visible language select');
      select.value = ${JSON.stringify(path)};
      select.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
    await until(`location.pathname === ${JSON.stringify(path)}`);
  }

  async function clickResolvedLink(target) {
    const point = await evaluate(`(async () => {
      const link = [...document.querySelectorAll('main a')].find(candidate => new URL(candidate.href, location.href).pathname === ${JSON.stringify(target)});
      if (!link) return null;
      link.scrollIntoView({ behavior: 'instant', block: 'center' });
      await Promise.race([
        new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))),
        new Promise(resolve => setTimeout(resolve, 100)),
      ]);
      for (const rect of link.getClientRects()) {
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        if (link.contains(document.elementFromPoint(x, y))) return { x, y };
      }
      return null;
    })()`);
    assert.ok(point, `Missing visible text for resolved link to ${target}`);
    for (const type of ['mousePressed', 'mouseReleased'])
      await call('Input.dispatchMouseEvent', {
        type,
        ...point,
        button: 'left',
        clickCount: 1,
      });
  }

  try {
    await viewport(1366, 768);
    for (const prefix of ['', '/zh-cn']) {
      await navigate(`${prefix}${EN_PATH}`);
      await until(`document.fonts.status === 'loaded'`);
      await assertContent(prefix);
      await assertShortAnswerInFirstScreen(prefix);
    }
    await navigate(EN_PATH);
    await capture(
      call,
      evaluate,
      'histogram-examples-en-1366x768',
      '[data-histogram-examples]'
    );
    await toggleWithKeyboard('[data-histogram-check="right-edge"]');
    assert.ok(
      await evaluate(
        `document.querySelector('[data-histogram-check="right-edge"]').textContent.includes('First identify which pixels')`
      )
    );
    await toggleWithKeyboard('[data-histogram-check="right-edge"]');
    console.log(
      'OK bilingual histogram content, three examples, first-screen answer, sources and native keyboard disclosure'
    );

    await selectLanguage(ZH_PATH);
    await until(`document.documentElement.lang === 'zh-CN'`);
    await assertContent('/zh-cn');
    await selectLanguage(EN_PATH);
    await until(`document.documentElement.lang === 'en'`);
    console.log('OK histogram lesson deep-language switch in both directions');

    await search('/learn/', 'histogram', EN_PATH);
    await search('/zh-cn/learn/', '直方图', ZH_PATH);

    for (const prefix of ['', '/zh-cn']) {
      await navigate(`${prefix}${EN_PATH}`);
      await clickResolvedLink(`${prefix}/practice/photo-review/`);
      await until(
        `location.pathname === ${JSON.stringify(`${prefix}/practice/photo-review/`)} && document.readyState === 'complete' && !!document.querySelector('[data-return-lesson]')`
      );
      await click('[data-return-lesson]');
      await until(
        `location.pathname === ${JSON.stringify(`${prefix}/learn/field-practice/photo-review/`)} && document.readyState === 'complete'`
      );
      await clickResolvedLink(`${prefix}${EN_PATH}`);
      await until(
        `location.pathname === ${JSON.stringify(`${prefix}${EN_PATH}`)} && document.readyState === 'complete'`
      );
    }
    console.log(
      'OK real Pagefind search and bilingual histogram → C4 → review lesson → histogram round trips'
    );

    await call('Emulation.setScriptExecutionDisabled', { value: true });
    await viewport(1366, 768);
    for (const prefix of ['', '/zh-cn']) {
      await navigate(`${prefix}${EN_PATH}`);
      await assertContent(prefix);
      for (const id of CHECKS) {
        const selector = `[data-histogram-check="${id}"]`;
        await toggleWithKeyboard(selector);
        assert.equal(
          await evaluate(
            `document.querySelector('${selector}').getBoundingClientRect().height > document.querySelector('${selector} > summary').getBoundingClientRect().height`
          ),
          true
        );
      }
    }
    await call('Emulation.setScriptExecutionDisabled', { value: false });
    console.log(
      'OK all examples, sources and both native self-checks remain readable without JavaScript'
    );

    if (await evaluate(`document.documentElement.dataset.theme !== 'dark'`)) {
      await until(
        `document.querySelector('#dark-theme-toggle')?.getClientRects().length > 0`
      );
      await click('#dark-theme-toggle');
    }
    await until(`document.documentElement.dataset.theme === 'dark'`);
    await viewport(390, 844);
    await navigate(ZH_PATH);
    await assertContent('/zh-cn');
    await capture(
      call,
      evaluate,
      'histogram-examples-zh-dark-390x844',
      '[data-histogram-examples]'
    );
    await tap(
      call,
      evaluate,
      '[data-histogram-check="shadow-recovery"] > summary'
    );
    await until(
      `document.querySelector('[data-histogram-check="shadow-recovery"]').open`
    );
    await capture(
      call,
      evaluate,
      'histogram-check-zh-dark-390x844',
      '[data-histogram-check="shadow-recovery"]'
    );
    console.log('OK Chinese dark mobile examples and trusted-touch self-check');

    for (const [width, height] of [
      [320, 640],
      [390, 844],
      [683, 384],
    ]) {
      await viewport(width, height);
      for (const path of [EN_PATH, ZH_PATH]) {
        await navigate(path);
        await assertContent(path.startsWith('/zh-cn') ? '/zh-cn' : '');
        console.log(`OK histogram layout ${path} at ${width}×${height}`);
      }
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
    await viewport(1366, 768);
    await navigate(EN_PATH);
  }
}
