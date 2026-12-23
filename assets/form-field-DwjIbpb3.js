import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_form_field(){return(init_form_field=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The order of the parts is label, hint, error, field. The component sets the ids and the aria attributes itself.
 * The space between the parts comes from the margin tokens of the theme, so there is no stack inside.
 * The field has no outer margin, like the fieldset: the space between fields comes from the layout (alef-stack).
 * The description token margin-block-start of the theme is not used: its value is not valid CSS (a minus sign before var()).
 */

.alef-form-field {
  display: block;
  font-size: var(--utrecht-form-field-font-size);
  margin: 0;
}

.alef-form-field__label {
  margin-block-end: var(--utrecht-form-field-label-margin-block-end);
}

.alef-form-field__hint {
  color: var(--utrecht-form-field-description-color);
  font-family: var(--utrecht-form-field-description-font-family);
  font-size: var(--utrecht-form-field-description-font-size);
  line-height: var(--utrecht-form-field-description-line-height);
  margin-block: 0 var(--utrecht-form-field-description-margin-block-end);
}

.alef-form-field__error {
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

/* An error: the border at the start side, with the padding the theme gives it. */
.alef-form-field--invalid {
  border-inline-start: var(--utrecht-form-field-invalid-border-inline-start-width) solid
    var(--utrecht-form-field-invalid-border-inline-start-color);
  padding-inline-start: var(--utrecht-form-field-invalid-padding-inline-start);
}
`})))()}export{init_form_field as n,t};