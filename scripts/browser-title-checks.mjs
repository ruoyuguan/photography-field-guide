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
    ['light-direction', 'understanding-light', /shadow/i, /影子/],
    ['subject-background', 'subject-and-background', /overlap/i, /重叠/],
  ];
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
  let tested = 0,
    visible = 0;
  const failures = [];
  for (const prefix of ['', '/zh-cn']) {
    const lang = base + prefix;
    await navigate(lang + '/learn/');
    const hits = await evaluate(`(async()=>{
      const engine=await import('${base}/pagefind/pagefind.js');
      await engine.init();
      const routes=${JSON.stringify(routes.map(route => lang + route))};
      const hits=[];
      for (const path of routes) {
        const html=new DOMParser().parseFromString(await (await fetch(path)).text(),'text/html');
        const title=html.querySelector('main h1').textContent.trim().replace(/\\s+/g,' ');
        const query=await engine.search(title);
        const urls=await Promise.all(query.results.slice(0,5).map(async r=>new URL((await r.data()).url,location.href).pathname));
        hits.push({path,title,rank:urls.indexOf(path)+1,total:query.results.length});
      }
      return hits;
    })()`);
    for (const hit of hits) {
      tested++;
      if (hit.rank === 1) visible++;
      if (hit.rank !== 1) failures.push(hit);
      if (hit.rank !== 1) console.log('TITLE', JSON.stringify(hit));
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
      for (const [, slug] of autoChecks) {
        const page = lang + '/learn/composition/' + slug + '/';
        await navigate(page);
        const copy = await evaluate(`document.querySelector('main').innerText`);
        assert.match(copy, prefix ? /只能自动曝光/ : /Using auto exposure/i);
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
        ' alternate exercises in eight tutorials, framing and light missions, unavailable progress hidden without scripts.'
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
