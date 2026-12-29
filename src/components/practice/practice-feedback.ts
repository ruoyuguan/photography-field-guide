// Replacing even identical text in a live region can queue another announcement.
export function setMessage(node: Element | null, text: string): void {
  if (node && node.textContent !== text) node.textContent = text;
}

// Move only the distance needed to show the action and its context. In a
// short viewport keep the focused control visible even if its context cannot fit.
function keepInView(start: HTMLElement, end: HTMLElement, focus = start): void {
  const header =
    document.querySelector('header nav')?.getBoundingClientRect().bottom ?? 0;
  const top = Math.max(0, header) + 10;
  const bottom = window.innerHeight - 10;
  let first = start.getBoundingClientRect().top;
  let last = end.getBoundingClientRect().bottom;
  if (last - first > bottom - top) {
    const target = focus.getBoundingClientRect();
    first = target.top;
    last = target.bottom;
    if (start === focus) last = first + (bottom - top);
  }
  const delta = first < top ? first - top : Math.max(0, last - bottom);
  if (delta) window.scrollBy({ top: delta, behavior: 'instant' });
}

export function returnToItem(control: HTMLElement): void {
  control.focus({ preventScroll: true });
  const label = control.closest('label') ?? control;
  const heading = control.matches('[data-observation-step]')
    ? control.closest('section')?.querySelector('h3')
    : null;
  keepInView(heading ?? label, label, label);
}

// Another page can hide the current action or disable the editing task's
// finish button. Do not move focus for a still-usable control or from outside
// the mission. In particular, leave a reader's unsubmitted choice alone.
export function syncMission(root: HTMLElement, refresh: () => void): void {
  const previous = document.activeElement;
  refresh();
  if (!(previous instanceof HTMLElement) || !root.contains(previous)) return;

  // Chrome can still report a rectangle for content inside a closing
  // disclosure. Use the same native states that actually remove each action.
  let target: HTMLElement | null = null;
  if (
    previous.matches('[data-answer-details]:not([open]) [data-back-to-choices]')
  ) {
    target = root.querySelector('[data-answer-details] summary');
  } else if (previous.matches('[data-complete-mission]:disabled')) {
    target = root.querySelector('[data-next-check]');
  } else if (previous.matches('[data-next-check][hidden]')) {
    target = root.querySelector('[data-complete-mission]');
  } else if (
    previous.matches('[data-retry-answer][hidden], [data-empty-return][hidden]')
  ) {
    target =
      root.querySelector('[data-prediction-choice]:checked') ??
      root.querySelector('[data-prediction-choice]');
  }
  if (target) returnToItem(target);
}

export function showCompletion(root: HTMLElement): void {
  const button = root.querySelector<HTMLElement>('[data-complete-mission]')!;
  const finished = root.querySelector<HTMLElement>('[data-finish-result]');
  if (finished) keepInView(finished, button, button);
  else
    keepInView(
      button,
      root.querySelector<HTMLElement>('[data-completion-feedback]')!
    );
}

export function setupPredictionPanel(
  root: HTMLElement,
  form: HTMLFormElement,
  recordReveal: () => void
) {
  const verdict = form.querySelector<HTMLElement>('[data-quiz-verdict]')!;
  const result = form.querySelector<HTMLElement>('[data-quiz-panel]')!;
  const feedback = form.querySelector<HTMLElement>('[data-quiz-feedback]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-check-answer]')!;
  const draftNote = form.querySelector<HTMLElement>('[data-prediction-draft]')!;
  const retry = form.querySelector<HTMLButtonElement>('[data-retry-answer]')!;
  const group = form.querySelector('fieldset')!;
  const emptyReturn = form.querySelector<HTMLButtonElement>(
    '[data-empty-return]'
  )!;
  // Tab and arrow keys can bring the input into view but leave the rest of
  // its label off screen, especially with a large default font. Never move
  // keyboard focus or scroll in response to a pointer selecting a label.
  root.addEventListener('focusin', event => {
    if (
      !(event.target instanceof HTMLInputElement) ||
      !event.target.matches(':focus-visible')
    )
      return;
    const label = event.target.closest('label');
    if (label) keepInView(label, label);
  });

  const backToChoices = () => {
    const target =
      group.querySelector<HTMLInputElement>('input:checked') ??
      group.querySelector<HTMLInputElement>('input')!;
    returnToItem(target);
  };
  root
    .querySelectorAll('[data-back-to-choices]')
    .forEach(control => control.addEventListener('click', backToChoices));
  const reset = root.querySelector<HTMLElement>('[data-reset-result]')!;
  const hint = root.querySelector<HTMLDetailsElement>('[data-hint-details]')!;
  const answer = root.querySelector<HTMLDetailsElement>(
    '[data-answer-details]'
  )!;
  for (const detail of [hint, answer]) {
    const summary = detail.querySelector('summary')!;
    const text = detail.querySelector('p')!;
    // A native toggle event fires in a later task. Observe the committed open
    // state before a fast reload or language change, without overriding summary.
    const observer = new MutationObserver(() => {
      // Never expose a hidden solution as the description of a closed question.
      if (detail.open) {
        if (detail === answer) recordReveal();
        summary.setAttribute('aria-describedby', text.id);
        if (document.activeElement === summary) keepInView(summary, detail);
      } else summary.removeAttribute('aria-describedby');
    });
    observer.observe(detail, { attributes: true, attributeFilter: ['open'] });
  }

  return {
    render(
      text: string | null,
      choiceId: string | undefined,
      solved: boolean,
      draft: boolean
    ) {
      const message = text ?? '';
      const choice = draft ? '' : (choiceId ?? '');
      // Explain a new, unsubmitted choice on the next action. Do not add a
      // live announcement for each move through the radio group.
      const showingDraft = !draftNote.hidden;
      if (draft !== showingDraft) {
        draftNote.hidden = !draft;
        if (draft) submit.setAttribute('aria-describedby', draftNote.id);
        else submit.removeAttribute('aria-describedby');
      }
      retry.hidden = !choice || solved;
      emptyReturn.hidden = !message || !!choice;
      if (
        message === feedback.textContent &&
        choice === feedback.dataset.choiceId
      )
        return;
      result.hidden = !message;
      result.dataset.correct = String(!!choice && solved);
      verdict.hidden = !choice;
      setMessage(
        verdict,
        choice ? (solved ? verdict.dataset.right! : verdict.dataset.wrong!) : ''
      );
      feedback.hidden = !message;
      feedback.dataset.choiceId = choice;
      feedback.dataset.correct = result.dataset.correct;
      setMessage(feedback, message);
      if (message && !choice) {
        group.setAttribute('aria-describedby', feedback.id);
        group.setAttribute('aria-invalid', 'true');
      } else {
        group.removeAttribute('aria-describedby');
        group.removeAttribute('aria-invalid');
      }
    },
    showResult() {
      keepInView(
        submit,
        !emptyReturn.hidden ? emptyReturn : retry.hidden ? result : retry
      );
    },
    resetMessage(message: string | null) {
      reset.hidden = !message;
      setMessage(reset, message ?? '');
      if (message) hint.open = false;
    },
  };
}

export function renderCompletion(
  button: HTMLButtonElement,
  label: string,
  finished: boolean
): void {
  setMessage(button, label);
  // This is a one-way action. Keep the button focused when it succeeds.
  if (finished) button.setAttribute('aria-disabled', 'true');
  else button.removeAttribute('aria-disabled');
}
