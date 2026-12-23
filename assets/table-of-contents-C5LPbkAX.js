import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_table_of_contents(){return(init_table_of_contents=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The marked link has a bar, so it is not told by colour alone. Every link has room for the bar, so
 * nothing moves when the mark does.
 */

.alef-table-of-contents {
  display: block;
  box-sizing: border-box;
  min-inline-size: 0;
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
}

/* In a flex box or grid the list must not be as tall as the content, or there is nothing to stick to. */
.alef-table-of-contents--sticky {
  position: sticky;
  inset-block-start: var(--alef-sticky-offset);
  align-self: start;
  max-block-size: calc(100vh - var(--alef-sticky-offset));
  overflow: auto;
}

.alef-table-of-contents__title {
  margin: 0;
  padding-block-end: var(--basis-space-block-sm);
  font-weight: var(--basis-text-font-weight-bold);
}

.alef-table-of-contents__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.alef-table-of-contents__list .alef-table-of-contents__list {
  padding-inline-start: var(--basis-space-inline-lg);
}

.alef-table-of-contents__link {
  display: block;
  box-sizing: border-box;
  min-block-size: 1.5rem;
  padding-block: var(--basis-space-block-xs);
  padding-inline: var(--basis-space-inline-md);
  border-inline-start: var(--basis-border-width-lg) solid transparent;
  color: var(--basis-color-default-color-document);
  overflow-wrap: anywhere;
  text-decoration-line: none;
}

.alef-table-of-contents__link:hover {
  background-color: var(--basis-color-default-bg-subtle);
  text-decoration-line: underline;
}

.alef-table-of-contents__link[aria-current] {
  border-inline-start-color: var(--basis-color-selected-border-default);
  background-color: var(--basis-color-selected-bg-subtle);
}

.alef-table-of-contents__link:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);

  /* Inside the link: the edge of a list that scrolls would cut it off. */
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

@media (forced-colors: active) {
  /* A transparent border becomes visible here. */
  .alef-table-of-contents__link {
    border-inline-start-color: Canvas;
  }

  .alef-table-of-contents__link[aria-current] {
    border-inline-start-color: Highlight;
  }
}

/* A page header that comes and goes moves this along. */
@media (prefers-reduced-motion: no-preference) {
  .alef-table-of-contents--sticky {
    transition: inset-block-start 0.2s ease;
  }
}
`})))()}export{t as n,init_table_of_contents as t};