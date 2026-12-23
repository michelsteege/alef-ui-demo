import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_tooltip(){return(init_tooltip=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The balloon uses the inverse colors: it stands out from the page in light and in dark.
 */

.alef-tooltip {
  /* Keep equal to \`gap\` in tooltip.ts. */
  --alef-tooltip-gap: 8px;

  position: fixed;

  /* Without popover support this keeps the balloon above the page. */
  z-index: 2147483647;
  inset: auto;
  margin: 0;
  overflow: visible;
  box-sizing: border-box;
  inline-size: max-content;
  max-inline-size: min(18rem, 100vw - 16px);
  padding-block: var(--basis-space-block-sm);
  padding-inline: var(--basis-space-inline-md);

  /* A transparent border becomes visible in Windows High Contrast. */
  border: var(--basis-border-width-sm) solid transparent;
  border-radius: var(--basis-border-radius-md);
  background-color: var(--basis-color-default-inverse-bg-default);
  color: var(--basis-color-default-inverse-color-default);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-sm);
  font-style: normal;
  font-weight: normal;
  letter-spacing: normal;
  line-height: var(--basis-text-line-height-md);
  overflow-wrap: anywhere;
  text-align: start;
  text-transform: none;
  white-space: normal;
}

/* An invisible bridge over the gap, so the pointer can reach the balloon at any speed. */
.alef-tooltip::before {
  content: '';
  position: absolute;
}

.alef-tooltip[data-side^='block']::before {
  inset-inline: 0;
  block-size: calc(var(--alef-tooltip-gap) + var(--basis-border-width-sm));
}

.alef-tooltip[data-side^='inline']::before {
  inset-block: 0;
  inline-size: calc(var(--alef-tooltip-gap) + var(--basis-border-width-sm));
}

.alef-tooltip[data-side='block-start']::before {
  inset-block-start: 100%;
}

.alef-tooltip[data-side='block-end']::before {
  inset-block-end: 100%;
}

.alef-tooltip[data-side='inline-start']::before {
  inset-inline-start: 100%;
}

.alef-tooltip[data-side='inline-end']::before {
  inset-inline-end: 100%;
}

@media (prefers-reduced-motion: no-preference) {
  .alef-tooltip {
    animation: alef-tooltip-fade 120ms ease-out;
  }
}

@keyframes alef-tooltip-fade {
  from {
    opacity: 0;
  }
}
`})))()}export{t as n,init_tooltip as t};