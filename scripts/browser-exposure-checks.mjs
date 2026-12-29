import assert from 'node:assert/strict';
import { lessonActions } from './browser-lesson-helpers.mjs';
import { tap } from './browser-touch.mjs';

const tool = '/tools/exposure-stops/';
const page = id => '/learn/exposure/' + id + '/';
const picker = '[data-exposure-example][aria-pressed="true"]';
const preset = id => '[data-exposure-example="' + id + '"]';
const result = '[data-exposure-tool] [data-results]';
const field = key => '[data-field="after.' + key + '"]';
const range = key => '[data-range-for="after.' + key + '"]';
const examples = {
  iso: {
    values: ['2.8', '1/125', '400', '2.8', '1/125', '800'],
    sensor: 0,
    output: 1,
  },
  motion: {
    values: ['4', '1/125', '400', '4', '1/500', '1600'],
    sensor: -2,
    output: 0,
  },
  aperture: {
    values: ['4', '1/500', '400', '8', '1/125', '400'],
    sensor: 0,
    output: 0,
  },
};
const lessons = [
  ['iso', 'iso', 'iso-slow', 'iso-fast'],
  ['exposure-triangle', 'aperture', 'tri-iso', 'tri-light'],
  ['exposure-stops', 'motion', 'stops-iso', 'stops-aperture'],
];

export async function checkExposureLesson(driver) {
  const {
    call,
    click,
    evaluate,
    navigate,
    until,
    viewport,
    noOverflow,
    search,
  } = driver;
  const { key, capture, arrived } = lessonActions(driver);

  async function input(name, value) {
    await evaluate(`(() => {
      const element=document.querySelector('${field(name)}');
      element.value=${JSON.stringify(value)};
      element.dispatchEvent(new Event('input',{bubbles:true}));
    })()`);
  }

  async function expectExample(id) {
    await until(
      `document.querySelector('${picker}')?.dataset.exposureExample==='${id}' && document.querySelector('${result}')?.hidden===false`
    );
    const data = await evaluate(`(() => {
      const root=document.querySelector('[data-exposure-tool]');
      const read=k=>Number(root.querySelector('[data-result="'+k+'"]').textContent);
      return {values:[...root.querySelectorAll('[data-field]')].map(n=>n.value),
        sensor:read('sensor-stops'),output:read('output-stops')};
    })()`);
    assert.deepEqual(data, examples[id]);
    assert.equal(
      await evaluate('location.search'),
      id === 'iso' ? '' : '?example=' + id
    );
    assert.ok(
      await evaluate(
        "document.querySelector('[data-exposure-fallback]').hidden"
      )
    );
  }

  async function expectScale(values) {
    for (const [id, expected] of Object.entries(values)) {
      const row = await evaluate(`(() => {
        const marker=document.querySelector('[data-marker="${id}"]');
        const axis=marker.closest('[data-scale-axis]').getBoundingClientRect();
        const rect=marker.getBoundingClientRect();
        const label=document.querySelector('[data-marker-label="${id}"]');
        const sizes=[...document.querySelectorAll('[data-exposure-visual] span')].filter(n=>n.textContent.trim()).map(n=>parseFloat(getComputedStyle(n).fontSize));
        return {axis:axis.width,x:(rect.x+rect.width/2-axis.x)/axis.width,value:parseFloat(label.innerText),smallest:Math.min(...sizes),height:label.getBoundingClientRect().height};
      })()`);
      assert.ok(
        row.axis > 0 && row.smallest >= 12 && row.height >= 14,
        JSON.stringify(row)
      );
      assert.equal(row.value, expected);
      assert.ok(
        Math.abs(row.x - Math.max(0, Math.min(1, 0.5 + expected / 8))) < 0.003,
        JSON.stringify(row)
      );
    }
  }

  async function checkStep(name, start, weight, arrow = 'ArrowRight') {
    const slider = range(name);
    const logValue = async () =>
      2 **
      (await evaluate(`document.querySelector('${slider}').valueAsNumber`));
    const exact = await logValue();
    assert.ok(
      Math.abs(exact / start - 1) < 1e-8,
      `${name} slider at ${exact}, input ${start}`
    );
    await key(slider, arrow);
    const moved = await logValue();
    const typed = await evaluate(
      `document.querySelector('${field(name)}').value`
    );
    const [numerator, denominator = 1] = typed.split('/').map(Number);
    assert.ok(Math.abs(moved / (numerator / denominator) - 1) < 1e-7, typed);
    const delta = weight * Math.log2(moved / start);
    assert.ok(
      Math.abs(delta - (arrow === 'ArrowRight' ? 1 : -1) / 3) < 1e-6,
      `${name} change ${delta}`
    );
    console.log(
      `OK ${name} from ${start}: slider ${exact}, ${arrow} ${delta.toFixed(7)} stop`
    );
  }

  async function checkDiagram(id) {
    const data =
      await evaluate(`[...document.querySelectorAll('[data-setting-pair="${id}"] [data-exposure-row]')].map(row=>{
      const ratio=row.querySelector('.fill').getBoundingClientRect().width/row.querySelector('.axis').getBoundingClientRect().width;
      return [row.dataset.exposureRow,parseFloat(row.querySelector('strong').innerText),ratio]
    })`);
    assert.equal(data.length, 2);
    for (const [track, n, ratio] of data) {
      const expected = 2 ** examples[id][track];
      assert.equal(n, expected);
      assert.ok(Math.abs(ratio - expected / 2) < 0.002, JSON.stringify(data));
    }
  }

  async function reveal(id, touch = false) {
    const node = `[data-clarity-choice="${id}"]`;
    if (touch) await tap(call, evaluate, node + ' > summary');
    else await key(node + ' > summary', 'Space');
    await until(
      `document.querySelector('${node}[open] > p')?.innerText.length > 15`
    );
    return evaluate(`document.querySelector('${node} > p').innerText`);
  }

  async function roundTrip(prefix, [id, example, wrong, right]) {
    await navigate(prefix + page(id));
    await checkDiagram(example);
    const try1 = await reveal(wrong);
    const try2 = await reveal(right);
    assert.notEqual(try1, try2);
    const clue = {
      'iso-fast': prefix ? '两档' : 'two-stop',
      'tri-light': prefix ? '四倍' : 'factor of four',
      'stops-aperture': 'ISO 800',
    };
    assert.ok(try2.includes(clue[right]), try2);
    await key('[data-setting-pair] a');
    await arrived(prefix + tool);
    await expectExample(example);
    await key(`[data-tool-lesson="${id}"]`);
    await arrived(prefix + page(id));
    await checkDiagram(example);
  }

  await viewport(1366, 768);
  for (const prefix of ['', '/zh-cn']) {
    for (const lesson of lessons) await roundTrip(prefix, lesson);
    for (const [query, id] of prefix
      ? [
          ['一档是多少', 'exposure-stops'],
          ['ISO 噪点', 'iso'],
          ['曝光三角', 'exposure-triangle'],
        ]
      : [
          ['one stop', 'exposure-stops'],
          ['ISO noise', 'iso'],
          ['exposure triangle', 'exposure-triangle'],
        ]) {
      await search(prefix + '/learn/', query, prefix + page(id));
    }
    await navigate(prefix + page('aperture'));
    await key(
      '.sl-markdown-content a[href$="/tools/exposure-stops/?example=aperture"]'
    );
    await arrived(prefix + tool);
    await expectExample('aperture');
  }
  await click('.language-picker summary');
  await click('.language-picker a[hreflang="en"]');
  await arrived(tool);
  await expectExample('aperture');
  await key(preset('motion'), 'Space');
  await expectExample('motion');
  const previousTime = await evaluate('performance.timeOrigin');
  await call('Page.reload', { ignoreCache: true });
  await until(`performance.timeOrigin!==${previousTime}`);
  await until(
    "document.readyState==='complete' && document.querySelector('[data-exposure-tool]')?.dataset.initialized==='true'"
  );
  await expectExample('motion');
  await click('.language-picker summary');
  await click('.language-picker a[hreflang="zh-CN"]');
  await arrived('/zh-cn' + tool);
  await expectExample('motion');
  await key('[data-exposure-tool] [data-reset]', 'Space');
  await expectExample('iso');
  await checkStep('fNumber', 2.8, 2);
  await checkStep('shutterSeconds', 1 / 125, 1);
  await checkStep('iso', 800, 1);
  await input('shutterSeconds', '0.63');
  await checkStep('shutterSeconds', 0.63, 1, 'ArrowLeft');
  await input('shutterSeconds', '0.8');
  await checkStep('shutterSeconds', 0.8, 1);
  assert.equal(
    await evaluate(`document.querySelector('${picker}')===null`),
    true
  );
  assert.equal(await evaluate('location.search'), '');
  assert.ok(
    await evaluate(
      `[...document.querySelectorAll('.language-picker a')].every(link=>link.search==='')`
    )
  );
  for (const name of ['fNumber', 'shutterSeconds', 'iso']) {
    const bounds = {
      fNumber: [0.5, 128],
      shutterSeconds: [1 / 100000, 36000],
      iso: [1, 1048576],
    };
    for (const [index, action] of ['Home', 'End'].entries()) {
      await key(range(name), action);
      const val = await evaluate(
        `document.querySelector('${field(name)}').value`
      );
      const [n, d = 1] = val.split('/').map(Number);
      assert.equal(n / d, bounds[name][index]);
      assert.ok(await evaluate(`!document.querySelector('${result}').hidden`));
      await noOverflow('exposure limit ' + name);
    }
  }
  await click('[data-exposure-tool] [data-reset]');
  await key('[data-exposure-tool] details summary', 'Space');
  await expectScale({ sensor: 0, output: 1 });
  await input('iso', '51200');
  await expectScale({ sensor: 0, output: 7 });
  await input('shutterSeconds', '1/16000');
  await expectScale({ sensor: -7, output: 0 });
  for (const invalid of [
    '',
    '1/0',
    '1/999999',
    '0',
    'NaN',
    '1e999',
    '-2',
    '1/2/3',
  ]) {
    await input('shutterSeconds', invalid);
    assert.ok(
      await evaluate(`['[data-results]','[data-quick-results]','[data-go-results]'].every(s=>document.querySelector('[data-exposure-tool] '+s).hidden) &&
    document.querySelector('${field('shutterSeconds')}').getAttribute('aria-invalid')==='true' && !document.querySelector('[data-error-summary]').hidden`),
      invalid
    );
  }
  await key(preset('iso'), 'Space');
  await expectExample('iso');
  assert.equal(
    await evaluate("document.querySelectorAll('[aria-invalid=true]').length"),
    0
  );
  console.log(
    'OK lesson pairs, keyboard choices, calculator return, named settings across reload/languages, precision, limits, axis and error recovery'
  );

  await call('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    for (const prefix of ['', '/zh-cn']) {
      for (const [id, example, wrong, right] of lessons) {
        await navigate(prefix + page(id));
        await checkDiagram(example);
        assert.notEqual(await reveal(wrong), await reveal(right));
      }
      await key('[data-setting-pair] a');
      await arrived(prefix + tool);
      assert.ok(
        await evaluate(
          `document.querySelector('[data-interactive]').hidden && document.querySelectorAll('[data-example-fallback]').length===3`
        )
      );
      for (const id of Object.keys(examples)) {
        const text = await evaluate(
          `document.querySelector('[data-example-fallback="${id}"]').innerText`
        );
        for (const v of examples[id].values) assert.ok(text.includes(v), text);
        for (const v of [examples[id].sensor, examples[id].output])
          assert.ok(text.includes(v.toFixed(2)), text);
      }
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
  }
  console.log(
    'OK all bilingual example settings and results stay available without scripts'
  );

  await viewport(1366, 768);
  await navigate(page('exposure-stops'));
  const dark = await evaluate(
    "document.documentElement.dataset.theme==='dark'"
  );
  try {
    if (dark) await click('#light-theme-toggle');
    await until("document.documentElement.dataset.theme==='light'");
    await capture('[data-setting-pair]', 'stops-lesson-en-light-1366x768');
    await key('[data-setting-pair] a');
    await arrived(tool);
    await expectExample('motion');
    assert.equal(
      await evaluate("document.documentElement.classList.contains('dark')"),
      false,
      'Light lesson to tool'
    );
    await capture('[data-results]', 'stops-results-en-light-1366x768');
    await click('[data-pfg-theme="dark"]');
    await until("document.documentElement.classList.contains('dark')");
    await navigate(page('iso'));
    assert.equal(
      await evaluate('document.documentElement.dataset.theme'),
      'dark',
      'Tool should keep the chosen theme on return to a lesson'
    );
    for (const [w, h] of [
      [390, 844],
      [320, 640],
      [683, 384],
    ]) {
      await viewport(w, h);
      for (const prefix of ['/zh-cn', '']) {
        for (const [id, example, wrong] of lessons) {
          await navigate(prefix + page(id));
          await noOverflow('lesson ' + id + ' ' + w);
          await checkDiagram(example);
          if (prefix && w === 390 && id === 'iso')
            await capture('[data-setting-pair]', 'iso-zh-dark-390x844');
          if (prefix && w === 390) await reveal(wrong, true);
        }
        await key('[data-setting-pair] a');
        await arrived(prefix + tool);
        await expectExample('motion');
        await noOverflow('tool ' + w);
        const shutter = field('shutterSeconds');
        assert.equal(
          await evaluate(`document.querySelector('${shutter}').inputMode`),
          'text'
        );
        await until("document.documentElement.classList.contains('dark')");
        if (prefix && w === 390) {
          // The preset thumb is almost exactly in the middle on a phone.
          // Tap clearly to its left and check for a real value change.
          await tap(call, evaluate, range('iso'), 0.38);
          await until(
            `document.querySelector('${picker}')===null && Number(document.querySelector('${field('iso')}').value) < 1600`
          );
          assert.equal(await evaluate('location.search'), '');
          await tap(call, evaluate, '[data-exposure-tool] [data-reset]');
          await expectExample('iso');
          await tap(call, evaluate, preset('motion'));
          await expectExample('motion');
          await capture(
            '[data-quick-results]',
            'exposure-controls-zh-dark-390x844'
          );
        }
        await key('[data-go-results]');
        await until(
          `document.activeElement.matches('${result}') && document.activeElement.getBoundingClientRect().top>=84`
        );
        await key('[data-exposure-tool] details summary', 'Space');
        await expectScale({ sensor: -2, output: 0 });
        await noOverflow('exposure expanded at ' + w);
        if (w === 390)
          await capture(
            '[data-exposure-visual]',
            prefix
              ? 'exposure-detail-zh-dark-390x844'
              : 'exposure-detail-en-dark-390x844'
          );
        await key(result + ' a[href$="-settings"]');
        await until(
          `document.activeElement.id.endsWith('-settings') && document.activeElement.getBoundingClientRect().top>=84`
        );
      }
    }
  } finally {
    await viewport(1366, 768);
    await navigate(page('iso'));
    if (
      dark !==
      (await evaluate("document.documentElement.dataset.theme==='dark'"))
    )
      await click(dark ? '#dark-theme-toggle' : '#light-theme-toggle');
  }
  console.log(
    'OK mobile touch, readable scale, quick results, narrow layout and keyboard links back to settings'
  );
}
