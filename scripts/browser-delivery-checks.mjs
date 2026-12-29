import assert from 'node:assert/strict';
import { lessonActions } from './browser-lesson-helpers.mjs';
import { tap } from './browser-touch.mjs';
import { PRACTICE_STORAGE_KEY } from '../src/utils/practice/progress.ts';
import { LIGHTWEIGHT_EDITING_STORAGE_KEY } from '../src/utils/practice/lightweight-editing-progress.ts';

const lesson = '/learn/workflow/backup-and-export/';
const editing = '/learn/workflow/lightweight-editing/';
const tasks = [
  ['/practice/backup-and-export/', 'backup-export-step', 'export-for-purpose'],
  [
    '/practice/lightweight-editing/',
    'editing-export-step',
    'export-and-inspect-derivative',
  ],
];
const choice = id => `[data-clarity-choice="print-${id}"]`;
const sample = '[data-recovery-check="restore"]';
const progress = `[localStorage.getItem("${PRACTICE_STORAGE_KEY}"),localStorage.getItem("${LIGHTWEIGHT_EDITING_STORAGE_KEY}")]`;

export async function checkDelivery(driver) {
  const { call, viewport, navigate, evaluate, until, search, noOverflow } =
    driver;
  const { capture, key, arrived } = lessonActions(driver);
  const touch = selector => tap(call, evaluate, selector);
  async function target(path, id) {
    await arrived(path);
    await until(
      `location.hash==='#${id}'&&document.activeElement?.id==='${id}'`
    );
    await until(
      `(()=>{const el=document.getElementById('${id}');const b=el.getBoundingClientRect();return b.top>=0 && b.bottom<innerHeight && el.contains(document.elementFromPoint(b.left+8,b.top+6))})()`
    );
    await noOverflow(path + '#' + id);
  }
  async function checkSize() {
    const facts = await evaluate(`(()=>{
      const all=s=>[...document.querySelectorAll('[data-export-size] '+s)];
      const texts=s=>all(s).map(n=>n.innerText.trim().replace(/\\s+/g,' '));
      return {
        sizes:texts('[data-pixels] strong'),
        math:texts('[data-print-side]'),
        bars:all('.scale').map(s=>s.firstElementChild.getBoundingClientRect().width/s.getBoundingClientRect().width),
        upload:!!document.querySelector('input[type=file],textarea'),
        choices:all('details').length,
        links:all('a').map(a=>a.getBoundingClientRect().height)
      }
    })()`);
    assert.deepEqual(facts.sizes, [
      '2400 × 1600 px',
      '1200 × 800 px',
      '1800 × 1200 px',
    ]);
    assert.deepEqual(facts.math, ['6 × 300 = 1800 px', '4 × 300 = 1200 px']);
    assert.equal(facts.bars.length, 3);
    [1, 0.5, 0.75].forEach((r, i) =>
      assert.ok(
        Math.abs(r - facts.bars[i]) < 0.001,
        'long edge bars must be proportional'
      )
    );
    assert.deepEqual(facts.upload, false);
    assert.equal(facts.choices, 2);
    assert.ok(facts.links.length === 2 && facts.links.every(n => n >= 44));
  }
  const expand = selector => key(selector, 'Space');
  async function compare(how = expand) {
    await checkSize();
    for (const id of ['tag', 'file']) {
      if (id === 'tag' && how === expand) {
        // Chrome generates the default Enter activation of summary on keypress.
        await key(choice(id) + ' summary', 'Enter', '\r');
      } else await how(choice(id) + ' summary');
      await until(
        `document.querySelector('${choice(id)}[open] p')?.checkVisibility()`
      );
      const result = await evaluate(
        `document.querySelector('${choice(id)} p').innerText`
      );
      assert.ok(
        result.includes(id === 'tag' ? '1200 ÷ 6 = 200' : '1800 × 1200'),
        result
      );
      await how(choice(id) + ' summary');
      await until(`!document.querySelector('${choice(id)}').open`);
    }
  }
  async function recovery(prefix, how = expand) {
    await how(sample + ' summary');
    await until(
      `document.querySelector('${sample}[open] p')?.checkVisibility()`
    );
    const text = await evaluate(
      `document.querySelector('${sample} p').innerText`
    );
    assert.ok(
      text.includes('RAW') &&
        text.includes(prefix ? '别勾选' : 'unchecked') &&
        text.includes(prefix ? '预览图' : 'preview')
    );
  }
  await viewport(1366, 768);
  await search('/learn/', 'print size PPI', lesson);
  await search('/zh-cn/learn/', '冲印 像素', '/zh-cn' + lesson);
  await search('/zh-cn/learn/', '照片怎么冲印', '/zh-cn' + lesson);
  await search('/zh-cn/learn/', '像素尺寸', '/zh-cn' + lesson);
  await search(
    '/zh-cn/learn/',
    '高像素',
    '/zh-cn/learn/image-quality/resolution-and-image-quality/'
  );
  await search(
    '/zh-cn/learn/',
    '像素间距',
    '/zh-cn/learn/image-quality/resolution-and-image-quality/'
  );
  await search(
    '/zh-cn/learn/',
    '背景虚化',
    '/zh-cn/learn/sensor-lens/depth-of-field/'
  );
  await search(
    '/zh-cn/learn/',
    '照片太暗',
    '/zh-cn/learn/exposure/exposure-compensation/'
  );
  await search(
    '/zh-cn/learn/',
    '照片复盘',
    '/zh-cn/learn/field-practice/photo-review/'
  );
  await search('/zh-cn/learn/', '剪裁', '/zh-cn' + editing);
  for (const [index, [route, id, step]] of tasks.entries()) {
    const prefix = index ? '/zh-cn' : '';
    const other = index ? '' : '/zh-cn';
    const box = `[data-observation-step="${step}"]`;
    await navigate(prefix + route);
    await until(`document.querySelector('${box}')?.checkVisibility()`);
    const checked = await evaluate(`document.querySelector('${box}').checked`);
    if (!checked) await key(box, 'Space');
    await until(`${progress}[${index}]?.includes('${step}')`);
    const saved = await evaluate(progress);
    await key('[data-step-follow-up]');
    await target(prefix + lesson, 'export-size');
    await compare();
    if (!index) await capture('[data-export-size]', 'print-en-1366x768');
    await evaluate(
      `(()=>{const menu=document.querySelector('header starlight-lang-select select');menu.value='${other + lesson}';menu.dispatchEvent(new Event('change',{bubbles:true}));})()`
    );
    await target(other + lesson, 'export-size');
    await checkSize();
    await key(`[data-export-size] a[href$="#${id}"]`);
    await target(other + route, id);
    await until(`document.querySelector('${box}').checked`);
    assert.deepEqual(
      await evaluate(progress),
      saved,
      'Reading or changing language must not change either store.'
    );
    if (!checked) await key(box, 'Space');
    if (index === 0) await recovery(other);
  }
  for (const prefix of ['', '/zh-cn']) {
    await viewport(683, 384);
    await navigate(prefix + editing);
    await key('.sl-markdown-content a[href$="#export-size"]');
    await target(prefix + lesson, 'export-size');
    await checkSize();
  }
  console.log(
    'OK print and web examples, bilingual Pagefind, crop lesson, sample recovery, C5/C6 return focus, separate progress across languages'
  );
  await viewport(390, 844);
  await call('Emulation.setTouchEmulationEnabled', {
    enabled: true,
    maxTouchPoints: 1,
  });
  try {
    await navigate('/zh-cn' + lesson);
    await recovery('/zh-cn', touch);
    await capture(sample, 'recovery-zh-390x844');
    await compare(touch);
    await touch(choice('tag') + ' summary');
    await until(`document.querySelector('${choice('tag')}[open]')`);
    await capture(choice('tag'), 'print-answer-zh-390x844');
    await touch('[data-export-size] a[href$="#editing-export-step"]');
    await target('/zh-cn' + tasks[1][0], tasks[1][1]);
  } finally {
    await call('Emulation.setTouchEmulationEnabled', { enabled: false });
  }
  await viewport(320, 640);
  await call('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    for (const [i, [route, id]] of tasks.entries()) {
      const prefix = i ? '/zh-cn' : '';
      await navigate(prefix + route);
      await noOverflow(route);
      await key('[data-step-follow-up]');
      await target(prefix + lesson, 'export-size');
      await compare();
      if (i)
        await capture(
          '[data-export-size] figure',
          'print-noscript-zh-320x640',
          { noScript: true }
        );
      await key(`[data-export-size] a[href$="#${id}"]`);
      await target(prefix + route, id);
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
    await viewport(1366, 768);
  }
  console.log(
    'OK delivery examples, no-script reflow, keyboard, touch and return to both tasks.'
  );
}
