import { readdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { lessonActions } from './browser-lesson-helpers.mjs';
import { tap } from './browser-touch.mjs';

// Actual rendered sizes matter. A font-size on SVG text does not include the
// scale applied by its viewBox. Also catch cropped labels and offscreen cells.
function measureArticle() {
  const labels = [];
  for (const t of document.querySelectorAll('main svg text')) {
    if (!t.checkVisibility({ visibilityProperty: true, opacityProperty: true }))
      continue;
    const rect = t.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    const root = t.ownerSVGElement.getBoundingClientRect();
    const clipped =
      rect.left < root.left - 1 ||
      rect.right > root.right + 1 ||
      rect.top < root.top - 1 ||
      rect.bottom > root.bottom + 1;
    const ctm = t.getScreenCTM();
    const pixels =
      Math.hypot(ctm.c, ctm.d) * parseFloat(getComputedStyle(t).fontSize);
    labels.push({
      label: t.textContent.trim().slice(0, 35),
      pixels: Number(pixels.toFixed(2)),
      clipped,
    });
  }
  const tables = [];
  const all = document.querySelectorAll(
    'main .sl-markdown-content table[data-lesson-table]'
  );
  for (const t of all) {
    const headers = [...t.querySelectorAll('thead th')].map(th =>
      th.textContent.trim()
    );
    const stacked = getComputedStyle(t.tBodies[0]).display === 'grid';
    const valid = [...t.querySelectorAll('tbody tr')].every(
      row =>
        row.cells.length === headers.length &&
        [...row.cells].every((cell, index) => {
          const label = cell.querySelector('.column-label');
          const rect = cell.getBoundingClientRect();
          return (
            label?.textContent === headers[index] &&
            label.checkVisibility() === stacked &&
            label.getAttribute('aria-hidden') === 'true' &&
            cell.scrollWidth <= cell.clientWidth + 1 &&
            rect.left >= -1 &&
            rect.right <= innerWidth + 1 &&
            rect.width > 0
          );
        })
    );
    if (
      !valid ||
      t.scrollWidth > t.clientWidth + 1 ||
      (innerWidth <= 390 && !stacked) ||
      (innerWidth >= 1366 && stacked)
    )
      tables.push({
        stacked,
        valid,
        size: [t.clientWidth, t.scrollWidth],
        title: t.innerText.slice(0, 24),
      });
  }
  return { labels, tables, tableCount: all.length };
}

const diagrams = {
  'what-is-photography': '[data-window-pair]',
  'digital-camera-works': '[data-recording-path]',
  aperture: '[data-lesson-diagram="pupil"]',
  'understanding-light': '[data-lesson-diagram="shadow"]',
  'white-balance': '[data-lesson-diagram="white-balance"]',
  'film-simulations': '[data-lesson-diagram="rendering"]',
  'pasm-modes': '[data-exposure-decisions="controls"]',
  'exposure-compensation': '[data-exposure-decisions="compensation"]',
  'subject-and-background': '[data-framing-model]',
  'neighborhood-story': '[data-story-model]',
  'dynamic-range-histograms': '[data-histogram-examples]',
  'photo-review': '[data-review-model]',
  'camera-viewfinding': '[data-optical-kind]',
};

async function checkExample(evaluate, slug) {
  const selector = diagrams[slug];
  if (!selector) return;
  const details = await evaluate(`(()=>{
    const node=document.querySelector('main ${selector}');
    if(!node)return null;
    const visible=node.checkVisibility()&&node.clientWidth>0&&node.clientHeight>0;
    const labels=[...node.querySelectorAll('figcaption, .name, dt, strong, .bins span')]
      .filter(el=>el.checkVisibility()).map(el=>[el.innerText,parseFloat(getComputedStyle(el).fontSize),el.scrollWidth<=el.clientWidth+1]);
    const samples=[...node.querySelectorAll('.patch')].map(el=>parseFloat(getComputedStyle(el,'::before').width));
    const rows=[...node.querySelectorAll('[data-mode]')].map(row=>[
      row.dataset.mode,
      [...row.querySelectorAll('[data-changed="yes"]')].map(s=>s.innerText.replace('秒','s')),
      [...row.querySelectorAll('.results b')].map(s=>s.innerText)
    ]);
    return {visible,labels,rows,samples};
 })()`);
  assert.ok(details?.visible, 'Missing or hidden illustration: ' + slug);
  for (const [label, px, fits] of details.labels)
    assert.ok(
      label && px >= 12 && fits,
      JSON.stringify({ slug, label, px, fits })
    );
  if (slug === 'what-is-photography') {
    const edges =
      await evaluate(`[...document.querySelectorAll('[data-window-pair] svg')].map(svg=>{
    const cup=svg.querySelector('[data-cup]').getBoundingClientRect();
    const book=svg.querySelector('[data-book-edge]').getBoundingClientRect();
    return [cup.width,cup.left-book.right];
   })`);
    assert.equal(edges.length, 2);
    assert.ok(
      Math.abs(edges[0][0] - edges[1][0]) < 1 &&
        Math.abs(edges[0][1]) < 1 &&
        edges[1][1] > 20,
      JSON.stringify(edges)
    );
  }
  if (slug === 'digital-camera-works') {
    assert.deepEqual(
      await evaluate(
        `[...document.querySelectorAll('[data-capture-file]')].map(d=>d.dataset.captureFile)`
      ),
      ['RAW', 'JPEG / HEIF']
    );
  }
  if (slug === 'white-balance') {
    const rows =
      await evaluate(`[...document.querySelectorAll('[data-wb-variable]')].map(row=>[row.dataset.wbVariable,...[...row.querySelectorAll('[data-look]')].map(cell=>{
      const rgb=getComputedStyle(cell.querySelector('.sample span')).backgroundColor.match(/[0-9]+/g).map(Number);
      return [cell.dataset.k,cell.dataset.look,rgb[0]>rgb[2],cell.querySelector('b').innerText.length>0];
    })])`);
    assert.deepEqual(rows, [
      ['light', ['3200', 'warm', true, true], ['6500', 'cool', false, true]],
      ['camera', ['3200', 'cool', false, true], ['6500', 'warm', true, true]],
    ]);
  }
  if (slug === 'film-simulations') {
    const copies = await evaluate(
      `[...document.querySelectorAll('[data-version]')].map(row=>[row.dataset.version,row.querySelector('[data-style]').innerText,row.querySelector('[data-k]').dataset.k,row.scrollWidth<=row.clientWidth+1])`
    );
    assert.deepEqual(copies, [
      ['A', 'PROVIA/STANDARD', '4500', true],
      ['B', 'ASTIA/SOFT', '4500', true],
      ['C', 'ASTIA/SOFT', '5500', true],
    ]);
  }
  if (slug === 'aperture') {
    const [a, b] = details.samples;
    assert.ok(Math.abs(a / b - 2) < 0.01, JSON.stringify(details.samples));
  }
  if (slug === 'pasm-modes')
    assert.deepEqual(
      details.rows.map(row => row[0]),
      ['P', 'A', 'S', 'M', 'auto']
    );
  if (slug === 'exposure-compensation')
    assert.deepEqual(details.rows, [
      ['P', ['1/125 s'], ['2×', '2×']],
      ['A', ['1/125 s'], ['2×', '2×']],
      ['S', ['F2.8'], ['≈2.04×', '≈2.04×']],
      ['M', [], ['1×', '1×']],
      ['auto', ['ISO 800'], ['1×', '2×']],
    ]);
}

export async function checkIllustrations(driver, allRoutes = false) {
  const { call, viewport, navigate, evaluate, noOverflow, until } = driver;
  const { capture, key } = lessonActions(driver);
  const files = await readdir('dist/learn', { recursive: true });
  const routes = files
    .filter(f => f.endsWith('index.html'))
    .sort()
    .map(f => '/learn/' + f.slice(0, -10))
    .filter(route => allRoutes || diagrams[route.split('/').at(-2)]);
  const issues = [];
  let labels = 0,
    tables = 0;
  const sizes = allRoutes
    ? [
        [320, 640],
        [390, 844],
        [683, 384],
        [1024, 768],
        [1366, 768],
      ]
    : [[320, 640]];
  for (const [w, h] of sizes) {
    await viewport(w, h);
    for (const prefix of ['', '/zh-cn']) {
      for (const route of routes) {
        const slug = route.split('/').at(-2);
        await navigate(prefix + route);
        await until("document.fonts.status==='loaded'");
        if (slug === 'camera-viewfinding') {
          // Include the narrower fifth diagram inside the SLR disclosure.
          const panel = 'details:has([data-optical-state="exposure"])';
          await key(panel + ' > summary', 'Space');
          await until(
            `document.querySelector('${panel}[open] svg text')?.checkVisibility()`
          );
        }
        await noOverflow(prefix + route + ' ' + w);
        const result = await evaluate('(' + measureArticle.toString() + ')()');
        if (slug === 'camera-viewfinding') {
          assert.equal(
            result.labels.length,
            25,
            'Five complete optical diagrams'
          );
        }
        const small = result.labels.filter(t => t.pixels < 12 || t.clipped);
        labels += result.labels.length;
        tables += result.tableCount;
        if (small.length || result.tables.length) {
          const issue = { prefix, route, w, small, tables: result.tables };
          console.log('READING', JSON.stringify(issue));
          issues.push(issue);
        }
        await checkExample(evaluate, slug);
        if (prefix && w === 390 && diagrams[slug]) {
          let anchor = diagrams[slug];
          if (slug === 'photo-review') anchor += ' [data-review-group=subject]';
          if (slug === 'neighborhood-story')
            anchor += ' [data-story-frame=subject]';
          if (slug === 'dynamic-range-histograms')
            anchor += ' section:first-child';
          if (slug === 'exposure-compensation') anchor += ' [data-mode=S]';
          await capture(anchor, slug + '-zh-390x844');
          if (slug === 'understanding-light')
            await capture('.light-map', 'light-direction-zh-390x844');
        }
        if (!prefix && slug === 'film-simulations' && (w === 320 || w === 1366))
          await capture(
            'table tbody tr:nth-child(2)',
            'table-en-' + w + 'x' + h
          );
      }
    }
  }
  console.log(
    'Checked',
    labels,
    'rendered SVG labels and',
    tables,
    'table layouts across',
    routes.length * 2,
    'lesson pages at',
    sizes.map(s => s[0]).join('/'),
    'px'
  );
  assert.equal(
    issues.length,
    0,
    'Inspect illustration and table warnings in the log.'
  );
  assert.ok(labels > 0 && tables > 0);
  const modes = [
    ['what-is-photography', 'first-iso', 'first-time'],
    ['digital-camera-works', 'file-capture', 'file-jpeg'],
    ['pasm-modes', 'mode-a', 'mode-s'],
    ['exposure-compensation', 'comp-more', 'comp-iso'],
    ['white-balance', 'wb-lower', 'wb-raise'],
    ['film-simulations', 'style-ac', 'style-ab'],
    ['film-simulations', 'style-bc', 'style-ab'],
  ];
  async function feedback(prefix, touch = false) {
    for (const [slug, wrong, right] of modes) {
      const route = routes.find(path => path.endsWith('/' + slug + '/'));
      assert.ok(route);
      await navigate(prefix + route);
      await checkExample(evaluate, slug);
      const answers = [];
      for (const id of [wrong, right]) {
        const selector = '[data-clarity-choice="' + id + '"]';
        if (touch) await tap(call, evaluate, selector + ' summary');
        else await key(selector + ' summary', 'Space');
        await until(
          `document.querySelector('${selector}[open] > p')?.innerText.length>20`
        );
        answers.push(
          await evaluate(`document.querySelector('${selector} p').innerText`)
        );
        await noOverflow(id);
      }
      assert.notEqual(answers[0], answers[1]);
      assert.ok(
        await evaluate(
          "document.querySelectorAll('[data-clarity-choice][open]').length===1"
        )
      );
    }
  }
  await viewport(1366, 768);
  for (const prefix of ['', '/zh-cn']) {
    await feedback(prefix);
    const white = prefix + '/learn/image-quality/white-balance/';
    const film = prefix + '/learn/image-quality/film-simulations/';
    const edit = prefix + '/learn/workflow/lightweight-editing/';
    const { arrived: at } = lessonActions(driver);
    await navigate(white);
    for (const [path, id] of [
      [film, 'style-pair'],
      [edit, 'edit-balance'],
      [white, 'kelvin-pair'],
    ]) {
      await key(
        `.sl-markdown-content a[href$="/${path.split('/').at(-2)}/#${id}"]`
      );
      await at(path);
      await until(
        `location.hash==='#${id}'&&document.activeElement.id==='${id}'`
      );
    }
    const intro = prefix + '/learn/getting-started/what-is-photography/';
    const digital = prefix + '/learn/getting-started/digital-camera-works/';
    const { arrived } = lessonActions(driver);
    await navigate(intro);
    if (!prefix) await capture('[data-window-pair]', 'first-pair-en-1366x768');
    await key('.sl-markdown-content a[href$="/digital-camera-works/"]');
    await arrived(digital);
    await key('.sl-markdown-content a[href$="/raw-jpeg-exif/"]');
    await arrived(prefix + '/learn/image-quality/raw-jpeg-exif/');
    await navigate(intro);
    await key('.sl-markdown-content a[href$="?example=motion"]');
    await arrived(prefix + '/tools/exposure-stops/');
    await until(
      `document.querySelector('[data-exposure-example="motion"][aria-pressed="true"]')&&document.querySelector('[data-result="sensor-stops"]').textContent==='-2.00'`
    );
    await navigate(intro);
    await key('.sl-markdown-content a[href$="/practice/photo-review/"]');
    await arrived(prefix + '/practice/photo-review/');
  }
  console.log(
    'OK bilingual first frame → capture → file choices, shutter trade-off and review.'
  );

  await call('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    await viewport(320, 640);
    for (const prefix of ['', '/zh-cn']) {
      await feedback(prefix);
      await navigate(prefix + '/learn/field-practice/photo-review/');
      if (!prefix) {
        // Verify table semantics with CSS grid active, even without client scripts.
        const { nodes } = await call('Accessibility.getFullAXTree', {});
        for (const role of ['table', 'columnheader', 'row', 'cell'])
          assert.ok(
            nodes.some(node => node.role?.value === role),
            'Missing accessible ' + role
          );
      }
      await navigate(prefix + '/learn/image-quality/white-balance/');
      const result = await evaluate('(' + measureArticle.toString() + ')()');
      assert.ok(result.tableCount > 0);
      assert.deepEqual(result.tables, []);
      await checkExample(evaluate, 'white-balance');
      await noOverflow('table without JavaScript');
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
  }
  await viewport(390, 844);
  await call('Emulation.setTouchEmulationEnabled', {
    enabled: true,
    maxTouchPoints: 1,
  });
  try {
    await feedback('/zh-cn', true);
    await capture(
      '[data-clarity-choice="style-ab"]',
      'style-answer-zh-390x844'
    );
    await navigate('/zh-cn/learn/image-quality/white-balance/');
    await tap(call, evaluate, '[data-clarity-choice="wb-raise"] summary');
    await until(
      "document.querySelector('[data-clarity-choice=wb-raise][open]')"
    );
    await capture(
      '[data-clarity-choice="wb-raise"]',
      'kelvin-answer-zh-390x844'
    );
    await navigate('/zh-cn/learn/exposure/exposure-compensation/');
    await tap(call, evaluate, '[data-clarity-choice="comp-iso"] summary');
    await until(
      "document.querySelector('[data-clarity-choice=comp-iso][open]')"
    );
    await capture(
      '[data-clarity-choice="comp-iso"]',
      'compensation-answer-zh-390x844'
    );
  } finally {
    await call('Emulation.setTouchEmulationEnabled', { enabled: false });
    await viewport(1366, 768);
  }
  console.log(
    'OK exposure decisions, white balance and style comparisons, edit round trips, keyboard, touch, no scripts and labeled cells.'
  );
}
