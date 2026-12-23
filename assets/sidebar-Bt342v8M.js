import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_sidebar(){return(init_sidebar=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The widths are those of the component itself (a container query), not of the viewport. A custom
 * property cannot be used in the condition, so the thresholds are fixed.
 */

.alef-sidebar {
  container: alef-sidebar / inline-size;
  display: block;
  inline-size: 100%;
  min-inline-size: 0;
}

/* Narrow: all below each other. */
.alef-sidebar__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--basis-space-row-2xl) var(--basis-space-column-3xl);
}

.alef-sidebar__grid > * {
  min-inline-size: 0;
}

.alef-sidebar__grid > :empty {
  display: none;
}

/* The button of a column. It exists only where that column does not stand beside the content. */
.alef-sidebar__toggle {
  display: none;
  align-items: center;
  justify-content: space-between;
  gap: var(--basis-space-column-md);
  box-sizing: border-box;
  inline-size: 100%;
  min-block-size: var(--basis-size-sm);
  padding-block: var(--basis-space-block-md);
  padding-inline: var(--basis-space-inline-xl);
  border: var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);
  border-radius: var(--basis-border-radius-md);
  background-color: var(--basis-color-default-bg-document);
  color: var(--basis-color-default-color-document);
  cursor: var(--basis-action-activate-cursor);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  font-weight: var(--basis-text-font-weight-bold);
  line-height: var(--basis-text-line-height-md);
  text-align: start;
}

/* An arrow drawn with borders stays visible in Windows High Contrast. */
.alef-sidebar__toggle::after {
  content: '';
  box-sizing: border-box;
  flex: none;
  inline-size: 0.5em;
  block-size: 0.5em;
  border-block-end: var(--basis-border-width-md) solid;
  border-inline-end: var(--basis-border-width-md) solid;
  transform: translateY(-25%) rotate(45deg);
}

.alef-sidebar__toggle[aria-expanded='true']::after {
  transform: translateY(25%) rotate(225deg);
}

.alef-sidebar__toggle:hover {
  background-color: var(--basis-color-default-bg-subtle);
}

.alef-sidebar__toggle:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

@container alef-sidebar (inline-size < 48rem) {
  .alef-sidebar__toggle:not(:has(+ :empty)) {
    display: flex;
  }

  .alef-sidebar__start--closed,
  .alef-sidebar__end--closed {
    display: none;
  }
}

/* The start stands beside the content, the end still above it. */
@container alef-sidebar (48rem <= inline-size < 68rem) {
  .alef-sidebar__grid:has(> .alef-sidebar__start:not(:empty))
    > .alef-sidebar__toggle--end:not(:has(+ :empty)) {
    display: flex;
  }

  .alef-sidebar__grid:has(> .alef-sidebar__start:not(:empty)) > .alef-sidebar__end--closed {
    display: none;
  }
}

/* Only a column beside the content sticks: above it, it would cover the text. */
@container alef-sidebar (inline-size >= 48rem) {
  .alef-sidebar--sticky > .alef-sidebar__grid > .alef-sidebar__start,
  .alef-sidebar--sticky
    > .alef-sidebar__grid:has(> .alef-sidebar__start:empty)
    > .alef-sidebar__end {
    position: sticky;
    inset-block-start: calc(var(--alef-sticky-offset) + var(--basis-space-block-xl));
    align-self: start;
    max-block-size: calc(100vh - var(--alef-sticky-offset) - 2 * var(--basis-space-block-xl));
    overflow: auto;
  }
}

@container alef-sidebar (inline-size >= 68rem) {
  .alef-sidebar--sticky > .alef-sidebar__grid > .alef-sidebar__end {
    position: sticky;
    inset-block-start: calc(var(--alef-sticky-offset) + var(--basis-space-block-xl));
    align-self: start;
    max-block-size: calc(100vh - var(--alef-sticky-offset) - 2 * var(--basis-space-block-xl));
    overflow: auto;
  }
}

/* Room for one column: the start stands beside the content, the end above it. */
@container alef-sidebar (inline-size >= 48rem) {
  .alef-sidebar__grid:has(> .alef-sidebar__start:not(:empty)) {
    grid-template-columns: var(--alef-column-md) minmax(0, 1fr);
    grid-template-rows: auto 1fr;
  }

  .alef-sidebar__grid > .alef-sidebar__start {
    grid-row: 1 / span 2;
  }

  /* Button, end and content below each other. */
  .alef-sidebar__grid:has(> .alef-sidebar__toggle--end + :not(.alef-sidebar__end--closed, :empty)) {
    grid-template-rows: auto auto 1fr;
  }

  .alef-sidebar__grid:has(> .alef-sidebar__toggle--end + :not(.alef-sidebar__end--closed, :empty))
    > .alef-sidebar__start {
    grid-row: 1 / span 3;
  }

  .alef-sidebar__grid:has(> .alef-sidebar__end:empty) {
    grid-template-rows: auto;
  }

  .alef-sidebar__grid:has(> .alef-sidebar__end:empty) > .alef-sidebar__start {
    grid-row: 1;
  }

  .alef-sidebar__grid:has(> .alef-sidebar__start:empty) {
    grid-template-columns: minmax(0, 1fr) var(--alef-column-md);
  }

  .alef-sidebar__grid:has(> .alef-sidebar__start:empty) > .alef-sidebar__end {
    grid-column: 2;
    grid-row: 1;
  }

  .alef-sidebar__grid:has(> .alef-sidebar__start:empty) > .alef-sidebar__main {
    grid-column: 1;
    grid-row: 1;
  }
}

/* Room for both columns. */
@container alef-sidebar (inline-size >= 68rem) {
  .alef-sidebar__grid:has(> .alef-sidebar__start:not(:empty)):has(
      > .alef-sidebar__end:not(:empty)
    ) {
    grid-template-columns: var(--alef-column-md) minmax(0, 1fr) var(--alef-column-md);
    grid-template-rows: auto;
  }

  .alef-sidebar__grid:has(> .alef-sidebar__end:not(:empty)) > .alef-sidebar__start {
    grid-row: 1;
  }

  .alef-sidebar__grid:has(> .alef-sidebar__start:not(:empty)) > .alef-sidebar__main {
    grid-column: 2;
    grid-row: 1;
  }

  .alef-sidebar__grid:has(> .alef-sidebar__start:not(:empty)) > .alef-sidebar__end {
    grid-column: 3;
    grid-row: 1;
  }
}

/* A page header that comes and goes moves this along. */
@media (prefers-reduced-motion: no-preference) {
  .alef-sidebar--sticky > .alef-sidebar__grid > .alef-sidebar__start,
  .alef-sidebar--sticky > .alef-sidebar__grid > .alef-sidebar__end {
    transition: inset-block-start 0.2s ease;
  }
}
`})))()}export{t as n,init_sidebar as t};