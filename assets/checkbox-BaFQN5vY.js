import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_checkbox(){return(init_checkbox=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The box is drawn with appearance: none, from the tokens. The mark is a ::before with a mask and
 * background-color: currentColor. A mask keeps the mark one shape in one colour that follows the token,
 * and works in Chromium, Firefox and Safari. An image as background would have a fixed colour.
 * The state comes from native attributes: :checked, :indeterminate, :disabled and aria-invalid.
 * The box is 24 by 24 px (the size token), so the target meets WCAG 2.5.8. A label linked with for adds to it.
 * The space to the label is the margin-inline-end token, on the control itself, so the control and label need no wrapper spacing.
 * The border width stays the same on focus and hover, so the box does not shift.
 * With forced-color-adjust: none under forced colors the box takes system colours, so the mark stays visible.
 */

.alef-checkbox:checked::before,
.alef-checkbox:indeterminate::before {
  background-color: currentcolor;
  block-size: var(--utrecht-checkbox-icon-size);
  content: '';
  inline-size: var(--utrecht-checkbox-icon-size);
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
}

.alef-checkbox:checked::before {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4.5 12.5l5 5L19.5 7' fill='none' stroke='black' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}

.alef-checkbox:indeterminate::before {
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12h14' fill='none' stroke='black' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E");
}

.alef-checkbox {
  appearance: none;
  background-color: var(--utrecht-checkbox-background-color);
  block-size: var(--utrecht-checkbox-size);
  border-color: var(--utrecht-checkbox-border-color);
  border-radius: var(--utrecht-checkbox-border-radius);
  border-style: solid;
  border-width: var(--utrecht-checkbox-border-width);
  box-sizing: border-box;
  cursor: pointer;
  display: inline-grid;
  flex: none;
  inline-size: var(--utrecht-checkbox-size);
  margin: 0;
  margin-inline-end: var(--utrecht-checkbox-margin-inline-end);
  place-content: center;
  vertical-align: middle;
}

.alef-checkbox:focus-visible {
  background-color: var(--utrecht-checkbox-focus-background-color);
  border-color: var(--utrecht-checkbox-focus-border-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

.alef-checkbox[aria-invalid='true'] {
  background-color: var(--utrecht-checkbox-invalid-background-color);
  border-color: var(--utrecht-checkbox-invalid-border-color);
  border-width: var(--utrecht-checkbox-invalid-border-width);
}

.alef-checkbox:checked {
  background-color: var(--utrecht-checkbox-checked-background-color);
  border-color: var(--utrecht-checkbox-checked-border-color);
  color: var(--utrecht-checkbox-checked-color);
}

.alef-checkbox:indeterminate {
  background-color: var(--utrecht-checkbox-indeterminate-background-color);
  border-color: var(--utrecht-checkbox-indeterminate-border-color);
  color: var(--utrecht-checkbox-indeterminate-color);
}

.alef-checkbox:disabled {
  background-color: var(--utrecht-checkbox-disabled-background-color);
  border-color: var(--utrecht-checkbox-disabled-border-color);
  cursor: not-allowed;
}

.alef-checkbox:checked:focus-visible {
  background-color: var(--utrecht-checkbox-checked-focus-background-color);
  border-color: var(--utrecht-checkbox-checked-focus-border-color);
  color: var(--utrecht-checkbox-checked-focus-color);
}

.alef-checkbox:indeterminate:focus-visible {
  background-color: var(--utrecht-checkbox-indeterminate-focus-background-color);
  border-color: var(--utrecht-checkbox-indeterminate-focus-border-color);
  color: var(--utrecht-checkbox-indeterminate-focus-color);
}

.alef-checkbox:checked[aria-invalid='true'],
.alef-checkbox:indeterminate[aria-invalid='true'] {
  border-color: var(--utrecht-checkbox-invalid-border-color);
}

.alef-checkbox:checked:disabled {
  background-color: var(--utrecht-checkbox-checked-disabled-background-color);
  border-color: var(--utrecht-checkbox-checked-disabled-border-color);
  color: var(--utrecht-checkbox-checked-disabled-color);
}

.alef-checkbox:indeterminate:disabled {
  background-color: var(--utrecht-checkbox-indeterminate-disabled-background-color);
  border-color: var(--utrecht-checkbox-indeterminate-disabled-border-color);
  color: var(--utrecht-checkbox-indeterminate-disabled-color);
}

.alef-checkbox:hover:not([aria-invalid='true'], :disabled) {
  background-color: var(--utrecht-checkbox-hover-background-color);
  border-color: var(--utrecht-checkbox-hover-border-color);
}

.alef-checkbox:checked:hover:not([aria-invalid='true'], :disabled) {
  background-color: var(--utrecht-checkbox-checked-hover-background-color);
  border-color: var(--utrecht-checkbox-checked-hover-border-color);
  color: var(--utrecht-checkbox-checked-hover-color);
}

.alef-checkbox:indeterminate:hover:not([aria-invalid='true'], :disabled) {
  background-color: var(--utrecht-checkbox-indeterminate-hover-background-color);
  border-color: var(--utrecht-checkbox-indeterminate-hover-border-color);
  color: var(--utrecht-checkbox-indeterminate-hover-color);
}

@media (forced-colors: active) {
  .alef-checkbox {
    background-color: Canvas;
    border-color: ButtonText;
    color: CanvasText;
    forced-color-adjust: none;
  }

  .alef-checkbox:focus-visible {
    border-color: Highlight;
    outline-color: Highlight;
  }

  .alef-checkbox:checked,
  .alef-checkbox:indeterminate {
    background-color: Highlight;
    border-color: Highlight;
    color: HighlightText;
  }

  .alef-checkbox[aria-invalid='true'] {
    border-color: LinkText;
    border-style: dashed;
  }

  .alef-checkbox:disabled,
  .alef-checkbox:checked:disabled,
  .alef-checkbox:indeterminate:disabled {
    background-color: Canvas;
    border-color: GrayText;
    color: GrayText;
  }

  .alef-checkbox:hover:not([aria-invalid='true'], :disabled) {
    border-color: Highlight;
  }

  .alef-checkbox:checked:focus-visible,
  .alef-checkbox:indeterminate:focus-visible,
  .alef-checkbox:checked[aria-invalid='true'],
  .alef-checkbox:indeterminate[aria-invalid='true'] {
    background-color: Highlight;
    color: HighlightText;
  }

  .alef-checkbox:checked[aria-invalid='true'],
  .alef-checkbox:indeterminate[aria-invalid='true'] {
    border-color: LinkText;
    border-style: dashed;
  }

  .alef-checkbox:checked:hover:not([aria-invalid='true'], :disabled),
  .alef-checkbox:indeterminate:hover:not([aria-invalid='true'], :disabled) {
    background-color: Highlight;
    border-color: Highlight;
    color: HighlightText;
  }
}
`})))()}export{init_checkbox as n,t};