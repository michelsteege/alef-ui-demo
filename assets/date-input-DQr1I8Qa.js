import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_date_input(){return(init_date_input=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * Legend, hint, error and the invalid border use the same tokens as Fieldset, in an own block.
 * The fields stand next to each other, aligned at their bottom with the button, and wrap when there is no room.
 */

.alef-date-input {
  display: block;
}

.alef-date-input__group {
  border: 0;
  margin: 0;
  min-inline-size: 0;
  padding: 0;
}

.alef-date-input__legend {
  color: var(--utrecht-form-fieldset-legend-color);
  font-family: var(--utrecht-form-fieldset-legend-font-family);
  font-size: var(--utrecht-form-fieldset-legend-font-size);
  font-weight: var(--utrecht-form-fieldset-legend-font-weight);
  line-height: var(--utrecht-form-fieldset-legend-line-height);
  margin-block-end: var(--utrecht-form-field-label-margin-block-end);
  padding: 0;
}

.alef-date-input__hint {
  color: var(--utrecht-form-field-description-color);
  font-family: var(--utrecht-form-field-description-font-family);
  font-size: var(--utrecht-form-field-description-font-size);
  line-height: var(--utrecht-form-field-description-line-height);
  margin-block: 0 var(--utrecht-form-field-description-margin-block-end);
}

.alef-date-input__error {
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

.alef-date-input__fields {
  align-items: flex-end;
  display: flex;
  flex-wrap: wrap;
  gap: var(--utrecht-form-field-margin-block-end) var(--basis-space-column-lg);
}

/*
 * The legend is the question, so the labels of the fields are smaller and lighter: Form label reads
 * these tokens. The fields are a little wider than their
 * digits need, so a label fits above its field and the fields stand at equal distances.
 */
.alef-date-input__field {
  --utrecht-form-label-font-size: var(--basis-text-font-size-sm);
  --utrecht-form-label-font-weight: var(--basis-text-font-weight-default);

  display: grid;
  gap: var(--basis-space-block-sm);
  justify-items: start;
  max-inline-size: 100%;
}

.alef-date-input__field > input {
  box-sizing: border-box;
  inline-size: 3.75rem;
}

.alef-date-input__field:nth-child(3) > input {
  inline-size: 5.5rem;
}

/* The hidden date field lies under the button, so the picker of the browser opens there. */
.alef-date-input__picker {
  display: flex;
  position: relative;
}

/* Not display: none or visibility: hidden: showPicker() needs a rendered field. */
.alef-date-input__native {
  block-size: 100%;
  border: 0;
  inline-size: 100%;
  inset-block-end: 0;
  inset-inline-start: 0;
  margin: 0;
  opacity: 0;
  padding: 0;
  pointer-events: none;
  position: absolute;
}

.alef-date-input__button {
  position: relative;
}

.alef-date-input--invalid {
  border-inline-start: var(--utrecht-form-fieldset-invalid-border-inline-start-width) solid
    var(--utrecht-form-fieldset-invalid-border-inline-start-color);
  padding-inline-start: var(--utrecht-form-fieldset-invalid-padding-inline-start);
}
`})))()}export{init_date_input as n,t};