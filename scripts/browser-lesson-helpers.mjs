import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export function lessonActions({ call, click, evaluate, until }) {
  async function capture(selector, name, { noScript = false } = {}) {
    const directory = process.env.PFG_SCREENSHOT_DIR;
    if (!directory) return;
    await call('Page.bringToFront', {});
    await until("document.fonts.status === 'loaded'");
    if (noScript) {
      // Script-disabled frames cannot run requestAnimationFrame callbacks.
      await evaluate(
        `document.querySelector('${selector}').scrollIntoView({behavior:'instant',block:'center'})`
      );
    } else
      await evaluate(`(async () => {
      const node = document.querySelector('${selector}');
      await Promise.allSettled(document.getAnimations().filter(a => a.playState === 'running' && a.effect?.getTiming().iterations === 1).map(a => a.finished));
      node.scrollIntoView({ behavior: 'instant', block: 'center' });
      await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
    })()`);
    await mkdir(directory, { recursive: true });
    const { data } = await call('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false,
    });
    await writeFile(
      resolve(directory, name + '.png'),
      Buffer.from(data, 'base64')
    );
  }

  async function key(selector, action = 'Enter', text = '') {
    // Hold focus for both key events when headless Chrome has no foreground window.
    await call('Page.bringToFront', {});
    await call('Emulation.setFocusEmulationEnabled', { enabled: true });
    const codes = {
      Enter: 13,
      Escape: 27,
      Space: 32,
      Home: 36,
      End: 35,
      ArrowLeft: 37,
      ArrowRight: 39,
      ArrowUp: 38,
      ArrowDown: 40,
    };
    const number = codes[action];
    if (!number) throw new Error('Unknown key ' + action);
    const key = action === 'Space' ? ' ' : action;
    const code = action;
    await evaluate(`(() => {
      const node = document.querySelector('${selector}');
      node.scrollIntoView({behavior: 'instant', block: 'center'});
      node.focus({preventScroll: true});
    })()`);
    for (const type of ['keyDown', 'keyUp'])
      await call('Input.dispatchKeyEvent', {
        type,
        key,
        code,
        windowsVirtualKeyCode: number,
        nativeVirtualKeyCode: number,
        ...(type === 'keyDown' && text ? { text } : {}),
      });
  }

  async function arrived(path) {
    await until(`location.pathname === '${path}' &&
      document.documentElement?.lang === '${path.startsWith('/zh-cn/') ? 'zh-CN' : 'en'}' &&
      document.readyState === 'complete' && !document.documentElement.hasAttribute('data-astro-transition')`);
  }

  async function follow(selector, path) {
    await click(selector);
    await arrived(path);
  }

  return { capture, key, arrived, follow };
}
