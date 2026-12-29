import assert from 'node:assert/strict';
import { practiceCatalog } from '../src/data_files/practice-catalog.ts';
import { lessonActions } from './browser-lesson-helpers.mjs';

// Pages serves the same static 404 file even for a deep Chinese URL.
// Exercise the missing URL itself, including the deployment prefix.
export async function checkRecovery(driver, base = '') {
  const { navigate, viewport, evaluate, noOverflow, until, call } = driver;
  const { key, capture } = lessonActions(driver);
  await viewport(390, 844);
  for (const zh of [true, false]) {
    const prefix = base + (zh ? '/zh-cn' : '');
    const path = zh
      ? '/learn/pfg-missing-review/'
      : '/zh-cn-other/pfg-missing-review/';
    const href = prefix + path + '?next=/zh-cn/';
    await navigate(href);
    const lang = zh ? 'zh-CN' : 'en';
    const state = await evaluate(`(() => {
      const one = selector => document.querySelector(selector);
      return {
        lang: document.documentElement.lang,
        title: document.title,
        url: location.pathname + location.search,
        h1: one('main h1')?.innerText.trim(),
        robots: one('meta[name="robots"]')?.content,
        skip: one('a[href="#main-content"]')?.textContent.trim(),
        menu: one('[data-main-menu] > summary')?.innerText.trim(),
        home: one('header nav > a')?.pathname,
        current: one('.language-picker [aria-current=page]')?.lang,
        links: [...document.querySelectorAll('main a')].filter(a => a.checkVisibility()).map(a => a.pathname),
        back: one('main button')?.innerText.trim()
      };
    })()`);
    assert.equal(state.lang, lang, href + ' recovery language');
    assert.equal(state.url, href, 'Keep the broken URL for diagnosis');
    const title = zh ? '找不到这个页面' : 'Page not found';
    assert.equal(state.h1.replace(/\s+/g, ' '), '404 ' + title);
    assert.match(state.robots, /noindex/);
    assert.ok(state.title.startsWith(title));
    assert.equal(state.skip, zh ? '跳到主要内容' : 'Skip to content');
    assert.equal(state.menu, zh ? '菜单' : 'Menu');
    assert.equal(state.home, prefix + '/');
    assert.equal(state.current, lang);
    assert.equal(state.back, zh ? '返回上一页' : 'Go Back');
    for (const to of ['/', '/learn/'])
      assert.ok(state.links.includes(prefix + to), href + ' → ' + to);
    await noOverflow(href);
    if (zh) await capture('main', 'missing-zh-390x844');
    await key('[data-main-menu] > summary', 'Space');
    await until("document.querySelector('[data-main-menu]').open");
    await key('[data-main-menu] > summary', 'Escape');
    await until("!document.querySelector('[data-main-menu]').open");
    await key(`main a[href="${prefix}/learn/"]`);
    await until(
      `location.pathname === '${prefix}/learn/' && document.documentElement.lang === '${lang}' && document.readyState === 'complete'`
    );
  }
  await viewport(320, 640);
  await call('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    await navigate(base + '/zh-cn/pfg-missing-review/');
    for (const path of ['/', '/zh-cn/']) {
      const selector = `main a[href="${base}${path}"]`;
      assert.ok(
        await evaluate(
          `document.querySelector('${selector}')?.checkVisibility()`
        ),
        'No-script recovery: ' + selector
      );
    }
    assert.equal(
      await evaluate(
        "document.querySelector('main button')?.checkVisibility()"
      ),
      false
    );
    await noOverflow('English and Chinese recovery without scripts');
    await capture('main', 'missing-noscript-320x640', { noScript: true });
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
  }
  console.log(
    'OK deep English and Chinese missing URLs, menu, keyboard, lesson links and no-script recovery at ' +
      (base || '/')
  );

  // Readers may have scripts turned off, or only one bundle may fail to
  // start. Keep help in ordinary HTML until the associated controls work.
  // Disable execution so this covers both inline and external scripts.
  const examples = [
    ['/glossary/', '[data-filter-form]'],
    ['/resources/', '[data-filter-form]'],
    ['/galleries/', '[data-filter-form]'],
    ['/tools/crop-factor/', '[data-crop-tool] [data-interactive]'],
    ['/tools/format-comparison/', '[data-format-controls]'],
    ['/tools/format-comparison/half-frame-vs-aps-c/', '[data-format-controls]'],
    ['/practice/', '[data-clear-all]'],
    ...practiceCatalog.map(({ id }) => [
      '/practice/' + id + '/',
      '[data-prediction-form]',
    ]),
  ];
  try {
    for (const blocked of [true, false]) {
      await call('Emulation.setScriptExecutionDisabled', { value: blocked });
      for (const prefix of ['', '/zh-cn']) {
        for (const [route, selector] of examples) {
          const path = base + prefix + route;
          await navigate(path);
          const state = await evaluate(`(() => {
            const help = document.querySelector('[data-static-help]');
            const control = document.querySelector('${selector}');
            return {
              visible: help?.checkVisibility(),
              present: !!help && !help.closest('noscript'),
              text: help?.innerText.trim(),
              interactive: control?.checkVisibility()
            };
          })()`);
          assert.ok(
            state.present,
            path + ' needs ordinary HTML even if a script fails'
          );
          assert.equal(state.visible, blocked, path + ' static instructions');
          assert.equal(state.interactive, !blocked, path + ' active controls');
          if (!blocked) continue;
          assert.match(state.text, /JavaScript/, path + ' explanation');
          if (route === '/tools/crop-factor/') {
            assert.match(state.text, /16 × 1\.5 = 24/);
            assert.match(
              state.text,
              prefix ? /实际焦距仍是 16 mm/ : /lens stays at 16 mm/
            );
            if (prefix)
              await capture('[data-static-help]', 'crop-noscript-zh-320x640', {
                noScript: true,
              });
          }
          if (route.startsWith('/practice/'))
            assert.match(state.text, prefix ? /进度/ : /progress/i);
          await noOverflow('Static content: ' + path);
        }
      }
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
    await viewport(1366, 768);
  }
  // Inline code can still run when an external file fails to download.
  // In this state <noscript> would not be displayed by the browser.
  await call('Network.enable');
  try {
    await call('Network.setCacheDisabled', { cacheDisabled: true });
    await call('Network.setBlockedURLs', { urls: ['*/_astro/*.js*'] });
    for (const [path, control] of [
      ['/zh-cn/tools/crop-factor/', '[data-crop-tool] [data-interactive]'],
      ['/practice/lightweight-editing/', '[data-prediction-form]'],
    ]) {
      await navigate(base + path);
      assert.ok(
        await evaluate(`document.querySelector('[data-static-help]')?.checkVisibility() &&
        !document.querySelector('${control}')?.checkVisibility() &&
        document.body.innerText.includes('JavaScript')`),
        path + ' missing external file'
      );
    }
  } finally {
    await call('Network.setBlockedURLs', { urls: [] });
    await call('Network.setCacheDisabled', { cacheDisabled: false });
    await call('Network.disable');
  }
  console.log(
    'OK ordinary HTML instructions with failed external scripts for the calculator and editing task'
  );
  console.log(
    'OK visible help without scripts and working controls with scripts on ' +
      examples.length * 2 +
      ' pages at ' +
      (base || '/')
  );
}
