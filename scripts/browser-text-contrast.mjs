import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';

// Sample rendered, visible HTML text on flat backgrounds. Use a canvas to
// convert computed OKLCH/RGB values to sRGB and composite transparent layers.
// This does not audit gradients, text in SVGs or images, hover or hidden states.
function measureText() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const cache = new Map();
  function opaque(layers) {
    const key = JSON.stringify(layers);
    if (!cache.has(key)) {
      ctx.clearRect(0, 0, 1, 1);
      for (const color of layers) {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
      }
      cache.set(key, [...ctx.getImageData(0, 0, 1, 1).data]);
    }
    return cache.get(key);
  }
  function luminance(rgb) {
    const linear = rgb
      .map(v => v / 255)
      .map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  }
  const errors = new Map();
  let sampled = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let text = walker.nextNode(); text; text = walker.nextNode()) {
    const el = text.parentElement;
    if (
      !text.textContent.trim() ||
      !el ||
      el.closest(
        'svg,script,style,noscript,option,template,[hidden],[aria-hidden="true"],.sr-only,[disabled]'
      )
    )
      continue;
    if (
      !el.checkVisibility({
        checkOpacity: true,
        checkVisibilityCSS: true,
        contentVisibilityAuto: true,
      })
    )
      continue;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 2 || rect.height <= 2) continue;
    const css = getComputedStyle(el);
    const layers = [];
    let skip = false;
    for (let n = el; n; n = n.parentElement) {
      const style = getComputedStyle(n);
      if (
        style.opacity !== '1' ||
        style.backgroundImage !== 'none' ||
        style.mixBlendMode !== 'normal'
      ) {
        skip = true;
        break;
      }
      const color = style.backgroundColor;
      const alpha = opaque([color])[3];
      if (alpha > 0) layers.unshift(color);
      if (alpha === 255) break;
    }
    if (skip || !layers.length || opaque(layers)[3] !== 255) continue;
    const bg = opaque(layers);
    const fg = opaque([...layers, css.color]);
    const l1 = luminance(fg);
    const l2 = luminance(bg);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const size = parseFloat(css.fontSize);
    const large =
      size >= 24 || (size >= 56 / 3 && parseInt(css.fontWeight, 10) >= 700);
    sampled++;
    if (ratio < (large ? 3 : 4.5)) {
      const key = fg.slice(0, 3).join(',') + ' on ' + bg.slice(0, 3).join(',');
      const group = errors.get(key) ?? {
        colors: key,
        ratio: ratio.toFixed(3),
        count: 0,
        examples: [],
      };
      group.count++;
      if (group.examples.length < 4)
        group.examples.push({
          tag: el.localName,
          classes: el.className,
          text: text.textContent.trim().slice(0, 54),
        });
      errors.set(key, group);
    }
  }
  return {
    sampled,
    errors: [...errors.values()],
    lists: [
      ...document.querySelectorAll(
        '.sl-markdown-content ol:not(.not-content, .not-content *, .list-none)'
      ),
    ].filter(ol => getComputedStyle(ol).listStyleType === 'none').length,
  };
}

export async function checkTextContrast(
  { call, evaluate, navigate, viewport, noOverflow },
  allRoutes = false
) {
  const files = await readdir('dist', { recursive: true });
  const paths = allRoutes
    ? files
        .filter(file => file.endsWith('index.html') || file === '404.html')
        .map(f => (f === '404.html' ? '/404.html' : '/' + f.slice(0, -10)))
        .sort()
    : [
        '/',
        '/galleries/',
        '/zh-cn/gear/fujifilm-x-t5/',
        '/resources/',
        '/glossary/',
        '/about/',
        '/zh-cn/practice/',
        '/tools/exposure-stops/',
        '/learn/exposure/iso/',
        '/learn/exposure/pasm-modes/',
        '/zh-cn/learn/exposure/exposure-compensation/',
        '/learn/image-quality/white-balance/',
        '/zh-cn/learn/image-quality/raw-jpeg-exif/',
      ];
  const storageKey = 'photography-field-guide:theme:v1';
  await call('Page.bringToFront', {});
  await navigate('/learn/');
  const saved = await evaluate(`localStorage.getItem('${storageKey}')`);
  let samples = 0;
  const problems = [];
  const missingLists = [];
  try {
    for (const mode of ['dark', 'light']) {
      // Verify the override on a system that prefers the opposite appearance.
      await call('Emulation.setEmulatedMedia', {
        features: [
          {
            name: 'prefers-color-scheme',
            value: mode === 'light' ? 'dark' : 'light',
          },
        ],
      });
      await evaluate(`localStorage.setItem('${storageKey}','${mode}')`);
      await viewport(mode === 'dark' ? 390 : 1366, mode === 'dark' ? 844 : 768);
      for (const path of paths) {
        await navigate(path);
        assert.equal(
          await evaluate('document.documentElement.dataset.theme'),
          mode,
          path
        );
        const { sampled, errors, lists } = await evaluate(
          '(' + measureText.toString() + ')()'
        );
        samples += sampled;
        if (errors.length) problems.push({ path, mode, errors });
        if (lists) missingLists.push({ path, mode, lists });
        await noOverflow(path + ' ' + mode);
      }
    }
  } finally {
    await call('Emulation.setEmulatedMedia', { features: [] });
    await evaluate(
      `(()=>{const old=${JSON.stringify(saved)};if(old===null)localStorage.removeItem('${storageKey}');else localStorage.setItem('${storageKey}',old);window.pfgRefreshTheme?.()})()`
    );
    await viewport(1366, 768);
  }
  for (const problem of problems)
    console.log('CONTRAST', JSON.stringify(problem));
  for (const problem of missingLists)
    console.log('LIST', JSON.stringify(problem));
  console.log(
    'Measured',
    samples,
    'flat-background text nodes across',
    paths.length,
    'routes in two themes;',
    problems.length,
    'views below contrast threshold;',
    missingLists.length,
    'views with unnumbered lesson lists'
  );
  assert.ok(samples > paths.length * 10, 'Insufficient text samples');
  assert.equal(problems.length, 0, 'Inspect low-contrast text samples');
  assert.equal(missingLists.length, 0, 'Reading order should remain visible');
}
