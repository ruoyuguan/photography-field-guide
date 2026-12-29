import assert from 'node:assert/strict';
import { lessonActions } from './browser-lesson-helpers.mjs';
import { tap } from './browser-touch.mjs';

const sample = 'fujifilm-x-t5-xf16-50-official';
const raw = '/learn/image-quality/raw-jpeg-exif/';
const isoResource = 'fujifilm-x-t5-auto-iso';
const itemSelector = '[data-filter-item]';
const theme = 'photography-field-guide:theme:v1';

export async function checkDirectories(driver) {
  const {
    call,
    click,
    evaluate,
    navigate,
    noOverflow,
    until,
    viewport,
    search,
  } = driver;
  const { arrived, capture, follow, key } = lessonActions(driver);
  const shown = `[...document.querySelectorAll('${itemSelector}')].filter(node=>!node.hidden)`;
  const visible = async () =>
    (await evaluate(shown + '.map(item=>item.id)')).sort();
  const change = async (selector, value) => {
    const actual = await evaluate(`(()=>{
      const field=document.querySelector('${selector}');
      field.value=${JSON.stringify(value)};
      field.dispatchEvent(new Event(field.matches('select')?'change':'input',{bubbles:true}));
      return field.value;
    })()`);
    assert.equal(actual, value, selector + ' should offer the requested value');
  };
  const query = value => change('[data-filter-query]', value);
  const select = (name, value) =>
    change('[data-filter-key="' + name + '"]', value);
  async function checkAnchor(id) {
    await until(`location.hash==='#${id}' && document.getElementById('${id}')?.hidden===false
       &&document.activeElement===document.getElementById('${id}')`);
    const target = await evaluate(`(async()=>{
      await Promise.allSettled(document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.getTiming().iterations===1).map(a=>a.finished));
      const node=document.getElementById('${id}');
      const h=node.querySelector('h2');
      const r=h.getBoundingClientRect();
      return {top:r.top,hit:h.contains(document.elementFromPoint(r.x+5,r.y+5))};
    })()`);
    assert.ok(
      target.hit,
      id + ' heading is covered: ' + JSON.stringify(target)
    );
  }
  async function translate(path, id) {
    await key('.language-picker summary', 'Space');
    const selector = `.language-picker a[href="${path}#${id}"]`;
    await until(
      `document.querySelector('.language-picker').open && document.querySelector('${selector}')?.getBoundingClientRect().width>0`
    );
    await key(selector);
    await arrived(path);
    await checkAnchor(id);
  }
  const resourceCount = 13;
  const galleryCount = 3;
  const checkedLinks = `[...document.querySelectorAll('[data-filter-item] [data-resource-lesson]')]`;
  await viewport(1440, 900);
  await navigate('/glossary/');
  const glossaryCount = (await visible()).length;
  await query('半画幅');
  assert.deepEqual(await visible(), ['aps-c']);
  await click('[data-filter-form] button[type="reset"]');
  await until(shown + '.length===' + glossaryCount);
  await query('半画幅');
  await evaluate("location.hash='exif'");
  await checkAnchor('exif');
  assert.equal(
    await evaluate("document.querySelector('[data-filter-query]').value"),
    ''
  );
  await translate('/zh-cn/glossary/', 'exif');
  await follow(
    '#exif a[href$="/learn/image-quality/raw-jpeg-exif/"]',
    '/zh-cn' + raw
  );
  console.log(
    'OK bilingual alias, obstructed fragment, reset, EXIF language switch and lesson'
  );
  for (const prefix of ['', '/zh-cn']) {
    const cn = !!prefix;
    await navigate(prefix + '/resources/');
    assert.equal((await visible()).length, resourceCount);
    assert.equal(await evaluate(checkedLinks + '.length'), resourceCount);
    assert.equal(
      await evaluate(
        `${checkedLinks}.every(a=>a.pathname.startsWith("${prefix}/learn/"))`
      ),
      true
    );
    assert.equal(
      await evaluate(
        `!!document.querySelector('a[href*="photographylife.com/what-is-iso"]')`
      ),
      false
    );
    await query('感光度');
    assert.ok((await visible()).includes(isoResource));
    await select('category', 'manual');
    await select('provider', 'official');
    assert.deepEqual(await visible(), [isoResource]);
    await capture(
      '#' + isoResource,
      'resources-auto-iso-' + (cn ? 'zh' : 'en') + '-1440x900'
    );
    await follow(
      '#' + isoResource + ' [data-resource-lesson]',
      prefix + '/learn/exposure/iso/'
    );
    await navigate(prefix + '/galleries/');
    assert.equal((await visible()).length, galleryCount);
    assert.ok(
      await evaluate(
        `${shown}.every(node=>node.dataset.caption==='yes'&&node.dataset.exif==='unknown'&&node.dataset.originals==='unknown'&&node.querySelector('a[target="_blank"][rel~="noopener"][rel~="noreferrer"]')&&!node.querySelector('img,picture,video,iframe'))`
      )
    );
    assert.equal(
      await evaluate(
        `new Set(${shown}.map(node=>node.querySelector('a[target="_blank"]').href)).size`
      ),
      1
    );
    await query('X-T5');
    assert.deepEqual(await visible(), [
      'fujifilm-x-t5-official-caption',
      sample,
    ]);
    await query('Shiho Kawahara');
    assert.deepEqual(await visible(), [sample]);
    await query('');
    await select('scope', 'combination');
    assert.deepEqual(await visible(), [sample]);
    assert.ok(
      await evaluate(
        `document.querySelector('#${sample}').textContent.includes('${cn ? '此条目仅指有明确标注的样片' : 'specifically captioned sample'}')`
      )
    );
    await key('[data-filter-more] summary', 'Space');
    await until("document.querySelector('[data-filter-more]').open");
    assert.equal(
      await evaluate(
        `document.querySelector('[data-filter-key="camera"] option[value="fujifilm-x-t5"]').textContent.trim()`
      ),
      'X-T5'
    );
    await select('caption', 'yes');
    await select('exif', 'unknown');
    await select('originals', 'unknown');
    assert.deepEqual(await visible(), [sample]);
    await select('exif', 'yes');
    assert.deepEqual(await visible(), []);
    assert.equal(
      await evaluate("document.querySelector('[data-filter-empty]').hidden"),
      false
    );
    await select('exif', 'no');
    assert.deepEqual(await visible(), []);
    await key('[data-filter-more] summary', 'Space');
    assert.equal(
      await evaluate(
        "document.querySelector('[data-extra-count]').textContent.trim()"
      ),
      '(3)'
    );
    await key('button[type="reset"]', 'Space');
    await until(
      shown +
        '.length===3 && !document.querySelector("[data-extra-count]").textContent'
    );
    await navigate(prefix + '/gear/fujifilm-gfx100rf/');
    const tiffLabel = cn
      ? 'TIFF (机内转换生成)'
      : 'TIFF (in-camera conversion)';
    assert.ok(
      await evaluate(
        `document.querySelector('main').textContent.includes('${tiffLabel}') &&
          !!document.querySelector('main a[href*="gfx100rf/playback/menu_playback"]')`
      )
    );
    await navigate(prefix + '/gear/');
    await follow('[data-pair-example]', prefix + '/galleries/');
    await checkAnchor(sample);
    if (!cn) {
      await capture('#' + sample, 'gallery-pair-en-1440x900');
      await translate('/zh-cn/galleries/', sample);
      await translate('/galleries/', sample);
    }
    await follow(
      '#' + sample + ' a[href$="/gear/fujifilm-x-t5/"]',
      prefix + '/gear/fujifilm-x-t5/'
    );
    assert.ok(
      await evaluate(
        `document.querySelector('main').textContent.includes('${cn ? 'TIFF (机内转换生成)' : 'TIFF (in-camera conversion)'}')`
      )
    );
    await follow(
      '[data-gear-examples] a[href$="#' + sample + '"]',
      prefix + '/galleries/'
    );
    await checkAnchor(sample);
    await follow('[data-exif-lesson]', prefix + '/glossary/');
    await checkAnchor('exif');
    await follow(
      '#exif a[href$="/learn/image-quality/raw-jpeg-exif/"]',
      prefix + raw
    );
    const wrong = '[data-clarity-choice="caption-file"]',
      right = '[data-clarity-choice="caption-only"]';
    await key(wrong + ' summary', 'Space');
    await until(`document.querySelector('${wrong}').open`);
    await key(right + ' summary', 'Space');
    await until(
      `document.querySelector('${right}').open&&!document.querySelector('${wrong}').open`
    );
    assert.ok(
      await evaluate(
        `document.querySelector('${right} p').textContent.includes('${cn ? '部分字段' : 'Embedded EXIF'}')`
      )
    );
    await key('[data-clarity-note="file-options"] summary', 'Space');
    assert.ok(
      await evaluate(
        `document.querySelector('[data-clarity-note="file-options"]').innerText.includes('HEIF')`
      )
    );
    await follow('main a[href$="#' + sample + '"]', prefix + '/galleries/');
    await checkAnchor(sample);
    console.log(
      'OK ' +
        (cn ? 'zh' : 'en') +
        ' resource → lesson, camera and caption filters, independent file claims, matched sample and learning round trip'
    );
  }

  await navigate('/gear/fujifilm-x-t5/');
  await click('.language-picker summary');
  await follow(
    '.language-picker a[href="/zh-cn/gear/fujifilm-x-t5/"]',
    '/zh-cn/gear/fujifilm-x-t5/'
  );
  assert.ok(
    await evaluate(`document.body.textContent.includes('23.5 × 15.7 mm')`)
  );
  console.log('OK equipment-page language switch preserves the deep route');

  await search('/learn/', 'EXIF metadata', raw);
  await search('/zh-cn/learn/', '样片 图注', '/zh-cn' + raw);
  const saved = await evaluate(`localStorage.getItem('${theme}')`);
  try {
    await viewport(390, 844);
    await navigate('/zh-cn/galleries/');
    if (await evaluate("document.documentElement.dataset.theme!=='dark'")) {
      await tap(call, evaluate, '[data-main-menu] > summary');
      await until("document.querySelector('[data-main-menu]').open");
      await tap(call, evaluate, 'button[data-pfg-theme="dark"]');
      await tap(call, evaluate, '[data-main-menu] > summary');
      await until("document.documentElement.dataset.theme==='dark'");
    }
    await tap(call, evaluate, '[data-filter-more] summary');
    await until("document.querySelector('[data-filter-more]').open");
    await noOverflow('gallery filters 390');
    await tap(call, evaluate, '[data-filter-more] summary');
    await query('Shiho');
    await capture('#' + sample, 'gallery-pair-zh-dark-390x844');
    await tap(call, evaluate, '[data-exif-lesson]');
    await arrived('/zh-cn/glossary/');
    await checkAnchor('exif');
    await tap(
      call,
      evaluate,
      '#exif a[href$="/learn/image-quality/raw-jpeg-exif/"]'
    );
    await arrived('/zh-cn' + raw);
    await until("document.documentElement.dataset.theme==='dark'");
    await tap(call, evaluate, '[data-clarity-choice="caption-only"] summary');
    await until(
      `document.querySelector('[data-clarity-choice="caption-only"]').open`
    );
    await capture(
      '[data-clarity-choice="caption-only"]',
      'caption-feedback-zh-dark-390x844'
    );
  } finally {
    await evaluate(
      `(()=>{const value=${JSON.stringify(saved)};if(value===null)localStorage.removeItem('${theme}');else localStorage.setItem('${theme}',value);})()`
    );
  }
  console.log('OK touch, dark mode and Chinese caption feedback');

  await call('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    await viewport(320, 640);
    for (const prefix of ['', '/zh-cn']) {
      for (const path of ['/resources/', '/galleries/', raw]) {
        await navigate(prefix + path);
        await noOverflow('no script 320 ' + prefix + path);
        if (path === raw) {
          await key('[data-clarity-choice="caption-only"] summary', 'Space');
          await until(
            `document.querySelector('[data-clarity-choice="caption-only"]').open`
          );
          assert.equal(
            await evaluate(`!!document.querySelector('main input[type=file]')`),
            false
          );
        } else {
          assert.equal(
            await evaluate(
              "document.querySelector('[data-filter-form]').hidden"
            ),
            true
          );
          assert.equal(
            (await visible()).length,
            path === '/resources/' ? resourceCount : galleryCount
          );
          assert.ok(
            await evaluate(
              `document.querySelector('[data-static-help]').checkVisibility() && document.querySelector('[data-static-help]').innerText.includes('${prefix ? 'JavaScript' : 'Filtering needs JavaScript'}')`
            )
          );
          if (path === '/resources/')
            assert.equal(
              await evaluate(checkedLinks + '.length'),
              resourceCount
            );
        }
      }
    }
  } finally {
    await call('Emulation.setScriptExecutionDisabled', { value: false });
  }
  console.log(
    'OK 320px bilingual resource links, gallery and native answer feedback without JavaScript'
  );
  await viewport(390, 844);
  for (const path of [
    '/glossary/',
    '/zh-cn/galleries/',
    '/gear/fujifilm-xf16-50/',
    '/zh-cn/resources/',
    '/learn/getting-started/digital-camera-works/',
    '/learn/exposure/pasm-modes/',
    '/zh-cn/learn/exposure/exposure-compensation/',
    '/learn/image-quality/autofocus/',
    '/zh-cn/learn/image-quality/autofocus/',
    '/zh-cn/learn/image-quality/raw-jpeg-exif/',
    '/learn/image-quality/white-balance/',
    '/zh-cn/learn/image-quality/white-balance/',
    '/learn/image-quality/film-simulations/',
    '/zh-cn/learn/image-quality/film-simulations/',
    '/learn/composition/understanding-light/',
    '/zh-cn/learn/composition/understanding-light/',
    '/practice/',
    '/zh-cn/practice/',
    '/practice/light-direction/',
    '/zh-cn/practice/light-direction/',
  ]) {
    await navigate(path);
    await noOverflow(path);
    console.log(`OK mobile directory/article layout ${path}`);
  }
}
