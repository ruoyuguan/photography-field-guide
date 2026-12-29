import { tap } from './browser-touch.mjs';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const EN_PATH = '/learn/image-quality/resolution-and-image-quality/';
const ZH_PATH = `/zh-cn${EN_PATH}`;
const STAGES = ['scene', 'optics', 'sensor', 'rendering', 'output'];
const SOURCES = [
  'https://www.fujifilm-x.com/global/products/cameras/x-t5/specifications/',
  'https://cdn.cambridgeincolour.com/tutorials/lens-quality-mtf-resolution.htm',
  'https://cdn.cambridgeincolour.com/tutorials/diffraction-photography.htm',
  'https://www.edmundoptics.com/knowledge-center/application-notes/imaging/modulation-transfer-function-mtf-and-mtf-curves/',
  'https://helpx.adobe.com/ph_fil/lightroom-cc/how-to/sharpen-photos.html',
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

/** Real-browser checks for the static resolution lesson, not a reader study. */
export async function checkImageQuality({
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
      chinese ? '分辨率与真实画质' : 'Resolution and Real Image Quality'
    );
    assert.deepEqual(
      await evaluate(
        `[...document.querySelectorAll('[data-image-quality-stage]')].map(node => node.dataset.imageQualityStage)`
      ),
      STAGES
    );
    assert.equal(
      await evaluate(
        `[...document.querySelectorAll('[data-image-quality-stage]')].every(node => node.querySelector('strong').textContent.trim().length > 0 && node.querySelector('span').textContent.trim().length > 0)`
      ),
      true
    );
    assert.equal(
      await evaluate(
        `document.querySelectorAll('[data-resolution-check]').length`
      ),
      2
    );
    if (expectClosed)
      assert.equal(
        await evaluate(
          `[...document.querySelectorAll('[data-resolution-check]')].every(details => !details.open)`
        ),
        true
      );
    assert.ok(
      await evaluate(
        `document.body.textContent.includes(${JSON.stringify(chinese ? '4020 万有效像素' : '40.2 million effective pixels')}) && document.body.textContent.includes('7728 × 5152')`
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
      `${prefix}/learn/workflow/backup-and-export/`,
      `${prefix}/learn/workflow/lightweight-editing/`,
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
      'resolution-chain-en-1366x768',
      '[data-image-quality-chain]'
    );
    await toggleWithKeyboard('[data-resolution-check="pixel-count"]');
    assert.ok(
      await evaluate(
        `document.querySelector('[data-resolution-check="pixel-count"]').textContent.includes('not a promise') ||
          document.querySelector('[data-resolution-check="pixel-count"]').textContent.includes('not twice the visible detail')`
      )
    );
    await toggleWithKeyboard('[data-resolution-check="pixel-count"]');
    console.log(
      'OK bilingual resolution content, five-stage chain, first-screen answer, sources and native keyboard disclosure'
    );

    await selectLanguage(ZH_PATH);
    await until(`document.documentElement.lang === 'zh-CN'`);
    await assertContent('/zh-cn');
    await selectLanguage(EN_PATH);
    await until(`document.documentElement.lang === 'en'`);
    console.log('OK resolution lesson deep-language switch in both directions');

    await search('/learn/', 'resolution', EN_PATH);
    await search('/zh-cn/learn/', '真实画质', ZH_PATH);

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
      'OK real Pagefind search and bilingual resolution → C4 → review lesson → resolution round trips'
    );

    await call('Emulation.setScriptExecutionDisabled', { value: true });
    await viewport(1366, 768);
    for (const prefix of ['', '/zh-cn']) {
      await navigate(`${prefix}${EN_PATH}`);
      await assertContent(prefix);
      for (const id of ['pixel-count', 'small-aperture']) {
        const selector = `[data-resolution-check="${id}"]`;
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
      'OK all chain stages, sources and both native self-checks remain readable without JavaScript'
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
      'resolution-chain-zh-dark-390x844',
      '[data-image-quality-chain]'
    );
    await tap(
      call,
      evaluate,
      '[data-resolution-check="small-aperture"] > summary'
    );
    await until(
      `document.querySelector('[data-resolution-check="small-aperture"]').open`
    );
    await capture(
      call,
      evaluate,
      'resolution-check-zh-dark-390x844',
      '[data-resolution-check="small-aperture"]'
    );
    console.log('OK Chinese dark mobile chain and trusted-touch self-check');

    for (const [width, height] of [
      [320, 640],
      [390, 844],
      [683, 384],
    ]) {
      await viewport(width, height);
      for (const path of [EN_PATH, ZH_PATH]) {
        await navigate(path);
        await assertContent(path.startsWith('/zh-cn') ? '/zh-cn' : '');
        console.log(`OK resolution layout ${path} at ${width}×${height}`);
      }
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
    await viewport(1366, 768);
    await navigate(EN_PATH);
  }
}
