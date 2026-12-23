import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_card(){return(init_card=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The parts are matched with child combinators, so a card inside a card keeps its own look.
 * The card has no outer margin: the space around it is the job of the layout.
 */

.alef-card {
  --alef-card-padding-block: var(--rhc-card-padding-block-start);
  --alef-card-padding-inline: var(--rhc-card-padding-inline-start);
  --alef-card-gap: var(--rhc-card-row-gap);
  --alef-card-inner-radius: calc(var(--rhc-card-border-radius) - var(--rhc-card-border-width));

  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  border: var(--rhc-card-border-width) solid var(--rhc-card-border-color);
  border-radius: var(--rhc-card-border-radius);
  background-color: var(--rhc-card-background-color);
  color: var(--rhc-card-color);
  font-size: var(--rhc-card-font-size);
}

.alef-card--sm {
  --alef-card-padding-block: var(--basis-space-block-md);
  --alef-card-padding-inline: var(--basis-space-inline-md);
  --alef-card-gap: var(--basis-space-row-sm);
}

.alef-card--lg {
  --alef-card-padding-block: var(--alef-panel-padding);
  --alef-card-padding-inline: var(--alef-panel-padding);
  --alef-card-gap: var(--basis-space-row-2xl);
}

/* The border is transparent, not absent: Windows High Contrast then still shows the edge. */
.alef-card--filled {
  border-color: var(--basis-color-transparent);
  background-color: var(--basis-color-accent-1-bg-subtle);
}

.alef-card--plain {
  --alef-card-inner-radius: var(--rhc-card-border-radius);

  border-width: 0;
  background-color: var(--basis-color-transparent);
}

.alef-card > .alef-card__body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  row-gap: var(--alef-card-gap);
  box-sizing: border-box;
  min-inline-size: 0;
  padding-block: var(--alef-card-padding-block);
  padding-inline: var(--alef-card-padding-inline);
  overflow-wrap: break-word;
}

.alef-card > .alef-card__body > .alef-card__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--basis-space-row-sm) var(--basis-space-column-md);
}

.alef-card > .alef-card__body > .alef-card__header > * {
  margin-block: 0;
  max-inline-size: 100%;
}

/* The title takes the room that is left. The actions move to the next line when it gets too narrow. */
.alef-card > .alef-card__body > .alef-card__header > :first-child {
  flex: 1 1 10rem;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.alef-card > .alef-card__body > .alef-card__content {
  display: flow-root;
  min-inline-size: 0;
}

.alef-card > .alef-card__body > .alef-card__content > :first-child {
  margin-block-start: 0;
}

.alef-card > .alef-card__body > .alef-card__content > :last-child {
  margin-block-end: 0;
}

/* The automatic margin keeps the footer at the bottom, so footers line up in cards of equal height. */
.alef-card > .alef-card__body > .alef-card__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--basis-space-row-md) var(--basis-space-column-md);
  margin-block: auto 0;
}

.alef-card > .alef-card__body > .alef-card__footer > * {
  min-inline-size: 0;
  max-inline-size: 100%;
  overflow-wrap: anywhere;
}

/* Empty parts take no room. */
.alef-card > .alef-card__body > .alef-card__header:empty,
.alef-card > .alef-card__body > .alef-card__content:empty,
.alef-card > .alef-card__body > .alef-card__footer:empty {
  display: none;
}

/* The lines run from edge to edge. A line only shows between two parts that are filled. */
.alef-card--dividers > .alef-card__body > .alef-card__header:has(~ :not(:empty)),
.alef-card--dividers > .alef-card__body > .alef-card__content:not(:empty) ~ .alef-card__footer {
  margin-inline: calc(-1 * var(--alef-card-padding-inline));
  padding-inline: var(--alef-card-padding-inline);
  border-color: var(--rhc-card-border-color);
  border-style: solid;
  border-width: 0;
}

.alef-card--dividers > .alef-card__body > .alef-card__header:has(~ :not(:empty)) {
  padding-block-end: var(--alef-card-gap);
  border-block-end-width: var(--basis-border-width-sm);
}

.alef-card--dividers > .alef-card__body > .alef-card__content:not(:empty) ~ .alef-card__footer {
  padding-block-start: var(--alef-card-gap);
  border-block-start-width: var(--basis-border-width-sm);
}

/* Media */

.alef-card > .alef-card__media {
  display: block;
  flex: none;
  box-sizing: border-box;
  inline-size: 100%;
  max-inline-size: 100%;
  margin: 0;
  overflow: clip;
  object-fit: cover;
}

.alef-card > .alef-card__media > img,
.alef-card > .alef-card__media > video,
.alef-card > .alef-card__media > svg,
.alef-card > .alef-card__media > picture > img {
  display: block;
  inline-size: 100%;
  max-inline-size: 100%;
  object-fit: cover;
}

.alef-card > .alef-card__media > figcaption {
  padding-block: var(--basis-space-row-sm) 0;
  padding-inline: var(--alef-card-padding-inline);
}

.alef-card--media-top > .alef-card__media {
  border-start-start-radius: var(--alef-card-inner-radius);
  border-start-end-radius: var(--alef-card-inner-radius);
}

/*
 * Next to the content. The body grows much faster than the media, so the media keeps its width. When
 * the body does not fit beside it, the body wraps and the media fills the first line. No query needed.
 * The card clips its corners here, because CSS cannot know whether the line has wrapped.
 */
.alef-card--media-start {
  flex-flow: row wrap;
}

.alef-card--media-start:has(> .alef-card__media) {
  overflow: clip;
}

.alef-card.alef-card--media-start > .alef-card__media {
  flex: 1 1 12rem;
  inline-size: auto;
  min-inline-size: 0;
}

.alef-card.alef-card--media-start > .alef-card__media > img,
.alef-card.alef-card--media-start > .alef-card__media > video,
.alef-card.alef-card--media-start > .alef-card__media > picture > img {
  block-size: 100%;
}

.alef-card--media-start > .alef-card__body {
  flex: 999 1 min(16rem, 100%);
}

/* Only media: all corners follow the card. */
.alef-card--media-top:not(:has(> .alef-card__body > :not(:empty))) > .alef-card__media {
  border-radius: var(--alef-card-inner-radius);
}

/* A card with only media has no empty body. */
.alef-card > .alef-card__body:not(:has(> :not(:empty))) {
  display: none;
}

/*
 * A clickable card. The pseudo-element of the link in the title covers the card: one link, and no click
 * handler. The isolation keeps the z-index of the other controls inside the card.
 */
.alef-card:has(> .alef-card__body > .alef-card__header .alef-card__link) {
  position: relative;
  isolation: isolate;
}

.alef-card > .alef-card__body > .alef-card__header .alef-card__link::after {
  content: '';
  position: absolute;
  inset: 0;
}

/*
 * Other controls sit above the link. No specificity, so a component that positions its own control keeps
 * that position.
 */
:where(
  .alef-card:has(> .alef-card__body > .alef-card__header .alef-card__link)
    > *
    :is(a[href], button, input, select, textarea, label, summary, audio, video, [tabindex]):not(
      .alef-card__link
    )
) {
  position: relative;
  z-index: 1;
}

.alef-card:has(> .alef-card__body > .alef-card__header .alef-card__link):hover {
  border-color: var(--basis-color-accent-1-border-default);
  background-color: var(--rhc-card-hover-background-color);
}

.alef-card:has(> .alef-card__body > .alef-card__header .alef-card__link:active) {
  background-color: var(--rhc-card-active-background-color);
}

.alef-card:hover > .alef-card__body > .alef-card__header .alef-card__link {
  text-decoration-line: var(--rhc-card-hover-text-decoration);
}

.alef-card:has(> .alef-card__body > .alef-card__header .alef-card__link:focus-visible) {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

/* The ring is around the card, not also around the title. The element raises this above the link style. */
.alef-card > .alef-card__body > .alef-card__header a.alef-card__link:focus-visible {
  outline: none;
}

/* Windows High Contrast drops the background, so the border shows that the pointer is on the card. */
@media (forced-colors: active) {
  .alef-card:has(> .alef-card__body > .alef-card__header .alef-card__link):hover {
    border-color: Highlight;
  }
}
`})))()}export{init_card as n,t};