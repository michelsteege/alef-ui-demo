import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_loading_indicator(){return(init_loading_indicator=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The spinner and the label use currentColor: the indicator has the color of the text around it, also
 * on a button. The space around the indicator is the job of the layout.
 */

.alef-loading-indicator {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--basis-space-block-sm) var(--basis-space-inline-sm);
  max-inline-size: 100%;
  vertical-align: middle;
}

/* A large indicator is for a whole area: it takes the width and centers itself. */
.alef-loading-indicator--lg {
  display: flex;
  flex-direction: column;
  text-align: center;
}

.alef-loading-indicator > .alef-loading-indicator__spinner {
  flex: none;
  block-size: var(--basis-size-icon-sm);
  inline-size: var(--basis-size-icon-sm);
}

.alef-loading-indicator--md > .alef-loading-indicator__spinner {
  block-size: var(--basis-size-icon-xl);
  inline-size: var(--basis-size-icon-xl);
}

.alef-loading-indicator--lg > .alef-loading-indicator__spinner {
  block-size: var(--basis-size-icon-4xl);
  inline-size: var(--basis-size-icon-4xl);
}

.alef-loading-indicator > .alef-loading-indicator__label {
  min-inline-size: 0;
  overflow-wrap: anywhere;
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
}

/* Visually hidden, but still read by a screen reader. */
.alef-loading-indicator > .alef-loading-indicator__label--hidden {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/*
 * Only the opacity waits. With visibility or display the text would not be there when the app puts the
 * indicator in its status region. The 1ms duration gives no half transparent step.
 */
.alef-loading-indicator--delayed {
  animation: alef-loading-indicator-appear 1ms linear 400ms both;
}

@media (prefers-reduced-motion: no-preference) {
  .alef-loading-indicator > .alef-loading-indicator__spinner {
    animation: alef-loading-indicator-spin 0.9s linear infinite;
  }
}

@media (prefers-reduced-motion: reduce) {
  .alef-loading-indicator > .alef-loading-indicator__spinner {
    animation: alef-loading-indicator-pulse 2s ease-in-out infinite alternate;
  }
}

@keyframes alef-loading-indicator-appear {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes alef-loading-indicator-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes alef-loading-indicator-pulse {
  from {
    opacity: 1;
  }

  to {
    opacity: 0.6;
  }
}
`})))()}export{t as n,init_loading_indicator as t};