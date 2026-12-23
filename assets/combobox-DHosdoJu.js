import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_combobox(){return(init_combobox=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * Label, hint, error and the invalid border use the same tokens as Form field, in an own block.
 * The list is a popover in the top layer. The script sets left and top, the only physical properties here.
 * Without popover (Firefox 120 to 124) it is a fixed box with a z-index.
 * The group tokens of the listbox are not used (there are no groups). Its inline size is not used
 * either: the list is as wide as the field.
 */

.alef-combobox {
  display: block;
  font-size: var(--utrecht-form-field-font-size);
  margin: 0;
  position: relative;
}

.alef-combobox__label {
  margin-block-end: var(--utrecht-form-field-label-margin-block-end);
}

.alef-combobox__hint {
  color: var(--utrecht-form-field-description-color);
  font-family: var(--utrecht-form-field-description-font-family);
  font-size: var(--utrecht-form-field-description-font-size);
  line-height: var(--utrecht-form-field-description-line-height);
  margin-block: 0 var(--utrecht-form-field-description-margin-block-end);
}

.alef-combobox__error {
  background-color: var(--utrecht-form-field-error-message-background-color);
  color: var(--utrecht-form-field-error-message-color);
  font-family: var(--utrecht-form-field-error-message-font-family);
  font-size: var(--utrecht-form-field-error-message-font-size);
  font-weight: var(--utrecht-form-field-error-message-font-weight);
  line-height: var(--utrecht-form-field-error-message-line-height);
  margin-block: var(--utrecht-form-field-error-message-margin-block-start)
    var(--utrecht-form-field-error-message-margin-block-end);
  padding-block: var(--utrecht-form-field-error-message-padding-block-start)
    var(--utrecht-form-field-error-message-padding-block-end);
  padding-inline: var(--utrecht-form-field-error-message-padding-inline-start)
    var(--utrecht-form-field-error-message-padding-inline-end);
}

.alef-combobox--invalid {
  border-inline-start: var(--utrecht-form-field-invalid-border-inline-start-width) solid
    var(--utrecht-form-field-invalid-border-inline-start-color);
  padding-inline-start: var(--utrecht-form-field-invalid-padding-inline-start);
}

.alef-combobox__field {
  display: flex;
  max-inline-size: var(--utrecht-textbox-max-inline-size);
}

.alef-combobox__field > .alef-combobox__input {
  flex: 1;
  min-inline-size: 0;
}

/* The field and its button are one box: they share a line, and only the outer corners are round. */
.alef-combobox__field > .alef-combobox__input:has(+ .alef-combobox__toggle) {
  border-start-end-radius: 0;
  border-end-end-radius: 0;
}

.alef-combobox__field > .alef-combobox__toggle {
  flex: none;
  margin-inline-start: calc(-1 * var(--utrecht-textbox-border-width));
  border-start-start-radius: 0;
  border-end-start-radius: 0;
}

.alef-combobox--invalid > .alef-combobox__field > .alef-combobox__toggle {
  border-color: var(--utrecht-textbox-invalid-border-color);
}

/* The focus ring lies over the button. */
.alef-combobox__field > .alef-combobox__input:focus {
  position: relative;
  z-index: 1;
}

.alef-combobox__popup {
  position: fixed;
  z-index: 100;
  inset: auto;
  display: none;
  box-sizing: border-box;
  flex-direction: column;
  margin: 0;
  overflow: hidden;
  block-size: fit-content;
  max-block-size: min(var(--utrecht-listbox-max-block-size), 20rem);
  padding: 0;
  border: var(--utrecht-listbox-border-width) solid var(--utrecht-listbox-border-color);
  border-radius: var(--utrecht-listbox-border-radius);
  background-color: var(--utrecht-listbox-background-color);
  box-shadow: var(--basis-box-shadow-lg);
  color: var(--utrecht-listbox-option-color);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  font-weight: var(--utrecht-listbox-font-weight);
  line-height: var(--basis-text-line-height-md);
  text-align: start;
}

.alef-combobox__popup--open {
  display: flex;
}

.alef-combobox__message {
  margin: 0;
  padding-block: var(--basis-space-block-sm);
  padding-inline: var(--basis-space-inline-md);
}

.alef-combobox__more {
  flex: none;
  border-block-start: var(--utrecht-listbox-border-width) solid var(--utrecht-listbox-border-color);
  font-size: var(--basis-text-font-size-sm);
}

.alef-combobox__list {
  position: relative;
  min-block-size: 0;
  overflow: auto;
  overscroll-behavior: contain;
  margin: 0;
  padding-block: var(--utrecht-listbox-padding-block-start) var(--utrecht-listbox-padding-block-end);
  padding-inline: var(--utrecht-listbox-padding-inline-start)
    var(--utrecht-listbox-padding-inline-end);
  list-style: none;
}

.alef-combobox__list[hidden] {
  display: none;
}

.alef-combobox__option {
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  column-gap: var(--basis-space-column-sm);
  min-block-size: var(--utrecht-listbox-option-min-block-size);
  padding-block: var(--basis-space-block-xs);
  padding-inline: var(--basis-space-inline-md);
  background-color: var(--utrecht-listbox-option-background-color);
  color: var(--utrecht-listbox-option-color);
  cursor: var(--basis-action-activate-cursor);
}

.alef-combobox__option:hover {
  background-color: var(--utrecht-listbox-option-hover-background-color);
  color: var(--utrecht-listbox-option-hover-color);
}

.alef-combobox__option[aria-selected='true'] {
  background-color: var(--basis-color-selected-bg-default);
  color: var(--basis-color-selected-color-default);
}

/* The active option is where the keys are: a fill and a stripe, since the focus stays in the field. */
.alef-combobox__option--active,
.alef-combobox__option--active:hover {
  background-color: var(--utrecht-listbox-option-hover-background-color);
  color: var(--utrecht-listbox-option-hover-color);
}

.alef-combobox__option--active[aria-selected='true'] {
  background-color: var(--basis-color-selected-bg-hover);
  color: var(--basis-color-selected-color-hover);
}

.alef-combobox__option--active::before {
  content: '';
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  border-inline-start: var(--basis-border-width-lg) solid var(--basis-focus-outline-color);
}

.alef-combobox__option[aria-disabled='true'] {
  background-color: var(--utrecht-listbox-option-background-color);
  color: var(--basis-color-disabled-color-default);
  cursor: default;
}

.alef-combobox__option--active[aria-disabled='true'] {
  background-color: var(--utrecht-listbox-option-hover-background-color);
}

/* The check mark is a shape, drawn with borders: it stays in Windows High Contrast. */
.alef-combobox__check {
  display: inline-flex;
  flex: none;
  justify-content: center;
  align-items: center;
  inline-size: 1em;
  block-size: 1em;
}

[aria-selected='true'] > .alef-combobox__check::before {
  content: '';
  inline-size: 0.3em;
  block-size: 0.6em;
  border: solid currentcolor;
  border-width: 0 0.15em 0.15em 0;
  transform: translateY(-0.08em) rotate(45deg);
}

.alef-combobox__text {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.alef-combobox__match {
  font-weight: var(--basis-text-font-weight-bold);
}

.alef-combobox__description {
  font-size: var(--basis-text-font-size-sm);
}

/* Only for a screen reader. */
.alef-combobox__status {
  position: absolute;
  overflow: hidden;
  clip-path: inset(50%);
  inline-size: 1px;
  block-size: 1px;
  white-space: nowrap;
}

@media (forced-colors: active) {
  .alef-combobox__option--active {
    outline: var(--basis-focus-outline-width) solid Highlight;
    outline-offset: calc(-1 * var(--basis-focus-outline-width));
  }

  .alef-combobox__option--active::before {
    border-color: Highlight;
  }

  .alef-combobox__option[aria-disabled='true'] {
    color: GrayText;
  }
}
`})))()}export{init_combobox as n,t};