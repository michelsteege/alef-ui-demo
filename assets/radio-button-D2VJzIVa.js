import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_radio_button(){return(init_radio_button=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The circle is drawn with appearance: none, from the tokens. The dot is a ::before with background-color:
 * currentColor in a round shape, so it follows the colour token and needs no image.
 * The state comes from native attributes: :checked, :disabled and aria-invalid.
 * The circle is 24 by 24 px (the size token), so the target meets WCAG 2.5.8. A label linked with for adds to it.
 * The space to the label is the margin-inline-end token, on the control itself, so the control and label need no wrapper spacing.
 * The border width stays the same on focus and hover, so the circle does not shift.
 * With forced-color-adjust: none under forced colors the circle takes system colours, so the dot stays visible.
 */

.alef-radio-button:checked::before {
  background-color: currentcolor;
  block-size: var(--utrecht-radio-button-icon-size);
  border-radius: 50%;
  content: '';
  inline-size: var(--utrecht-radio-button-icon-size);
}

.alef-radio-button {
  appearance: none;
  background-color: var(--utrecht-radio-button-background-color);
  block-size: var(--utrecht-radio-button-size);
  border-color: var(--utrecht-radio-button-border-color);
  border-radius: 50%;
  border-style: solid;
  border-width: var(--utrecht-radio-button-border-width);
  box-sizing: border-box;
  cursor: pointer;
  display: inline-grid;
  flex: none;
  inline-size: var(--utrecht-radio-button-size);
  margin: 0;
  margin-inline-end: var(--utrecht-radio-button-margin-inline-end);
  place-content: center;
  vertical-align: middle;
}

.alef-radio-button:focus-visible {
  background-color: var(--utrecht-radio-button-focus-background-color);
  border-color: var(--utrecht-radio-button-focus-border-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

.alef-radio-button[aria-invalid='true'] {
  background-color: var(--utrecht-radio-button-invalid-background-color);
  border-color: var(--utrecht-radio-button-invalid-border-color);
  border-width: var(--utrecht-radio-button-invalid-border-width);
  color: var(--utrecht-radio-button-invalid-color);
}

.alef-radio-button:checked {
  background-color: var(--utrecht-radio-button-checked-background-color);
  border-color: var(--utrecht-radio-button-checked-border-color);
  color: var(--utrecht-radio-button-checked-color);
}

.alef-radio-button:disabled {
  background-color: var(--utrecht-radio-button-disabled-background-color);
  border-color: var(--utrecht-radio-button-disabled-border-color);
  color: var(--utrecht-radio-button-disabled-color);
  cursor: not-allowed;
}

.alef-radio-button:checked:focus-visible {
  background-color: var(--utrecht-radio-button-checked-focus-background-color);
  border-color: var(--utrecht-radio-button-checked-focus-border-color);
  color: var(--utrecht-radio-button-checked-focus-color);
}

.alef-radio-button:checked[aria-invalid='true'] {
  background-color: var(--utrecht-radio-button-invalid-background-color);
  border-color: var(--utrecht-radio-button-invalid-border-color);
}

.alef-radio-button:hover:not([aria-invalid='true'], :disabled) {
  background-color: var(--utrecht-radio-button-hover-background-color);
  border-color: var(--utrecht-radio-button-hover-border-color);
}

.alef-radio-button:checked:hover:not([aria-invalid='true'], :disabled) {
  background-color: var(--utrecht-radio-button-checked-hover-background-color);
  border-color: var(--utrecht-radio-button-checked-hover-border-color);
  color: var(--utrecht-radio-button-checked-hover-color);
}

@media (forced-colors: active) {
  .alef-radio-button {
    background-color: Canvas;
    border-color: ButtonText;
    color: CanvasText;
    forced-color-adjust: none;
  }

  .alef-radio-button:focus-visible {
    border-color: Highlight;
    outline-color: Highlight;
  }

  .alef-radio-button:checked {
    border-color: Highlight;
    color: Highlight;
  }

  .alef-radio-button[aria-invalid='true'] {
    border-color: LinkText;
    border-style: dashed;
  }

  .alef-radio-button:disabled,
  .alef-radio-button:checked:disabled {
    background-color: Canvas;
    border-color: GrayText;
    color: GrayText;
  }

  .alef-radio-button:hover:not([aria-invalid='true'], :disabled) {
    border-color: Highlight;
  }

  .alef-radio-button:checked:focus-visible,
  .alef-radio-button:checked:hover:not([aria-invalid='true'], :disabled) {
    background-color: Canvas;
    border-color: Highlight;
    color: Highlight;
  }

  .alef-radio-button:checked[aria-invalid='true'] {
    background-color: Canvas;
    border-color: LinkText;
    border-style: dashed;
    color: Highlight;
  }
}
`})))()}export{t as n,init_radio_button as t};