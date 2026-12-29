import assert from 'node:assert/strict';
import { lessonActions } from './browser-lesson-helpers.mjs';
import { tap } from './browser-touch.mjs';

const questions = {
  blur: '/learn/exposure/shutter-speed/#blur-check',
  brightness: '/learn/exposure/exposure-compensation/',
  colour: '/learn/image-quality/white-balance/#kelvin-pair',
  background: '/learn/sensor-lens/depth-of-field/',
};
const both = '[name="field-view"][value="both"]';
const crop = '[name="field-view"][value="crop"]';

function geometry() {
  const svg = document.querySelector('[data-sensor-diagram]');
  const frame = name =>
    svg.querySelector('[data-sensor="' + name + '"]').getBBox();
  const a = frame('full-frame'),
    b = frame('aps-c');
  const tower = svg.querySelector('[data-landmark=lighthouse]').getBBox();
  const boat = svg.querySelector('[data-landmark=boat]').getBBox();
  const mask = svg.querySelector('[data-field-mask]');
  const middle = box =>
    new DOMPoint(box.x + box.width / 2, box.y + box.height / 2);
  const inside = (box, object) =>
    object.x > box.x &&
    object.y > box.y &&
    object.x + object.width < box.x + box.width &&
    object.y + object.height < box.y + box.height;
  const labelSelector =
    '.frame-key strong,.frame-key span,[data-field-view] label';
  const labels = [...document.querySelectorAll(labelSelector)];
  const ink = labels.map(el => parseFloat(getComputedStyle(el).fontSize));
  return {
    centered: middle(a).x === middle(b).x && middle(a).y === middle(b).y,
    scale:
      a.width === 360 &&
      a.height === 240 &&
      b.width === 235 &&
      b.height === 157,
    scene: inside(a, tower) && tower.x + tower.width < b.x && inside(b, boat),
    mask: getComputedStyle(mask).display !== 'none',
    coversTower: mask.isPointInFill(middle(tower)),
    coversBoat: mask.isPointInFill(middle(boat)),
    legend:
      labels.length === 6 &&
      labels.every(
        el =>
          el.checkVisibility() &&
          el.textContent.trim() &&
          el.clientWidth >= el.scrollWidth - 1
      ) &&
      !svg.querySelector('text'),
    smallest: Math.min(...ink),
    controls: [
      ...document.querySelectorAll(
        '[data-field-view] a,[data-field-view] label,[data-photo-questions] a'
      ),
    ].map(el => el.getBoundingClientRect().height),
    selected: document.querySelector('[name=field-view]:checked').value,
  };
}

export async function checkHome(driver) {
  const { call, click, viewport, navigate, evaluate, until, noOverflow } =
    driver;
  const { capture, key, arrived } = lessonActions(driver);
  const read = () => evaluate(`(${geometry.toString()})()`);
  let smallest = Infinity;
  async function checkCrop() {
    const after = await read();
    assert.equal(after.selected, 'crop');
    assert.ok(
      after.mask &&
        after.coversTower &&
        !after.coversBoat &&
        after.centered &&
        after.scene,
      'Only the lighthouse should be hidden. ' + JSON.stringify(after)
    );
  }
  async function shortcuts(prefix) {
    assert.deepEqual(
      await evaluate(
        `[...document.querySelectorAll('[data-photo-questions] a')].map(el=>[el.dataset.question,el.getAttribute('href')])`
      ),
      Object.entries(questions).map(([id, link]) => [id, prefix + link])
    );
  }
  async function openQuestion(prefix, id, how = key) {
    const selector = `[data-question="${id}"]`;
    await how(selector);
    const [path, anchor] = questions[id].split('#');
    await arrived(prefix + path);
    if (anchor) {
      await until(
        `location.hash==='#${anchor}'&&document.activeElement?.id==='${anchor}'`
      );
      await until(`(()=>{const top=document.getElementById('${anchor}').getBoundingClientRect().top;
        return top<innerHeight-30 && top>=Math.max(...['header.header','#starlight__mobile-toc > summary'].map(s=>document.querySelector(s).getBoundingClientRect().bottom))-1;
      })()`);
    }
    await noOverflow(prefix + path);
  }
  await viewport(1366, 768);
  await navigate('/');
  const wasDark = await evaluate(
    "document.documentElement.classList.contains('dark')"
  );
  async function theme(dark) {
    if (
      dark !==
      (await evaluate("document.documentElement.classList.contains('dark')"))
    )
      await click(
        dark ? '[data-pfg-theme="dark"]' : '[data-pfg-theme="light"]'
      );
    await until(
      `document.documentElement.classList.contains('dark')===${dark}`
    );
  }
  try {
    await theme(true);
    for (const [width, height] of [
      [320, 640],
      [390, 844],
      [683, 384],
      [1024, 768],
      [1366, 768],
    ]) {
      await viewport(width, height);
      for (const [prefix, lang] of [
        ['', 'en'],
        ['/zh-cn', 'zh'],
      ]) {
        await navigate(prefix + '/');
        await noOverflow(prefix + '/');
        await shortcuts(prefix);
        const before = await read();
        assert.ok(
          before.centered &&
            before.scale &&
            before.scene &&
            before.legend &&
            !before.mask &&
            before.selected === 'both' &&
            before.smallest >= 14 &&
            before.controls.length === 8 &&
            before.controls.every(n => n >= 44),
          width + ' ' + JSON.stringify(before)
        );
        smallest = Math.min(smallest, before.smallest);
        if (width !== 683) {
          await capture('h1', `welcome-${lang}-${width}x${height}`);
          await capture(
            '[data-field-view]',
            `sensor-${lang}-${width}x${height}`
          );
        }
        await key(both, 'ArrowRight');
        await checkCrop();
        if (width === 390)
          await capture('[data-field-view]', `crop-${lang}-390x844`);
        await key(crop, 'ArrowLeft');
        assert.equal((await read()).mask, false);
      }
    }
    console.log(
      'OK both frames, centered physical sizes, masked lighthouse, visible boat, keyboard reversal, bilingual legend minimum ' +
        smallest +
        'px across ten views.'
    );
    await theme(false);
    for (const prefix of ['', '/zh-cn']) {
      for (const [i, id] of Object.keys(questions).entries()) {
        const path = prefix + (i % 2 ? '/learn/' : '/');
        await navigate(path);
        await shortcuts(prefix);
        if (id === 'blur')
          await capture(
            'h1',
            prefix ? 'light-zh-1366x768' : 'light-en-1366x768'
          );
        if (id === 'brightness')
          await capture(
            '[data-photo-questions]',
            prefix ? 'learn-zh-1366x768' : 'learn-en-1366x768'
          );
        await openQuestion(prefix, id);
      }
      for (const path of [
        '/learn/sensor-lens/sensor-formats/',
        '/tools/format-comparison/',
        '/cameras/',
      ]) {
        await navigate(prefix + '/');
        await key(`main a[href="${prefix + path}"]`);
        await arrived(prefix + path);
      }
    }
    await viewport(390, 844);
    await call('Emulation.setTouchEmulationEnabled', {
      enabled: true,
      maxTouchPoints: 1,
    });
    try {
      await navigate('/zh-cn/');
      await tap(call, evaluate, '[data-field-view] label:last-of-type');
      await until(`document.querySelector('${crop}').checked`);
      await checkCrop();
      await tap(call, evaluate, '[data-field-view] label:first-of-type');
      await until(`document.querySelector('${both}').checked`);
      assert.equal((await read()).mask, false);
      await openQuestion('/zh-cn', 'colour', s => tap(call, evaluate, s));
    } finally {
      await call('Emulation.setTouchEmulationEnabled', { enabled: false });
    }
    await viewport(320, 640);
    await call('Emulation.setScriptExecutionDisabled', { value: true });
    try {
      for (const prefix of ['', '/zh-cn']) {
        await navigate(prefix + '/');
        await noOverflow(prefix + '/');
        await key(both, 'ArrowRight');
        await checkCrop();
        if (prefix)
          await capture('[data-field-view]', 'noscript-zh-320x640', {
            noScript: true,
          });
        await key('[data-question="blur"]');
        await arrived(prefix + '/learn/exposure/shutter-speed/');
        await until(
          "location.hash==='#blur-check'&&document.querySelector('#blur-check').checkVisibility()"
        );
        await navigate(prefix + '/learn/');
        await shortcuts(prefix);
        await noOverflow(prefix + '/learn/');
      }
    } finally {
      await call('Emulation.setScriptExecutionDisabled', { value: false });
    }
  } finally {
    await viewport(1366, 768);
    await navigate('/');
    await theme(wasDark);
  }
  console.log(
    'OK home and Learn shortcuts, language-specific destinations, hands-on frame comparison, keyboard, touch and no scripts.'
  );
}
