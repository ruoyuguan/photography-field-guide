function initialize(root: HTMLElement): void {
  const form = root.querySelector<HTMLFormElement>('[data-filter-form]');
  const query = root.querySelector<HTMLInputElement>('[data-filter-query]');
  if (!form || !query) return;
  const selects = [
    ...root.querySelectorAll<HTMLSelectElement>('[data-filter-key]'),
  ];
  const items = [...root.querySelectorAll<HTMLElement>('[data-filter-item]')];
  const results = root.querySelector<HTMLElement>('[data-filter-results]');
  const empty = root.querySelector<HTMLElement>('[data-filter-empty]');
  const extra = root.querySelector<HTMLElement>('[data-extra-count]');
  const apply = () => {
    if (extra) {
      const count = selects.filter(
        select => select.closest('[data-filter-more]') && select.value
      ).length;
      extra.textContent = count ? ` (${count})` : '';
    }
    const needle = query.value.trim().toLocaleLowerCase();
    let shown = 0;
    for (const item of items) {
      const matchesQuery =
        !needle ||
        (item.dataset.search ?? '').toLocaleLowerCase().includes(needle);
      const matchesFilters = selects.every(select => {
        const expected = select.value;
        return (
          !expected ||
          (item.dataset[select.dataset.filterKey ?? ''] ?? '')
            .split(' ')
            .includes(expected)
        );
      });
      item.hidden = !(matchesQuery && matchesFilters);
      if (!item.hidden) shown += 1;
    }
    if (results)
      results.textContent = (root.dataset.showing ?? '{shown} / {total}')
        .replace('{shown}', String(shown))
        .replace('{total}', String(items.length));
    if (empty) empty.hidden = shown !== 0;
  };
  form.addEventListener('input', apply);
  form.addEventListener('change', apply);
  // Apply after the browser restores the form values, even in a hidden tab.
  form.addEventListener('reset', () => window.setTimeout(apply, 0));
  apply();
  form.hidden = false;
  const help = root.querySelector<HTMLElement>('[data-static-help]');
  if (help) help.hidden = true;

  // Carry only known bilingual item IDs. Never send the reader's search text.
  const updateAlternates = (id: string) => {
    document
      .querySelectorAll<HTMLAnchorElement>('.language-picker a[hreflang]')
      .forEach(link => {
        const href = new URL(link.href);
        href.hash = id;
        link.setAttribute('href', href.pathname + href.search + href.hash);
      });
  };
  if (!items.some(item => item.id)) return;
  const revealAnchor = () => {
    const target = items.find(
      item => item.id && '#' + item.id === window.location.hash
    );
    updateAlternates(target?.id ?? '');
    if (!target) return;
    if (target.hidden) {
      form.reset();
      apply();
    }
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  window.addEventListener('hashchange', revealAnchor);
  document.addEventListener(
    'astro:before-swap',
    () => window.removeEventListener('hashchange', revealAnchor),
    { once: true }
  );
  // Activating the same fragment again does not trigger hashchange.
  root.addEventListener('click', event => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    )
      return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (link?.href === window.location.href) revealAnchor();
  });
  revealAnchor();
}

export function initializeDirectoryFilters(): void {
  const mount = () =>
    document.querySelectorAll<HTMLElement>('[data-directory]').forEach(root => {
      if (root.dataset.initialized === 'true') return;
      root.dataset.initialized = 'true';
      initialize(root);
    });
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
  document.addEventListener('astro:page-load', mount);
}
