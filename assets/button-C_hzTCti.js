import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_button(){return(init_button=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * Use the token name from the theme, for example var(--nl-button-font-family).
 */

.alef-button {
  box-sizing: border-box;
  border-style: solid;
  font-family: var(--nl-button-font-family);
  padding-block: var(--nl-button-padding-block-start) var(--nl-button-padding-block-end);
  padding-inline: var(--nl-button-padding-inline-start) var(--nl-button-padding-inline-end);
  border-radius: var(--nl-button-border-radius);
  min-block-size: var(--nl-button-min-block-size);
  min-inline-size: var(--nl-button-min-inline-size);
  cursor: var(--basis-action-activate-cursor);
}

/*
 * Flex only for a button with an icon. A button with only text and inline elements stays as it was:
 * in a flex box the space between "Bekijk" and <strong> disappears and becomes the column gap.
 */
.alef-button:has(> alef-icon, > alef-loading-indicator, > svg, > img),
.alef-button--icon-only {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  column-gap: var(--nl-button-column-gap);

  /* An icon has no text baseline. Without this, the button sits lower than a text button next to it. */
  vertical-align: top;
}

/* With an icon the rule above wins and the button stays a flex box: the width is enough then. */
.alef-button--block {
  display: block;
  inline-size: 100%;
}

.alef-button--primary {
  background-color: var(--nl-button-primary-background-color);
  border-color: var(--nl-button-primary-border-color);
  border-width: var(--nl-button-primary-border-width);
  color: var(--nl-button-primary-color);
  font-size: var(--nl-button-primary-font-size);
  font-weight: var(--nl-button-primary-font-weight);
  line-height: var(--nl-button-primary-line-height);
}

/*
 * :is() keeps "--modifier:" out of Angular's CSS-variable pass.
 * A bare .alef-button--primary:hover is rewritten as a custom property.
 */
:is(.alef-button--primary):hover {
  background-color: var(--nl-button-primary-hover-background-color);
  border-color: var(--nl-button-primary-hover-border-color);
  color: var(--nl-button-primary-hover-color);
}

:is(.alef-button--primary):active {
  background-color: var(--nl-button-primary-active-background-color);
  border-color: var(--nl-button-primary-active-border-color);
  color: var(--nl-button-primary-active-color);
}

:is(.alef-button--primary):disabled {
  background-color: var(--nl-button-primary-disabled-background-color);
  border-color: var(--nl-button-primary-disabled-border-color);
  color: var(--nl-button-primary-disabled-color);
}

.alef-button--secondary {
  background-color: var(--nl-button-secondary-background-color);
  border-color: var(--nl-button-secondary-border-color);
  border-width: var(--nl-button-secondary-border-width);
  color: var(--nl-button-secondary-color);
  font-size: var(--nl-button-secondary-font-size);
  font-weight: var(--nl-button-secondary-font-weight);
  line-height: var(--nl-button-secondary-line-height);
}

:is(.alef-button--secondary):hover {
  background-color: var(--nl-button-secondary-hover-background-color);
  border-color: var(--nl-button-secondary-hover-border-color);
  color: var(--nl-button-secondary-hover-color);
}

:is(.alef-button--secondary):active {
  background-color: var(--nl-button-secondary-active-background-color);
  border-color: var(--nl-button-secondary-active-border-color);
  color: var(--nl-button-secondary-active-color);
}

:is(.alef-button--secondary):disabled {
  background-color: var(--nl-button-secondary-disabled-background-color);
  border-color: var(--nl-button-secondary-disabled-border-color);
  color: var(--nl-button-secondary-disabled-color);
}

.alef-button--subtle {
  background-color: var(--nl-button-subtle-background-color);
  border-color: var(--nl-button-subtle-border-color);
  border-width: var(--nl-button-subtle-border-width);
  color: var(--nl-button-subtle-color);
  font-size: var(--nl-button-subtle-font-size);
  font-weight: var(--nl-button-subtle-font-weight);
  line-height: var(--nl-button-subtle-line-height);
}

:is(.alef-button--subtle):hover {
  background-color: var(--nl-button-subtle-hover-background-color);
  border-color: var(--nl-button-subtle-hover-border-color);
  color: var(--nl-button-subtle-hover-color);
}

:is(.alef-button--subtle):active {
  background-color: var(--nl-button-subtle-active-background-color);
  border-color: var(--nl-button-subtle-active-border-color);
  color: var(--nl-button-subtle-active-color);
}

:is(.alef-button--subtle):disabled {
  background-color: var(--nl-button-subtle-disabled-background-color);
  border-color: var(--nl-button-subtle-disabled-border-color);
  color: var(--nl-button-subtle-disabled-color);
}

/* A toggle button that is on: the app sets aria-pressed="true". */
:is(.alef-button--primary)[aria-pressed='true'] {
  background-color: var(--nl-button-primary-pressed-background-color);
  border-color: var(--nl-button-primary-pressed-border-color);
  color: var(--nl-button-primary-pressed-color);
}

:is(.alef-button--secondary)[aria-pressed='true'] {
  background-color: var(--nl-button-secondary-pressed-background-color);
  border-color: var(--nl-button-secondary-pressed-border-color);
  color: var(--nl-button-secondary-pressed-color);
}

:is(.alef-button--subtle)[aria-pressed='true'] {
  background-color: var(--nl-button-subtle-pressed-background-color);
  border-color: var(--nl-button-subtle-pressed-border-color);
  color: var(--nl-button-subtle-pressed-color);
}

:is(.alef-button--primary)[aria-pressed='true']:hover {
  background-color: var(--nl-button-primary-pressed-hover-background-color);
  border-color: var(--nl-button-primary-pressed-hover-border-color);
  color: var(--nl-button-primary-pressed-hover-color);
}

:is(.alef-button--primary)[aria-pressed='true']:active {
  background-color: var(--nl-button-primary-pressed-active-background-color);
  border-color: var(--nl-button-primary-pressed-active-border-color);
  color: var(--nl-button-primary-pressed-active-color);
}

:is(.alef-button--primary)[aria-pressed='true']:disabled {
  background-color: var(--nl-button-primary-pressed-disabled-background-color);
  border-color: var(--nl-button-primary-pressed-disabled-border-color);
  color: var(--nl-button-primary-pressed-disabled-color);
}

:is(.alef-button--secondary)[aria-pressed='true']:hover {
  background-color: var(--nl-button-secondary-pressed-hover-background-color);
  border-color: var(--nl-button-secondary-pressed-hover-border-color);
  color: var(--nl-button-secondary-pressed-hover-color);
}

:is(.alef-button--secondary)[aria-pressed='true']:active {
  background-color: var(--nl-button-secondary-pressed-active-background-color);
  border-color: var(--nl-button-secondary-pressed-active-border-color);
  color: var(--nl-button-secondary-pressed-active-color);
}

:is(.alef-button--secondary)[aria-pressed='true']:disabled {
  background-color: var(--nl-button-secondary-pressed-disabled-background-color);
  border-color: var(--nl-button-secondary-pressed-disabled-border-color);
  color: var(--nl-button-secondary-pressed-disabled-color);
}

:is(.alef-button--subtle)[aria-pressed='true']:hover {
  background-color: var(--nl-button-subtle-pressed-hover-background-color);
  border-color: var(--nl-button-subtle-pressed-hover-border-color);
  color: var(--nl-button-subtle-pressed-hover-color);
}

:is(.alef-button--subtle)[aria-pressed='true']:active {
  background-color: var(--nl-button-subtle-pressed-active-background-color);
  border-color: var(--nl-button-subtle-pressed-active-border-color);
  color: var(--nl-button-subtle-pressed-active-color);
}

:is(.alef-button--subtle)[aria-pressed='true']:disabled {
  background-color: var(--nl-button-subtle-pressed-disabled-background-color);
  border-color: var(--nl-button-subtle-pressed-disabled-border-color);
  color: var(--nl-button-subtle-pressed-disabled-color);
}

.alef-button--icon-only {
  padding-block: var(--nl-button-icon-only-padding-block-start)
    var(--nl-button-icon-only-padding-block-end);
  padding-inline: var(--nl-button-icon-only-padding-inline-start)
    var(--nl-button-icon-only-padding-inline-end);
}

.alef-button:disabled {
  pointer-events: none;
}

.alef-button:focus-visible,
.alef-button[aria-pressed='true']:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

/*
 * Windows High Contrast drops the fills and draws every border in the same color, so on and off
 * would look the same. A button that is on gets the system colors of a selection.
 * The class is repeated to win from the hover and active rules above.
 */
@media (forced-colors: active) {
  .alef-button.alef-button[aria-pressed='true'] {
    background-color: SelectedItem;
    border-color: SelectedItem;
    color: SelectedItemText;
    forced-color-adjust: none;
  }

  .alef-button.alef-button[aria-pressed='true']:disabled {
    background-color: Canvas;
    border-color: GrayText;
    border-style: double;
    border-width: var(--basis-border-width-lg);
    color: GrayText;
  }

  .alef-button.alef-button[aria-pressed='true']:focus-visible {
    outline-color: CanvasText;
  }
}
`})))()}export{init_button as n,t};