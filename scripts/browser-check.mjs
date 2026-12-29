import { checkProjectPath } from './browser-project-checks.mjs';
import { normalizeBase } from '../src/utils/deployment.ts';
import { checkRecovery } from './browser-recovery-checks.mjs';
import { checkTitles } from './browser-title-checks.mjs';
import { checkDelivery } from './browser-delivery-checks.mjs';
import { checkHome } from './browser-home-checks.mjs';
import { checkIllustrations } from './browser-illustration-checks.mjs';
import { checkTextContrast } from './browser-text-contrast.mjs';
import { checkReading } from './browser-reading-checks.mjs';
import { checkTaxonomy } from './browser-taxonomy-checks.mjs';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { checkTools } from './browser-tool-checks.mjs';
import { checkDirectories } from './browser-directory-checks.mjs';
import { checkPractice } from './browser-practice-checks.mjs';
import { checkPracticeOrder } from './browser-practice-order.mjs';
import { checkFraming } from './browser-framing-checks.mjs';
import { checkStory } from './browser-story-checks.mjs';
import { checkPhotoReview } from './browser-review-checks.mjs';
import { checkState } from './browser-state-checks.mjs';
import { checkBackup } from './browser-backup-checks.mjs';
import { checkPracticeIntegration } from './browser-practice-integration.mjs';
import { checkEditingGeometry } from './browser-editing-geometry.mjs';
import { checkLearningPaths } from './browser-learning-path-checks.mjs';
import { checkImageQuality } from './browser-image-quality-checks.mjs';
import { checkDynamicRange } from './browser-dynamic-range-checks.mjs';
import { checkMeteringModes } from './browser-metering-checks.mjs';
import { checkExposureLesson } from './browser-exposure-checks.mjs';
import { checkClarity } from './browser-clarity-checks.mjs';
import { checkOptics } from './browser-optics-checks.mjs';

/**
 * Optional real-browser checks using an installed Chrome and Node's WebSocket.
 * No package or browser download is needed. Run a root-path production build
 * first: Starlight intentionally disables Pagefind in the development server.
 * Temporary resources are cleaned up on completion, errors, SIGINT, and
 * SIGTERM; the user's existing browser and preview processes are untouched.
 */
const projectChecks = process.env.PFG_BROWSER_SCOPE === 'project';
const previewBase = projectChecks ? normalizeBase(process.env.SITE_BASE) : '/';
if (projectChecks && previewBase === '/')
  throw new Error(
    'Use the same non-root SITE_BASE as the production build for the project browser check.'
  );
const ROOT = resolve(new URL('../', import.meta.url).pathname);
const CHROME =
  process.env.CHROME_BIN ??
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function freePort() {
  const socket = createServer();
  await new Promise((resolve, reject) =>
    socket.listen(0, '127.0.0.1', resolve).once('error', reject)
  );
  const { port } = socket.address();
  await new Promise(resolve => socket.close(resolve));
  return port;
}
async function stop(child) {
  // A failed spawn has no PID and does not necessarily emit `exit`.
  if (!child?.pid || child.exitCode !== null || child.signalCode !== null)
    return;
  await new Promise((resolve, reject) => {
    let finished = false;
    let forceTimer;
    let deadlineTimer;
    function finish(error) {
      if (finished) return;
      finished = true;
      clearTimeout(forceTimer);
      clearTimeout(deadlineTimer);
      child.off('exit', onExit);
      child.off('error', onError);
      if (error) reject(error);
      else resolve();
    }
    const onExit = () => finish();
    const onError = error => finish(error);
    // Subscribe before signalling so an early exit cannot be missed.
    child.once('exit', onExit);
    child.once('error', onError);
    forceTimer = setTimeout(() => {
      try {
        child.kill('SIGKILL');
      } catch (error) {
        finish(error);
      }
    }, 3000);
    deadlineTimer = setTimeout(
      () => finish(new Error(`Could not stop test child ${child.pid}.`)),
      6000
    );
    forceTimer.unref();
    deadlineTimer.unref();
    try {
      child.kill('SIGTERM');
    } catch (error) {
      finish(error);
    }
  });
}
async function waitForServer(url, child) {
  for (let attempt = 0; attempt < 150; attempt++) {
    if (!child.pid || child.exitCode !== null || child.signalCode !== null)
      throw new Error('The temporary Astro server did not remain running.');
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      /* The temporary server is still starting. */
    }
    await sleep(100);
  }
  throw new Error('Timed out waiting for the temporary Astro server.');
}
function connect(url, onCreate) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(url);
    socket.addEventListener('open', () => resolve(socket), { once: true });
    socket.addEventListener('error', reject, { once: true });
    // Let cleanup close a connection that has not finished opening yet.
    onCreate(socket);
  });
}
function cdp(socket) {
  let id = 0;
  const pending = new Map();
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (!message.id) return;
    const handler = pending.get(message.id);
    if (!handler) return;
    pending.delete(message.id);
    clearTimeout(handler.timer);
    if (message.error) {
      const { code, message: detail } = message.error;
      handler.reject(
        new Error(`${handler.method} (${code}): ${detail}`, {
          cause: { method: handler.method, code, detail },
        })
      );
    } else handler.resolve(message.result);
  });
  return (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const messageId = ++id;
      const timer = setTimeout(() => {
        pending.delete(messageId);
        reject(new Error(`CDP timed out: ${method}`));
      }, 15000);
      pending.set(messageId, { method, resolve, reject, timer });
      socket.send(JSON.stringify({ id: messageId, method, params, sessionId }));
    });
}

let profile;
let profileCreation;
let astro;
let chrome;
let socket;
let stopping = false;
let cleanupPromise;
const errors = [];

function checkNotStopping() {
  if (stopping) throw new Error('Browser checks were interrupted.');
}
function cleanup() {
  // Normal completion and a signal can race; resources are released once.
  cleanupPromise ??= (async () => {
    const failures = [];
    try {
      socket?.close();
    } catch (error) {
      failures.push(error);
    }
    const stopped = await Promise.allSettled([stop(chrome), stop(astro)]);
    // A renderer can inherit the logging pipe. Once our two child processes
    // have stopped, their streams should not keep a completed run alive.
    for (const child of [chrome, astro]) {
      child?.stdout?.destroy();
      child?.stderr?.destroy();
    }
    for (const result of stopped) {
      if (result.status === 'rejected') failures.push(result.reason);
    }
    try {
      // mkdtemp may still be completing when an interrupt arrives.
      const createdProfile = profile ?? (await profileCreation);
      if (createdProfile && stopped[0].status === 'fulfilled') {
        // Chrome's renderers can briefly outlive the main process and recreate
        // a cache file during exit. Retry only this task's temporary profile.
        await rm(createdProfile, {
          recursive: true,
          force: true,
          maxRetries: 8,
          retryDelay: 100,
        });
      }
    } catch (error) {
      failures.push(error);
    }
    if (failures.length) {
      throw new AggregateError(failures, 'Browser-check cleanup failed.');
    }
  })();
  return cleanupPromise;
}
function handleSignal(signal) {
  if (stopping) return;
  stopping = true;
  // Do not wait for a pending navigation/CDP promise before cleaning up.
  void cleanup()
    .catch(error => console.error(error))
    .finally(() => process.exit(signal === 'SIGINT' ? 130 : 143));
}
const onInterrupt = () => handleSignal('SIGINT');
const onTerminate = () => handleSignal('SIGTERM');
process.on('SIGINT', onInterrupt);
process.on('SIGTERM', onTerminate);

try {
  const port = await freePort();
  checkNotStopping();
  const origin = `http://127.0.0.1:${port}`;
  profileCreation = mkdtemp(resolve(tmpdir(), 'pfg-browser-check-'));
  profile = await profileCreation;
  checkNotStopping();
  astro = spawn(
    process.execPath,
    [
      'node_modules/astro/bin/astro.mjs',
      'preview',
      // Keep this isolated, short-lived test server independent of any
      // preview the user or another development session is already running.
      '--ignore-lock',
      '--host',
      '127.0.0.1',
      '--port',
      String(port),
    ],
    {
      cwd: ROOT,
      env: {
        ...process.env,
        SITE_BASE: previewBase,
        SITE_ORIGIN: 'https://ruoyuguan.github.io',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    }
  );
  let serverLog = '';
  astro.stdout.on('data', chunk => {
    serverLog += chunk;
  });
  astro.stderr.on('data', chunk => {
    serverLog += chunk;
  });
  astro.once('error', error => {
    serverLog += error.stack;
  });
  try {
    await waitForServer(
      `${origin}${previewBase === '/' ? '' : previewBase}/`,
      astro
    );
  } catch (error) {
    throw new Error(`${error.message}\n${serverLog}`);
  }
  checkNotStopping();

  chrome = spawn(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-networking',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
      '--disable-component-update',
      '--no-proxy-server',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  );
  const browserUrl = await new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(
      () => reject(new Error(`Chrome startup timed out.\n${output}`)),
      15000
    );
    chrome.stderr.on('data', chunk => {
      output += chunk;
      const match = output.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
    chrome.once('error', error => {
      clearTimeout(timer);
      reject(error);
    });
    chrome.once('exit', code => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited with ${code}.\n${output}`));
    });
  });
  checkNotStopping();
  socket = await connect(browserUrl, created => {
    socket = created;
  });
  checkNotStopping();
  const send = cdp(socket);
  // Keep the isolated browser on its initial tab so a second blank tab cannot
  // take focus from native keyboard controls or suspend the tested document.
  const { targetInfos } = await send('Target.getTargets', {});
  const initialTab = targetInfos.find(
    target => target.type === 'page' && target.url === 'about:blank'
  );
  const targetId =
    initialTab?.targetId ??
    (await send('Target.createTarget', { url: 'about:blank' })).targetId;
  await send('Target.activateTarget', { targetId });
  const { sessionId } = await send('Target.attachToTarget', {
    targetId,
    flatten: true,
  });
  const call = (method, params) => send(method, params, sessionId);
  await call('Page.enable', {});
  await call('Runtime.enable', {});
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.method !== 'Runtime.exceptionThrown') return;
    const description =
      message.params.exceptionDetails.exception?.description ??
      message.params.exceptionDetails.text;
    errors.push(description);
  });
  async function evaluate(expression) {
    const result = await call('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (result.exceptionDetails)
      throw new Error(
        result.exceptionDetails.exception?.description ??
          result.exceptionDetails.text
      );
    return result.result.value;
  }
  async function until(expression, timeout = 15000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      try {
        if (await evaluate(expression)) return;
      } catch (error) {
        // A document can be replaced while Chrome reads a wait condition.
        // Retry only that observation within the original deadline. Never
        // replay a click, key press, navigation or a thrown page exception.
        const { method, code, detail } = error.cause ?? {};
        if (
          method !== 'Runtime.evaluate' ||
          code !== -32000 ||
          detail !== 'Inspected target navigated or closed' ||
          stopping
        )
          throw error;
        console.log(
          'Navigation interrupted an observation. Rechecking:',
          expression.slice(0, 120)
        );
      }
      await sleep(100);
    }
    const state = await evaluate(
      `({
        href: location.href,
        lang: document.documentElement.lang,
        target: document.querySelector('a[href="/zh-cn/"]')?.outerHTML,
        practice: document.querySelector('[data-practice-mission]') ? {
          initialized: document.querySelector('[data-practice-mission]').dataset.initialized,
          checked: [...document.querySelectorAll('[data-prediction-choice]:checked')].map(input => input.value),
          feedback: document.querySelector('[data-quiz-feedback]')?.textContent,
          retryHidden: document.querySelector('[data-retry-answer]')?.hidden,
        } : undefined,
      })`
    );
    throw new Error(
      `Timed out waiting for: ${expression}\nPage: ${JSON.stringify(state)}\nExceptions: ${errors.join('\n')}`
    );
  }
  async function navigate(path) {
    const url = new URL(path, origin);
    await call('Page.navigate', { url: url.href });
    await until(
      `location.pathname === ${JSON.stringify(url.pathname)} && location.hash === ${JSON.stringify(url.hash)} && document.readyState === 'complete'`
    );
  }
  async function viewport(width, height) {
    await call('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    });
  }
  async function click(selector) {
    const point = await evaluate(`(async () => {
      const element = document.querySelector(${JSON.stringify(selector)});
      if (!element) return null;
      element.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'center' });
      // Let layout settle, with a timer fallback for hidden browser targets.
      await Promise.race([
        new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))),
        new Promise(resolve => setTimeout(resolve, 100)),
      ]);
      const rect = element.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const hit = document.elementFromPoint(x, y);
      return {
        x, y,
        visible: rect.width > 0 && rect.height > 0,
        target: element.contains(hit),
        hit: hit?.outerHTML.slice(0, 200),
      };
    })()`);
    assert.ok(point, `Missing click target: ${selector}`);
    assert.ok(point.visible, `Click target is hidden: ${selector}`);
    assert.ok(
      point.target,
      `Click target ${selector} is covered by ${point.hit}`
    );
    for (const type of ['mousePressed', 'mouseReleased']) {
      await call('Input.dispatchMouseEvent', {
        type,
        x: point.x,
        y: point.y,
        button: 'left',
        clickCount: 1,
      });
    }
  }
  async function noOverflow(path) {
    assert.equal(
      await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),
      true,
      `${path} has horizontal overflow`
    );
  }
  async function search(path, query, expectedPath) {
    await navigate(path);
    await until(
      `document.querySelector('button[data-open-modal]')?.disabled === false`
    );
    await click('button[data-open-modal]');
    await until(
      `!!document.querySelector('dialog[open] .pagefind-ui__search-input')`
    );
    // The search dialog is reused between pages. Remove previous results
    // before testing a new debounced query, so stale links cannot pass or fail it.
    await evaluate(`(() => {
      const input = document.querySelector('dialog[open] .pagefind-ui__search-input');
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await until(
      `!document.querySelector('dialog[open] .pagefind-ui__result-link')`
    );
    await evaluate(`(() => {
      const input = document.querySelector('dialog[open] .pagefind-ui__search-input');
      input.value = ${JSON.stringify(query)};
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    const hasTarget = `[...document.querySelectorAll('dialog[open] .pagefind-ui__result-link')].some(a => new URL(a.href, location.origin).pathname === ${JSON.stringify(expectedPath)})`;
    await until(
      `document.querySelectorAll('dialog[open] .pagefind-ui__result-link').length > 0 &&
        !document.querySelector('dialog[open] .pagefind-ui__loading')`
    );
    let results = [];
    let match;
    for (let page = 0; page < 4 && !match; page++) {
      results = await evaluate(
        `[...document.querySelectorAll('dialog[open] .pagefind-ui__result-link')].map(a => ({ text: a.textContent, href: a.getAttribute('href') }))`
      );
      match = results.find(
        result => new URL(result.href, origin).pathname === expectedPath
      );
      if (match) break;
      const hasMore = await evaluate(
        `!!document.querySelector('dialog[open] .pagefind-ui__button')`
      );
      if (!hasMore) break;
      await click('dialog[open] .pagefind-ui__button');
      await until(
        `(${hasTarget} || document.querySelectorAll('dialog[open] .pagefind-ui__result-link').length > ${results.length}) &&
          !document.querySelector('dialog[open] .pagefind-ui__loading')`
      );
    }
    assert.ok(
      match,
      `No search result for ${query} points to ${expectedPath} after loading up to four pages: ${JSON.stringify(results)}. Search UI: ${await evaluate(`document.querySelector('dialog[open]')?.innerText`)}`
    );
    // Search aliases must help matching without being printed as tags.
    assert.doesNotMatch(
      await evaluate(`document.querySelector('dialog[open]').innerText`),
      /\b(?:lesson_words|search_aliases)\s*:/i,
      `Search for ${query} exposed index fields`
    );
    assert.ok(
      await evaluate(`[...document.querySelectorAll('dialog[open] .pagefind-ui__result-link')].some(a =>
      a.checkVisibility() && a.innerText.trim() && new URL(a.href, location.origin).pathname === ${JSON.stringify(expectedPath)})`),
      `Search for ${query} needs a visible result link`
    );
    await evaluate(`(() => {
      const link = [...document.querySelectorAll('dialog[open] .pagefind-ui__result-link')].find(a => new URL(a.href, location.origin).pathname === ${JSON.stringify(expectedPath)});
      link.click();
    })()`);
    await until(
      `location.pathname === ${JSON.stringify(expectedPath)} &&
        document.readyState === 'complete' &&
        !document.documentElement.hasAttribute('data-astro-transition')`
    );
    console.log(`OK search ${JSON.stringify(query)} → ${expectedPath}`);
  }

  const lessonBrowser = {
    call,
    click,
    evaluate,
    navigate,
    noOverflow,
    search,
    until,
    viewport,
  };
  const opticsChecks = () => checkOptics(lessonBrowser);
  if (projectChecks) {
    await checkProjectPath(lessonBrowser, previewBase);
    await checkRecovery(lessonBrowser, previewBase);
    await checkTitles(lessonBrowser, previewBase);
    await checkPracticeOrder(lessonBrowser, previewBase);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
  } else if (process.env.PFG_BROWSER_SCOPE === 'practice-order') {
    await checkPracticeOrder(lessonBrowser);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
  } else if (process.env.PFG_BROWSER_SCOPE === 'recovery') {
    await checkRecovery(lessonBrowser);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
  } else if (process.env.PFG_BROWSER_SCOPE === 'titles') {
    await checkTitles(lessonBrowser);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
  } else if (process.env.PFG_BROWSER_SCOPE === 'delivery') {
    await checkDelivery(lessonBrowser);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
  } else if (process.env.PFG_BROWSER_SCOPE === 'home') {
    await checkHome(lessonBrowser);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
  } else if (process.env.PFG_BROWSER_SCOPE === 'illustrations') {
    await checkIllustrations(lessonBrowser, true);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
  } else if (process.env.PFG_BROWSER_SCOPE === 'contrast') {
    await checkTextContrast(lessonBrowser, true);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
  } else if (process.env.PFG_BROWSER_SCOPE === 'directories') {
    await checkDirectories(lessonBrowser);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
    console.log(
      'OK bilingual directory and cross-link checks without page exceptions.'
    );
  } else if (process.env.PFG_BROWSER_SCOPE === 'reading') {
    await checkReading(lessonBrowser);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
    console.log(
      'OK focused bilingual reading and navigation checks without page exceptions.'
    );
  } else if (process.env.PFG_BROWSER_SCOPE === 'exposure') {
    await checkExposureLesson(lessonBrowser);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
    console.log('OK focused exposure lesson checks without page exceptions.');
  } else if (process.env.PFG_BROWSER_SCOPE === 'clarity') {
    await checkClarity(lessonBrowser);
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
    console.log('OK focused clarity checks without page exceptions.');
  } else if (process.env.PFG_BROWSER_SCOPE === 'optics') {
    await checkTools({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });
    await opticsChecks();
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
    console.log('OK focused optics checks without page exceptions.');
  } else if (process.env.PFG_BROWSER_SCOPE === 'taxonomy') {
    await checkTaxonomy({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      search,
      until,
      viewport,
    });
    assert.deepEqual(errors, [], 'Browser exceptions: ' + errors.join('\n'));
    console.log('OK focused taxonomy checks without page exceptions.');
  } else if (process.env.PFG_BROWSER_SCOPE === 'learning-paths') {
    await checkLearningPaths({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });
    assert.deepEqual(errors, [], `Browser exceptions: ${errors.join('\n')}`);
    console.log('OK focused learning-path checks without page exceptions.');
  } else if (process.env.PFG_BROWSER_SCOPE === 'image-quality') {
    await checkImageQuality({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      search,
      until,
      viewport,
    });
    assert.deepEqual(errors, [], `Browser exceptions: ${errors.join('\n')}`);
    console.log('OK focused image-quality checks without page exceptions.');
  } else if (process.env.PFG_BROWSER_SCOPE === 'metering') {
    await checkMeteringModes({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      search,
      until,
      viewport,
    });
    assert.deepEqual(errors, [], `Browser exceptions: ${errors.join('\n')}`);
    console.log('OK focused metering checks without page exceptions.');
  } else if (process.env.PFG_BROWSER_SCOPE === 'dynamic-range') {
    await checkDynamicRange({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      search,
      until,
      viewport,
    });
    assert.deepEqual(errors, [], `Browser exceptions: ${errors.join('\n')}`);
    console.log('OK focused dynamic-range checks without page exceptions.');
  } else {
    await viewport(1440, 900);
    await navigate('/');
    assert.equal(await evaluate('document.documentElement.lang'), 'en');
    const dimensions = await evaluate(
      `[...document.querySelectorAll('[data-sensor]')].map(el => ({ id: el.dataset.sensor, width: Number(el.getAttribute('width')), height: Number(el.getAttribute('height')) }))`
    );
    assert.deepEqual(dimensions, [
      { id: 'full-frame', width: 360, height: 240 },
      { id: 'aps-c', width: 235, height: 157 },
    ]);
    await noOverflow('/');
    await viewport(390, 844);
    await noOverflow('/');
    console.log(
      'OK proportional sensor diagram and home page at 1440 px / 390 px'
    );

    await viewport(1440, 900);
    await navigate('/');
    await click('.language-picker summary');
    await until(
      `document.querySelector('a[href="/zh-cn/"]')?.getBoundingClientRect().width > 0`
    );
    await click('a[href="/zh-cn/"]');
    await until(
      `location.pathname === '/zh-cn/' && document.documentElement.lang === 'zh-CN'`
    );
    console.log('OK English → Chinese language navigation');

    await navigate('/zh-cn/learn/');
    const chineseNavigation = await evaluate(
      `[...document.querySelectorAll('a')].filter(a => a.getAttribute('href')?.startsWith('/zh-cn/learn/')).map(a => a.textContent.trim())`
    );
    assert.ok(
      chineseNavigation.some(text =>
        text.includes('全画幅、APS-C 与传感器画幅')
      )
    );
    assert.ok(chineseNavigation.some(text => text.includes('曝光三角')));
    assert.deepEqual(
      await evaluate(`[...document.querySelectorAll('a[href^="/learn/"]')].map(a=>({
        menu: !!a.closest('[data-lesson-language]'), lang:a.hreflang,
        href:a.getAttribute('href'),hidden:a.hidden
      }))`),
      Array(2).fill({ menu: true, lang: 'en', href: '/learn/', hidden: true }),
      'Only the two translated fallback links may leave the Chinese learning path'
    );
    await search(
      '/zh-cn/learn/',
      '传感器',
      '/zh-cn/learn/sensor-lens/sensor-formats/'
    );
    await search('/learn/', 'ISO', '/learn/exposure/exposure-triangle/');
    await search('/learn/', 'aperture priority', '/learn/exposure/pasm-modes/');
    await search(
      '/zh-cn/learn/',
      '景深',
      '/zh-cn/learn/sensor-lens/depth-of-field/'
    );
    await search(
      '/zh-cn/learn/',
      '曝光补偿',
      '/zh-cn/learn/exposure/exposure-compensation/'
    );
    await search(
      '/zh-cn/learn/',
      '自动对焦',
      '/zh-cn/learn/image-quality/autofocus/'
    );
    await search(
      '/zh-cn/learn/',
      '白平衡',
      '/zh-cn/learn/image-quality/white-balance/'
    );
    await search(
      '/zh-cn/learn/',
      '胶片模拟',
      '/zh-cn/learn/image-quality/film-simulations/'
    );
    await search(
      '/learn/',
      'light direction',
      '/learn/composition/understanding-light/'
    );
    await search(
      '/zh-cn/learn/',
      '侧光',
      '/zh-cn/learn/composition/understanding-light/'
    );
    await search(
      '/learn/',
      'negative space',
      '/learn/composition/subject-and-background/'
    );
    await search(
      '/zh-cn/learn/',
      '留白',
      '/zh-cn/learn/composition/subject-and-background/'
    );
    await search(
      '/learn/',
      'three photos',
      '/learn/field-practice/neighborhood-story/'
    );
    await search(
      '/zh-cn/learn/',
      '三张照片',
      '/zh-cn/learn/field-practice/neighborhood-story/'
    );
    await search(
      '/learn/',
      'reversible selection',
      '/learn/field-practice/photo-review/'
    );
    await search(
      '/zh-cn/learn/',
      '照片筛选',
      '/zh-cn/learn/field-practice/photo-review/'
    );
    await search(
      '/learn/',
      'backup export originals',
      '/learn/workflow/backup-and-export/'
    );
    await search(
      '/zh-cn/learn/',
      '安全备份',
      '/zh-cn/learn/workflow/backup-and-export/'
    );
    await checkTaxonomy({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      search,
      until,
      viewport,
    });
    await checkDirectories(lessonBrowser);
    await checkTools({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });
    await checkPractice({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });
    await checkFraming({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });
    await checkStory({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });
    await checkPhotoReview({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });

    await checkBackup({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });
    await checkState({ call, click, evaluate, navigate, until, viewport });

    await checkPracticeIntegration({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });
    await checkEditingGeometry({ evaluate, navigate, viewport });
    await checkLearningPaths({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      until,
      viewport,
    });
    await checkImageQuality({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      search,
      until,
      viewport,
    });
    await checkMeteringModes({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      search,
      until,
      viewport,
    });
    await checkDynamicRange({
      call,
      click,
      evaluate,
      navigate,
      noOverflow,
      search,
      until,
      viewport,
    });

    await opticsChecks();
    await checkClarity(lessonBrowser);
    await checkExposureLesson(lessonBrowser);
    await checkReading(lessonBrowser);
    await checkIllustrations(lessonBrowser);
    await checkTextContrast(lessonBrowser);
    await checkHome(lessonBrowser);
    await checkDelivery(lessonBrowser);
    await checkRecovery(lessonBrowser);
    await checkTitles(lessonBrowser);
    await checkPracticeOrder(lessonBrowser);
    await viewport(390, 844);
    for (const path of [
      '/',
      '/zh-cn/',
      '/learn/',
      '/zh-cn/learn/sensor-lens/sensor-formats/',
    ]) {
      await navigate(path);
      await noOverflow(path);
      console.log(`OK mobile layout ${path}`);
    }
    assert.deepEqual(errors, [], `Browser exceptions: ${errors.join('\n')}`);
    console.log('OK real-browser checks completed without page exceptions.');
  }
} finally {
  try {
    await cleanup();
  } finally {
    if (!stopping) {
      process.off('SIGINT', onInterrupt);
      process.off('SIGTERM', onTerminate);
    }
  }
}
