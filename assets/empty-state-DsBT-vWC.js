import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_empty_state(){return(init_empty_state=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * No background and no border: the empty state stands on the page, in a card or in a table.
 * The host is a size container: in a narrow surface the room inside gets smaller.
 * Child combinators, so a nested empty state gets its own styling only.
 * No outer margin: the space around it is the job of the layout.
 */

.alef-empty-state {
  display: block;
  container: alef-empty-state / inline-size;
  inline-size: 100%;
  min-inline-size: 0;
}

.alef-empty-state > .alef-empty-state__body {
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: var(--basis-space-row-lg);
  padding-block: var(--basis-space-block-3xl);
  padding-inline: var(--basis-space-inline-xl);
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
  overflow-wrap: anywhere;
  text-align: center;
}

.alef-empty-state > .alef-empty-state__body > .alef-empty-state__icon {
  display: flex;
  justify-content: center;
  color: var(--basis-color-default-color-subtle);
}

.alef-empty-state > .alef-empty-state__body > .alef-empty-state__icon > svg {
  inline-size: var(--basis-size-icon-3xl);
  block-size: var(--basis-size-icon-3xl);
}

.alef-empty-state > .alef-empty-state__body > .alef-empty-state__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: var(--basis-space-row-sm);

  /* A definite width: then a long word in a heading breaks and does not widen the box. */
  inline-size: 100%;
  max-inline-size: 36rem;
  min-inline-size: 0;
}

.alef-empty-state > .alef-empty-state__body > .alef-empty-state__content:empty {
  display: none;
}

/* Two classes: stronger than the margins of a heading or paragraph, so the row gap is the only space. */
.alef-empty-state > .alef-empty-state__body > .alef-empty-state__content > * {
  max-inline-size: 100%;
  margin-block: 0;
}

.alef-empty-state > .alef-empty-state__body > .alef-empty-state__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--basis-space-row-md) var(--basis-space-column-lg);
  max-inline-size: 100%;
}

@container alef-empty-state (inline-size < 30rem) {
  .alef-empty-state > .alef-empty-state__body {
    row-gap: var(--basis-space-row-md);
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-sm);
  }
}
`})))()}export{init_empty_state as n,t};