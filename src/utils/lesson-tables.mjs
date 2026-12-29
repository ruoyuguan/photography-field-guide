import bookmarks from '../data_files/lesson-bookmarks.json' with { type: 'json' };

// Restore published fragments and label narrow comparisons at build time.
// Astro passes the configured Markdown processor to MDX and Starlight.
export default function lessonTables() {
  return {
    name: 'photography:lesson-tables',
    hooks: {
      'astro:config:setup'({ config }) {
        const plugins = config.markdown.processor?.options?.hastPlugins;
        if (!Array.isArray(plugins))
          throw new Error('Lesson tables need a Sätteri Markdown processor.');
        plugins.push(({ fileURL }) => {
          const path = fileURL?.pathname.split('/src/content/docs/')[1];
          if (!path) return [];
          const targets = bookmarks[path.replace(/\.mdx?$/, '')];
          return targets
            ? [tableLabels, sectionBookmarks(targets)]
            : [tableLabels];
        });
      },
    },
  };
}

// A saved link must work before JS runs. Keep old IDs inside the current
// heading so neither the TOC nor the accessible heading text gets duplicated.
function sectionBookmarks(targets) {
  return {
    name: 'photography-section-bookmarks',
    element: {
      filter: ['h2', 'h3', 'h4', 'h5', 'h6'],
      visit(node, ctx) {
        const target = node.properties?.id;
        if (!target || !Object.hasOwn(targets, target)) return;
        for (const id of targets[target])
          ctx.prependChild(node, {
            type: 'element',
            tagName: 'span',
            properties: { id, 'data-section-alias': '', 'aria-hidden': 'true' },
            children: [],
          });
      },
    },
  };
}

function elements(node, tag) {
  return (
    node.children?.filter(n => n.type === 'element' && n.tagName === tag) ?? []
  );
}

// Plain Markdown tables have a single header row and no spanning cells.
// Leave more complex HTML tables alone. Preserve the header for assistive
// technology and provide its translated text beside the cell on small screens.
const tableLabels = {
  name: 'photography-table-labels',
  element: {
    filter: ['table'],
    visit(table, ctx) {
      const [thead] = elements(table, 'thead');
      const [tbody] = elements(table, 'tbody');
      if (!thead || !tbody) return;
      const rows = elements(tbody, 'tr');
      const heads = elements(thead, 'tr');
      if (heads.length !== 1 || !rows.length) return;
      const headers = elements(heads[0], 'th');
      const labels = headers.map(cell => ctx.textContent(cell).trim());
      const cells = rows.map(row => elements(row, 'td'));
      if (
        labels.length < 2 ||
        labels.some(label => !label) ||
        cells.some(row => row.length !== labels.length)
      )
        return;
      if (
        [...headers, ...cells.flat()].some(cell =>
          Object.keys(cell.properties ?? {}).some(key =>
            /^(row|col)span$/i.test(key)
          )
        )
      )
        return;
      // Some browsers omit native table roles when CSS switches to grid.
      ctx.setProperty(table, 'role', 'table');
      ctx.setProperty(table, 'data-lesson-table', '');
      for (const part of [thead, tbody])
        ctx.setProperty(part, 'role', 'rowgroup');
      for (const row of [...heads, ...rows])
        ctx.setProperty(row, 'role', 'row');
      for (const header of headers) {
        ctx.setProperty(header, 'role', 'columnheader');
        ctx.setProperty(header, 'scope', 'col');
      }
      for (const row of cells)
        row.forEach((cell, index) => {
          ctx.setProperty(cell, 'role', 'cell');
          ctx.prependChild(cell, {
            type: 'element',
            tagName: 'span',
            properties: {
              class: 'column-label',
              'aria-hidden': 'true',
              'data-pagefind-ignore': '',
            },
            children: [{ type: 'text', value: labels[index] }],
          });
        });
    },
  },
};
