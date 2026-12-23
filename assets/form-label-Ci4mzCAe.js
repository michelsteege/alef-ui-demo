import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_form_label(){return(init_form_label=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The label of a checkbox or radio button is lighter than the label of a field: the theme has separate tokens for them.
 * In a flex row (next to a checkbox) the label shrinks to the space that is left, so a long label wraps beside the control and not below it.
 */

.alef-form-label {
  color: var(--utrecht-form-label-color);
  display: block;
  font-size: var(--utrecht-form-label-font-size);
  font-weight: var(--utrecht-form-label-font-weight);
}

.alef-form-label--checkbox {
  color: var(--utrecht-form-label-checkbox-color);
  display: inline-block;
  flex: 1 1 0;
  text-align: start;
  font-weight: var(--utrecht-form-label-checkbox-font-weight);
}

.alef-form-label--radio {
  color: var(--utrecht-form-label-radio-color);
  display: inline-block;
  flex: 1 1 0;
  text-align: start;
  font-weight: var(--utrecht-form-label-radio-font-weight);
}

.alef-form-label--checkbox:has(:checked),
.alef-form-label--radio:has(:checked) {
  font-weight: var(--utrecht-form-label-checked-font-weight);
}

.alef-form-label:has(:disabled) {
  color: var(--utrecht-form-label-disabled-color);
}
`})))()}export{init_form_label as n,t};