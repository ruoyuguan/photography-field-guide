import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { tap } from './browser-touch.mjs';

const sensor = '/learn/sensor-lens/sensor-formats/';
const equivalent = '/learn/sensor-lens/equivalent-focal-length/';
const depth = '/learn/sensor-lens/depth-of-field/';
const aperture = '/learn/exposure/aperture/';
const compensation = '/learn/exposure/exposure-compensation/';
const metering = '/learn/exposure/metering-modes/';
const histogram = '/learn/exposure/dynamic-range-histograms/';
const prefixes = ['', '/zh-cn'];
const next = 'a[rel="next"]';

export async function checkOptics({
  call,
  click,
  evaluate,
  navigate,
  noOverflow,
  search,
  until,
  viewport,
}) {
  async function capture(selector, name) {
    const directory = process.env.PFG_SCREENSHOT_DIR;
    if (!directory) return;
    await call('Page.bringToFront', {});
    await until("document.fonts.status === 'loaded'");
    await evaluate(`(async () => {
      const node = document.querySelector('${selector}');
      await Promise.allSettled(document.getAnimations().filter(a => a.playState === 'running' && a.effect?.getTiming().iterations === 1).map(a => a.finished));
      node.scrollIntoView({ behavior: 'instant', block: 'center' });
      await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
    })()`);
    await mkdir(directory, { recursive: true });
    const { data } = await call('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false,
    });
    await writeFile(
      resolve(directory, name + '.png'),
      Buffer.from(data, 'base64')
    );
  }

  async function key(selector, action = 'Enter') {
    const [key, code, number] =
      action === 'Space' ? [' ', 'Space', 32] : ['Enter', 'Enter', 13];
    await evaluate(`(() => {
      const node = document.querySelector('${selector}');
      node.scrollIntoView({behavior: 'instant', block: 'center'});
      node.focus({preventScroll: true});
    })()`);
    for (const type of ['keyDown', 'keyUp'])
      await call('Input.dispatchKeyEvent', {
        type,
        key,
        code,
        windowsVirtualKeyCode: number,
        nativeVirtualKeyCode: number,
      });
  }

  async function arrived(path) {
    await until(`location.pathname === '${path}' &&
      document.documentElement?.lang === '${path.startsWith('/zh-cn/') ? 'zh-CN' : 'en'}' &&
      document.readyState === 'complete' && !document.documentElement.hasAttribute('data-astro-transition')`);
  }

  async function follow(selector, path) {
    await click(selector);
    await arrived(path);
  }

  async function checkTool(prefix, slug, query, lessons) {
    const path = prefix + '/tools/' + slug + '/';
    await search(prefix + '/learn/', query, path);
    for (const target of lessons) {
      const id = target.split('/').at(-2);
      await follow(`[data-tool-lesson="${id}"]`, prefix + target);
      // An inline article link may wrap. Follow it with Enter at its focus position.
      await key(`.sl-markdown-content a[href$="/tools/${slug}/"]`);
      await arrived(path);
    }
  }

  async function reveal(id, chinese, touch = false) {
    const selector = `details[data-optics-check="${id}"]`;
    const summary = selector + ' > summary';
    assert.equal(
      await evaluate(`document.querySelector('${selector}').open`),
      false
    );
    if (touch) await tap(call, evaluate, summary);
    else await key(summary, 'Space');
    await until(`document.querySelector('${selector}').open`);
    const answer = await evaluate(
      `[...document.querySelectorAll('${selector} > :not(summary)')].filter(node => node.getClientRects().length).map(node => node.innerText).join(' ')`
    );
    const markers = {
      zoom: ['F4.8', 'F8'],
      card: [chinese ? '景深不变' : 'Depth of field stays the same'],
      match: ['F6'],
    };
    for (const marker of markers[id])
      assert.ok(
        answer.includes(marker),
        `${id}: expected ${marker} in visible feedback, got ${answer}`
      );
  }

  async function assertSensorScale() {
    const [full, aps] = await evaluate(`['full-frame', 'aps-c'].map(id =>
      document.querySelector('rect[data-sensor-area="' + id + '"]').getBoundingClientRect().toJSON())`);
    const unit = full.width / 36;
    assert.ok(unit > 0);
    for (const [size, mm] of [
      [full.height, 24],
      [aps.width, 23.5],
      [aps.height, 15.7],
    ])
      assert.ok(
        Math.abs(size - unit * mm) < 0.1,
        `Wrong sensor dimension: ${size} px at ${unit} px/mm for ${mm} mm`
      );
    for (const [pos, size] of [
      ['x', 'width'],
      ['y', 'height'],
    ])
      assert.ok(
        Math.abs(full[pos] + full[size] / 2 - aps[pos] - aps[size] / 2) < 0.1,
        'Sensor outlines must share a center'
      );
  }

  async function assertDepthScene() {
    // Compare rendered geometry relative to each diagram to include nested SVG transforms.
    const cases =
      await evaluate(`[...document.querySelectorAll('svg[data-depth-case]')].map(svg => {
      const origin = svg.getBoundingClientRect();
      const box = role => {
        const {x,y,width,height} = svg.querySelector('[data-depth-' + role + ']').getBoundingClientRect();
        return [x-origin.x,y-origin.y,width,height].map(n => Math.round(n*10)/10);
      };
      return { id:svg.dataset.depthCase, fixed:['camera','subject','band'].map(box), card:box('background') };
    })`);
    assert.deepEqual(
      cases.map(s => s.id),
      ['near', 'far']
    );
    const [near, far] = cases;
    assert.deepEqual(near.fixed, far.fixed);
    assert.deepEqual(near.card.slice(1), far.card.slice(1));
    for (const box of [...near.fixed, near.card])
      assert.ok(box[2] > 0 && box[3] > 0);
    const [camera, cup, band] = near.fixed;
    const right = box => box[0] + box[2];
    assert.ok(
      right(camera) < band[0] && band[0] < cup[0] && right(cup) < right(band)
    );
    assert.ok(
      right(band) < near.card[0] && near.card[0] < far.card[0],
      'Only the card moves farther behind the cup'
    );
  }

  async function figures(prefix, suffix) {
    for (const [path, selector, check, name] of [
      [sensor, '[data-sensor-area-overlay]', assertSensorScale, 'sensor-area'],
      [depth, '[data-depth-comparison]', assertDepthScene, 'depth-comparison'],
    ]) {
      await navigate(prefix + path);
      if (suffix?.includes('dark'))
        await until("document.documentElement.dataset.theme === 'dark'");
      await noOverflow(prefix + path);
      await check();
      if (suffix) await capture(selector, name + '-' + suffix);
    }
  }

  await viewport(1366, 768);
  for (const prefix of prefixes) {
    await checkTool(
      prefix,
      'crop-factor',
      prefix ? '画幅系数计算器' : 'crop factor calculator',
      [equivalent]
    );
    await follow(
      '[data-tool-lesson="equivalent-focal-length"]',
      prefix + equivalent
    );
    await follow(next, prefix + aperture);
    await reveal('zoom', !!prefix);
    await follow('a[rel="prev"]', prefix + equivalent);
    await checkTool(
      prefix,
      'exposure-stops',
      prefix ? '曝光档位计算器' : 'exposure stops calculator',
      [metering, histogram]
    );
    await navigate(prefix + compensation);
    await follow(next, prefix + metering);
    await follow(next, prefix + histogram);
    await figures(prefix, prefix ? undefined : 'en-1366x768');
    await reveal('card', !!prefix);
    if (!prefix)
      await capture('[data-optics-check="card"]', 'depth-feedback-en-1366x768');
    await reveal('match', !!prefix);
  }
  for (const prefix of prefixes) {
    const path = prefix + depth;
    await evaluate(`(() => {
      const select = [...document.querySelectorAll('starlight-lang-select select')].find(s => s.getClientRects().length);
      select.value = '${path}';
      select.dispatchEvent(new Event('change', {bubbles:true}));
    })()`);
    await arrived(path);
    await assertDepthScene();
  }
  console.log(
    'OK calculator search, lesson round trips, pagination, sensor scale, depth geometry, keyboard feedback and deep locale switch'
  );

  await call('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    for (const prefix of prefixes) {
      await figures(prefix);
      await reveal('card', !!prefix);
      await reveal('match', !!prefix);
      await navigate(prefix + aperture);
      await reveal('zoom', !!prefix);
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
  }
  await navigate(depth);
  const wasDark = await evaluate(
    "document.documentElement.dataset.theme === 'dark'"
  );
  try {
    if (!wasDark) await click('#dark-theme-toggle');
    await until("document.documentElement.dataset.theme === 'dark'");
    await viewport(390, 844);
    await figures('/zh-cn', 'zh-dark-390x844');
    await reveal('card', true, true);
    await noOverflow('/zh-cn' + depth);
    await capture(
      '[data-optics-check="card"]',
      'depth-feedback-zh-dark-390x844'
    );
    for (const [w, h] of [
      [320, 640],
      [683, 384],
    ]) {
      await viewport(w, h);
      for (const prefix of prefixes) {
        await figures(prefix);
        await reveal('match', !!prefix);
        await noOverflow(prefix + depth);
        for (const path of [aperture, equivalent]) {
          await navigate(prefix + path);
          if (path === aperture) await reveal('zoom', !!prefix);
          await noOverflow(prefix + path);
        }
      }
    }
  } finally {
    await viewport(1366, 768);
    await navigate(depth);
    if (!wasDark) await click('#light-theme-toggle');
  }
  console.log(
    'OK bilingual optics without JavaScript, dark touch feedback and 320/683 px layouts'
  );
}
