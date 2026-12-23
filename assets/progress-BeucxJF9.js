import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_progress(){return(init_progress=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The value of the bar is \`color\`, so every browser and the indeterminate state use the same one.
 * The pseudo-elements stay in their own rules: a browser drops a whole selector list with one
 * pseudo-element it does not know.
 */

.alef-progress {
  appearance: none;
  box-sizing: border-box;
  display: block;
  inline-size: 100%;
  max-inline-size: var(--basis-page-max-inline-size);
  min-inline-size: 0;
  block-size: var(--basis-size-2xs);
  overflow: hidden;
  background-color: var(--basis-color-default-bg-document);
  border: var(--basis-border-width-sm) solid var(--basis-color-default-border-default);
  border-radius: var(--basis-border-radius-round);
  color: var(--basis-color-action-1-border-default);
}

.alef-progress::-webkit-progress-bar {
  background-color: transparent;
}

.alef-progress::-webkit-progress-value {
  background-color: currentcolor;
}

.alef-progress::-moz-progress-bar {
  background-color: currentcolor;
}

/* Without a value: a part of the bar, drawn on the element itself. */
.alef-progress:indeterminate {
  background-image: linear-gradient(currentcolor, currentcolor);
  background-position: 50% 0;
  background-repeat: no-repeat;
  background-size: 40% 100%;
}

/* Firefox fills the whole bar when there is no value. */
.alef-progress:indeterminate::-moz-progress-bar {
  background-color: transparent;
}

/* The fill runs to a new value. Each pseudo-element in its own rule, see above. */
@media (prefers-reduced-motion: no-preference) {
  .alef-progress::-webkit-progress-value {
    transition: inline-size 0.15s ease-out;
  }

  .alef-progress::-moz-progress-bar {
    transition: inline-size 0.15s ease-out;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .alef-progress:indeterminate {
    animation: alef-progress-slide 1.6s linear infinite;
  }
}

@media (prefers-reduced-motion: reduce) {
  .alef-progress:indeterminate {
    animation: alef-progress-pulse 2s ease-in-out infinite alternate;
  }
}

/* Windows High Contrast: without this the value has no color of its own. */
@media (forced-colors: active) {
  .alef-progress {
    forced-color-adjust: none;
    background-color: Canvas;
    border-color: CanvasText;
    color: Highlight;
  }
}

/* The percentages are of the free space (60% of the bar): the part enters and leaves completely. */
@keyframes alef-progress-slide {
  from {
    background-position: -66.7% 0;
  }

  to {
    background-position: 166.7% 0;
  }
}

/* Not lower than 0.8: the edge of the bar keeps 3:1. */
@keyframes alef-progress-pulse {
  from {
    opacity: 1;
  }

  to {
    opacity: 0.8;
  }
}
`})))()}export{t as n,init_progress as t};