import assert from 'node:assert/strict';
import { practiceCatalog } from '../src/data_files/practice-catalog.ts';
import { missions } from '../src/data_files/practice.ts';
import { lightweightEditingMission } from '../src/data_files/lightweight-editing-practice.ts';
import { PRACTICE_PROGRESS_KEYS } from '../src/utils/practice/index-progress.ts';
import { lessonActions } from './browser-lesson-helpers.mjs';

// AX properties are browser observations. They cannot predict the exact words
// a screen reader will speak. Never use a real profile for the storage checks.
export async function checkPracticeOrder(driver, base = '') {
  const { call, evaluate, navigate, until, viewport, noOverflow } = driver;
  const { key } = lessonActions(driver);
  const submit = '[data-check-answer]',
    retry = '[data-retry-answer]',
    choice = '[data-prediction-choice]';
  const hint = '[data-hint-details] summary',
    answer = '[data-answer-details] summary',
    finish = '[data-complete-mission]';
  const observe = '[data-observation-step]',
    review = '[data-reflection-check]';
  const saved = JSON.stringify(PRACTICE_PROGRESS_KEYS);
  const clear = () =>
    evaluate(`${saved}.forEach(k=>localStorage.removeItem(k))`);
  const norm = s => s?.replace(/\s+/g, ' ').trim();
  async function press(code, expected, shift = false) {
    const n = { Tab: 9, Space: 32, ArrowRight: 39, ArrowDown: 40 }[code];
    for (const type of ['keyDown', 'keyUp'])
      await call('Input.dispatchKeyEvent', {
        type,
        modifiers: shift ? 8 : 0,
        code,
        key: code === 'Space' ? ' ' : code,
        windowsVirtualKeyCode: n,
        nativeVirtualKeyCode: n,
      });
    if (expected)
      assert.equal(
        await evaluate(
          `document.activeElement.matches(${JSON.stringify(expected)})`
        ),
        true,
        'Expected focus ' + expected + ' after ' + code
      );
  }
  // Resolve selectors afresh on each document. No synthetic visibility flag or
  // aria-label alone can prove that the control is in the accessibility tree.
  async function ax(selector) {
    const { root } = await call('DOM.getDocument', { depth: 0 });
    const { nodeId } = await call('DOM.querySelector', {
      nodeId: root.nodeId,
      selector,
    });
    assert.ok(nodeId, selector);
    const {
      nodes: [node],
    } = await call('Accessibility.getPartialAXTree', {
      nodeId,
      fetchRelatives: false,
    });
    assert.ok(
      node && !node.ignored,
      selector + ' is missing from the browser tree'
    );
    return {
      role: node.role.value,
      name: norm(node.name?.value),
      description: norm(node.description?.value),
      ...Object.fromEntries(
        (node.properties ?? []).map(p => [p.name, p.value.value])
      ),
    };
  }
  async function visible(selector, end = selector) {
    const status = await evaluate(`(() => {
      const first=document.querySelector('${selector}');
      const start=(first.closest('label')??first).getBoundingClientRect();
      const last=document.querySelector('${end}');
      const bottom=(last.closest('label')??last).getBoundingClientRect().bottom;
      const top=Math.max(0,document.querySelector('header nav').getBoundingClientRect().bottom);
      return {start:start.top,bottom,top,height:innerHeight,visible:start.top>=top && bottom<=innerHeight};
    })()`);
    assert.ok(
      status.visible,
      selector + ' → ' + end + ' ' + JSON.stringify(status)
    );
  }
  // Follow the actual links in both directions. Landing on the correct
  // heading is only half the check: the next Tab must resume the task.
  async function resumeStep(path, target, step) {
    const help = '[data-step-follow-up]';
    const box = '[data-observation-step="' + step + '"]';
    // Markdown can use a relative link. Check its resolved destination,
    // including the language and the deployment base, before following it.
    const back = 'main a[href$="#' + target + '"]';
    const href = await evaluate(`document.querySelector('${help}').href`);
    await key(help);
    await until(
      `location.href === ${JSON.stringify(href)} && document.readyState === 'complete' && document.querySelector('${back}')?.checkVisibility()`
    );
    assert.equal(
      await evaluate(
        `new URL(document.querySelector('${back}').href).href === new URL('${path}#${target}', location.origin).href`
      ),
      true,
      path + ' returned to the wrong exercise'
    );
    await key(back);
    await until(
      `location.pathname === '${path}' && location.hash === '#${target}' && document.readyState === 'complete' && document.activeElement.id === '${target}' && document.querySelector('${box}')?.checkVisibility() && document.fonts.status === 'loaded'`
    );
    const anchor = await ax('#' + target);
    assert.ok(anchor.role === 'heading' && anchor.name && anchor.focused, path);
    await visible('#' + target, box);
    await press('Tab', box);
    const next = await ax(box);
    assert.ok(next.focused && next.description, path + ' resume step');
    await press('Tab', help);
    await press('Tab', box, true);
  }
  // Make Chrome send a real storage event from a second same-origin
  // document without putting focus in another window. Test profile only.
  async function updateFromPeer(key, value) {
    await evaluate(`(async () => {
      const peer = document.createElement('iframe');
      peer.hidden = true;
      document.body.append(peer);
      const key = ${JSON.stringify(key)};
      const value = ${JSON.stringify(value)};
      try {
        if (localStorage.getItem(key) === value) throw new Error('Expected a change from peer');
        const delivered = new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error('No storage event for ' + key)), 3000);
          window.addEventListener('storage', function receive(event) {
            if (event.key !== key) return;
            window.removeEventListener('storage', receive);
            clearTimeout(timer);
            resolve();
          });
        });
        const store = peer.contentWindow.localStorage;
        if (value === null) store.removeItem(key);
        else store.setItem(key, value);
        await delivered;
      } finally {
        peer.remove();
      }
    })()`);
  }
  async function reverseThroughQuestions() {
    // Start with the first checklist control in the middle of the viewport.
    // Leave the scroll position entirely to Tab when crossing the four scenarios.
    const questions = '[data-recovery-check="restore"]';
    const first = questions + ' > summary';
    await evaluate(`(() => {
      const control = document.querySelector('${observe}');
      control.scrollIntoView({block:'center',behavior:'instant'});
      control.focus({preventScroll:true});
    })()`);
    const steps = await evaluate(
      `document.querySelector('${questions}').parentElement.querySelectorAll('details > summary').length`
    );
    assert.equal(steps, 4);
    for (let i = steps; i > 0; i--) {
      const selector =
        i === 1
          ? first
          : questions + ' ~ details:nth-child(' + i + ') > summary';
      await press('Tab', selector, true);
      await visible(selector);
    }
    await press('Tab', questions + ' + details > summary');
  }
  // Changing the browser's default text size exercises different layout paths
  // from narrowing the CSS viewport to approximate page zoom.
  async function largeText(dir, standard, width, height) {
    await call('Page.setFontSizes', { fontSizes: { standard } });
    await viewport(width, height);
    await navigate(dir);
    await until(`document.querySelector('[data-main-menu][data-menu-ready]') &&
      document.fonts.status === 'loaded' && parseFloat(getComputedStyle(document.documentElement).fontSize) === ${standard}`);
    await noOverflow(dir + ' directory at ' + standard);
    const home = await ax('header nav > a');
    assert.equal(home.name, 'Photography Field Guide');
    const trigger = '[data-main-menu] > summary';
    const language = '.language-picker summary';
    await key(trigger, 'Space');
    await key('[data-explore-menu] summary', 'Space');
    await until("document.querySelector('[data-explore-menu][open]')");
    // Reach the language button from the last Explore link. Centering it
    // with the test driver would mask a jump when Explore collapses.
    await evaluate(
      "document.querySelector('[data-explore-menu] a:last-child').focus()"
    );
    await press('Tab', language);
    const currentLanguage = await evaluate(
      `document.querySelector('.language-picker a[aria-current="page"]').textContent.trim()`
    );
    const label = await ax(language);
    assert.ok(label.name.startsWith(currentLanguage), label.name);
    await press('Space', language);
    await until(`(() => {
      const button=document.activeElement;
      if(!button.matches('.language-picker[open] summary') || document.querySelector('[data-explore-menu][open]')) return false;
      const box=button.getBoundingClientRect();
      const menu=button.closest('.menu-content').getBoundingClientRect();
      return box.top >= Math.max(0,menu.top) && box.bottom <= Math.min(innerHeight,menu.bottom)
        && button.contains(document.elementFromPoint(box.left+box.width/2,box.top+box.height/2));
    })()`);
    await noOverflow(dir + ' expanded menu');
    await press('Tab', '.language-picker a');
    await key('.language-picker a', 'Escape');
    // Move to theme using the real tab order, then simulate a preference
    // change from the other language and make sure no other focus is stolen.
    const themeKey = 'photography-field-guide:theme:v1';
    const storedTheme = await evaluate(`localStorage.getItem('${themeKey}')`);
    const themeButton = 'button[data-pfg-theme]:not([hidden])';
    await press('Tab', themeButton);
    const nextTheme = await evaluate(`document.activeElement.dataset.pfgTheme`);
    await updateFromPeer(themeKey, nextTheme);
    assert.equal(
      await evaluate('document.documentElement.dataset.theme'),
      nextTheme
    );
    assert.ok((await ax(themeButton)).focused);
    await press('Tab', language, true);
    await updateFromPeer(themeKey, storedTheme);
    assert.ok((await ax(language)).focused);
    await key(language, 'Escape');
    await clear();
    await navigate(dir + 'backup-and-export/');
    await until(
      "document.querySelector('[data-check-answer]')?.checkVisibility() && document.fonts.status==='loaded'"
    );
    await noOverflow(dir + ' backup at ' + standard);
    await evaluate(
      "document.querySelector('[data-prediction-heading]').focus()"
    );
    await press('Tab', choice);
    await visible(choice);
    await press('Tab', submit);
    await visible(submit);
    await press('Tab', hint);
    await visible(hint);
    await press('Tab', submit, true);
    await visible(submit);
    console.log(
      'OK keyboard menu and prediction at default font',
      standard,
      'px,',
      width,
      height,
      dir
    );
  }
  await call('Accessibility.enable', {});
  try {
    for (const locale of ['en', 'zh-cn']) {
      const dir = base + (locale === 'en' ? '' : '/zh-cn') + '/practice/';
      await viewport(320, 640);
      await navigate(dir);
      await until(
        "document.querySelector('[data-practice-index][data-initialized=true]')"
      );
      for (const item of practiceCatalog) {
        const card = '[data-practice-card="' + item.id + '"]';
        const open = await ax(card + ' [data-practice-open]');
        assert.equal(open.role, 'link');
        assert.ok(
          open.name.includes(item.copy[locale].title) && open.description,
          open.name
        );
        assert.ok(
          (await ax(card + ' a[href*="/learn/"]')).name.includes(
            item.copy[locale].lessonTitle
          )
        );
      }
      for (const mission of [...missions, lightweightEditingMission]) {
        const path = dir + mission.id + '/';
        const copy = mission.copy[locale];
        const prediction = copy.prediction;
        const wrong = prediction.choices.find(
          c => c.id !== prediction.correctChoiceId
        );
        const pick = choice + '[value="' + wrong.id + '"]';
        const correct = choice + '[value="' + prediction.correctChoiceId + '"]';
        await clear();
        await navigate(path);
        await until(
          "document.querySelector('[data-check-answer]')?.checkVisibility() && document.fonts.status==='loaded'"
        );
        // A skip link should focus the landmark, not just change the URL.
        await key('a[href="#main-content"]');
        const main = await ax('#main-content');
        assert.ok(main.role === 'main' && main.focused, path + ' skip link');
        await press('Tab', 'main article > a:first-child');
        const status = await ax('[data-quiz-status]');
        assert.equal(status.role, 'status');
        assert.equal(status.live, 'polite');
        assert.equal(status.atomic, true);
        assert.equal(
          (await ax('form fieldset')).name,
          norm(prediction.question)
        );
        assert.equal((await ax(answer)).description, undefined);
        assert.equal((await ax(finish)).pressed, undefined);
        for (const step of copy.steps ?? copy.observation.steps) {
          const box = await ax('[data-observation-step="' + step.id + '"]');
          assert.ok(
            box.role === 'checkbox' &&
              box.name.includes(step.check ?? step.title),
            path + ' ' + step.id
          );
          assert.ok(
            box.description.includes(step.detail),
            path + ' missing action ' + step.id
          );
          if (step.autoTip)
            assert.ok(
              box.description.includes(step.autoTip),
              path + ' skipped auto tip'
            );
        }
        if (mission.id === 'backup-and-export') {
          const workflow = await ax('[data-backup-export-model]');
          assert.equal(workflow.role, 'group');
          assert.ok(workflow.name);
          if (locale === 'en') await viewport(683, 384);
          await reverseThroughQuestions();
          await viewport(320, 640);
        }
        await key(submit, 'Space');
        const invalid = await ax('form fieldset');
        assert.ok(
          invalid.invalid === 'true' && invalid.description,
          path + ' empty submission'
        );
        await press('Tab', '[data-empty-return]');
        await press('Space', choice);
        assert.equal(
          await evaluate(`!!document.querySelector('${choice}:checked')`),
          false
        );
        await key(pick, 'Space');
        await press('Tab', submit);
        const pending = await ax(submit);
        assert.match(
          pending.description,
          locale === 'zh-cn' ? /检查后才/ : /Check this choice/
        );
        await press('Space', submit);
        assert.equal((await ax(submit)).description, undefined);
        const explanation = norm(wrong.explanation ?? wrong.feedback);
        assert.equal(
          norm(
            await evaluate(
              "document.querySelector('[data-quiz-feedback]').innerText"
            )
          ),
          explanation,
          path
        );
        const verdict = () =>
          evaluate("document.querySelector('[data-quiz-verdict]').innerText");
        assert.equal(
          await verdict(),
          locale === 'zh-cn' ? '再想一想' : 'Not quite'
        );
        await visible(submit, '[data-quiz-feedback]');
        await press('Tab', retry);
        assert.equal((await ax(retry)).description, explanation, path);
        await press('Tab', hint);
        for (const disclosure of [hint, answer]) {
          await press('Space', disclosure);
          await until(
            `document.activeElement.getAttribute('aria-describedby')`
          );
          assert.equal(
            (await ax(disclosure)).description,
            norm(disclosure === hint ? prediction.hint : prediction.explanation)
          );
          await press('Tab', '[data-back-to-choices]');
          await press('Space', pick + ':checked');
          await visible(pick);
          if (disclosure === hint) {
            await press('Tab', submit);
            await press('Tab', retry);
            await press('Tab', hint);
            await press('Space', hint);
            await until(
              `!document.activeElement.getAttribute('aria-describedby')`
            );
            await press('Tab', answer);
          }
        }
        await key(retry, 'Space');
        assert.ok(
          await evaluate(
            `document.activeElement===document.querySelector('${choice}') && !document.querySelector('${choice}:checked')`
          ),
          path + ' explicit retry'
        );
        await key(correct, 'Space');
        await press('Tab', submit);
        await press('Space', submit);
        assert.equal(
          await verdict(),
          locale === 'zh-cn' ? '答对了' : 'Correct'
        );
        await visible(submit, '[data-quiz-feedback]');
        await evaluate(`(() => {
          window.duplicates=0;
          new MutationObserver(records=>window.duplicates+=records.length).observe(
            document.querySelector('[data-quiz-status]'),{childList:true,characterData:true,subtree:true});
        })()`);
        if (mission.id === 'light-direction') {
          const slider = '[data-direction-control]';
          const checkPair = async expected => {
            const pair =
              await evaluate(`[...document.querySelectorAll('[data-direction-model]')].map(el=>({
              key: el.dataset.directionModel,
              opacity:getComputedStyle(el).opacity,
              current:el.getAttribute('aria-current')==='true',
              label:getComputedStyle(el.querySelector('[data-current-lamp]')).visibility==='visible',
              outline:getComputedStyle(el).outlineStyle
            }))`);
            assert.equal(pair.length, 2);
            for (const panel of pair) {
              assert.equal(panel.opacity, '1');
              assert.equal(panel.current, panel.key === expected);
              assert.equal(panel.label, panel.current);
              if (panel.current) assert.notEqual(panel.outline, 'none');
            }
          };
          await checkPair('front');
          const front = await ax(slider);
          await key(slider, 'ArrowRight');
          const side = await ax(slider);
          await checkPair('side');
          assert.notEqual(front.description, side.description);
          for (const sel of [
            '[data-direction-label]',
            '[data-direction-description]',
          ])
            assert.ok(
              side.description.includes(
                norm(
                  await evaluate(`document.querySelector('${sel}').innerText`)
                )
              )
            );
        }
        const editing = mission.id === lightweightEditingMission.id;
        if (editing) await viewport(683, 384);
        for (const sel of [observe, review]) {
          const items = await evaluate(
            `[...document.querySelectorAll('${sel}')].map(n=>n.getAttribute('${sel.slice(1, -1)}'))`
          );
          for (const id of items) {
            const target = sel.slice(0, -1) + '="' + id + '"]';
            if (editing) {
              const jump = await ax('[data-next-check]');
              assert.ok(jump.description);
              await key('[data-next-check]', 'Space');
              assert.equal(
                await evaluate(`document.activeElement.matches('${target}')`),
                true,
                target
              );
              const start =
                sel === observe
                  ? 'section:has(> label > ' + target + ') > h3'
                  : target;
              await visible(start, target);
              await press('Space', target + ':checked');
            } else await key(target, 'Space');
          }
        }
        assert.equal(
          await evaluate('window.duplicates'),
          0,
          path + ' old feedback rewritten'
        );
        await key(finish, 'Space');
        assert.equal((await ax(finish)).disabled, true);
        await visible(finish);
        const before = await evaluate(
          `${saved}.map(k=>localStorage.getItem(k))`
        );
        await press('Space', finish);
        assert.deepEqual(
          await evaluate(`${saved}.map(k=>localStorage.getItem(k))`),
          before,
          path + ' completion toggled'
        );
        await key(pick, 'Space');
        assert.ok(
          await evaluate(
            `document.querySelector('[data-quiz-feedback]').hidden && document.querySelector('[data-quiz-feedback]').dataset.correct==='false'`
          ),
          path + ' stale result'
        );
        await key(answer, 'Space');
        await key(hint, 'Space');
        await press('Tab', '[data-back-to-choices]');
        await press('Space', pick + ':checked');
        assert.equal(
          await evaluate(`${saved}.map(k=>localStorage.getItem(k)).join('')`),
          before.join(''),
          path + ' hint submitted a draft'
        );
        await evaluate('window.confirm=()=>true');
        await key('[data-reset-mission]', 'Space');
        const heading = await ax('[data-prediction-heading]');
        assert.ok(
          heading.focused && heading.description,
          path + ' missing reset context'
        );
        assert.ok(
          await evaluate(
            `!document.querySelector('[data-hint-details][open],[data-answer-details][open]') && !document.querySelector('${choice}:checked')`
          ),
          path + ' stale solution after reset'
        );
        assert.ok(
          await evaluate(`(async () => {
            const read = () => {
              const keys = ${saved};
              const state = JSON.parse(localStorage.getItem(keys[${editing ? 1 : 0}]));
              return !!(${editing ? 'state' : 'state?.missions?.[' + JSON.stringify(mission.id) + ']'})?.prediction?.revealed;
            };
            if (read()) return false;
            const trigger = document.querySelector('${answer}');
            trigger.click();
            await Promise.resolve();
            return trigger.parentElement.open && read();
          })()`),
          path + ' explanation not saved before the next task'
        );
        if (editing) {
          await key('[data-next-check]', 'Space');
          assert.ok((await ax('[data-prediction-heading]')).focused);
          await viewport(320, 640);
        }
        // The stored result can change in the other language while a
        // conditional control has focus. A disappeared control needs a
        // useful successor. An available control must retain its focus.
        const index = editing ? 1 : 0;
        const storeKey = PRACTICE_PROGRESS_KEYS[index];
        await key(answer, 'Space');
        await key(answer, 'Space');
        await press('Tab', '[data-answer-details] [data-back-to-choices]');
        await updateFromPeer(storeKey, null);
        assert.ok((await ax(answer)).focused);
        await visible(answer);
        await key(submit, 'Space');
        await press('Tab', '[data-empty-return]');
        if (!editing) {
          const unrelated = missions.find(m => m.id !== mission.id);
          const other = JSON.parse(before[index]);
          const state = other.missions[mission.id];
          other.missions = {
            [unrelated.id]: {
              ...state,
              version: unrelated.version,
              observationStepIds: [],
              reflectionCheckIds: [],
              prediction: { solved: false, revealed: true },
            },
          };
          await updateFromPeer(storeKey, JSON.stringify(other));
          assert.ok(
            (await ax('[data-empty-return]')).focused,
            path + ' another mission interrupted a local message'
          );
        }
        await updateFromPeer(storeKey, before[index]);
        assert.ok((await ax(correct)).focused);
        await visible(correct);
        await key(pick, 'Space');
        await updateFromPeer(storeKey, null);
        assert.ok(
          (await ax(pick)).focused && (await ax(pick)).checked === 'true'
        );
        await key(submit, 'Space');
        await press('Tab', retry);
        await updateFromPeer(storeKey, null);
        assert.ok((await ax(choice)).focused);
        await visible(choice);
        if (editing) {
          await evaluate("document.querySelector('[data-next-check]').focus()");
          await updateFromPeer(storeKey, before[index]);
          assert.ok((await ax(finish)).focused);
          await visible(finish);
          await updateFromPeer(storeKey, null);
          assert.ok((await ax('[data-next-check]')).focused);
          await visible('[data-next-check]');
        }
        await noOverflow(path);
        const returns = {
          'photo-review': ['review-sharpness', 'compare-purpose-and-technique'],
          'backup-and-export': ['backup-export-step', 'export-for-purpose'],
          'lightweight-editing': [
            'editing-export-step',
            'export-and-inspect-derivative',
          ],
        };
        if (returns[mission.id]) {
          if (locale === 'en') await viewport(683, 384);
          await resumeStep(path, ...returns[mission.id]);
          await viewport(320, 640);
        }
      }
      console.log(
        'OK ' +
          locale +
          ' mission links, focus order, AX names and descriptions, native disclosures, drafts, status updates, checklists, resets, peer updates and lesson returns at ' +
          (base || '/')
      );
    }
    // An empty fontSizes object preserves Chrome's last override. Restore
    // the actual browser default before the remaining mobile checks.
    const standard = await evaluate(
      'parseFloat(getComputedStyle(document.documentElement).fontSize)'
    );
    try {
      await largeText(base + '/practice/', 32, 390, 844);
      await largeText(base + '/zh-cn/practice/', 24, 683, 384);
    } finally {
      await call('Page.setFontSizes', { fontSizes: { standard } });
      assert.equal(
        await evaluate(
          'parseFloat(getComputedStyle(document.documentElement).fontSize)'
        ),
        standard
      );
    }
  } finally {
    await call('Accessibility.disable', {});
    await viewport(1366, 768);
  }
}
