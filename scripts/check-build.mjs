import { cameraGearRoutes, taxonomyRoutes } from './taxonomy-routes.mjs';
import { readdir, readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { parseFrontmatter } from 'astro/markdown';
import bookmarks from '../src/data_files/lesson-bookmarks.json' with { type: 'json' };

const DIST = resolve(new URL('../dist/', import.meta.url).pathname);
const ORIGIN = (
  process.env.SITE_ORIGIN ?? 'https://ruoyuguan.github.io'
).replace(/\/+$/, '');
const BASE = normalizeBase(process.env.SITE_BASE);
const LOCALIZED_ROUTES = [
  ...taxonomyRoutes,
  '/',
  '/learn/',
  '/learn/getting-started/what-is-photography/',
  '/learn/getting-started/digital-camera-works/',
  '/learn/sensor-lens/sensor-formats/',
  '/learn/sensor-lens/equivalent-focal-length/',
  '/learn/sensor-lens/depth-of-field/',
  '/learn/exposure/aperture/',
  '/learn/exposure/shutter-speed/',
  '/learn/exposure/iso/',
  '/learn/exposure/exposure-stops/',
  '/learn/exposure/pasm-modes/',
  '/learn/exposure/exposure-compensation/',
  '/learn/exposure/metering-modes/',
  '/learn/exposure/dynamic-range-histograms/',
  '/learn/exposure/exposure-triangle/',
  '/learn/image-quality/raw-jpeg-exif/',
  '/learn/image-quality/resolution-and-image-quality/',
  '/learn/image-quality/autofocus/',
  '/learn/image-quality/white-balance/',
  '/learn/image-quality/film-simulations/',
  '/learn/composition/understanding-light/',
  '/learn/composition/subject-and-background/',
  '/learn/field-practice/neighborhood-story/',
  '/learn/field-practice/photo-review/',
  '/practice/',
  '/practice/light-direction/',
  '/practice/subject-background/',
  '/practice/neighborhood-story/',
  '/practice/photo-review/',
  '/practice/backup-and-export/',
  '/learn/workflow/lightweight-editing/',
  '/practice/lightweight-editing/',
  '/learn/workflow/backup-and-export/',
  '/tools/',
  '/tools/crop-factor/',
  '/tools/exposure-stops/',
  '/glossary/',
  '/gear/',
  ...cameraGearRoutes,
  '/gear/fujifilm-xf16-50/',
  '/galleries/',
  '/resources/',
  '/about/',
];
const PUBLIC_ROUTES = [
  ...LOCALIZED_ROUTES,
  '/zh-cn/',
  ...LOCALIZED_ROUTES.filter(route => route !== '/').map(
    route => `/zh-cn${route}`
  ),
  '/404.html',
  '/zh-cn/404/',
];
const errors = [];
const fail = message => errors.push(message);

function normalizeBase(value) {
  if (!value || value === '/') return '/';
  return `/${value.replace(/^\/+|\/+$/g, '')}`;
}
function publicPath(path) {
  if (BASE === '/') return path;
  return `${BASE}${path === '/' ? '/' : path}`;
}
function filePath(relativePath) {
  return resolve(DIST, relativePath);
}
async function text(relativePath) {
  return readFile(filePath(relativePath), 'utf8');
}
function routeForFile(file) {
  const route = `/${file.split(sep).join('/')}`;
  if (route === '/index.html') return '/';
  if (route.endsWith('/index.html'))
    return route.slice(0, -'index.html'.length);
  return route;
}
function localFileForUrl(pathname) {
  if (BASE !== '/') {
    if (pathname !== BASE && !pathname.startsWith(`${BASE}/`)) return null;
    pathname = pathname.slice(BASE.length) || '/';
  }
  if (pathname.includes('\0') || /(?:^|\/)\.\.(?:\/|$)/.test(pathname))
    return null;
  if (pathname.endsWith('/')) pathname += 'index.html';
  else if (!/\.[^/]+$/.test(pathname)) pathname += '/index.html';
  return filePath(pathname.replace(/^\/+/, ''));
}
async function exists(relativePath) {
  try {
    await readFile(filePath(relativePath));
    return true;
  } catch {
    return false;
  }
}
function attributes(html, attribute) {
  return [...html.matchAll(new RegExp(`\\b${attribute}="([^"]*)"`, 'g'))].map(
    match => match[1]
  );
}
function visibleText(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ');
}
function checkPublicUrl(value, where) {
  if (!value.startsWith(`${ORIGIN}/`))
    fail(`${where}: URL is outside ${ORIGIN}: ${value}`);
  const { pathname } = new URL(value);
  if (BASE !== '/' && pathname.includes(`${BASE}${BASE}/`))
    fail(`${where}: duplicated deployment base: ${value}`);
  return pathname;
}

const files = (await readdir(DIST, { recursive: true })).filter(
  file => typeof file === 'string'
);
const htmlFiles = files.filter(file => file.endsWith('.html'));
if (htmlFiles.length !== PUBLIC_ROUTES.length)
  fail(
    `Expected ${PUBLIC_ROUTES.length} HTML files, found ${htmlFiles.length}.`
  );

for (const route of PUBLIC_ROUTES) {
  const file =
    route === '/404.html'
      ? '404.html'
      : `${route.replace(/^\/+/, '')}index.html`;
  if (!(await exists(file))) fail(`Missing public route: ${route} (${file}).`);
}
for (const route of [
  '/start-here/',
  '/basics/sensor-formats/',
  '/zh-cn/start-here/',
]) {
  if (await exists(`${route.replace(/^\/+/, '')}index.html`))
    fail(`Pre-release route was not retired: ${route}`);
}

// Compare the rendered reading list with the links a reader actually follows.
// Count every Learn route once, including further reading. Ignore intent cards.
// Read the same frontmatter that Astro consumes, then compare it to the
// *rendered* lesson. A URL in a comment or metadata alone is not a usable link.
const lessonRoot = new URL('../src/content/docs/', import.meta.url);
const sourceLinks = new Set();
let citations = 0;
async function lessonMetadata(prefix, slug) {
  const path = (prefix + '/learn/').slice(1) + slug;
  const stem = !slug ? path + 'index' : path.slice(0, -1);
  for (const extension of ['.mdx', '.md', '/index.mdx', '/index.md']) {
    try {
      const content = await readFile(
        new URL(stem + extension, lessonRoot),
        'utf8'
      );
      return parseFrontmatter(content).frontmatter;
    } catch (error) {
      if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
    }
  }
  throw new Error('Missing lesson file for ' + path);
}

let englishOrder;
for (const prefix of ['', '/zh-cn']) {
  const start = publicPath(`${prefix}/learn/`);
  const guide = await readFile(localFileForUrl(start), 'utf8');
  const order = [
    start,
    ...attributes(guide, 'href')
      .filter(href => href.startsWith('./'))
      .map(href => new URL(href, ORIGIN + start).pathname)
      .filter(href => href.startsWith(start) && href !== start),
  ];
  const expected = PUBLIC_ROUTES.filter(route =>
    route.startsWith(`${prefix}/learn/`)
  ).map(publicPath);
  if (
    order.length !== expected.length ||
    expected.some(route => !order.includes(route))
  )
    fail(`${start}: include every lesson once in the reading list.`);
  const slugs = order.map(path => path.slice(start.length));
  if (!prefix) englishOrder = slugs;
  else if (slugs.join('|') !== englishOrder.join('|'))
    fail('The English and Chinese reading lists disagree.');
  const earlier = new Set();
  for (const [i, path] of order.entries()) {
    const file = localFileForUrl(path);
    if (!file) continue;
    const html = await readFile(file, 'utf8');
    const metadata = await lessonMetadata(prefix, slugs[i]);
    for (const requirement of metadata.prerequisites ?? []) {
      if (!earlier.has(requirement))
        fail(
          `${path}: prerequisite ${requirement} is missing or comes later in the reading list.`
        );
    }
    earlier.add(metadata.translationKey);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
    const linksToRead = new Set(
      [...main.matchAll(/<a\s([^>]+)>([\s\S]*?)<\/a>/gi)]
        .filter(
          ([, tag, text]) =>
            visibleText(text).trim() && !/(?:^|\s)hidden(?:\s|=|$)/.test(tag)
        )
        .map(([, tag]) => decodeAttribute(attributes(tag, 'href')[0] ?? ''))
    );
    for (const source of metadata.sources ?? []) {
      citations++;
      sourceLinks.add(source.url);
      if (!linksToRead.has(source.url))
        fail(`${path}: missing reader link for ${source.url}`);
    }
    for (const [rel, target] of [
      ['prev', order[i - 1]],
      ['next', order[i + 1]],
    ]) {
      const links = [...html.matchAll(/<a\s[^>]*>/gi)]
        .map(([tag]) => tag)
        .filter(tag => attributes(tag, 'rel').includes(rel));
      const href = attributes(links[0] ?? '', 'href')[0];
      if (links.length !== Number(!!target) || href !== target)
        fail(
          `${path}: expected ${rel} link to ${target ?? 'be absent'}, found ${href}.`
        );
    }
  }
}

console.log(
  `Checked reading order, prerequisites and ${citations} rendered citations (${sourceLinks.size} distinct URLs, offline check).`
);
const targetIds = new Map();
async function idsIn(target) {
  if (!targetIds.has(target)) {
    const source = await readFile(target, 'utf8');
    targetIds.set(
      target,
      new Set(
        [
          ...source.matchAll(/(?:\s|<)id="([^"]+)"/g),
          ...source.matchAll(/<a\s[^>]*?\bname="([^"]+)"/gi),
        ].map(match => decodeAttribute(match[1]))
      )
    );
  }
  return targetIds.get(target);
}
function decodeAttribute(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#(?:x([0-9a-f]+)|([0-9]+));/gi, (_, hex, decimal) =>
      String.fromCodePoint(parseInt(hex || decimal, hex ? 16 : 10))
    );
}

// Verify the rendered pair, including both mobile and desktop controls. Anchor
// maps use generated Unicode slugs. Merely counting pages misses stale links.
let mappedSections = 0;
let savedSections = 0;
const pendingBookmarks = new Set(Object.keys(bookmarks));
const lessonRoutes = LOCALIZED_ROUTES.filter(route =>
  route.startsWith('/learn/')
);
async function sectionInfo(route, alternate) {
  const path = publicPath(route);
  const file = localFileForUrl(path);
  const html = await readFile(file, 'utf8');
  const ids = await idsIn(file);
  const pairs = JSON.parse(
    decodeAttribute(
      html.match(/<meta name="pfg-sections" content="([^"]+)"/)?.[1] ?? '[]'
    )
  );
  const mapping = new Map(pairs);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
  const key = route.slice(1, -1);
  const saved = bookmarks[key] ?? {};
  pendingBookmarks.delete(key);
  for (const [target, aliases] of Object.entries(saved)) {
    const heading = [
      ...main.matchAll(/<h[2-6]\s([^>]+)>([\s\S]*?)<\/h[2-6]>/gi),
    ].find(([, tag]) => attributes(tag, 'id')[0] === target);
    if (!heading) fail(`${path}: bookmark target ${target} was removed.`);
    for (const alias of aliases) {
      const nodes = [
        ...(heading?.[2] ?? '').matchAll(/<span\b([^>]+)>/g),
      ].filter(
        ([, tag]) =>
          attributes(tag, 'id')[0] === alias &&
          tag.includes('data-section-alias') &&
          tag.includes('aria-hidden="true"')
      );
      if (
        nodes.length !== 1 ||
        attributes(html, 'id').filter(id => id === alias).length !== 1
      )
        fail(`${path}: missing or ambiguous bookmark ${alias}.`);
      savedSections++;
    }
  }
  const sections = [...main.matchAll(/<h[2-6]\s[^>]*\bid="([^"]+)"[^>]*>/gi)]
    .filter(
      ([tag, id]) =>
        !tag.includes('data-learn-target') && !id.startsWith('learning-starts-')
    )
    .map(([, id]) => decodeAttribute(id));
  if (
    !sections.length ||
    mapping.size !== pairs.length ||
    JSON.stringify([...mapping.keys()]) !== JSON.stringify(sections)
  )
    fail(`${path}: each lesson heading needs exactly one ordered translation.`);
  const anchors = [...main.matchAll(/<[^>]+\bdata-learn-target\b[^>]*>/gi)].map(
    ([tag]) => {
      const [id] = attributes(tag, 'id');
      if (!id || !tag.includes('tabindex="-1"'))
        fail(`${path}: unfocusable learning activity ${tag}`);
      return id;
    }
  );
  const controls = [
    ...html.matchAll(
      /<starlight-lang-select\b[^>]*data-lesson-language[^>]*>([\s\S]*?)<\/starlight-lang-select>/gi
    ),
  ];
  if (controls.length !== 2)
    fail(`${path}: expected mobile and desktop language controls.`);
  for (const [, inner] of controls) {
    const fallback = inner.match(/<a\s[^>]+>/)?.[0] ?? '';
    const options = [...inner.matchAll(/<option\s[^>]+>/g)].map(([tag]) => tag);
    if (
      attributes(fallback, 'href')[0] !== publicPath(alternate) ||
      attributes(fallback, 'hreflang')[0] !==
        (alternate.startsWith('/zh-cn/') ? 'zh-CN' : 'en') ||
      !options.some(
        tag => attributes(tag, 'value')[0] === path && tag.includes('selected')
      ) ||
      !options.some(
        tag =>
          attributes(tag, 'value')[0] === publicPath(alternate) &&
          !tag.includes('selected')
      )
    )
      fail(
        `${path}: check the translated fallback and language picker options.`
      );
  }
  for (const [, tag] of main.matchAll(/<a\s([^>]+)>/g)) {
    const [href] = attributes(tag, 'href');
    if (!href || href.startsWith('#')) continue;
    const target = new URL(decodeAttribute(href), ORIGIN + path);
    if (target.origin !== ORIGIN) continue;
    if (
      target.pathname.startsWith(
        publicPath(alternate.startsWith('/zh-cn/') ? '/zh-cn/' : '/learn/')
      )
    )
      fail(`${path}: unintended language change in the lesson: ${href}`);
  }
  if (route.startsWith('/zh-cn/') && main.includes('Section titled “'))
    fail(`${path}: untranslated section link.`);
  return { mapping, ids, anchors };
}
for (const route of lessonRoutes) {
  const partner = '/zh-cn' + route;
  const en = await sectionInfo(route, partner);
  const zh = await sectionInfo(partner, route);
  if (zh.mapping.size !== en.mapping.size)
    fail(`${route}: language maps have unequal lengths.`);
  for (const [id, other] of en.mapping) {
    if (zh.mapping.get(other) !== id || !en.ids.has(id) || !zh.ids.has(other))
      fail(`${route}: broken heading translation ${id} → ${other}.`);
    mappedSections++;
  }
  if (JSON.stringify(en.anchors) !== JSON.stringify(zh.anchors))
    fail(`${route}: mismatched bilingual learning activity targets.`);
}
if (pendingBookmarks.size)
  fail('Check removed lesson paths: ' + [...pendingBookmarks].join(', '));
console.log(
  `OK ${savedSections} published section bookmarks, ${mappedSections} heading pairs and ${lessonRoutes.length} bilingual lesson routes, keyboard targets and language controls.`
);

for (const prefix of ['', '/zh-cn']) {
  const path = route => publicPath(prefix + route);
  const page = route => readFile(localFileForUrl(path(route)), 'utf8');
  const tool = await page('/tools/exposure-stops/');
  const examples = new Set(attributes(tool, 'data-exposure-example'));
  const fallbacks = new Set(attributes(tool, 'data-example-fallback'));
  for (const [route, example] of [
    ['iso', 'iso'],
    ['shutter-speed', 'motion'],
    ['exposure-stops', 'motion'],
    ['exposure-triangle', 'aperture'],
    ['aperture', 'aperture'],
  ]) {
    const link = path('/learn/exposure/' + route + '/');
    const html = await page('/learn/exposure/' + route + '/');
    if (
      !examples.has(example) ||
      !fallbacks.has(example) ||
      !attributes(html, 'href').some(href => {
        const target = new URL(decodeAttribute(href), ORIGIN + link);
        return (
          target.origin === ORIGIN &&
          target.pathname === path('/tools/exposure-stops/') &&
          target.search === (example === 'iso' ? '' : '?example=' + example)
        );
      })
    )
      fail(`${link}: missing matching calculator example ${example}.`);
  }
  const resources = await page('/resources/');
  const articles =
    resources.match(
      /<article\b[^>]*\bdata-filter-item\b[\s\S]+?<\/article>/g
    ) ?? [];
  if (
    !articles.length ||
    resources.includes('photographylife.com/what-is-iso-in-photography')
  )
    fail(prefix + '/resources/: directory empty or blocked reference exposed.');
  for (const card of articles) {
    if (
      !card.includes('data-resource-lesson') ||
      !attributes(card, 'href').some(href => href.startsWith(path('/learn/')))
    )
      fail(
        prefix + '/resources/: missing lesson for ' + attributes(card, 'id')[0]
      );
  }
  const equipment = await page('/gear/fujifilm-x-t5/');
  if (
    !equipment.includes(
      prefix ? 'TIFF (机内转换生成)' : 'TIFF (in-camera conversion)'
    )
  )
    fail(prefix + '/gear/fujifilm-x-t5/: missing TIFF condition.');
  const gallery = await page('/galleries/');
  for (const id of [
    'fujifilm-x-t5-official-caption',
    'fujifilm-xf16-50-official',
    'fujifilm-x-t5-xf16-50-official',
  ]) {
    const tag =
      gallery.match(new RegExp(`<article [^>]*id="${id}"[^>]*>`))?.[0] ?? '';
    if (
      !tag.includes('data-caption="yes"') ||
      !tag.includes('data-exif="unknown"') ||
      !tag.includes('data-originals="unknown"')
    )
      fail(
        `${prefix}/galleries/: check caption versus file evidence for ${id}.`
      );
  }
}

for (const file of htmlFiles) {
  const html = await text(file);
  const route = routeForFile(file);
  const where = `HTML ${route}`;
  // A Markdown paragraph inside SVG text ends the SVG early in the HTML parser.
  // Test the generated markup before that parser can hide the cause.
  for (const [svg] of html.matchAll(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi)) {
    if (/<(?:p|div|ul|ol)\b/i.test(svg))
      fail(`${where}: unexpected HTML inside an SVG illustration.`);
  }
  // MDX may wrap multiline text in another paragraph and leave a zero-height
  // anchor behind. Existence alone would let keyboard focus land on empty space.
  if (/<(\w+)\b[^>]*\bdata-learn-target\b[^>]*>\s*<\/\1>/i.test(html))
    fail(`${where}: empty lesson anchor.`);
  if (/^\/(?:zh-cn\/)?learn\//.test(route)) {
    for (const [table] of html.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/gi)) {
      // Only single-header Markdown tables are transformed by lesson-tables.
      if (
        !table.includes('data-lesson-table') &&
        (/\b(?:row|col)span\s*=/i.test(table) ||
          (table.match(/<th\b/gi) ?? []).length < 2 ||
          (
            table
              .match(/<thead\b[^>]*>([\s\S]*?)<\/thead>/i)?.[1]
              ?.match(/<tr\b/gi) ?? []
          ).length !== 1)
      )
        continue;
      const cells = table.match(/<td\b/gi) ?? [];
      const labels =
        table.match(
          /<span\b[^>]*class="column-label"[^>]*aria-hidden="true"[^>]*data-pagefind-ignore[^>]*>/gi
        ) ?? [];
      if (
        cells.length &&
        (!table.includes('data-lesson-table') || labels.length !== cells.length)
      )
        fail(`${where}: each comparison cell needs its own mobile label.`);
    }
  }
  if (visibleText(html).includes('**'))
    fail(`${where}: visible Markdown emphasis delimiters.`);
  if (/<li>(?:<p>)?\*\*“/.test(html))
    errors.push(`${file}: visible Markdown emphasis delimiters in a list item`);
  for (const attribute of ['href', 'src']) {
    for (const value of attributes(html, attribute)) {
      if (!value || /^(?:[a-z]+:|\/\/|#|\?)/i.test(value)) continue;
      const pathname = new URL(value, `https://local.test${publicPath(route)}`)
        .pathname;
      const localFile = localFileForUrl(pathname);
      if (!localFile)
        fail(`${where}: ${attribute} escapes the deployment base: ${value}`);
      else {
        try {
          await readFile(localFile);
        } catch {
          fail(`${where}: missing ${attribute} target: ${value}`);
        }
      }
    }
  }
  for (const raw of attributes(html, 'href')) {
    if (!raw || /^(?:mailto:|tel:|javascript:|data:)/i.test(raw)) continue;
    const url = new URL(decodeAttribute(raw), `${ORIGIN}${publicPath(route)}`);
    if (url.origin !== ORIGIN || !url.hash || url.hash === '#') continue;
    const target = localFileForUrl(url.pathname);
    if (!target) continue; // Path errors are reported above.
    try {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!(await idsIn(target)).has(id))
        fail(`${where}: missing fragment ${url.hash} in ${url.pathname}.`);
    } catch (error) {
      if (error instanceof URIError)
        fail(`${where}: malformed fragment ${url.hash}.`);
      // Missing files are already reported by the path checks above.
    }
  }
  for (const stale of ['/start-here/', '/basics/', '/zh-cn/basics/'])
    if (html.includes(stale)) fail(`${where}: stale route ${stale}`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonical) fail(`${where}: missing canonical URL.`);
  else {
    const expected = `${ORIGIN}${publicPath(route)}`;
    if (canonical[1] !== expected)
      fail(`${where}: canonical ${canonical[1]} should be ${expected}.`);
    const pathname = checkPublicUrl(canonical[1], where);
    const localFile = localFileForUrl(pathname);
    if (localFile) {
      try {
        await readFile(localFile);
      } catch {
        fail(`${where}: canonical has no local page.`);
      }
    }
  }
  for (const match of html.matchAll(
    /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g
  )) {
    const pathname = checkPublicUrl(match[2], `${where} ${match[1]}`);
    const localFile = localFileForUrl(pathname);
    if (!localFile) fail(`${where}: alternate escapes base: ${match[2]}`);
    else {
      try {
        await readFile(localFile);
      } catch {
        fail(`${where}: missing alternate ${match[2]}`);
      }
    }
  }
  if (route === '/' || route === '/404.html') {
    const expectedAlternate = route === '/' ? '/zh-cn/' : '/zh-cn/404/';
    if (
      !html.includes(
        `hreflang="zh-CN" href="${ORIGIN}${publicPath(expectedAlternate)}"`
      )
    )
      fail(`${where}: wrong Chinese alternate.`);
  }
  if (route.endsWith('404.html') || route.endsWith('404/')) {
    if (!html.includes('<meta name="robots" content="noindex, nofollow"'))
      fail(`${where}: error page needs noindex.`);
  }
}

const manifest = JSON.parse(await text('manifest.json'));
for (const key of ['id', 'start_url', 'scope']) {
  if (manifest[key] !== publicPath('/'))
    fail(`Manifest ${key} should be ${publicPath('/')}.`);
}
for (const icon of manifest.icons) {
  const localFile = localFileForUrl(
    new URL(icon.src, 'https://local.test').pathname
  );
  if (!localFile) fail(`Manifest icon escapes base: ${icon.src}`);
  else {
    try {
      await readFile(localFile);
    } catch {
      fail(`Missing manifest icon: ${icon.src}`);
    }
  }
}
const robots = await text('robots.txt');
if (!robots.includes(`Sitemap: ${ORIGIN}${publicPath('/sitemap-index.xml')}`))
  fail('robots.txt has the wrong sitemap URL.');
const sitemapIndex = await text('sitemap-index.xml');
const sitemapFiles = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  match => match[1]
);
for (const url of sitemapFiles) {
  checkPublicUrl(url, 'sitemap-index');
  const localFile = localFileForUrl(new URL(url).pathname);
  if (localFile) {
    try {
      await readFile(localFile);
    } catch {
      fail(`Missing sitemap file: ${url}`);
    }
  }
}
for (const sitemap of sitemapFiles) {
  const pathname = new URL(sitemap).pathname;
  const localFile = localFileForUrl(pathname);
  if (!localFile) continue;
  const xml = await readFile(localFile, 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = match[1];
    const pagePath = checkPublicUrl(url, 'sitemap');
    if (pagePath.includes('404'))
      fail(`Sitemap contains an error page: ${url}`);
    const pageFile = localFileForUrl(pagePath);
    if (pageFile) {
      try {
        await readFile(pageFile);
      } catch {
        fail(`Sitemap URL has no page: ${url}`);
      }
    }
    for (const stale of ['/start-here/', '/basics/'])
      if (pagePath.includes(stale))
        fail(`Sitemap contains retired route: ${url}`);
  }
}
if (files.some(file => file.startsWith('pagefind/'))) {
  for (const file of files.filter(
    file => file.startsWith('pagefind/') && file.endsWith('.json')
  )) {
    const json = await text(file);
    for (const stale of ['/start-here/', '/basics/'])
      if (json.includes(stale))
        fail(`Search index contains retired route: ${file}`);
  }
} else fail('Missing Pagefind search index.');

if (errors.length) {
  console.error(
    `Build checks failed (${errors.length}):\n${errors.map(error => `- ${error}`).join('\n')}`
  );
  process.exit(1);
}
console.log(
  `OK build checks: ${htmlFiles.length} HTML pages, internal links/fragments/assets, SEO, manifest, robots, sitemap, and search artifacts (base ${BASE}).`
);
