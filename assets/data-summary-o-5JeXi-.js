import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_data_summary(){return(init_data_summary=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The parts are matched with child combinators, so a list inside a list keeps its own look.
 * The list has no outer margin: the space around it is the job of the layout.
 *
 * Below each other is the base. Side by side needs a container query: the list is the container, so the
 * query styles the rows and never the list itself. The columns are on the list and each row takes them
 * over with subgrid, so they line up across all rows.
 */

.alef-data-summary {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  box-sizing: border-box;
  inline-size: 100%;
  min-inline-size: 0;
  margin: 0;
  color: var(--rhc-data-summary-item-color);
  font-family: var(--rhc-data-summary-font-family);
  font-size: var(--rhc-data-summary-font-size);
  line-height: var(--rhc-data-summary-line-height);
}

/* A third column only when a row has an action. */
.alef-data-summary:has(> .alef-data-summary__item > .alef-data-summary__action) {
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) fit-content(33%);
}

/* Containment takes the own width of an element away, so only a list that can change asks for it. */
.alef-data-summary--auto {
  container: alef-data-summary / inline-size;
}

.alef-data-summary > .alef-data-summary__item {
  display: flex;
  flex-direction: column;
  grid-column: 1 / -1;
  min-inline-size: 0;
  border-block-end: var(--rhc-data-summary-item-border-width)
    var(--rhc-data-summary-item-border-block-end-style) var(--rhc-data-summary-item-border-color);
}

.alef-data-summary > .alef-data-summary__item > dt,
.alef-data-summary > .alef-data-summary__item > dd {
  box-sizing: border-box;
  min-inline-size: 0;
  margin: 0;
  overflow-wrap: anywhere;
}

.alef-data-summary > .alef-data-summary__item > dt {
  padding-block: var(--rhc-data-summary-item-key-padding-block-start)
    var(--rhc-data-summary-item-key-padding-block-end);
  padding-inline: var(--rhc-data-summary-item-key-padding-inline-start)
    var(--rhc-data-summary-item-key-padding-inline-end);
  font-weight: var(--rhc-data-summary-item-key-font-weight);
}

.alef-data-summary > .alef-data-summary__item > dd {
  padding-block-start: var(--rhc-data-summary-item-value-padding-block-start);
  padding-inline: var(--rhc-data-summary-item-value-padding-inline-start)
    var(--rhc-data-summary-item-value-padding-inline-end);
  font-weight: var(--rhc-data-summary-item-value-font-weight);
}

.alef-data-summary > .alef-data-summary__item > dd:last-child {
  padding-block-end: var(--rhc-data-summary-item-value-padding-block-end);
}

.alef-data-summary > .alef-data-summary__item > .alef-data-summary__action {
  padding-block-start: var(--rhc-data-summary-item-key-padding-block-end);
  padding-inline: var(--rhc-data-summary-item-action-padding-inline-start)
    var(--rhc-data-summary-item-action-padding-inline-end);
}

.alef-data-summary > .alef-data-summary__item > .alef-data-summary__action:last-child {
  padding-block-end: var(--rhc-data-summary-item-action-padding-block-end);
}

/* A link on its own is a target of at least 24 by 24 pixels. */
.alef-data-summary > .alef-data-summary__item > .alef-data-summary__action > a {
  display: inline-block;
  min-block-size: 1.5rem;
  min-inline-size: 1.5rem;
}

@container alef-data-summary (inline-size >= 36rem) {
  .alef-data-summary--auto > .alef-data-summary__item {
    display: grid;
    grid-template-columns: subgrid;

    /*
     * The label and the action span all rows. Their extra height goes to the flexible last row, so
     * the values stay close together, also below a label of two lines.
     */
    grid-template-rows: repeat(12, auto) 1fr;
    align-content: start;
    align-items: start;
  }

  .alef-data-summary--auto > .alef-data-summary__item > dt {
    grid-area: 1 / 1 / -1;
    padding-block: var(--rhc-data-summary-item-key-row-padding-block-start)
      var(--rhc-data-summary-item-key-row-padding-block-end);
    padding-inline: var(--rhc-data-summary-item-key-row-padding-inline-start)
      var(--rhc-data-summary-item-key-row-padding-inline-end);
  }

  /* More values stand below each other in the second column, without space between them. */
  .alef-data-summary--auto > .alef-data-summary__item > dd {
    grid-column: 2;
    padding-block: 0;
    padding-inline: var(--rhc-data-summary-item-value-row-padding-inline-start)
      var(--rhc-data-summary-item-value-row-padding-inline-end);
  }

  .alef-data-summary--auto > .alef-data-summary__item > dt + dd {
    padding-block-start: var(--rhc-data-summary-item-value-row-padding-block-start);
  }

  .alef-data-summary--auto
    > .alef-data-summary__item
    > dd:not(.alef-data-summary__action, :has(~ dd:not(.alef-data-summary__action))) {
    padding-block-end: var(--rhc-data-summary-item-value-row-padding-block-end);
  }

  .alef-data-summary--auto > .alef-data-summary__item > .alef-data-summary__action {
    grid-area: 1 / 3 / -1;
    padding-block: var(--rhc-data-summary-item-action-row-padding-block-start)
      var(--rhc-data-summary-item-action-row-padding-block-end);
    padding-inline: var(--rhc-data-summary-item-action-row-padding-inline-start)
      var(--rhc-data-summary-item-action-row-padding-inline-end);
    text-align: end;
  }
}

/*
 * Compact sets the tokens of the parts again, so the rules above stay the same. The label column is as
 * wide as the longest label, up to 40%.
 */
.alef-data-summary--compact {
  --rhc-data-summary-item-border-width: 0;
  --rhc-data-summary-item-key-padding-block-start: var(--basis-space-block-xs);
  --rhc-data-summary-item-key-padding-block-end: 0;
  --rhc-data-summary-item-value-padding-block-start: 0;
  --rhc-data-summary-item-value-padding-block-end: 0;
  --rhc-data-summary-item-action-padding-block-end: 0;
  --rhc-data-summary-item-key-row-padding-block-start: var(--basis-space-block-2xs);
  --rhc-data-summary-item-key-row-padding-block-end: var(--basis-space-block-2xs);
  --rhc-data-summary-item-value-row-padding-block-start: var(--basis-space-block-2xs);
  --rhc-data-summary-item-value-row-padding-block-end: var(--basis-space-block-2xs);
  --rhc-data-summary-item-action-row-padding-block-start: var(--basis-space-block-2xs);
  --rhc-data-summary-item-action-row-padding-block-end: var(--basis-space-block-2xs);

  grid-template-columns: fit-content(40%) minmax(0, 1fr);
}

.alef-data-summary--compact:has(> .alef-data-summary__item > .alef-data-summary__action) {
  grid-template-columns: fit-content(40%) minmax(0, 1fr) fit-content(33%);
}
`})))()}export{init_data_summary as n,t};