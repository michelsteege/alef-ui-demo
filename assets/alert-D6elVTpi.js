import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_alert(){return(init_alert=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The margin tokens of the theme are not used: the space around an alert is the job of the layout.
 */

.alef-alert {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  column-gap: var(--utrecht-alert-column-gap);
  box-sizing: border-box;
  background-color: var(--utrecht-alert-background-color);
  border-color: var(--utrecht-alert-border-color);
  border-radius: var(--utrecht-alert-border-radius);
  border-style: solid;
  border-width: var(--utrecht-alert-border-width);
  color: var(--utrecht-alert-color);
  padding-block: var(--utrecht-alert-padding-block-start) var(--utrecht-alert-padding-block-end);
  padding-inline: var(--utrecht-alert-padding-inline-start) var(--utrecht-alert-padding-inline-end);
}

.alef-alert__icon {
  block-size: var(--utrecht-alert-icon-size);
  color: var(--utrecht-alert-icon-color);
  inline-size: var(--utrecht-alert-icon-size);
  margin-block-start: var(--utrecht-alert-icon-inset-block-start);
}

.alef-alert__content {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  overflow-wrap: anywhere;
  row-gap: var(--utrecht-alert-content-row-gap);
}

/* Two classes: stronger than the margins of a heading or paragraph, so the row gap is the only space. */
.alef-alert > .alef-alert__content > * {
  margin-block: 0;
}

/*
 * A link on its own line is as wide as its text, so the focus ring is too. The maximum lets a long
 * word or address break inside a narrow alert.
 */
.alef-alert__content > a {
  align-self: flex-start;
  max-inline-size: 100%;
}

.alef-alert--informative {
  background-color: var(--utrecht-alert-info-background-color);
  border-color: var(--utrecht-alert-info-border-color);
  color: var(--utrecht-alert-info-color);
}

.alef-alert--informative > .alef-alert__icon {
  color: var(--utrecht-alert-icon-info-color);
}

.alef-alert--positive {
  background-color: var(--utrecht-alert-ok-background-color);
  border-color: var(--utrecht-alert-ok-border-color);
  color: var(--utrecht-alert-ok-color);
}

.alef-alert--positive > .alef-alert__icon {
  color: var(--utrecht-alert-icon-ok-color);
}

.alef-alert--warning {
  background-color: var(--utrecht-alert-warning-background-color);
  border-color: var(--utrecht-alert-warning-border-color);
  color: var(--utrecht-alert-warning-color);
}

/*
 * Not --utrecht-alert-icon-warning-color: that yellow reaches only 1.6:1 on the warning background,
 * below the 3:1 of WCAG 1.4.11. The document color of the warning role is the darker role token.
 */
.alef-alert--warning > .alef-alert__icon {
  color: var(--basis-color-warning-color-document);
}

.alef-alert--negative {
  background-color: var(--utrecht-alert-error-background-color);
  border-color: var(--utrecht-alert-error-border-color);
  color: var(--utrecht-alert-error-color);
}

.alef-alert--negative > .alef-alert__icon {
  color: var(--utrecht-alert-icon-error-color);
}

/* Windows High Contrast drops the background, so the border shows where the message begins and ends. */
@media (forced-colors: active) {
  .alef-alert {
    border-color: CanvasText;
    border-width: var(--basis-border-width-sm);
  }
}
`})))()}export{init_alert as n,t};