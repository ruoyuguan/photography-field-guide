import assert from 'node:assert/strict';
import { lessonActions } from './browser-lesson-helpers.mjs';
import { tap } from './browser-touch.mjs';
import bookmarks from '../src/data_files/lesson-bookmarks.json' with { type: 'json' };

const iso = '/learn/exposure/iso/';
const menu = 'button.sl-menu-button';
const toc = '#starlight__mobile-toc';
const toggle = toc + ' > summary';
const bar = 'header.header .header';
const dimensions = [
  [320, 640],
  [390, 844],
  [683, 384],
  [799, 600],
  [800, 600],
  [900, 680],
  [1024, 768],
  [1200, 800],
  [1366, 768],
];
const themeKey = 'photography-field-guide:theme:v1';
const noise = prefix =>
  prefix ? '噪点从哪里来' : 'where-does-the-noise-come-from';
export async function checkReading(driver) {
  const { call, click, evaluate, navigate, until, viewport, noOverflow } =
    driver;
  const { capture, key, arrived } = lessonActions(driver);
  await call('Page.bringToFront', {});
  await call('Emulation.setFocusEmulationEnabled', { enabled: true });
  async function checkSection(id) {
    await until(`decodeURIComponent(location.hash) === '#${id}'`);
    await evaluate(
      'new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))'
    );
    const position = await evaluate(`(()=>{
      const el=document.getElementById('${id}');
      if (!el) return null;
      const r=el.getBoundingClientRect();
      const boundary=Math.max(...['header.header','${toggle}'].map(s=>document.querySelector(s).getBoundingClientRect().bottom));
      return {top:r.top, clearance:r.top-boundary, hit:el.contains(document.elementFromPoint(r.left+8,r.top+6)),focus:document.activeElement===el};
    })()`);
    assert.ok(
      position?.hit && position.clearance >= 4,
      id + ' ' + JSON.stringify(position)
    );
    assert.ok(
      position.focus,
      id + ' should accept focus ' + JSON.stringify(position)
    );
    return position;
  }
  async function switchTo(path, mobile) {
    if (mobile) {
      await tap(call, evaluate, menu);
      await until(
        "document.querySelector('#starlight__sidebar').matches(':popover-open')"
      );
    }
    const selector =
      (mobile ? '.mobile-preferences' : 'header') +
      ' starlight-lang-select select';
    const dest = await evaluate(`(() => {
      const el = document.querySelector('${selector}');
      el.scrollIntoView({behavior:'instant',block:'center'});
      const r = el.getBoundingClientRect();
      if (!r.width||!r.height||!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))return null;
      el.value='${path}';
      if (!el.value) return null;
      el.dispatchEvent(new Event('change',{bubbles:true}));
      return el.value;
    })()`);
    assert.equal(
      dest,
      path,
      'A translated page must be reachable from the visible picker'
    );
    await arrived(path);
  }
  for (const prefix of ['/zh-cn', '']) {
    for (const [width, height] of dimensions) {
      await viewport(width, height);
      await navigate(prefix + iso);
      await until("document.fonts.status==='loaded'");
      const metrics = await evaluate(`(() => {
        const visible=sel=>{
           const el=document.querySelector(sel);
           if(!el || !el.getClientRects().length) return 'hidden';
           const r=el.getBoundingClientRect();
           return [r.x+2, r.right-2].every(x=>el.contains(document.elementFromPoint(x,r.y+r.height/2))) ? 'yes':'cut';
        };
        return {home:visible('.main-logo'),guide:visible('.docs-logo'),search:visible('site-search button'),menu:visible('${menu}'),theme:visible('header button[data-pfg-theme]:not([hidden])'),lang:visible('header starlight-lang-select select')};
        })()`);
      const mobile = width < 800;
      assert.deepEqual(
        metrics,
        {
          home: 'yes',
          guide: 'yes',
          search: 'yes',
          menu: mobile ? 'yes' : 'hidden',
          theme: mobile ? 'hidden' : 'yes',
          lang: mobile ? 'hidden' : 'yes',
        },
        prefix + ' at ' + width
      );
      await noOverflow('lesson navigation ' + width);
      const target = noise(prefix);
      if (width < 1152) {
        await tap(call, evaluate, toggle);
        await until(`document.querySelector('${toc}').open`);
        await tap(call, evaluate, toc + ' a[href="#' + target + '"]');
        await until(`!document.querySelector('${toc}').open`);
      } else await key('starlight-toc a[href="#' + target + '"]');
      const pos = await checkSection(target);
      console.log(
        'OK header and section',
        prefix || 'en',
        width,
        JSON.stringify(pos)
      );
      if (prefix && [320, 390, 800].includes(width))
        await capture(bar, 'header-' + width);
      if ([320, 390, 683, 800, 1366].includes(width)) {
        const other = prefix ? '' : '/zh-cn';
        await switchTo(other + iso, mobile);
        await checkSection(noise(other));
      }
    }
  }
  console.log(
    'OK 18 bilingual article layouts and translated deep headings by desktop and mobile controls'
  );

  // Direct navigation exercises browser fragment scrolling, which differs from
  // clicking our table of contents or scrolling the target into view ourselves.
  async function visitSavedSection(path, alias, target, scripted) {
    await navigate(path + '#' + alias);
    await until("document.fonts.status==='loaded'");
    const id = JSON.stringify(target);
    await until(`(() => {
      const node=document.getElementById(${id});
      if (!node || (${scripted} && document.activeElement!==node)) return false;
      const top=node.getBoundingClientRect().top;
      return top>=document.querySelector('header.header').getBoundingClientRect().bottom && top<innerHeight;
    })()`);
  }
  if (process.env.PFG_BROWSER_SCOPE === 'reading') {
    let count = 0;
    await viewport(390, 844);
    for (const [path, groups] of Object.entries(bookmarks)) {
      await navigate('/' + path + '/');
      const entries = Object.entries(groups).flatMap(([id, aliases]) =>
        aliases.map(name => [id, name])
      );
      const failed =
        await evaluate(`${JSON.stringify(entries)}.filter(([id,name])=>{
        const el=document.getElementById(id),alias=document.getElementById(name);
        if(!el || !alias || alias.parentElement!==el || !alias.checkVisibility())return true;
        const r=el.getBoundingClientRect(),b=alias.getBoundingClientRect();
        return Math.abs(r.top-b.top)>2 || !b.width || !b.height;
      })`);
      assert.deepEqual(failed, [], path + ' bookmarks');
      count += entries.length;
    }
    console.log('OK saved heading positions for ' + count + ' published links');
  }
  await viewport(1366, 768);
  await visitSavedSection(
    iso,
    'why-higher-iso-often-looks-noisier',
    noise(''),
    true
  );
  await switchTo('/zh-cn' + iso, false);
  await checkSection(noise('/zh-cn'));
  await viewport(390, 844);
  const shutter = '/learn/exposure/shutter-speed/';
  await visitSavedSection(
    '/zh-cn' + shutter,
    '照片模糊的四种原因',
    'blur-check',
    true
  );
  await switchTo(shutter, true);
  await until(
    "location.hash==='#blur-check' && document.activeElement?.id==='blur-check'"
  );
  console.log(
    'OK saved English and Chinese fragments, focus and language switching'
  );
  await viewport(1366, 768);
  await navigate('/learn/');
  await key('starlight-toc a[href="#understand-the-names-on-a-camera"]');
  await switchTo('/zh-cn/learn/', false);
  await checkSection('看懂相机名称');
  await navigate(iso);
  await evaluate("history.replaceState(null,'','#%zz')");
  await switchTo('/zh-cn/' + iso.slice(1), false);
  assert.equal(await evaluate('location.hash'), '');
  const themes = await evaluate(
    `Object.fromEntries(['hs_theme','starlight-theme','${themeKey}'].map(k=>[k,localStorage.getItem(k)]))`
  );
  try {
    await evaluate(
      `(() => {localStorage.removeItem('${themeKey}');localStorage.setItem('hs_theme','default');localStorage.setItem('starlight-theme','dark')})()`
    );
    await navigate(iso);
    assert.equal(
      await evaluate('document.documentElement.dataset.theme'),
      'dark'
    );
    assert.equal(
      await evaluate("localStorage.getItem('" + themeKey + "')"),
      null
    );
    await key('#light-theme-toggle', 'Space');
    await until(
      "document.activeElement?.id==='dark-theme-toggle' && document.documentElement.dataset.theme==='light'"
    );
    await navigate('/tools/exposure-stops/');
    assert.equal(
      await evaluate("document.documentElement.classList.contains('dark')"),
      false
    );
    await click('[data-pfg-theme="dark"]');
    await navigate('/zh-cn' + iso);
    assert.deepEqual(
      await evaluate(
        `[document.documentElement.dataset.theme,localStorage.getItem('hs_theme'),localStorage.getItem('starlight-theme'),localStorage.getItem('${themeKey}')]`
      ),
      ['dark', 'default', 'dark', 'dark']
    );
    await viewport(390, 844);
    await tap(call, evaluate, menu);
    await until(
      "document.querySelector('#starlight__sidebar').matches(':popover-open')"
    );
    await tap(call, evaluate, '#light-theme-toggle-mobile');
    await until("document.documentElement.dataset.theme==='light'");
    await key('#dark-theme-toggle-mobile', 'Escape');
    await until(
      "!document.querySelector('#starlight__sidebar').matches(':popover-open')"
    );
    await navigate('/zh-cn/tools/exposure-stops/');
    assert.equal(
      await evaluate("document.documentElement.classList.contains('dark')"),
      false
    );
  } finally {
    await evaluate(
      `(()=>{for(const [key,value] of Object.entries(${JSON.stringify(themes)})){if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}})()`
    );
    await viewport(1366, 768);
  }
  console.log(
    'OK orientation translation, malformed fragment, shared theme, legacy preferences, keyboard focus and mobile Escape'
  );
  await call('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    for (const [width, height] of [
      [320, 640],
      [1366, 768],
    ]) {
      const mobile = width < 800;
      await viewport(width, height);
      await navigate(iso);
      if (mobile) {
        await key(toggle, 'Space');
        await key(toc + ' a[href="#' + noise('') + '"]');
        await until(`location.hash === '#${noise('')}'`);
        assert.ok(
          await evaluate(
            `document.getElementById('${noise('')}').getBoundingClientRect().top >= document.querySelector('header.header').getBoundingClientRect().bottom && getComputedStyle(document.querySelector('mobile-starlight-toc nav')).position==='static'`
          )
        );
        await key(menu, 'Space');
        await until(
          "document.querySelector('#starlight__sidebar').matches(':popover-open')"
        );
      }
      await key(
        (mobile ? '.mobile-preferences' : 'header') +
          ' [data-lesson-language] a'
      );
      await until(
        `location.pathname==='/zh-cn${iso}' && document.readyState==='complete'`
      );
      await noOverflow('script-free translated ISO ' + width);
      await visitSavedSection(
        iso,
        'why-higher-iso-often-looks-noisier',
        noise(''),
        false
      );
      await visitSavedSection(
        '/zh-cn' + shutter,
        '照片模糊的四种原因',
        'blur-check',
        false
      );
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
    await viewport(1366, 768);
  }
  console.log('OK script-free contents, sidebar and language links');
}
