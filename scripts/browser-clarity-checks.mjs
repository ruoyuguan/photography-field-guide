import assert from 'node:assert/strict';
import { lessonActions } from './browser-lesson-helpers.mjs';
import { tap } from './browser-touch.mjs';

const shutter = '/learn/exposure/shutter-speed/';
const focus = '/learn/image-quality/autofocus/';
const detail = '/learn/image-quality/resolution-and-image-quality/';
const review = '/practice/photo-review/';
const slider = '#shutter-choice';
const reviewBox = '[data-observation-step="compare-purpose-and-technique"]';
const reviewReady = '[data-mission-id="photo-review"][data-initialized="true"]';
const reviewLink =
  '.sl-markdown-content a[href$="/practice/photo-review/#review-sharpness"]';
const choice = id => `[data-clarity-choice="${id}"]`;
const clue = id => `[data-blur-clue="${id}"]`;
const visible = selector =>
  `document.querySelector('${selector}')?.getClientRects().length > 0`;
const stepState = `JSON.parse(localStorage.getItem("photography-field-guide:practice:v1") || '{}').missions?.['photo-review']`;

export async function checkClarity(driver) {
  const {
    call,
    click,
    evaluate,
    navigate,
    noOverflow,
    search,
    until,
    viewport,
  } = driver;
  const { key, arrived, capture } = lessonActions(driver);

  async function atAnchor(path, id, mustFocus = true) {
    await arrived(path);
    await until(
      `location.hash === '#${id}' && !!document.getElementById('${id}')`
    );
    const position = `(() => {
      const target = document.getElementById('${id}');
      const {top,bottom} = target.getBoundingClientRect();
      const x = Math.max(1,Math.min(innerWidth-1, target.getBoundingClientRect().left+10));
      return top >= 0 && bottom < innerHeight && target.contains(document.elementFromPoint(x,top+4)) && (!${mustFocus} || document.activeElement===target);
    })()`;
    try {
      await until(position);
    } catch (error) {
      const where = await evaluate(
        `({ hash:location.hash, active:document.activeElement.outerHTML.slice(0,100), top:document.getElementById('${id}').getBoundingClientRect().top, header:document.querySelector('header')?.getBoundingClientRect()?.bottom })`
      );
      throw new Error('Unreachable anchor: ' + JSON.stringify(where), {
        cause: error,
      });
    }
  }

  async function testClues(prefix) {
    for (const [id, target, anchor] of [
      ['motion', shutter, 'motion-lab'],
      ['shake', shutter, 'steady-camera'],
      ['focus', focus, 'focus-test'],
      ['uncertain', detail, 'detail-check'],
    ]) {
      await navigate(prefix + shutter);
      const item = clue(id);
      await key(item + ' > summary', 'Space');
      await until(visible(item + ' .response'));
      const actions = await evaluate(
        `[...document.querySelectorAll('${item} .response p')].map(p=>p.innerText)`
      );
      assert.equal(actions.length, 3);
      assert.ok(
        actions.every(a => a.length > 12),
        JSON.stringify(actions)
      );
      await key(item + ' a');
      await atAnchor(prefix + target, anchor);
      if (target !== shutter) {
        await key(reviewLink);
        await atAnchor(prefix + review, 'review-sharpness');
      }
    }
  }

  async function assertBars(denominators, hasControl = true) {
    const model = await evaluate(`(() => {
      const rows = [...document.querySelectorAll('[data-motion-sample]')].filter(row=>row.getClientRects().length);
      return rows.map(row=>({
        time:Number(row.dataset.motionSample),
        text:row.innerText,
        bar:row.querySelector('.bar').getBoundingClientRect().width,
        track:row.querySelector('.track').clientWidth,
        reference:document.querySelector('[data-motion-reference] .bar').getBoundingClientRect().width,
        inlineReference:!!row.querySelector('[data-static-reference]')?.getClientRects().length,
        announced:document.querySelector('#shutter-choice').getAttribute('aria-valuetext'),
        named:row.dataset.time
      }));
    })()`);
    assert.deepEqual(
      model.map(row => row.time),
      denominators
    );
    for (const row of model) {
      const px = 1500 / row.time;
      assert.ok(row.track > 0);
      assert.ok(row.text.includes(px + ' px'), row.text);
      assert.ok(
        row.text.includes('×' + Number((125 / row.time).toFixed(2))),
        row.text
      );
      assert.ok(
        Math.abs(row.bar - (row.track * px) / 50) < 1,
        JSON.stringify(row)
      );
      assert.equal(row.inlineReference, !hasControl && row.time === 125);
      if (hasControl) {
        assert.ok(
          Math.abs(row.reference - (row.track * 12) / 50) < 1,
          JSON.stringify(row)
        );
        assert.equal(row.announced, row.named);
      } else {
        assert.equal(
          row.reference,
          0,
          'Static guide should label the baseline in place'
        );
      }
    }
  }

  async function testTime(prefix) {
    await navigate(prefix + shutter);
    await until(visible(slider));
    await assertBars([500]);
    for (const [action, denominator] of [
      ['Home', 30],
      ['ArrowRight', 60],
      ['ArrowRight', 125],
      ['ArrowRight', 250],
      ['End', 500],
      ['ArrowLeft', 250],
    ]) {
      await key(slider, action);
      await assertBars([denominator]);
    }
    await key('[data-motion-controls] button', 'Space');
    await assertBars([500]);
    assert.equal(await evaluate('document.activeElement.id'), 'shutter-choice');
    if (!prefix)
      await capture('[data-motion-lab]', 'shutter-model-en-1366x768');
    await key(
      '.sl-markdown-content a[href$="/tools/exposure-stops/?example=motion"]'
    );
    await arrived(prefix + '/tools/exposure-stops/');
    await until(`document.querySelector('[data-exposure-example="motion"]')?.getAttribute('aria-pressed') === 'true' &&
      document.querySelector('[data-result="sensor-stops"]').textContent==='-2.00' &&
      document.querySelector('[data-result="output-stops"]').textContent==='0.00'`);
    await key('[data-tool-lesson="shutter-speed"]');
    await arrived(prefix + shutter);
    await until(visible(slider));
    await assertBars([500]);
  }

  async function checkAim(target) {
    const other = target === 'card' ? 'cup' : 'card';
    await until(
      `document.querySelector('#aim-${target}').checked && ${visible('#' + target + '-tip')} && ${visible('[data-aim="' + target + '"]')}`
    );
    assert.equal(await evaluate(visible('#' + other + '-tip')), false);
    assert.equal(await evaluate(visible('[data-aim="' + other + '"]')), false);
    const rect = await evaluate(
      `document.querySelector('[data-aim="${target}"]').getBBox().x`
    );
    assert.ok(
      target === 'cup' ? rect < 100 : rect > 200,
      'Focus brackets should move to the selected object.'
    );
  }

  async function testFocus(prefix, screenshot = false) {
    await navigate(prefix + focus);
    await checkAim('cup');
    await key('#aim-cup', 'ArrowRight');
    await checkAim('card');
    if (screenshot) await capture('.target-test', 'focus-target-en-1366x768');
    await key('#aim-card', 'ArrowLeft');
    await checkAim('cup');
  }

  async function feedback(prefix, lesson, byTouch = false) {
    const incorrect = lesson === focus ? 'continuous' : 'stabilize';
    const correct = lesson === focus ? 'point' : 'shorten';
    for (const id of [incorrect, correct]) {
      const node = choice(id);
      if (byTouch) await tap(call, evaluate, node + ' > summary');
      else await key(node + ' > summary', 'Space');
      await until(visible(node + '[open] > p'));
      const text = await evaluate(
        `document.querySelector('${node} > p').innerText`
      );
      const markers = {
        continuous: prefix ? '卡片' : 'card',
        point: prefix ? '星形' : 'star',
        stabilize: prefix ? '车身' : 'van',
        shorten: prefix ? '少收' : 'light',
      };
      assert.ok(text.includes(markers[id]), text);
      await noOverflow(prefix + lesson + ' feedback ' + id);
    }
    assert.equal(
      await evaluate(`document.querySelector('${choice(incorrect)}').open`),
      false
    );
  }

  async function switchLanguage(path) {
    await evaluate(`(() => {
      const select = [...document.querySelectorAll('starlight-lang-select select')].find(s=>s.getClientRects().length);
      const fallback = select.closest('[data-lesson-language]').querySelector('a');
      if (fallback.pathname!=='${path}'||!fallback.hidden) throw new Error('Stale translated lesson: '+fallback.href);
      select.value='${path}';
      select.dispatchEvent(new Event('change',{bubbles:true}));
    })()`);
    await arrived(path);
  }

  async function reviewTrip() {
    await navigate(review);
    await until(visible(reviewBox));
    const initial = await evaluate(
      `document.querySelector('${reviewBox}').checked`
    );
    if (!initial) await key(reviewBox, 'Space');
    await until(
      `${stepState}?.observationStepIds?.includes('compare-purpose-and-technique')`
    );
    const saved = await evaluate(stepState);
    await key('[data-step-follow-up]');
    await atAnchor(shutter, 'blur-check');
    await key(clue('focus') + ' > summary', 'Space');
    await until(visible(clue('focus') + '[open] a'));
    await key(clue('focus') + ' a');
    await atAnchor(focus, 'focus-test');
    await switchLanguage('/zh-cn' + focus);
    await atAnchor('/zh-cn' + focus, 'focus-test', false);
    await key(reviewLink);
    await atAnchor('/zh-cn' + review, 'review-sharpness');
    await until(
      `${visible(reviewReady)} && document.querySelector('${reviewBox}').checked`
    );
    assert.deepEqual(await evaluate(stepState), saved);
    if (!initial) await key(reviewBox, 'Space');
    await key('[data-step-follow-up]');
    await atAnchor('/zh-cn' + shutter, 'blur-check');
    await switchLanguage(shutter);
    await atAnchor(shutter, 'blur-check', false);
  }

  await viewport(1366, 768);
  for (const prefix of ['', '/zh-cn']) {
    await search(
      prefix + '/learn/',
      prefix ? '照片为什么拍糊了' : 'why is my photo blurry',
      prefix + shutter
    );
    await search(
      prefix + '/learn/',
      prefix ? '对焦失败' : 'missed focus',
      prefix + focus
    );
    await testTime(prefix);
    await feedback(prefix, shutter);
    await testFocus(prefix, !prefix);
    await feedback(prefix, focus);
    await testClues(prefix);
  }
  await reviewTrip();
  console.log(
    'OK blur clues, feedback, shutter displacement and light ratios, focus targets, keyboard, search and review progress after language switch'
  );

  await call('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    for (const prefix of ['', '/zh-cn']) {
      await navigate(prefix + shutter);
      assert.equal(await evaluate(visible(slider)), false);
      await assertBars([30, 60, 125, 250, 500], false);
      await key(clue('motion') + ' > summary', 'Space');
      await until(visible(clue('motion') + ' .response'));
      await feedback(prefix, shutter);
      await testFocus(prefix);
      await feedback(prefix, focus);
      await key(reviewLink);
      await atAnchor(prefix + review, 'review-sharpness');
      assert.equal(await evaluate(visible(reviewBox)), false);
      await key('[data-step-follow-up]');
      await atAnchor(prefix + shutter, 'blur-check');
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
  }
  console.log(
    'OK no-script shutter comparisons, disclosure feedback, target selection and review links'
  );

  await navigate(focus);
  const dark = await evaluate(
    "document.documentElement.dataset.theme === 'dark'"
  );
  try {
    if (!dark) await click('#dark-theme-toggle');
    await until("document.documentElement.dataset.theme === 'dark'");
    await viewport(390, 844);
    await navigate('/zh-cn' + review);
    await until(visible(reviewBox));
    await key('[data-step-follow-up]');
    await atAnchor('/zh-cn' + shutter, 'blur-check');
    await until("document.documentElement.dataset.theme === 'dark'");
    await tap(call, evaluate, clue('focus') + ' > summary');
    await until(visible(clue('focus') + ' a'));
    await noOverflow('mobile blur clues');
    await capture(clue('focus'), 'blur-focus-zh-dark-390x844');
    await until(visible(slider));
    await tap(call, evaluate, slider);
    await until(visible('[data-motion-sample="125"]'));
    await assertBars([125]);
    await tap(call, evaluate, '[data-motion-controls] button');
    await until(visible('[data-motion-sample="500"]'));
    await capture('[data-motion-lab]', 'shutter-model-zh-dark-390x844');
    await feedback('/zh-cn', shutter, true);
    await key(clue('focus') + ' a');
    await atAnchor('/zh-cn' + focus, 'focus-test');
    await tap(call, evaluate, 'label[for="aim-card"]');
    await checkAim('card');
    await capture('.target-test', 'focus-target-zh-dark-390x844');
    await feedback('/zh-cn', focus, true);
    await key(reviewLink);
    await atAnchor('/zh-cn' + review, 'review-sharpness');
    await capture('#review-sharpness', 'review-return-zh-dark-390x844');
    for (const [w, h] of [
      [320, 640],
      [683, 384],
    ]) {
      await viewport(w, h);
      for (const prefix of ['', '/zh-cn']) {
        await navigate(prefix + shutter);
        await until(visible(slider));
        await assertBars([500]);
        await key(clue('motion') + ' > summary', 'Space');
        await noOverflow('shutter clues at ' + w);
        await key(clue('motion') + ' a');
        await atAnchor(prefix + shutter, 'motion-lab');
        await feedback(prefix, shutter);
        await testFocus(prefix);
        await noOverflow('focus at ' + w);
        await feedback(prefix, focus);
        await key(reviewLink);
        await atAnchor(prefix + review, 'review-sharpness');
        await noOverflow('review at ' + w);
      }
    }
  } finally {
    await viewport(1366, 768);
    await navigate(focus);
    if (!dark) await click('#light-theme-toggle');
  }
  console.log(
    'OK dark touch, 320px and 683px reflow, model, feedback and review anchor clearance'
  );
}
