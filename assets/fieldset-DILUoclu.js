import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_fieldset(){return(init_fieldset=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The order of the parts is legend, hint, error, options. The component sets the ids and the aria attributes itself.
 * The native fieldset has no border of the browser. The options stand under each other in a small grid:
 * the gap is the space the theme gives a form field (margin-block-end), so there is no stack inside.
 * The description token margin-block-start of the theme is not used: its value is not valid CSS (a minus sign before var()).
 */

.alef-fieldset {
  display: block;
}

.alef-fieldset__group {
  border: 0;
  margin: 0;
  min-inline-size: 0;
  padding: 0;
}

.alef-fieldset__legend {
  color: var(--utrecht-form-fieldset-legend-color);
  font-family: var(--utrecht-form-fieldset-legend-font-family);
  font-size: var(--utrecht-form-fieldset-legend-font-size);
  font-weight: var(--utrecht-form-fieldset-legend-font-weight);
  line-height: var(--utrecht-form-fieldset-legend-line-height);
  margin-block-end: var(--utrecht-form-field-label-margin-block-end);
  padding: 0;
}

.alef-fieldset__hint {
  color: var(--utrecht-form-field-description-color);
  font-family: var(--utrecht-form-field-description-font-family);
  font-size: var(--utrecht-form-field-description-font-size);
  line-height: var(--utrecht-form-field-description-line-height);
  margin-block: 0 var(--utrecht-form-field-description-margin-block-end);
}

.alef-fieldset__error {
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

.alef-fieldset__options {
  display: grid;
  gap: var(--utrecht-form-field-margin-block-end);
}

/* An error: the border at the start side, with the padding the theme gives it. */
.alef-fieldset--invalid {
  border-inline-start: var(--utrecht-form-fieldset-invalid-border-inline-start-width) solid
    var(--utrecht-form-fieldset-invalid-border-inline-start-color);
  padding-inline-start: var(--utrecht-form-fieldset-invalid-padding-inline-start);
}
`})))()}export{init_fieldset as n,t};