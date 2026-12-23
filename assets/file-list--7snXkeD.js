import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_file_list(){return(init_file_list=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * One box per file: the texts in the first column, the remove button in the second.
 * The file tokens with "input" in their name belong to File input.
 */

.alef-file-list {
  display: block;
  min-inline-size: 0;
}

/* No files: no box, so a layout gives it no gap either. */
.alef-file-list--empty {
  display: none;
}

.alef-file-list__list {
  display: flex;
  flex-direction: column;
  row-gap: var(--basis-space-row-md);
  margin-block: 0;
  margin-inline: 0;
  padding-inline: 0;
  list-style: none;
}

.alef-file-list__item {
  display: flex;
  align-items: flex-start;
  column-gap: var(--rhc-file-column-gap);
  box-sizing: border-box;

  /* On a filled surface the subtitle color misses 4.5:1, so the box brings its own background. */
  background-color: var(--basis-color-default-bg-document);
  border-color: var(--rhc-file-border-color);
  border-radius: var(--rhc-file-border-radius);
  border-style: var(--rhc-file-border-style);
  border-width: var(--rhc-file-border-width);
  color: var(--basis-color-default-color-default);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
  padding-block: var(--rhc-file-padding-block-start) var(--rhc-file-padding-block-end);
  padding-inline: var(--rhc-file-padding-inline-start) var(--rhc-file-padding-inline-end);
}

/* A thick line at the start, so the error does not rest on color alone. */
.alef-file-list__item--error {
  border-color: var(--rhc-file-error-border-color);
  border-inline-start-width: var(--basis-border-width-lg);
}

.alef-file-list__main {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  row-gap: var(--basis-space-row-sm);
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.alef-file-list__name {
  font-weight: var(--basis-text-font-weight-bold);
}

.alef-file-list__meta {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--basis-space-column-lg);
  color: var(--rhc-file-subtitle-color);
  font-size: var(--basis-text-font-size-sm);
  line-height: var(--basis-text-line-height-sm);
}

.alef-file-list__error {
  display: flex;
  align-items: flex-start;
  column-gap: var(--basis-space-column-sm);
  color: var(--basis-color-negative-color-default);
}

.alef-file-list__remove {
  flex: none;
}

/* The icon sits in the middle of the first line. */
.alef-file-list__error > :first-child {
  margin-block-start: calc((1lh - var(--basis-size-icon-sm)) / 2);
}

@media (prefers-reduced-motion: no-preference) {
  .alef-file-list__item--new {
    animation: alef-file-list-in 0.15s ease-out;
  }
}

@keyframes alef-file-list-in {
  from {
    opacity: 0.4;
    transform: translateY(-4px);
  }
}

/* Windows High Contrast drops the colors. The thick line stays. */
@media (forced-colors: active) {
  .alef-file-list__item {
    border-color: CanvasText;
  }
}
`})))()}export{init_file_list as n,t};