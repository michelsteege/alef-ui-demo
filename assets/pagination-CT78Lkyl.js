import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_pagination(){return(init_pagination=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * Use the token name from the theme, for example var(--ams-pagination-color).
 */

.alef-pagination {
  /* The component sets the number of digits of the last page. */
  --alef-pagination-digits: 1;

  /* Containment takes the own width away, so the row asks for all the room there is. */
  container: alef-pagination / inline-size;
  display: block;
  inline-size: 100%;
  font-family: var(--ams-pagination-font-family);
  font-size: var(--ams-pagination-font-size);
  font-weight: var(--ams-pagination-font-weight);
  line-height: var(--ams-pagination-line-height);
}

/* \`align\` is also an old HTML attribute: without this the browser aligns the text as well. */
.alef-pagination[align] {
  text-align: inherit;
}

.alef-pagination--empty {
  display: none;
}

.alef-pagination__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ams-pagination-link-gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

.alef-pagination--align-center > nav > .alef-pagination__list {
  justify-content: center;
}

.alef-pagination--align-end > nav > .alef-pagination__list {
  justify-content: flex-end;
}

.alef-pagination__item {
  margin: 0;
}

.alef-pagination__link,
.alef-pagination__gap {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-block-size: var(--basis-pointer-target-min-block-size);

  /* In em, not ch: ch is wider in bold, so the current page would be wider than the others. */
  min-inline-size: max(
    var(--basis-pointer-target-min-inline-size),
    calc(var(--alef-pagination-digits) * 0.65em + 2 * var(--ams-pagination-link-padding-inline))
  );
  font-variant-numeric: tabular-nums;
}

.alef-pagination__link {
  column-gap: var(--basis-space-text-sm);
  padding-block: 0;
  padding-inline: var(--ams-pagination-link-padding-inline);
  border: 0;
  border-block-end: var(--basis-border-width-lg) solid transparent;
  background-color: transparent;
  color: var(--ams-pagination-link-color);
  font: inherit;
  font-variant-numeric: tabular-nums;
  text-decoration-line: var(--ams-pagination-link-text-decoration-line);
  text-decoration-thickness: var(--ams-pagination-link-text-decoration-thickness);
  text-underline-offset: var(--ams-pagination-link-text-underline-offset);
  cursor: var(--basis-action-activate-cursor);
}

.alef-pagination__link:hover {
  color: var(--ams-pagination-link-hover-color);
  text-decoration-line: var(--ams-pagination-link-hover-text-decoration-line);
}

/* Off: on the first page there is no previous one, on the last page no next one. */
.alef-pagination__link:is(:disabled, [aria-disabled]) {
  color: var(--basis-color-disabled-color-default);
  opacity: 0.6;
  text-decoration-line: none;
  cursor: not-allowed;
}

/* Bold and a line below: the current page does not depend on color. */
.alef-pagination__link[aria-current='page'] {
  border-block-end-color: var(--basis-color-selected-border-default);
  background-color: var(--basis-color-selected-bg-default);
  color: var(--basis-color-selected-color-default);
  font-weight: var(--ams-pagination-link-current-font-weight);
  text-decoration-line: none;
  cursor: default;
}

.alef-pagination__link:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--ams-pagination-link-outline-offset);
}

.alef-pagination__arrow {
  flex: none;
  block-size: 1em;
  inline-size: 1em;
  fill: none;
  stroke: currentcolor;
  stroke-width: 2;
}

.alef-pagination__arrow:dir(rtl) {
  transform: scaleX(-1);
}

/*
 * Too narrow for one row: previous and next share the first row, the numbers stand below. The numbers
 * lose their side padding, so seven numbers of three digits fit in 320 pixels. Longer ones wrap.
 */
@container alef-pagination (inline-size < 40rem) {
  .alef-pagination__list {
    column-gap: 0;
  }

  .alef-pagination__item:first-child,
  .alef-pagination__item:last-child {
    flex: 0 0 50%;
  }

  .alef-pagination__item:first-child {
    order: -2;
  }

  .alef-pagination__item:last-child {
    order: -1;
    text-align: end;
  }

  .alef-pagination__link--page,
  .alef-pagination__gap {
    min-inline-size: max(1.75rem, calc(var(--alef-pagination-digits) * 0.65em));
    padding-inline: 0;
  }

  .alef-pagination__item:not(:first-child, :last-child) {
    flex: 0 1 auto;
    min-inline-size: calc(100% / 7);
    text-align: center;
  }
}

/*
 * Windows High Contrast draws the transparent border too, so it gets the color of the page. Only
 * the current page keeps a visible line.
 */
@media (forced-colors: active) {
  .alef-pagination__link {
    border-block-end-color: Canvas;
  }

  .alef-pagination__link[aria-current='page'] {
    border-block-end-color: Highlight;
  }
}
`})))()}export{t as n,init_pagination as t};