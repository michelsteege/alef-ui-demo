import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_tree(){return(init_tree=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * Every line is a direct child of the tree; the indent comes from the depth of the node. The indent
 * stops at a part of the width of the tree, so deep levels stay readable in a narrow tree.
 * The selected line has a filled background and a bar at its start, so it does not depend on color alone.
 */

.alef-tree {
  /* 24px: the smallest line and click target. */
  --alef-tree-line: calc(var(--basis-size-2xs) + var(--basis-size-3xs));

  box-sizing: border-box;
  display: block;
  min-inline-size: 0;
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-sm);
  line-height: var(--basis-text-line-height-sm);
}

.alef-tree__item {
  /* The component sets the depth on each line. */
  --alef-tree-depth: 0;

  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  column-gap: var(--basis-space-column-xs);
  min-block-size: var(--alef-tree-line);
  padding-inline: min(calc(var(--alef-tree-depth) * var(--basis-space-inline-lg)), 30%)
    var(--basis-space-inline-xs);
  border-inline-start: var(--basis-border-width-lg) solid transparent;
  cursor: var(--basis-action-activate-cursor);
  user-select: none;
}

.alef-tree__item:hover {
  background-color: var(--basis-color-default-bg-hover);
}

.alef-tree__item[aria-selected='true'] {
  border-inline-start-color: var(--basis-color-selected-border-default);
  background-color: var(--basis-color-selected-bg-default);

  /* The background is almost black in dark mode: a thin line keeps the selection stronger than hover. */
  box-shadow: inset 0 0 0 var(--basis-border-width-sm) var(--basis-color-selected-border-subtle);
}

.alef-tree__item:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);

  /* Inside the line, so the neighbour and the edge of a scrolling panel do not cover it. */
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

/* The place to click to open or close: a full line high and wide. */
.alef-tree__toggle {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  block-size: var(--alef-tree-line);
  inline-size: var(--alef-tree-line);
}

/* Points to the end of the line while closed. */
.alef-tree__chevron {
  display: inline-flex;
  transform: rotate(-90deg);
}

.alef-tree__item:dir(rtl) .alef-tree__chevron {
  transform: rotate(90deg);
}

.alef-tree__item[aria-expanded='true'] .alef-tree__chevron {
  transform: none;
}

.alef-tree__icon,
.alef-tree__marker {
  display: inline-flex;
  flex: none;
  align-items: center;
  min-block-size: var(--alef-tree-line);
}

.alef-tree__label,
.alef-tree__loading {
  box-sizing: border-box;
  min-inline-size: 0;
  padding-block: max(var(--basis-space-none), calc((var(--alef-tree-line) - 1lh) / 2));
  overflow-wrap: anywhere;
}

.alef-tree__label {
  flex: 1 1 0;
}

.alef-tree__loading {
  flex: 0 1 auto;
  font-style: italic;
}

@media (prefers-reduced-motion: no-preference) {
  .alef-tree__chevron {
    transition: transform 0.15s ease;
  }
}

/*
 * Windows High Contrast drops backgrounds: the system selection colors take their place. It also paints
 * a transparent border, so the bar of the other lines gets the color of the page.
 */
@media (forced-colors: active) {
  .alef-tree__item {
    border-inline-start-color: Canvas;
  }

  .alef-tree__item[aria-selected='true'] {
    forced-color-adjust: none;
    border-inline-start-color: SelectedItem;
    background-color: SelectedItem;
    color: SelectedItemText;
  }

  .alef-tree__item:focus-visible {
    outline-color: CanvasText;
  }

  .alef-tree__item[aria-selected='true']:focus-visible {
    outline-color: SelectedItemText;

    /* Further inward: at the edge the ring would merge with the page around the line. */
    outline-offset: calc(-2 * var(--basis-focus-outline-width));
  }
}
`})))()}export{t as n,init_tree as t};