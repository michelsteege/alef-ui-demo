import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_textbox(){return(init_textbox=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The state comes from native attributes: :disabled, :read-only, aria-invalid and ::placeholder.
 * The focus ring comes from the basis focus tokens, the same as the button. The border colour of the field changes too.
 * The border width stays the same on focus, so the field does not shift.
 */

.alef-textbox {
  background-color: var(--utrecht-textbox-background-color);
  border-color: var(--utrecht-textbox-border-color);
  border-radius: var(--utrecht-textbox-border-radius);
  border-style: solid;
  border-width: var(--utrecht-textbox-border-width);
  box-sizing: border-box;
  color: var(--utrecht-textbox-color);
  font-family: var(--utrecht-textbox-font-family);
  font-size: var(--utrecht-textbox-font-size);
  font-weight: var(--utrecht-textbox-font-weight);
  inline-size: 100%;
  line-height: var(--utrecht-textbox-line-height);
  max-inline-size: var(--utrecht-textbox-max-inline-size);
  min-block-size: var(--utrecht-textbox-min-block-size);
  padding-block: var(--utrecht-textbox-padding-block-start) var(--utrecht-textbox-padding-block-end);
  padding-inline: var(--utrecht-textbox-padding-inline-start)
    var(--utrecht-textbox-padding-inline-end);
}

/* A width in characters: the text, the padding and the border. It never gets wider than its container. */
.alef-textbox--chars {
  /* The component sets this on the element, as an inline style. This is only the default. */
  --alef-textbox-chars: 20;

  inline-size: calc(
    var(--alef-textbox-chars) * 1ch + var(--utrecht-textbox-padding-inline-start) +
      var(--utrecht-textbox-padding-inline-end) + 2 * var(--utrecht-textbox-border-width)
  );
  max-inline-size: 100%;
}

.alef-textbox::placeholder {
  color: var(--utrecht-textbox-placeholder-color);
  opacity: 1;
}

.alef-textbox:focus-visible {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

.alef-textbox[aria-invalid='true'] {
  background-color: var(--utrecht-textbox-invalid-background-color);
  border-color: var(--utrecht-textbox-invalid-border-color);
  border-width: var(--utrecht-textbox-invalid-border-width);
  color: var(--utrecht-textbox-invalid-color);
}

.alef-textbox:read-only {
  background-color: var(--utrecht-textbox-read-only-background-color);
  border-color: var(--utrecht-textbox-read-only-border-color);
  color: var(--utrecht-textbox-read-only-color);
}

.alef-textbox:disabled {
  background-color: var(--utrecht-textbox-disabled-background-color);
  border-color: var(--utrecht-textbox-disabled-border-color);
  color: var(--utrecht-textbox-disabled-color);
  cursor: not-allowed;
}

.alef-textbox:hover:not([aria-invalid='true'], :disabled, :read-only) {
  background-color: var(--utrecht-textbox-hover-background-color);
  border-color: var(--utrecht-textbox-hover-border-color);
  color: var(--utrecht-textbox-hover-color);
}

.alef-textbox:focus-visible:not([aria-invalid='true'], :disabled, :read-only) {
  background-color: var(--utrecht-textbox-focus-background-color);
  border-color: var(--utrecht-textbox-focus-border-color);
  color: var(--utrecht-textbox-focus-color);
}
`})))()}export{t as n,init_textbox as t};