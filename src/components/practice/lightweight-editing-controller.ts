import { lightweightEditingPredictionFeedback } from '@data/lightweight-editing-practice';
import type { MarketingLocale } from '@utils/locale';
import {
  createLightweightEditingStore,
  isLightweightEditingReady,
  nextEditingCheck,
  LIGHTWEIGHT_EDITING_STORAGE_KEY,
  type LightweightEditingProgress,
} from '@utils/practice/lightweight-editing-progress';

export const lightweightEditingUi = {
  en: {
    notStarted: 'Not started',
    inProgress: 'In progress',
    completed: 'Review completed',
    saved: 'Previous review complete · new prediction pending',
    storagePersistent:
      'This browser saves your submitted choice, result, whether you opened the answer, checks and progress. Photos, filenames, dimensions, notes and metadata stay out of the exercise.',
    storageRecovered:
      'Invalid or outdated saved items were reset safely. Review the checklist before continuing; no photo information was read.',
    storageMemory:
      'Browser storage is unavailable. This task still works, but changes last only until this page is closed or reloaded.',
    chooseFirst: 'Choose one prediction before checking.',
    confirmReset:
      'Reset only this lightweight-editing practice? Other mission progress, preferences, photographs, and local files will not be changed.',
    resetDone:
      'This practice was reset. Other task progress and preferences were preserved.',
    resetMemory:
      'This page was reset, but browser storage is unavailable. An older saved copy may remain; no other task or preference was changed.',
    pending:
      'Check your prediction before finishing. This choice is still unsubmitted.',
    prediction:
      'Check your prediction first. Use the hint or answer if needed, then try again.',
    step: (n: number) => `Try step ${n} on your copy, then check it off.`,
    reflection: (n: number) =>
      `Review item ${n}. Tick it only if you checked it yourself.`,
    jump: 'Go to this item',
    ready:
      'You have checked all three steps and reviewed the results. You can finish now.',
    completion:
      'Review marked complete. Keep the source and backup so you can revisit every decision.',
  },
  'zh-cn': {
    notStarted: '未开始',
    inProgress: '进行中',
    completed: '复盘已完成',
    saved: '上次复盘已完成，新选择待检查',
    storagePersistent:
      '此浏览器记录你提交的选项、正误、是否展开过答案、勾选项和完成状态。练习不读取照片、文件名、尺寸、笔记或元数据。',
    storageRecovered:
      '无效或过期的保存项已安全重置。继续前请复核清单；本站没有读取任何照片信息。',
    storageMemory:
      '浏览器存储不可用。任务仍可使用，但更改只会保留到本页关闭或刷新。',
    chooseFirst: '请先选择一个预测，再检查答案。',
    confirmReset:
      '只重置这项轻量后期练习吗？其他任务进度、偏好设置、照片和本地文件都不会改变。',
    resetDone: '本练习已重置，其他任务进度与偏好设置均已保留。',
    resetMemory:
      '本页已重置，但浏览器存储不可用，旧的保存副本可能仍在；其他任务与偏好设置未改变。',
    pending: '请点“检查预测”。刚选的答案还没有提交。',
    prediction: '先检查预测。答错了可以看提示或解释，再选一次。',
    step: (n: number) => `在副本上试试第 ${n} 步，做完再勾选。`,
    reflection: (n: number) => `回看第 ${n} 项复盘，亲自核对过再勾选。`,
    jump: '回到这一项',
    ready: '三个步骤和三项复盘都已核对，可以完成练习了。',
    completion: '复盘已标记完成。保留原片和备份，以后仍可重审每个决定。',
  },
} as const;

function activate(progress: LightweightEditingProgress): void {
  if (progress.status !== 'completed' || !isLightweightEditingReady(progress))
    progress.status = 'in-progress';
}

function initialize(root: HTMLElement): void {
  const locale: MarketingLocale =
    root.dataset.locale === 'zh-cn' ? 'zh-cn' : 'en';
  const ui = lightweightEditingUi[locale];
  const store = createLightweightEditingStore();
  const form = root.querySelector<HTMLFormElement>('[data-prediction-form]');
  const answer = root.querySelector<HTMLDetailsElement>(
    '[data-answer-details]'
  );
  if (!form || !answer) return;

  let quizFeedback: string | null = null;
  let completionFeedback: string | null = null;
  let draftChoiceId = store.getState().prediction.choiceId;
  let hasDraftChoice = false;
  const jump = root.querySelector<HTMLButtonElement>('[data-next-check]');
  let pendingTarget: HTMLElement | null = null;
  jump?.addEventListener('click', () => {
    pendingTarget?.focus({ preventScroll: true });
    pendingTarget?.scrollIntoView({ block: 'center', behavior: 'instant' });
  });

  const render = () => {
    const progress = store.getState();
    const next = nextEditingCheck(progress, hasDraftChoice);
    const status = root.querySelector('[data-mission-status]');
    if (status)
      status.textContent =
        hasDraftChoice && progress.status === 'completed'
          ? ui.saved
          : progress.status === 'completed'
            ? ui.completed
            : progress.status === 'in-progress'
              ? ui.inProgress
              : ui.notStarted;

    const notice = root.querySelector<HTMLElement>('[data-storage-notice]');
    if (notice) {
      const kind = store.getNotice();
      notice.textContent =
        kind === 'memory'
          ? ui.storageMemory
          : kind === 'recovered'
            ? ui.storageRecovered
            : ui.storagePersistent;
      notice.dataset.storageState = kind;
    }

    root
      .querySelectorAll<HTMLInputElement>('[data-prediction-choice]')
      .forEach(input => {
        input.checked = input.value === draftChoiceId;
      });
    root
      .querySelectorAll<HTMLInputElement>('[data-observation-step]')
      .forEach(input => {
        input.checked = progress.observationStepIds.includes(
          input.dataset.observationStep ?? ''
        );
      });
    root
      .querySelectorAll<HTMLInputElement>('[data-reflection-check]')
      .forEach(input => {
        input.checked = progress.reflectionCheckIds.includes(
          input.dataset.reflectionCheck ?? ''
        );
      });

    const feedback = root.querySelector<HTMLElement>('[data-quiz-feedback]');
    const text =
      quizFeedback ??
      lightweightEditingPredictionFeedback(
        locale,
        progress.prediction.choiceId
      );
    if (feedback) {
      feedback.hidden = !text;
      feedback.textContent = text ?? '';
      feedback.dataset.choiceId = progress.prediction.choiceId ?? '';
      feedback.dataset.correct = String(progress.prediction.solved);
      feedback.className = progress.prediction.solved
        ? 'mt-3 rounded-lg bg-emerald-50 p-3 text-sm leading-6 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100'
        : 'mt-3 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100';
    }
    const retry = root.querySelector<HTMLButtonElement>('[data-retry-answer]');
    if (retry)
      retry.hidden =
        hasDraftChoice ||
        !(progress.prediction.choiceId && !progress.prediction.solved);

    const complete = root.querySelector<HTMLButtonElement>(
      '[data-complete-mission]'
    );
    if (complete) {
      complete.disabled = next !== null;
      complete.textContent =
        !hasDraftChoice && progress.status === 'completed'
          ? ui.completed
          : (complete.dataset.label ?? '');
      complete.setAttribute(
        'aria-pressed',
        String(!hasDraftChoice && progress.status === 'completed')
      );
    }
    const completion = root.querySelector<HTMLElement>(
      '[data-completion-feedback]'
    );
    let message: string =
      progress.status === 'completed' ? ui.completion : ui.ready;
    pendingTarget = null;
    if (next?.kind === 'prediction') {
      message = hasDraftChoice ? ui.pending : ui.prediction;
      pendingTarget = root.querySelector<HTMLElement>(
        hasDraftChoice ? '[data-check-answer]' : '[data-prediction-heading]'
      );
    } else if (next) {
      const step = next.kind === 'step';
      message = step ? ui.step(next.index + 1) : ui.reflection(next.index + 1);
      pendingTarget =
        root.querySelectorAll<HTMLInputElement>(
          step ? '[data-observation-step]' : '[data-reflection-check]'
        )[next.index] ?? null;
    }
    if (jump) jump.hidden = !pendingTarget || completionFeedback !== null;
    if (completion) completion.textContent = completionFeedback ?? message;
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    const selected = form.querySelector<HTMLInputElement>(
      '[data-prediction-choice]:checked'
    );
    if (!selected) {
      quizFeedback = ui.chooseFirst;
      render();
      return;
    }
    store.update(progress => {
      progress.prediction.choiceId = selected.value;
      activate(progress);
    });
    draftChoiceId = selected.value;
    completionFeedback = null;
    hasDraftChoice = false;
    quizFeedback = lightweightEditingPredictionFeedback(locale, selected.value);
    render();
  });
  root
    .querySelectorAll<HTMLInputElement>('[data-prediction-choice]')
    .forEach(input =>
      input.addEventListener('change', () => {
        draftChoiceId = input.value;
        hasDraftChoice = draftChoiceId !== store.getState().prediction.choiceId;
        quizFeedback = hasDraftChoice ? '' : null;
        completionFeedback = null;
        render();
      })
    );
  root.querySelector('[data-retry-answer]')?.addEventListener('click', () => {
    store.update(progress => {
      progress.prediction.choiceId = undefined;
      activate(progress);
    });
    draftChoiceId = undefined;
    completionFeedback = null;
    hasDraftChoice = false;
    quizFeedback = '';
    render();
    root.querySelector<HTMLInputElement>('[data-prediction-choice]')?.focus();
  });
  root.querySelector('[data-show-answer]')?.addEventListener('click', () => {
    store.update(progress => {
      progress.prediction.revealed = true;
      activate(progress);
    });
    completionFeedback = null;
    answer.open = true;
    render();
    answer.querySelector('summary')?.focus();
  });
  answer.open = store.getState().prediction.revealed;
  answer.addEventListener('toggle', () => {
    if (!answer.open || store.getState().prediction.revealed) return;
    completionFeedback = null;
    store.update(progress => {
      progress.prediction.revealed = true;
      activate(progress);
    });
    render();
  });

  root
    .querySelectorAll<HTMLInputElement>('[data-observation-step]')
    .forEach(input =>
      input.addEventListener('change', () => {
        const id = input.dataset.observationStep ?? '';
        const checked = input.checked;
        completionFeedback = null;
        store.update(progress => {
          progress.observationStepIds = checked
            ? [...new Set([...progress.observationStepIds, id])]
            : progress.observationStepIds.filter(stepId => stepId !== id);
          activate(progress);
        });
        render();
      })
    );
  root
    .querySelectorAll<HTMLInputElement>('[data-reflection-check]')
    .forEach(input =>
      input.addEventListener('change', () => {
        const id = input.dataset.reflectionCheck ?? '';
        const checked = input.checked;
        completionFeedback = null;
        store.update(progress => {
          progress.reflectionCheckIds = checked
            ? [...new Set([...progress.reflectionCheckIds, id])]
            : progress.reflectionCheckIds.filter(checkId => checkId !== id);
          activate(progress);
        });
        render();
      })
    );

  root
    .querySelector('[data-complete-mission]')
    ?.addEventListener('click', () => {
      if (!nextEditingCheck(store.getState(), hasDraftChoice)) {
        store.update(progress => {
          if (isLightweightEditingReady(progress))
            progress.status = 'completed';
        });
      }
      completionFeedback = null;
      render();
    });
  root.querySelector('[data-reset-mission]')?.addEventListener('click', () => {
    if (!window.confirm(ui.confirmReset)) return;
    store.reset();
    form.reset();
    draftChoiceId = undefined;
    hasDraftChoice = false;
    answer.open = false;
    quizFeedback = '';
    completionFeedback =
      store.getNotice() === 'memory' ? ui.resetMemory : ui.resetDone;
    render();
    root.querySelector<HTMLElement>('[data-prediction-heading]')?.focus();
  });

  window.addEventListener('storage', event => {
    if (event.key !== null && event.key !== LIGHTWEIGHT_EDITING_STORAGE_KEY)
      return;
    if (!root.isConnected) return;
    const progress = store.getState();
    if (!hasDraftChoice) draftChoiceId = progress.prediction.choiceId;
    if (!progress.prediction.revealed) answer.open = false;
    quizFeedback = hasDraftChoice ? '' : null;
    completionFeedback = null;
    render();
  });

  render();
  root
    .querySelectorAll<HTMLElement>('[data-editing-interactive]')
    .forEach(el => {
      el.hidden = false;
    });
  root
    .querySelectorAll<HTMLElement>('[data-static-help], [data-editing-static]')
    .forEach(el => {
      el.hidden = true;
    });
}

export function initializeLightweightEditingPractice(): void {
  const run = () =>
    document
      .querySelectorAll<HTMLElement>('[data-lightweight-editing-practice]')
      .forEach(root => {
        if (root.dataset.initialized === 'true') return;
        initialize(root);
        root.dataset.initialized = 'true';
      });
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
  document.addEventListener('astro:page-load', run);
}
