import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_table(){return(init_table=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * Only direct children are styled, so a nested table and the content of a cell are left alone.
 * The shadow tokens of the table container are not used.
 */

.alef-table {
  border-collapse: collapse;
  color: var(--utrecht-table-data-cell-color);
  font-family: var(--utrecht-table-data-cell-font-family);
  font-size: var(--utrecht-table-font-size);
  inline-size: 100%;
  line-height: var(--utrecht-table-cell-line-height);
}

.alef-table > caption {
  color: var(--utrecht-table-caption-color);
  font-family: var(--utrecht-table-caption-font-family);
  font-size: var(--utrecht-table-caption-font-size);
  font-weight: var(--utrecht-table-caption-font-weight);
  line-height: var(--utrecht-table-caption-line-height);
  margin-block-end: var(--utrecht-table-caption-margin-block-end);
  text-align: start;
}

.alef-table--compact > caption {
  font-size: var(--utrecht-table-font-size);
  line-height: var(--utrecht-table-cell-line-height);
  margin-block-end: var(--basis-space-block-sm);
}

.alef-table > thead {
  background-color: var(--utrecht-table-header-background-color);
}

.alef-table > tbody > tr {
  background-color: var(--utrecht-table-row-background-color);
}

.alef-table > tfoot {
  background-color: var(--utrecht-table-footer-background-color);
}

.alef-table > * > tr > th,
.alef-table > * > tr > td {
  border-block-end: var(--utrecht-table-row-border-block-end-width) solid
    var(--utrecht-table-row-border-block-end-color);
  padding-block: var(--utrecht-table-cell-padding-block-start)
    var(--utrecht-table-cell-padding-block-end);
  padding-inline: var(--utrecht-table-cell-padding-inline-start)
    var(--utrecht-table-cell-padding-inline-end);
  text-align: start;
  vertical-align: baseline;
}

.alef-table--compact > * > tr > th,
.alef-table--compact > * > tr > td {
  padding-block: var(--basis-space-block-2xs);
}

/* The heading of a group of rows, in a tbody of its own. */
.alef-table > tbody > tr > th[scope='rowgroup'] {
  background-color: var(--basis-color-default-bg-subtle);
}

/*
 * Content that breaks anywhere, like a badge, has no minimum width of its own. The table would squeeze
 * its column to a few letters. With break-word a column is at least as wide as the longest word.
 */
.alef-table > * > tr > th > *,
.alef-table > * > tr > td > * {
  hyphens: manual;
  overflow-wrap: break-word;
}

.alef-table > * > tr > td {
  color: var(--utrecht-table-data-cell-color);
  font-family: var(--utrecht-table-data-cell-font-family);
  font-size: var(--utrecht-table-data-cell-font-size);
  font-weight: var(--utrecht-table-data-cell-font-weight);
  line-height: var(--utrecht-table-data-cell-line-height);
}

.alef-table > * > tr > th {
  color: var(--utrecht-table-header-cell-color);
  font-family: var(--utrecht-table-header-cell-font-family);
  font-size: var(--utrecht-table-header-cell-font-size);
  font-weight: var(--utrecht-table-header-cell-font-weight);
  line-height: var(--utrecht-table-header-cell-line-height);
}

.alef-table > thead > tr:last-child > * {
  border-block-end-color: var(--utrecht-table-header-border-block-end-color);
  border-block-end-width: var(--utrecht-table-header-border-block-end-width);
}

.alef-table > tfoot > tr > th,
.alef-table > tfoot > tr > td {
  border-block-end-color: var(--utrecht-table-footer-border-block-end-color);
  border-block-end-width: var(--utrecht-table-footer-border-block-end-width);
  color: var(--utrecht-table-footer-cell-color);
  font-family: var(--utrecht-table-footer-cell-font-family);
  font-size: var(--utrecht-table-footer-cell-font-size);
  font-weight: var(--utrecht-table-footer-cell-font-weight);
  line-height: var(--utrecht-table-footer-cell-line-height);
}

.alef-table > * > tr > .alef-table__cell--end {
  font-variant-numeric: tabular-nums;
  text-align: end;
}

/* Collapsed borders stay behind when the header moves. There are only lines below cells, so this looks the same. */
.alef-table--sticky-header {
  border-collapse: separate;
  border-spacing: 0;
}

.alef-table--sticky-header > thead {
  position: sticky;
  z-index: 1;
  inset-block-start: var(--alef-sticky-offset);
  background-color: var(--basis-color-default-bg-document);
}

/* What gets the focus does not end up below the header. */
.alef-table--sticky-header > tbody :focus {
  scroll-margin-block-start: calc(var(--alef-sticky-offset) + 4rem);
}

/* A reading aid only, so the pointer stays the normal one. Direct children: a nested table is left alone. */
.alef-table--hoverable > tbody > tr:hover {
  background-color: var(--basis-color-default-bg-subtle);
}

@media (prefers-reduced-motion: no-preference) {
  .alef-table--hoverable > tbody > tr {
    transition: background-color 150ms ease-out;
  }
}

.alef-table > tbody > tr.alef-table__row--selected {
  background-color: var(--basis-color-selected-bg-subtle);
}

/*
 * A chosen row keeps its own background under the pointer: a darker one leaves too little contrast for
 * a link. The line under the row shows where the pointer is.
 */
.alef-table--hoverable > tbody > tr.alef-table__row--selected:hover > * {
  border-block-end-color: var(--basis-color-selected-border-default);
}

/*
 * The stripe tells the chosen state without colour alone. It lies over the padding of the first cell, so
 * choosing a row moves nothing. It is a border, so it stays visible under forced colors.
 */
.alef-table > tbody > tr.alef-table__row--selected > :first-child {
  position: relative;
}

.alef-table > tbody > tr.alef-table__row--selected > :first-child::before {
  border-inline-start: var(--basis-border-width-lg) solid var(--basis-color-selected-border-default);
  content: '';
  inset-block: 0;
  inset-inline-start: 0;
  position: absolute;
}

/* The button looks like the header text. The size of the arrow is the same in every state. */
.alef-table > * > tr > th > .alef-table__sort {
  align-items: baseline;
  appearance: none;
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  gap: var(--basis-space-inline-sm);
  letter-spacing: inherit;
  margin: 0;
  min-block-size: 1.5rem;
  min-inline-size: 1.5rem;
  padding: 0;
  text-align: inherit;
}

.alef-table > * > tr > th > .alef-table__sort:hover {
  text-decoration-line: underline;
}

.alef-table > * > tr > th > .alef-table__sort:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

/* A mask on a pseudo-element: it takes the text colour and screen readers do not see it. Both ways: not sorted. */
.alef-table > * > tr > th > .alef-table__sort::after {
  align-self: center;
  background-color: currentcolor;
  block-size: 1em;
  content: '';
  flex: none;
  inline-size: 1em;
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7 9.5l5-5 5 5M7 14.5l5 5 5-5' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
}

/* In a column aligned to the end the arrow is on the inner side, so header text and digits line up. */
.alef-table > * > tr > .alef-table__cell--end > .alef-table__sort::after {
  order: -1;
}

.alef-table > * > tr > th[aria-sort='ascending'] > .alef-table__sort::after {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 19.5v-15M6 10.5l6-6 6 6' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}

.alef-table > * > tr > th[aria-sort='descending'] > .alef-table__sort::after {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 4.5v15M6 13.5l6 6 6-6' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}

@media (forced-colors: active) {
  .alef-table > tbody > tr.alef-table__row--selected > :first-child::before {
    border-inline-start-color: SelectedItem;
  }

  /* Without this the background of the arrow becomes the colour of the page. */
  .alef-table > * > tr > th > .alef-table__sort::after {
    background-color: ButtonText;
    forced-color-adjust: none;
  }
}

.alef-table__container {
  display: block;
  max-inline-size: 100%;
  min-inline-size: 0;
  overflow-x: auto;
}

/* Only the outline: a focus background would colour the whole table and every link and badge in it. */
.alef-table__container:focus-visible {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

/*
 * A header can only stick to the page when no box in between scrolls. So a container around such a table
 * does not scroll while the table fits. When it is too wide, the container gets a height and the header
 * sticks inside it.
 */
.alef-table__container:has(> .alef-table__content > .alef-table--sticky-header) {
  overflow: visible;
}

.alef-table__container--scrollable:has(> .alef-table__content > .alef-table--sticky-header) {
  max-block-size: calc(100vh - var(--alef-sticky-offset));
  overflow: auto;
}

.alef-table__container--scrollable > .alef-table__content > .alef-table--sticky-header > thead {
  inset-block-start: 0;
}

.alef-table__content {
  inline-size: fit-content;
  min-inline-size: 100%;
}

/* Still the name of the table for a screen reader. */
.alef-table--hide-caption > caption {
  position: absolute;
  overflow: hidden;
  clip-path: inset(50%);
  inline-size: 1px;
  block-size: 1px;
  margin: 0;
  white-space: nowrap;
}

/*
 * Rows as blocks. The container counts, not the window. The header row keeps the parts that can be
 * used, like sorting and choosing all. Other headers are hidden: the cells name their column.
 */
.alef-table__container:has(> .alef-table__content > .alef-table--stack) {
  container: alef-table / inline-size;
}

@container alef-table (inline-size < 40rem) {
  .alef-table--stack,
  .alef-table--stack > caption,
  .alef-table--stack > thead,
  .alef-table--stack > tbody,
  .alef-table--stack > tfoot {
    display: block;
  }

  .alef-table--stack > thead {
    position: static;
  }

  .alef-table--stack > thead > tr {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--basis-space-row-md) var(--basis-space-column-xl);
    padding-block: var(--basis-space-block-md);
    border-block-end: var(--utrecht-table-header-border-block-end-width) solid
      var(--utrecht-table-header-border-block-end-color);
  }

  .alef-table--stack > thead > tr > th {
    padding: 0;
    border: 0;
  }

  .alef-table--stack > thead > tr > :not(:has(a, button, input, select)) {
    position: absolute;
    overflow: hidden;
    clip-path: inset(50%);
    inline-size: 1px;
    block-size: 1px;
    white-space: nowrap;
  }

  .alef-table--stack > tbody > tr,
  .alef-table--stack > tfoot > tr {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    padding-block: var(--basis-space-block-lg);
    border-block-end: var(--utrecht-table-row-border-block-end-width) solid
      var(--utrecht-table-row-border-block-end-color);
  }

  .alef-table--stack > tbody > tr > *,
  .alef-table--stack > tfoot > tr > * {
    grid-column: 2;
    min-inline-size: 0;
    padding-block: var(--basis-space-block-2xs);
    padding-inline: 0;
    border: 0;
    text-align: start;
  }

  .alef-table--stack > * > tr > .alef-table__cell--end {
    text-align: start;
  }

  /* A first cell without a label holds the checkbox: it stands beside the others. */
  .alef-table--stack > tbody > tr > td:first-child:not([data-label]) {
    grid-area: 1 / 1 / span 12;
    padding-inline: var(--basis-space-inline-lg);
  }

  .alef-table--stack > tbody > tr > th[scope='rowgroup'] {
    grid-column: 1 / -1;
  }

  .alef-table--stack > * > tr > [data-label]::before {
    content: attr(data-label);
    display: inline-block;
    min-inline-size: 7rem;
    padding-inline-end: var(--basis-space-inline-md);
    color: var(--basis-color-default-color-subtle);
  }

  /* The header already names the column, so the label is only for the eye. */
  @supports (content: 'x' / '') {
    .alef-table--stack > * > tr > [data-label]::before {
      content: attr(data-label) / '';
    }
  }
}

/* A page header that comes and goes moves this along. */
@media (prefers-reduced-motion: no-preference) {
  .alef-table--sticky-header > thead {
    transition: inset-block-start 0.2s ease;
  }
}
`})))()}export{t as n,init_table as t};