import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_section(){return(init_section=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The heading or summary is a direct child, written by the app. It has no class.
 * The indent is small, so a few levels still fit on a narrow screen.
 */

.alef-section {
  display: block;
  box-sizing: border-box;
  min-inline-size: 0;
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
}

.alef-section__content > * {
  min-inline-size: 0;
}

.alef-section > :is(h1, h2, h3, h4, h5, h6),
.alef-section > summary > * {
  margin: 0;
}

.alef-section > summary {
  display: flex;
  align-items: center;
  column-gap: var(--basis-space-column-md);
  box-sizing: border-box;
  min-block-size: 1.5rem;
  cursor: var(--basis-action-activate-cursor);
  list-style: none;
  overflow-wrap: anywhere;
}

/* Safari keeps its own marker without this. */
.alef-section > summary::-webkit-details-marker {
  display: none;
}

.alef-section > summary > * {
  min-inline-size: 0;
}

/* An arrow drawn with borders stays visible in Windows High Contrast. Closed it points onwards. */
.alef-section > summary::before {
  content: '';
  box-sizing: border-box;
  flex: none;
  inline-size: 0.5em;
  block-size: 0.5em;
  margin-inline: 0.125em;
  border-block-end: var(--basis-border-width-md) solid;
  border-inline-end: var(--basis-border-width-md) solid;
  transform: rotate(-45deg);
}

.alef-section > summary:dir(rtl)::before {
  transform: rotate(45deg);
}

.alef-section[open] > summary::before {
  transform: rotate(45deg);
}

.alef-section[open] > summary:dir(rtl)::before {
  transform: rotate(-45deg);
}

.alef-section > summary:hover {
  background-color: var(--basis-color-default-bg-subtle);
}

.alef-section > summary:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

.alef-section > summary:focus-visible * {
  color: inherit;
}

.alef-section__content {
  display: flex;
  flex-direction: column;
  row-gap: var(--basis-space-row-md);
  box-sizing: border-box;
  min-inline-size: 0;
  padding-block-start: var(--basis-space-block-xs);
  padding-inline-start: var(--basis-space-inline-lg);
}

@media (prefers-reduced-motion: no-preference) {
  .alef-section > summary::before {
    transition: transform 0.15s ease;
  }
}
`})))()}export{t as n,init_section as t};