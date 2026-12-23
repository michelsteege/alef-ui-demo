import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_popover(){return(init_popover=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The panel is in the top layer. The script sets left and top, the only physical properties here.
 */

.alef-popover {
  position: fixed;
  z-index: 100;
  inset: auto;
  display: none;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  overscroll-behavior: contain;
  inline-size: max-content;
  max-inline-size: min(28rem, calc(100vw - 16px));
  block-size: fit-content;
  max-block-size: min(24rem, calc(100vh - 16px));
  padding-block: var(--basis-space-block-lg);
  padding-inline: var(--basis-space-inline-lg);
  border: var(--basis-border-width-sm) solid var(--basis-color-default-border-default);
  border-radius: var(--basis-border-radius-md);
  background-color: var(--basis-color-default-bg-document);
  box-shadow: var(--basis-box-shadow-lg);
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  font-weight: var(--basis-text-font-weight-default);
  line-height: var(--basis-text-line-height-md);
  overflow-wrap: anywhere;
  text-align: start;
}

.alef-popover--open {
  display: block;
}

.alef-popover:focus-visible {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
}
`})))()}export{t as n,init_popover as t};