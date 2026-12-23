import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_switch(){return(init_switch=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The theme has no tokens for a switch. It is a checkbox with another shape, so it takes those tokens.
 * The track is the input itself, the thumb is its ::before in currentcolor.
 * On and off differ in the place of the thumb and in the fill, so the state does not rest on color.
 * The space to the label is on the control, the same as with a checkbox.
 */

.alef-switch {
  --alef-switch-thumb: calc(var(--utrecht-checkbox-size) - 6px);
  --alef-switch-travel: var(--utrecht-checkbox-size);

  appearance: none;
  background-color: var(--utrecht-checkbox-background-color);
  block-size: calc(var(--utrecht-checkbox-size) + 4px);
  border: var(--utrecht-checkbox-border-width) solid var(--utrecht-checkbox-border-color);
  border-radius: var(--basis-border-radius-round);
  box-sizing: border-box;
  color: var(--utrecht-checkbox-border-color);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  flex: none;
  inline-size: calc(2 * var(--utrecht-checkbox-size) + 4px);
  margin: 0;
  margin-inline-end: var(--utrecht-checkbox-margin-inline-end);
  padding: 0;
  padding-inline: calc(5px - var(--utrecht-checkbox-border-width));
  vertical-align: middle;
}

.alef-switch::before {
  background-color: currentcolor;
  block-size: var(--alef-switch-thumb);
  border-radius: var(--basis-border-radius-round);
  content: '';
  flex: none;
  inline-size: var(--alef-switch-thumb);
}

.alef-switch:checked {
  background-color: var(--utrecht-checkbox-checked-background-color);
  border-color: var(--utrecht-checkbox-checked-border-color);
  color: var(--utrecht-checkbox-checked-color);
}

.alef-switch:checked::before {
  transform: translateX(var(--alef-switch-travel));
}

.alef-switch:checked:dir(rtl)::before {
  transform: translateX(calc(-1 * var(--alef-switch-travel)));
}

/* Such as in a Fieldset with an error. The message says what is wrong. */
.alef-switch[aria-invalid='true'] {
  border-color: var(--utrecht-checkbox-invalid-border-color);
}

/* The fill stays, so on and off look the same with and without focus. */
.alef-switch:focus-visible {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

.alef-switch:disabled {
  background-color: var(--utrecht-checkbox-disabled-background-color);
  border-color: var(--utrecht-checkbox-disabled-border-color);
  color: var(--utrecht-checkbox-checked-disabled-color);
  cursor: not-allowed;
}

.alef-switch:checked:disabled {
  background-color: var(--utrecht-checkbox-checked-disabled-background-color);
  border-color: var(--utrecht-checkbox-checked-disabled-border-color);
}

.alef-switch:hover:not(:disabled, :checked, [aria-invalid='true']) {
  background-color: var(--utrecht-checkbox-hover-background-color);
  border-color: var(--utrecht-checkbox-hover-border-color);
}

.alef-switch:checked:hover:not(:disabled, [aria-invalid='true']) {
  background-color: var(--utrecht-checkbox-checked-hover-background-color);
  border-color: var(--utrecht-checkbox-checked-hover-border-color);
  color: var(--utrecht-checkbox-checked-hover-color);
}

@media (prefers-reduced-motion: no-preference) {
  .alef-switch {
    transition:
      background-color 150ms ease-out,
      border-color 150ms ease-out;
  }

  .alef-switch::before {
    transition:
      background-color 150ms ease-out,
      transform 150ms ease-out;
  }
}

/* Windows High Contrast: system colors, so the thumb and the fill stay visible. */
@media (forced-colors: active) {
  .alef-switch {
    background-color: Canvas;
    border-color: ButtonText;
    color: ButtonText;
    forced-color-adjust: none;
  }

  .alef-switch:checked {
    background-color: Highlight;
    border-color: Highlight;
    color: HighlightText;
  }

  .alef-switch:focus-visible {
    outline-color: Highlight;
  }

  .alef-switch:disabled,
  .alef-switch:checked:disabled {
    background-color: Canvas;
    border-color: GrayText;
    color: GrayText;
  }

  .alef-switch:hover:not(:disabled, :checked, [aria-invalid='true']) {
    background-color: Canvas;
    border-color: Highlight;
  }

  .alef-switch:checked:hover:not(:disabled, [aria-invalid='true']) {
    background-color: Highlight;
    border-color: Highlight;
    color: HighlightText;
  }
}
`})))()}export{t as n,init_switch as t};