import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_steps(){return(init_steps=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * Narrow: the steps stand below each other with a line at the start. Wide: next to each other with a line
 * on top. The host is a size container, so the width of the place counts and not that of the window.
 * The current step differs in more than color: a thicker line, a filled number and a bold label.
 * A done step has a check mark. Borders stay visible in forced colors.
 * No outer margin: the space around it is the job of the layout.
 */

.alef-steps {
  display: block;
  container: alef-steps / inline-size;
  inline-size: 100%;
  min-inline-size: 0;
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
}

.alef-steps__list {
  display: flex;
  flex-direction: column;
  gap: var(--basis-space-row-xs);
  margin: 0;
  padding: 0;
  list-style: none;
}

.alef-steps__step {
  display: flex;
  min-inline-size: 0;

  /* Every line has the same width, so the current step does not move its text. */
  border-inline-start: var(--basis-border-width-lg) solid transparent;
  border-color: var(--basis-color-default-border-subtle);
}

.alef-steps__step--completed {
  border-color: var(--basis-color-selected-border-subtle);
}

.alef-steps__step--current {
  border-color: var(--basis-color-selected-border-default);
}

.alef-steps__item {
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: var(--basis-space-column-md);
  min-inline-size: 0;
  min-block-size: var(--basis-size-sm);
  padding-block: var(--basis-space-block-xs);
  padding-inline: var(--basis-space-inline-lg) var(--basis-space-inline-sm);
  color: inherit;
  text-decoration-line: none;
}

.alef-steps__number {
  box-sizing: border-box;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-inline-size: var(--basis-size-icon-xl);
  block-size: var(--basis-size-icon-xl);
  border: var(--basis-border-width-sm) solid var(--basis-color-default-border-default);
  border-radius: var(--basis-border-radius-round);
  color: var(--basis-color-default-color-document);
  text-decoration: none;
}

.alef-steps__step--completed > .alef-steps__item > .alef-steps__number {
  border: var(--basis-border-width-md) solid var(--basis-color-selected-border-default);
}

.alef-steps__step--current > .alef-steps__item > .alef-steps__number {
  border: var(--basis-border-width-md) solid var(--basis-color-selected-border-default);
  background-color: var(--basis-color-selected-bg-default);
  color: var(--basis-color-selected-color-default);
  font-weight: var(--basis-text-font-weight-bold);
}

.alef-steps__label {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.alef-steps__item--link > .alef-steps__label {
  color: var(--nl-link-color);
  text-decoration-line: underline;
  text-underline-offset: var(--nl-link-text-underline-offset);
}

.alef-steps__item--link:hover > .alef-steps__label {
  color: var(--nl-link-hover-color);
  text-decoration-thickness: var(--nl-link-hover-text-decoration-thickness);
}

.alef-steps__item--link:active > .alef-steps__label {
  color: var(--nl-link-active-color);
}

.alef-steps__item--link:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

.alef-steps__item--link:focus-visible > .alef-steps__label,
.alef-steps__item--link:focus-visible > .alef-steps__number {
  color: var(--basis-focus-color);
}

.alef-steps__item--link:focus-visible > .alef-steps__number {
  background-color: transparent;
}

.alef-steps__step--current > .alef-steps__item > .alef-steps__label {
  font-weight: var(--basis-text-font-weight-bold);
}

.alef-steps__check {
  flex: none;
  inline-size: 1em;
  block-size: 1em;
  fill: none;
  stroke: currentcolor;
  stroke-width: 2.5;
}

/* Only for a screen reader. */
.alef-steps__hidden {
  position: absolute;
  overflow: hidden;
  clip-path: inset(50%);
  inline-size: 1px;
  block-size: 1px;
  white-space: nowrap;
}

@container alef-steps (inline-size >= 40rem) {
  .alef-steps__list {
    flex-flow: row wrap;
    gap: var(--basis-space-row-sm) var(--basis-space-column-md);
  }

  .alef-steps__step {
    flex: 1 1 8rem;
    border-block-start: var(--basis-border-width-lg) solid transparent;
    border-inline-start: 0;
    border-color: var(--basis-color-default-border-subtle);
  }

  .alef-steps__step--completed {
    border-color: var(--basis-color-selected-border-subtle);
  }

  .alef-steps__step--current {
    border-color: var(--basis-color-selected-border-default);
  }

  .alef-steps__item {
    align-items: flex-start;

    /* Clear of the line on top. */
    padding-block-start: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-xs);
  }

  .alef-steps__label {
    /* The first line stands next to the middle of the number. */
    padding-block-start: calc((var(--basis-size-icon-xl) - 1lh) / 2);
  }

  .alef-steps__check {
    margin-block-start: calc((var(--basis-size-icon-xl) - 1em) / 2);
  }
}

/* In forced colors every line gets the same color. Only the current step keeps a marked one. */
@media (forced-colors: active) {
  .alef-steps__step {
    border-color: Canvas;
  }

  .alef-steps__step--current,
  .alef-steps__step--current > .alef-steps__item > .alef-steps__number {
    border-color: Highlight;
  }
}
`})))()}export{t as n,init_steps as t};