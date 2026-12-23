import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_error_summary(){return(init_error_summary=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The look of the block comes from the alert inside. This file only adds the focus ring and the spacing
 * of the heading. No outer margin: the space around the summary is the job of the layout.
 */

.alef-error-summary {
  border-radius: var(--basis-border-radius-md);
  display: block;
}

/* Without errors there is no empty block, and no gap in a stack. */
.alef-error-summary[hidden] {
  display: none;
}

/*
 * :focus and not :focus-visible: the app moves the focus here after a click on the submit button, and
 * then a browser does not match :focus-visible. Only the outline: the alert covers the background.
 */
.alef-error-summary:focus {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

/* The wrapper gives the group its name. The row gap of the alert is the only space around the heading. */
.alef-error-summary__heading > * {
  margin-block: 0;
}

/* Each link stands on its own, not in a sentence: the line height makes the click target at least 24 px. */
.alef-error-summary li > a {
  display: inline-block;
  max-inline-size: 100%;
  vertical-align: top;
}
`})))()}export{init_error_summary as n,t};