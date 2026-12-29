import assert from 'node:assert/strict';
import { lessonActions } from './browser-lesson-helpers.mjs';

export async function checkProjectPath(driver, base) {
  const {
    navigate,
    until,
    call,
    search,
    click,
    viewport,
    evaluate,
    noOverflow,
  } = driver;
  const { key, capture } = lessonActions(driver);
  async function unobscured(selector) {
    const hit = await evaluate(`(() => {
      const node=document.querySelector('${selector}');
      if(!node?.checkVisibility())return {visible:false};
      const b=node.getBoundingClientRect();
      const point=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);
      return {visible: b.top >=0 && b.bottom<=innerHeight && node.contains(point),top:b.top,bottom:b.bottom,hit:point?.tagName};
    })()`);
    assert.ok(hit.visible, selector + ' ' + JSON.stringify(hit));
  }
  const trigger = '[data-main-menu] > summary';
  const languageTrigger = '.language-picker summary';
  const en = base;
  const zh = base + '/zh-cn';
  const first = '/learn/getting-started/what-is-photography/';
  const tool = '/tools/exposure-stops/';
  const shutter = '/learn/exposure/shutter-speed/';
  const review = '/practice/photo-review/';
  const mission = '[data-mission-id="photo-review"][data-initialized="true"]';
  async function at(path, hash = '') {
    await until(
      `location.pathname===${JSON.stringify(path)}&&decodeURIComponent(location.hash)===${JSON.stringify(hash)}&&document.documentElement.lang==='${path.startsWith(zh + '/') ? 'zh-CN' : 'en'}'&&document.readyState==='complete'&&!document.documentElement.hasAttribute('data-astro-transition')`
    );
    await noOverflow(path);
    assert.equal(
      await evaluate(
        `new URL(document.querySelector('link[rel=canonical]').href).pathname`
      ),
      path
    );
  }
  async function language(dest, section = '') {
    const changed = await evaluate(`(()=>{
     const select=document.querySelector('header starlight-lang-select select');
     if(!select?.checkVisibility()) return false;
     select.value=${JSON.stringify(dest)};
     if(!select.value)return false;
     select.dispatchEvent(new Event('change',{bubbles:true}));
     return true;
   })()`);
    assert.ok(changed, 'Missing language option ' + dest);
    await at(dest, section);
  }
  await viewport(1366, 768);
  await navigate(en + '/');
  await at(en + '/');
  await key('[data-question="blur"]');
  await at(en + shutter, '#blur-check');
  await language(zh + shutter, '#blur-check');
  await navigate(zh + '/learn/');
  await key('[data-question="colour"]');
  await at(zh + '/learn/image-quality/white-balance/', '#kelvin-pair');
  await navigate(zh + '/');
  await key('[data-field-view] a[href$="/tools/format-comparison/"]');
  await at(zh + '/tools/format-comparison/');
  await navigate(en + '/practice/backup-and-export/');
  await key('[data-step-follow-up]');
  await at(en + '/learn/workflow/backup-and-export/', '#export-size');
  await language(zh + '/learn/workflow/backup-and-export/', '#export-size');
  await key('[data-export-size] a[href$="#editing-export-step"]');
  await at(zh + '/practice/lightweight-editing/', '#editing-export-step');
  console.log('OK project backup → print example → Chinese editing step');
  console.log(
    'OK project home → blur → Chinese, Learn → color, frame comparison.'
  );
  await search(en + '/learn/', 'why is my photo blurry', en + shutter);
  await until(
    `document.querySelector('#shutter-choice')?.getClientRects().length`
  );
  await evaluate("location.hash='motion-lab'");
  await language(zh + shutter, '#motion-lab');
  await until("document.activeElement?.id==='motion-lab'");
  await key('.sl-markdown-content a[href$="?example=motion"]');
  await at(zh + tool);
  const motion = `location.search==='?example=motion'&&document.querySelector('[data-exposure-example="motion"][aria-pressed="true"]')&&document.querySelector('[data-result="sensor-stops"]')?.textContent==='-2.00'`;
  await until(motion);
  await click('.language-picker summary');
  await click('.language-picker a[hreflang="en"]');
  await at(en + tool);
  await until(motion);
  await capture(
    '[data-exposure-example="motion"]',
    'project-motion-en-1366x768'
  );
  await search(zh + '/learn/', '照片为什么拍糊了', zh + shutter);
  await key(
    '.sl-markdown-content a[href$="/practice/photo-review/#review-sharpness"]'
  );
  await at(zh + review, '#review-sharpness');
  await until(`!!document.querySelector('${mission}')`);
  await key('[data-step-follow-up][href$="#blur-check"]');
  await at(zh + shutter, '#blur-check');
  await language(en + shutter, '#blur-check');
  await navigate(en + first);
  await at(en + first);
  const hash = await evaluate(
    "document.querySelector('main .sl-markdown-content h2').id"
  );
  await evaluate(`location.hash=${JSON.stringify(hash)}`);
  await language(zh + first, '#到窗边拍两张');
  await language(en + first, '#' + hash);
  await navigate(en + '/gear/');
  await key('[data-pair-example]');
  const gallery = '/galleries/';
  const id = 'fujifilm-x-t5-xf16-50-official';
  await at(en + gallery, '#' + id);
  await key('.language-picker summary', 'Space');
  await key('.language-picker a[hreflang="zh-CN"]');
  await at(zh + gallery, '#' + id);
  await until(`document.activeElement?.id==='${id}'`);
  await viewport(683, 384);
  await navigate(en + tool);
  await at(en + tool);
  await until(
    "document.querySelector('[data-main-menu][data-menu-ready]:not([open])')"
  );
  await key(trigger, 'Space');
  await key('[data-explore-menu] summary', 'Space');
  await until("document.querySelector('[data-explore-menu][open]')");
  await key(languageTrigger, 'Space');
  await until(
    "document.querySelector('.language-picker[open]') && !document.querySelector('[data-explore-menu][open]')"
  );
  const target = '.language-picker a[hreflang="zh-CN"]';
  await capture(target, 'project-landscape-language-683x384');
  await evaluate(
    `document.querySelector('${target}').scrollIntoView({behavior:'instant',block:'center'})`
  );
  await unobscured(target);
  await key(target, 'Escape');
  await until(
    "document.activeElement.matches('.language-picker summary')&&!document.querySelector('.language-picker').open"
  );
  await key(languageTrigger, 'Escape');
  await until(
    "document.activeElement.matches('[data-main-menu] > summary')&&!document.querySelector('[data-main-menu]').open"
  );
  await key(trigger, 'Space');
  await evaluate(
    "document.querySelector('[data-exposure-example=motion]').focus()"
  );
  await until("!document.querySelector('[data-main-menu]').open");
  await viewport(390, 844);
  await navigate(zh + '/gear/fujifilm-gfx100rf/');
  await at(zh + '/gear/fujifilm-gfx100rf/');
  await key('[data-main-menu] > summary', 'Space');
  await until(
    "document.querySelector('.language-picker summary')?.checkVisibility()"
  );
  await key('.language-picker summary', 'Space');
  await key('.language-picker a[hreflang="en"]');
  await at(en + '/gear/fujifilm-gfx100rf/');
  console.log(
    'OK project language/section, preset, gallery, review, mobile language menu'
  );
  await call('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    await viewport(320, 640);
    await navigate(zh + first);
    await at(zh + first);
    await key('[data-clarity-choice="first-time"] summary', 'Space');
    await until(
      `document.querySelector('[data-clarity-choice="first-time"]').open`
    );
    await capture(
      '[data-clarity-choice="first-time"]',
      'project-first-noscript-zh-320x640',
      { noScript: true }
    );
    await key('.sl-markdown-content a[href$="?example=motion"]');
    await at(zh + tool);
    await capture('main h1', 'project-tool-noscript-zh-320x640', {
      noScript: true,
    });
    await unobscured('main h1');
    assert.ok(
      await evaluate(
        "document.querySelector('[data-example-fallback=motion]').checkVisibility()&&!document.querySelector('[data-main-menu]').open"
      )
    );
    for (const [w, h] of [
      [320, 640],
      [1366, 768],
    ]) {
      await viewport(w, h);
      await navigate(zh + tool);
      await at(zh + tool);
      await unobscured(trigger);
      await key(trigger, 'Space');
      await key(languageTrigger, 'Space');
      const option = '.language-picker a[hreflang="en"]';
      await evaluate(
        `document.querySelector('${option}').scrollIntoView({behavior:'instant',block:'center'})`
      );
      await unobscured(option);
      await noOverflow('No script language menu ' + w);
      await key(option);
      await at(en + tool);
      await unobscured('main h1');
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
  }
  console.log(
    'OK project path',
    base,
    'live bilingual Pagefind, lesson sections, calculator preset, review, gallery, mobile and no script.'
  );
}
