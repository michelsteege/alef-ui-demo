import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_accordion(){return(init_accordion=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The summary is written by the app, so it is styled as a child of the block and has no class.
 * The arrow is drawn with two borders in the text color, so it stays visible in forced colors.
 * Accordions below each other overlap by one border width: there is one line between them,
 * also in a layout with a gap the box of each one stays complete.
 * Opening and closing is a height transition of the native ::details-content. A browser without
 * support for it, or for interpolate-size, opens and closes at once.
 */

.alef-accordion {
  box-sizing: border-box;
  display: block;
  min-inline-size: 0;
  border-block: var(--utrecht-accordion-section-border-width) solid
    var(--utrecht-accordion-section-border-color);
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
}

.alef-accordion + .alef-accordion {
  margin-block-start: calc(-1 * var(--utrecht-accordion-section-border-width));
}

/* On top of the neighbour, so both lines of the hovered accordion change color. */
.alef-accordion:has(> summary:hover) {
  position: relative;
  border-color: var(--utrecht-accordion-section-hover-border-color);
}

.alef-accordion > summary {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  column-gap: var(--utrecht-accordion-button-gap);
  min-block-size: var(--basis-pointer-target-min-block-size);
  padding-block: var(--utrecht-accordion-button-padding-block-start)
    var(--utrecht-accordion-button-padding-block-end);
  padding-inline: var(--utrecht-accordion-button-padding-inline-start)
    var(--utrecht-accordion-button-padding-inline-end);
  border-radius: var(--utrecht-accordion-button-border-radius);
  background-color: var(--utrecht-accordion-button-background-color);
  color: var(--utrecht-accordion-button-color);
  cursor: var(--basis-action-activate-cursor);
  list-style: none;
  overflow-wrap: anywhere;
}

/* Safari keeps its own marker without this. */
.alef-accordion > summary::-webkit-details-marker {
  display: none;
}

/* A heading in the summary keeps its own size, the spacing and the color are those of the summary. */
.alef-accordion > summary > * {
  min-inline-size: 0;
  margin: 0;
  color: inherit;
}

.alef-accordion > summary::before {
  content: '';
  box-sizing: border-box;
  flex: none;
  inline-size: calc(var(--utrecht-accordion-button-icon-size) / 2);
  block-size: calc(var(--utrecht-accordion-button-icon-size) / 2);
  margin-inline: calc(var(--utrecht-accordion-button-icon-size) / 4);
  border-block-end: var(--basis-border-width-md) solid;
  border-inline-end: var(--basis-border-width-md) solid;

  /* Points down: closed. */
  transform: rotate(45deg);
}

.alef-accordion[open] > summary::before {
  transform: rotate(225deg);
}

/* In right to left the inline borders swap sides. */
.alef-accordion > summary:dir(rtl)::before {
  transform: rotate(-45deg);
}

.alef-accordion[open] > summary:dir(rtl)::before {
  transform: rotate(-225deg);
}

.alef-accordion > summary:hover {
  background-color: var(--utrecht-accordion-button-hover-background-color);
  color: var(--utrecht-accordion-button-hover-color);
}

.alef-accordion > summary:active {
  background-color: var(--utrecht-accordion-button-active-background-color);
  color: var(--utrecht-accordion-button-active-color);
}

.alef-accordion > summary:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);

  /* Inside the summary, so the neighbour and the edge of the window do not cover it. */
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

.alef-accordion__panel {
  box-sizing: border-box;
  min-inline-size: 0;
  padding-block: var(--utrecht-accordion-panel-padding-block-start)
    var(--utrecht-accordion-panel-padding-block-end);
  padding-inline: var(--utrecht-accordion-panel-padding-inline-start)
    var(--utrecht-accordion-panel-padding-inline-end);
  overflow-wrap: anywhere;
}

@media (prefers-reduced-motion: no-preference) {
  .alef-accordion > summary::before {
    transition: transform 0.15s ease;
  }

  /* Lets the height run to \`auto\`. It inherits, so the panel sets it back. */
  .alef-accordion {
    interpolate-size: allow-keywords;
  }

  .alef-accordion__panel {
    interpolate-size: numeric-only;
  }

  /*
   * Clipped only while closed or closing: an open panel may show things outside its box, such as
   * a list of options. So the overflow changes at the end of opening and at the start of closing.
   */
  .alef-accordion::details-content {
    block-size: 0;
    overflow: clip;
    transition:
      block-size 0.15s ease-out,
      content-visibility 0.15s ease-out allow-discrete,
      overflow 0s allow-discrete;
  }

  /* No transition of content-visibility here: the content can get the focus right away. */
  .alef-accordion[open]::details-content {
    block-size: auto;
    overflow: visible;
    transition:
      block-size 0.15s ease-out,
      overflow 0s 0.15s allow-discrete;
  }
}
`})))()}export{init_accordion as n,t};