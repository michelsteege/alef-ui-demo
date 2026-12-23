import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_tabs(){return(init_tabs=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * Every rule goes through child combinators, so tabs inside tabs do not style each other.
 * The list wraps: tabs that do not fit continue on the next line.
 * The selected tab has a thick line, a fill and a bold text, so it does not depend on color alone.
 * The line is a ::before on top of the transparent bottom border, so the script can slide it.
 */

.alef-tabs {
  box-sizing: border-box;
  display: block;
  min-inline-size: 0;
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
}

.alef-tabs > .alef-tabs__list {
  /* The z-index of the selected tab counts only within the list. */
  isolation: isolate;
  display: flex;
  flex-wrap: wrap;
  border-block-end: var(--basis-border-width-sm) solid var(--basis-color-default-border-default);
}

.alef-tabs > .alef-tabs__list > .alef-tabs__tab {
  position: relative;

  /* Keeps the line below the focus ring, see ::before. */
  isolation: isolate;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: var(--basis-space-column-md);
  min-inline-size: var(--basis-pointer-target-min-inline-size);
  max-inline-size: 100%;
  min-block-size: var(--basis-pointer-target-min-block-size);
  margin: 0;
  padding-block: var(--basis-space-block-xs);
  padding-inline: var(--basis-space-inline-md);
  border: 0;

  /* Always there, so the text does not move when a tab is selected. */
  border-block-end: var(--basis-border-width-lg) solid transparent;
  background-color: transparent;
  color: inherit;
  cursor: var(--basis-action-activate-cursor);
  font: inherit;
  overflow-wrap: anywhere;
}

.alef-tabs > .alef-tabs__list > .alef-tabs__tab:disabled {
  color: var(--basis-color-disabled-color-default);
  cursor: not-allowed;
}

.alef-tabs > .alef-tabs__list > .alef-tabs__tab:hover:enabled {
  background-color: var(--basis-color-default-bg-hover);
  color: var(--basis-color-default-color-hover);
}

.alef-tabs > .alef-tabs__list > .alef-tabs__tab:active:enabled {
  background-color: var(--basis-color-default-bg-active);
  color: var(--basis-color-default-color-active);
}

.alef-tabs > .alef-tabs__list > .alef-tabs__tab[aria-selected='true']:enabled {
  /* Above the other tabs: its line slides over them. */
  z-index: 1;
  background-color: var(--basis-color-selected-bg-default);
  color: var(--basis-color-selected-color-default);
  font-weight: var(--basis-text-font-weight-bold);
}

.alef-tabs > .alef-tabs__list > .alef-tabs__tab[aria-selected='true']:enabled::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset-inline: 0;

  /* Over the bottom border of the tab. A border, not a fill: forced colors keep it. */
  inset-block-end: calc(-1 * var(--basis-border-width-lg));
  border-block-end: var(--basis-border-width-lg) solid var(--basis-color-selected-border-default);

  /* The keyframes of the slide are measured from the left edge. */
  transform-origin: left;
}

.alef-tabs > .alef-tabs__list > .alef-tabs__tab:focus-visible:enabled {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);

  /* Inside the tab, so the next line of tabs does not cover it. */
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

/*
 * The box of the text always has the width of the bold text: an invisible bold copy below it.
 * So selecting a tab moves nothing. A hidden pseudo element is not part of the accessible name.
 */
.alef-tabs > .alef-tabs__list > .alef-tabs__tab > .alef-tabs__text {
  display: inline-grid;
  justify-items: center;
  min-inline-size: 0;
}

.alef-tabs > .alef-tabs__list > .alef-tabs__tab > .alef-tabs__text::after {
  content: attr(data-alef-text);
  block-size: 0;
  overflow: hidden;
  font-weight: var(--basis-text-font-weight-bold);
  visibility: hidden;
}

.alef-tabs > .alef-tabs__panel {
  box-sizing: border-box;
  min-inline-size: 0;
  padding-block: var(--basis-space-block-md);
  padding-inline: var(--basis-space-inline-sm);
  overflow-wrap: anywhere;
}

.alef-tabs > .alef-tabs__panel:focus-visible {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

/* Only while the panel slides in: it must not give the page a scrollbar for a moment. */
.alef-tabs--moving {
  overflow-x: clip;
}

/* Forced colors paint a transparent border too. Then only the selected tab may show its line. */
@media (forced-colors: active) {
  .alef-tabs > .alef-tabs__list > .alef-tabs__tab {
    border-block-end-color: Canvas;
  }

  .alef-tabs > .alef-tabs__list > .alef-tabs__tab[aria-selected='true']:enabled::before {
    border-block-end-color: Highlight;
  }

  .alef-tabs > .alef-tabs__list > .alef-tabs__tab:disabled {
    color: GrayText;
  }
}
`})))()}export{t as n,init_tabs as t};