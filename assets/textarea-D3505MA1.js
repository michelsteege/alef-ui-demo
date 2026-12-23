import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_textarea(){return(init_textarea=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The state comes from native attributes: :disabled, :read-only, aria-invalid and ::placeholder.
 * The focus ring comes from the basis focus tokens, the same as the button. The border colour of the field changes too.
 * The theme has no hover tokens for a textarea, so hover does not change it.
 * The border width stays the same on focus, so the field does not shift.
 * The number of rows is the native \`rows\` attribute. The visitor can resize the field in height only.
 */

.alef-textarea {
  background-color: var(--utrecht-textarea-background-color);
  border-color: var(--utrecht-textarea-border-color);
  border-radius: var(--utrecht-textarea-border-radius);
  border-style: solid;
  border-width: var(--utrecht-textarea-border-width);
  box-sizing: border-box;
  color: var(--utrecht-textarea-color);
  display: block;
  font-family: var(--utrecht-textarea-font-family);
  font-size: var(--utrecht-textarea-font-size);
  font-weight: var(--utrecht-textarea-font-weight);
  inline-size: 100%;
  line-height: var(--utrecht-textarea-line-height);
  max-inline-size: var(--utrecht-textarea-max-inline-size);
  min-block-size: var(--utrecht-textarea-min-block-size);
  padding-block: var(--utrecht-textarea-padding-block-start)
    var(--utrecht-textarea-padding-block-end);
  padding-inline: var(--utrecht-textarea-padding-inline-start)
    var(--utrecht-textarea-padding-inline-end);
  resize: vertical;
}

.alef-textarea::placeholder {
  color: var(--utrecht-textarea-placeholder-color);
  opacity: 1;
}

.alef-textarea:focus-visible {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

.alef-textarea[aria-invalid='true'] {
  background-color: var(--utrecht-textarea-invalid-background-color);
  border-color: var(--utrecht-textarea-invalid-border-color);
  border-width: var(--utrecht-textarea-invalid-border-width);
  color: var(--utrecht-textarea-invalid-color);
}

.alef-textarea:read-only {
  background-color: var(--utrecht-textarea-read-only-background-color);
  border-color: var(--utrecht-textarea-read-only-border-color);
  color: var(--utrecht-textarea-read-only-color);
}

.alef-textarea:disabled {
  background-color: var(--utrecht-textarea-disabled-background-color);
  border-color: var(--utrecht-textarea-disabled-border-color);
  color: var(--utrecht-textarea-disabled-color);
  cursor: not-allowed;
  resize: none;
}

.alef-textarea:focus-visible:not([aria-invalid='true'], :disabled, :read-only) {
  background-color: var(--utrecht-textarea-focus-background-color);
  border-color: var(--utrecht-textarea-focus-border-color);
  color: var(--utrecht-textarea-focus-color);
}
`})))()}export{t as n,init_textarea as t};