import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_split_panel(){return(init_split_panel=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme. All selectors use the child
 * combinator: a split panel inside a pane does not take over the layout of the outer one.
 *
 * The handle takes its own lane of at least 24px with a thin line in the middle. It does not lie over
 * the panes, so it never covers a scrollbar or the start of a line of text.
 */

/*
 * The height comes from the container. The width never comes from the content: otherwise stacking
 * would change the width it is based on.
 */
.alef-split-panel {
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  inline-size: 100%;
  block-size: 100%;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: hidden;
  contain: inline-size;
  contain-intrinsic-inline-size: var(--alef-column-2xl);
}

/*
 * Vertical: the height does not come from the content either, or the measured room would follow the
 * size of the panes. Without a height of the container the panel gets a fixed one.
 */
.alef-split-panel--vertical {
  flex-direction: column;
  contain: size;
  contain-intrinsic-block-size: var(--alef-column-lg);
}

.alef-split-panel--stacked {
  flex-direction: column;
}

.alef-split-panel > .alef-split-panel__pane {
  flex: 1 1 0;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: auto;
}

/* The flex-basis comes from the component. */
.alef-split-panel > .alef-split-panel__pane--primary {
  flex-grow: 0;
}

.alef-split-panel--stacked > .alef-split-panel__pane {
  flex: 1 1 auto;
}

.alef-split-panel > .alef-split-panel__pane--hidden {
  display: none;
}

.alef-split-panel > .alef-split-panel__pane:focus-visible {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

.alef-split-panel > .alef-split-panel__handle {
  position: relative;
  flex: none;
  inline-size: max(1.5rem, 24px);
  cursor: col-resize;
  touch-action: none;
  user-select: none;
}

.alef-split-panel--vertical > .alef-split-panel__handle {
  inline-size: auto;
  block-size: max(1.5rem, 24px);
  cursor: row-resize;
}

.alef-split-panel--stacked > .alef-split-panel__handle {
  display: none;
}

/* The line and the grip are borders, so Windows High Contrast keeps them. */
.alef-split-panel > .alef-split-panel__handle::before,
.alef-split-panel > .alef-split-panel__handle::after {
  position: absolute;
  inset: 0;
  margin: auto;
  content: '';
}

.alef-split-panel > .alef-split-panel__handle::before {
  inline-size: 0;
  border-inline-start: var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);
}

.alef-split-panel > .alef-split-panel__handle::after {
  inline-size: 0;
  block-size: 2rem;
  border-inline-start: 0.25rem solid var(--basis-color-default-color-subtle);
  border-radius: var(--basis-border-radius-sm);
}

.alef-split-panel--vertical > .alef-split-panel__handle::before {
  inline-size: auto;
  block-size: 0;
  border-inline-start: 0;
  border-block-start: var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);
}

.alef-split-panel--vertical > .alef-split-panel__handle::after {
  inline-size: 2rem;
  block-size: 0;
  border-inline-start: 0;
  border-block-start: 0.25rem solid var(--basis-color-default-color-subtle);
}

.alef-split-panel--horizontal > .alef-split-panel__handle:hover::before,
.alef-split-panel--horizontal.alef-split-panel--dragging > .alef-split-panel__handle::before {
  border-inline-start-width: var(--basis-border-width-lg);
}

.alef-split-panel--vertical > .alef-split-panel__handle:hover::before,
.alef-split-panel--vertical.alef-split-panel--dragging > .alef-split-panel__handle::before {
  border-block-start-width: var(--basis-border-width-lg);
}

.alef-split-panel > .alef-split-panel__handle:hover::before,
.alef-split-panel > .alef-split-panel__handle:hover::after,
.alef-split-panel.alef-split-panel--dragging > .alef-split-panel__handle::before,
.alef-split-panel.alef-split-panel--dragging > .alef-split-panel__handle::after {
  border-color: var(--basis-color-selected-border-default);
}

.alef-split-panel > .alef-split-panel__handle:focus-visible {
  background-color: var(--basis-focus-background-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

.alef-split-panel > .alef-split-panel__handle:focus-visible::before,
.alef-split-panel > .alef-split-panel__handle:focus-visible::after {
  border-color: var(--basis-focus-color);
}

/* While dragging the text of the panes is not selected and the cursor stays the same everywhere. */
.alef-split-panel--dragging {
  cursor: col-resize;
  user-select: none;
}

.alef-split-panel--vertical.alef-split-panel--dragging {
  cursor: row-resize;
}

@media (forced-colors: active) {
  .alef-split-panel > .alef-split-panel__handle::before,
  .alef-split-panel > .alef-split-panel__handle::after {
    border-color: CanvasText;
  }

  .alef-split-panel > .alef-split-panel__handle:hover::before,
  .alef-split-panel > .alef-split-panel__handle:hover::after,
  .alef-split-panel.alef-split-panel--dragging > .alef-split-panel__handle::before,
  .alef-split-panel.alef-split-panel--dragging > .alef-split-panel__handle::after,
  .alef-split-panel > .alef-split-panel__handle:focus-visible::before,
  .alef-split-panel > .alef-split-panel__handle:focus-visible::after {
    border-color: Highlight;
  }
}
`})))()}export{t as n,init_split_panel as t};