import {
  exposureExample,
  markerPercent,
} from '@utils/photography/exposure-examples';
import { toolsCopy } from '@copy/tools';
import { compareExposureStops } from '@utils/photography/exposure-stops';
import {
  PHOTOGRAPHY_LIMITS as limits,
  parsePositiveInput,
} from '@utils/photography/validation';
import {
  applyRange,
  clearErrors,
  field,
  formatShutter,
  enableLogKeys,
  mountTool,
  numberFormatter,
  setText,
  showError,
  showErrorSummary,
  signed,
  syncRange,
} from './tool-dom';

const inputDefinitions = [
  { name: 'before.fNumber', range: limits.fNumber },
  { name: 'before.shutterSeconds', range: limits.shutterSeconds },
  { name: 'before.iso', range: limits.iso },
  { name: 'after.fNumber', range: limits.fNumber },
  { name: 'after.shutterSeconds', range: limits.shutterSeconds },
  { name: 'after.iso', range: limits.iso },
] as const;

type InputName = (typeof inputDefinitions)[number]['name'];

function initialize(root: HTMLElement): void {
  const locale = root.dataset.locale === 'zh-cn' ? 'zh-cn' : 'en';
  const copy = toolsCopy[locale];
  const t = copy.exposure;
  const form = root.querySelector<HTMLFormElement>('[data-tool-form]');
  const interactive = root.querySelector<HTMLElement>('[data-interactive]');
  const results = root.querySelector<HTMLElement>('[data-results]');
  const presets = root.querySelectorAll<HTMLButtonElement>(
    '[data-exposure-example]'
  );
  const prompt = root.querySelector<HTMLElement>('[data-exposure-prompt]');
  const reading = root.querySelector<HTMLElement>('[data-exposure-reading]');
  const quick = root.querySelector<HTMLElement>('[data-quick-results]');
  const jump = root.querySelector<HTMLAnchorElement>('[data-go-results]');
  if (
    !form ||
    !interactive ||
    !results ||
    !presets.length ||
    !prompt ||
    !reading ||
    !quick ||
    !jump
  )
    return;
  const showResults = (visible: boolean) => {
    results.hidden = !visible;
    quick.hidden = !visible;
    jump.hidden = !visible;
  };
  const isPageTool = root === document.querySelector('[data-exposure-tool]');
  // Carry only a named, public lesson between languages. Do not serialize free input.
  const shareExample = (id?: string) => {
    if (!isPageTool) return;
    const url = new URL(location.href);
    if (id) url.searchParams.set('example', id);
    else url.searchParams.delete('example');
    if (url.href !== location.href)
      history.replaceState(history.state, '', url);
    document
      .querySelectorAll<HTMLAnchorElement>('.language-picker a[hreflang]')
      .forEach(link => {
        const target = new URL(link.href);
        if (id) target.searchParams.set('example', id);
        else target.searchParams.delete('example');
        link.href = target.pathname + target.search + target.hash;
      });
  };
  const format = numberFormatter(locale, 3);
  const formatRatio = (value: number) =>
    value < 0.01 || value >= 10000
      ? value.toExponential(2)
      : format.format(value);

  const render = () => {
    clearErrors(root);
    const values = Object.fromEntries(
      inputDefinitions.map(definition => [definition.name, 0])
    ) as Record<InputName, number>;
    let valid = true;
    for (const definition of inputDefinitions) {
      const input = field(root, definition.name);
      const parsed = parsePositiveInput(
        input.value,
        definition.name,
        definition.range,
        input.dataset.fraction === 'true'
      );
      if (!parsed.ok) {
        showError(root, parsed, copy.common);
        valid = false;
      } else {
        values[definition.name] = parsed.value;
        syncRange(root, definition.name, parsed.value);
      }
    }
    if (!valid) {
      showResults(false);
      showErrorSummary(root, copy.common);
      return;
    }
    const comparison = compareExposureStops(
      {
        fNumber: values['before.fNumber'],
        shutterSeconds: values['before.shutterSeconds'],
        iso: values['before.iso'],
      },
      {
        fNumber: values['after.fNumber'],
        shutterSeconds: values['after.shutterSeconds'],
        iso: values['after.iso'],
      }
    );
    if (!comparison.ok) {
      showResults(false);
      showError(root, comparison, copy.common);
      showErrorSummary(root, copy.common);
      return;
    }
    const value = comparison.value;
    setText(root, 'sensor-stops', signed(value.sensorExposureStops));
    setText(root, 'sensor-ratio', `${formatRatio(value.sensorExposureRatio)}×`);
    setText(root, 'output-stops', signed(value.nominalOutputStops));
    setText(root, 'output-ratio', `${formatRatio(value.nominalOutputRatio)}×`);
    setText(root, 'aperture-stops', signed(value.apertureStops));
    setText(root, 'shutter-stops', signed(value.shutterStops));
    setText(root, 'iso-stops', signed(value.nominalIsoMappingStops));

    const sameLight = Math.abs(value.sensorExposureStops) < 1e-8;
    const sameOutput = Math.abs(value.nominalOutputStops) < 1e-8;
    reading.textContent = sameLight
      ? sameOutput
        ? t.bothEqual
        : t.lightEqual
      : sameOutput
        ? t.compareEqual
        : t.compareCustom;
    for (const [name, stops] of [
      ['sensor', value.sensorExposureStops],
      ['output', value.nominalOutputStops],
    ] as const) {
      const marker = root.querySelector<HTMLElement>(`[data-marker="${name}"]`);
      if (marker) marker.style.left = markerPercent(stops) + '%';
      for (const attr of ['data-quick-track', 'data-marker-label']) {
        const label = root.querySelector<HTMLElement>(`[${attr}="${name}"]`);
        if (label) label.textContent = signed(stops) + ' ' + t.stops;
      }
    }
    showResults(true);
  };

  const setExample = (id: string | null) => {
    const chosen = exposureExample(id);
    presets.forEach(button =>
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.exposureExample === chosen.id)
      )
    );
    prompt.textContent = t.examples[chosen.id].hint;
    for (const group of ['before', 'after'] as const) {
      const sample = chosen[group];
      field(root, group + '.fNumber').value = String(sample.fNumber);
      field(root, group + '.shutterSeconds').value = formatShutter(
        sample.shutterSeconds
      );
      field(root, group + '.iso').value = String(sample.iso);
    }
    shareExample(chosen.id === 'iso' ? undefined : chosen.id);
    render();
  };

  const onEdit = () => {
    const previous = root.querySelector(
      '[data-exposure-example][aria-pressed="true"]'
    );
    if (previous) {
      previous.setAttribute('aria-pressed', 'false');
      prompt.textContent = t.manual;
      shareExample();
    }
    render();
  };

  presets.forEach(button =>
    button.addEventListener('click', () =>
      setExample(button.dataset.exposureExample ?? null)
    )
  );
  form.addEventListener('submit', event => event.preventDefault());
  root
    .querySelectorAll<HTMLInputElement>('[data-field]')
    .forEach(input => input.addEventListener('input', onEdit));
  root
    .querySelectorAll<HTMLInputElement>('[data-range-for]')
    .forEach(slider => {
      enableLogKeys(slider);
      slider.addEventListener('input', () => {
        const name = slider.dataset.rangeFor;
        if (!name) return;
        applyRange(root, name);
        onEdit();
      });
    });
  root.querySelector('[data-reset]')?.addEventListener('click', () => {
    setExample(null);
  });
  setExample(
    isPageTool ? new URLSearchParams(location.search).get('example') : null
  );
  interactive.hidden = false;
  const fallback = root.querySelector<HTMLElement>('[data-exposure-fallback]');
  if (fallback) fallback.hidden = true;
}

export function initializeExposureStopsTools(): void {
  mountTool('[data-exposure-tool]', initialize);
}
