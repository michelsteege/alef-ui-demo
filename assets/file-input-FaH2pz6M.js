import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_file_input(){return(init_file_input=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * This is the native file input. The browser draws the button and the file name, in the language
 * of the browser. The box looks like the text field, the button like the secondary button.
 * The state comes from native attributes: :disabled and aria-invalid. The one extra state is
 * --over, while files are dragged over the field.
 */

.alef-file-input {
  background-color: var(--utrecht-textbox-background-color);
  border-color: var(--utrecht-textbox-border-color);
  border-radius: var(--utrecht-textbox-border-radius);
  border-style: solid;
  border-width: var(--utrecht-textbox-border-width);
  box-sizing: border-box;
  color: var(--rhc-file-input-feedback-color);
  cursor: var(--basis-action-activate-cursor);
  display: block;
  font-family: var(--utrecht-textbox-font-family);
  font-size: var(--rhc-file-input-feedback-font-size);
  font-weight: var(--utrecht-textbox-font-weight);
  inline-size: 100%;
  line-height: var(--utrecht-textbox-line-height);
  max-inline-size: var(--utrecht-textbox-max-inline-size);
  min-block-size: var(--utrecht-textbox-min-block-size);
  min-inline-size: 0;

  /* A long file name stays inside the box. The browser shortens it. */
  overflow: hidden;
  padding-block: var(--basis-space-block-xs);
  padding-inline: var(--basis-space-inline-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.alef-file-input::file-selector-button {
  background-color: var(--nl-button-secondary-background-color);
  border-color: var(--nl-button-secondary-border-color);
  border-radius: var(--nl-button-border-radius);
  border-style: solid;
  border-width: var(--nl-button-secondary-border-width);
  box-sizing: border-box;
  color: var(--nl-button-secondary-color);
  cursor: var(--basis-action-activate-cursor);
  font-family: var(--nl-button-font-family);
  font-size: var(--nl-button-secondary-font-size);
  font-weight: var(--nl-button-secondary-font-weight);
  line-height: var(--nl-button-secondary-line-height);
  margin-inline: 0 var(--rhc-file-input-column-gap);
  max-inline-size: 100%;
  padding-block: var(--basis-space-block-sm);
  padding-inline: var(--nl-button-padding-inline-start) var(--nl-button-padding-inline-end);
}

/* A click anywhere on the field opens the file picker, so the button reacts to the whole field. */
.alef-file-input:hover:where(:not(:disabled, [aria-invalid='true'])) {
  border-color: var(--utrecht-textbox-hover-border-color);
}

.alef-file-input:hover:where(:not(:disabled))::file-selector-button {
  background-color: var(--nl-button-secondary-hover-background-color);
  border-color: var(--nl-button-secondary-hover-border-color);
  color: var(--nl-button-secondary-hover-color);
}

.alef-file-input:active:where(:not(:disabled))::file-selector-button {
  background-color: var(--nl-button-secondary-active-background-color);
  border-color: var(--nl-button-secondary-active-border-color);
  color: var(--nl-button-secondary-active-color);
}

/* A large area to drop files on. It is the same field, with more room around the same content. */
.alef-file-input--dropzone {
  border-style: dashed;
  border-width: var(--basis-border-width-md);
  padding-block: var(--basis-space-block-4xl);
  padding-inline: var(--basis-space-inline-lg);
}

/* The button on its own line, the file name of the browser below it. */
.alef-file-input--dropzone::file-selector-button {
  display: block;
  margin-block-end: var(--rhc-file-input-row-gap);
  margin-inline-end: 0;
}

.alef-file-input[aria-invalid='true'] {
  background-color: var(--utrecht-textbox-invalid-background-color);
  border-color: var(--utrecht-textbox-invalid-border-color);
  color: var(--utrecht-textbox-invalid-color);
}

.alef-file-input[aria-invalid='true']:not(.alef-file-input--dropzone) {
  border-width: var(--utrecht-textbox-invalid-border-width);
}

/* Files hang above the field. The line also changes, so the state does not rest on color alone. */
.alef-file-input--over,
.alef-file-input--over[aria-invalid='true'],
.alef-file-input--over:hover:where(:not(:disabled, [aria-invalid='true'])) {
  background-color: var(--basis-color-selected-bg-subtle);
  border-color: var(--basis-color-selected-border-default);
  border-style: solid;
  color: var(--basis-color-selected-color-document);
  outline: var(--basis-border-width-md) solid var(--basis-color-selected-border-default);
}

.alef-file-input:disabled {
  background-color: var(--utrecht-textbox-disabled-background-color);
  border-color: var(--utrecht-textbox-disabled-border-color);
  color: var(--utrecht-textbox-disabled-color);
  cursor: not-allowed;
}

.alef-file-input:disabled::file-selector-button {
  background-color: var(--nl-button-secondary-disabled-background-color);
  border-color: var(--nl-button-secondary-disabled-border-color);
  color: var(--nl-button-secondary-disabled-color);
  cursor: not-allowed;
}

.alef-file-input:focus-visible {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

.alef-file-input:focus-visible::file-selector-button {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
}

/* Windows High Contrast drops the fills. The borders and system colors carry the states. */
@media (forced-colors: active) {
  .alef-file-input::file-selector-button {
    border-color: ButtonText;
  }

  .alef-file-input.alef-file-input--over {
    border-color: Highlight;
    outline-color: Highlight;
  }

  .alef-file-input:disabled {
    border-color: GrayText;
    color: GrayText;
  }

  .alef-file-input:disabled::file-selector-button {
    border-color: GrayText;
    color: GrayText;
  }
}
`})))()}export{init_file_input as n,t};