import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_dialog(){return(init_dialog=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The native dialog sits in the top layer: no z-index is needed, so --utrecht-drawer-z-index is not used.
 * The maximum sizes of the drawer tokens (16rem and 15rem) are too small: the --alef-column-* steps are used.
 * There is always a thin border: in dark mode the shadow is not visible on the backdrop.
 */

.alef-dialog {
  display: contents;
}

.alef-dialog__panel {
  /* The page header is not in here. */
  --alef-sticky-offset: 0px;

  /* Also while it closes: the browser then no longer sees it as modal and would move it in the page. */
  position: fixed;
  inset: 0;
  box-sizing: border-box;
  flex-direction: column;
  padding: 0;
  overflow: auto;
  overscroll-behavior: contain;
  background-color: var(--utrecht-drawer-background-color);
  border-color: var(--utrecht-drawer-border-color);
  border-style: solid;
  border-width: var(--basis-border-width-sm);
  box-shadow: var(--basis-box-shadow-lg);
  color: var(--utrecht-drawer-color);
}

/* Only when open: otherwise display would show the closed dialog. */
.alef-dialog__panel[open] {
  display: flex;
}

/* While it closes, a click goes to the page. */
.alef-dialog__panel:not([open]) {
  pointer-events: none;
}

.alef-dialog--center > .alef-dialog__panel {
  margin: auto;
  inline-size: min(100% - 2 * var(--basis-space-inline-md), var(--alef-column-2xl));
  max-inline-size: none;
  max-block-size: calc(100dvh - 2 * var(--basis-space-block-md));
  border-radius: var(--basis-border-radius-md);
}

.alef-dialog--start > .alef-dialog__panel,
.alef-dialog--end > .alef-dialog__panel {
  margin-block: 0;
  block-size: 100dvh;
  max-block-size: 100dvh;
  inline-size: min(100%, var(--alef-column-xl));
  max-inline-size: 100%;
  border-block-width: 0;
}

.alef-dialog--start > .alef-dialog__panel {
  margin-inline: 0 auto;
  border-inline-start-width: 0;
}

.alef-dialog--end > .alef-dialog__panel {
  margin-inline: auto 0;
  border-inline-end-width: 0;
}

.alef-dialog--bottom > .alef-dialog__panel {
  margin-block: auto 0;
  margin-inline: 0;
  inline-size: 100%;
  max-inline-size: 100%;
  max-block-size: min(90dvh, var(--alef-column-2xl));
  border-block-end-width: 0;
  border-inline-width: 0;
}

.alef-dialog__header {
  display: flex;
  flex: none;
  align-items: flex-start;
  column-gap: var(--basis-space-column-md);
  padding-block: var(--utrecht-drawer-padding-block-start) var(--basis-space-row-md);
  padding-inline: var(--utrecht-drawer-padding-inline-start)
    var(--utrecht-drawer-padding-inline-end);
}

/* Two classes: stronger than the margins of the heading. */
.alef-dialog__header > .alef-dialog__heading {
  flex: 1;
  margin-block: 0;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.alef-dialog__header > .alef-dialog__close {
  flex: none;

  /* The cross is on the line of the title, and at the edge of the content. */
  margin-block: -0.625rem;
  margin-inline-end: -0.75rem;
}

/*
 * The body takes the room that is left and scrolls. It keeps at least two lines: when even that does
 * not fit, the whole panel scrolls, so the title and the actions stay reachable.
 */
.alef-dialog__body {
  flex: 0 1 auto;
  min-block-size: 2lh;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  padding-block: var(--basis-space-row-sm) var(--utrecht-drawer-padding-block-end);
  padding-inline: var(--utrecht-drawer-padding-inline-start)
    var(--utrecht-drawer-padding-inline-end);
}

.alef-dialog__body:focus-visible {
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

/* A side panel is as high as the window: the body fills it and the actions stay at the bottom. */
.alef-dialog--start > .alef-dialog__panel > .alef-dialog__body,
.alef-dialog--end > .alef-dialog__panel > .alef-dialog__body {
  flex-grow: 1;
}

.alef-dialog__content {
  display: flow-root;
}

.alef-dialog__content > :first-child {
  margin-block-start: 0;
}

.alef-dialog__content > :last-child {
  margin-block-end: 0;
}

.alef-dialog__actions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: var(--basis-space-row-md) var(--basis-space-column-md);
  padding-block: var(--basis-space-row-md) var(--utrecht-drawer-padding-block-end);
  padding-inline: var(--utrecht-drawer-padding-inline-start)
    var(--utrecht-drawer-padding-inline-end);
}

.alef-dialog__actions:empty {
  display: none;
}

/* With actions under it, the body needs less room at the end. */
.alef-dialog__body:has(+ .alef-dialog__actions:not(:empty)) {
  padding-block-end: var(--basis-space-row-sm);
}

/* Lines show where the content scrolls under the title and the actions. */
.alef-dialog--scrollable > .alef-dialog__panel > .alef-dialog__body {
  border-block: var(--basis-border-width-sm) solid var(--utrecht-drawer-border-color);
}

/*
 * The backdrop token is the inverse background, which is light in dark mode.
 * color-scheme: light keeps the veil dark in both schemes.
 */
.alef-dialog__panel::backdrop {
  color-scheme: light;
  background-color: var(--utrecht-backdrop-background-color);
  opacity: var(--utrecht-backdrop-opacity);
}

@media (prefers-reduced-transparency: reduce) {
  .alef-dialog__panel::backdrop {
    opacity: var(--utrecht-backdrop-reduced-transparency-opacity);
  }
}

/*
 * A side panel slides in from its side, the bottom panel from below, and the modal fades in and moves up.
 * Closing plays the same way back, faster. \`display\` and \`overlay\` change at the end of the transition, so
 * the panel stays visible while it leaves. A browser without @starting-style or allow-discrete skips the
 * animation. A dialog that is closed when the page loads has nothing to animate: it is not displayed.
 */
@media (prefers-reduced-motion: no-preference) {
  .alef-dialog {
    --alef-dialog-duration: calc(var(--utrecht-backdrop-fade-in-animation-duration) * 0.5);
    --alef-dialog-from: 0 var(--basis-space-block-3xl);
  }

  .alef-dialog:has(> .alef-dialog__panel[open]) {
    --alef-dialog-duration: calc(var(--utrecht-backdrop-fade-in-animation-duration) * 0.75);
  }

  .alef-dialog--start {
    --alef-dialog-from: -100% 0;
  }

  .alef-dialog--end {
    --alef-dialog-from: 100% 0;
  }

  .alef-dialog--start:dir(rtl) {
    --alef-dialog-from: 100% 0;
  }

  .alef-dialog--end:dir(rtl) {
    --alef-dialog-from: -100% 0;
  }

  .alef-dialog--bottom {
    --alef-dialog-from: 0 100%;
  }

  .alef-dialog__panel {
    translate: var(--alef-dialog-from);
    transition:
      translate var(--alef-dialog-duration) ease-in,
      opacity var(--alef-dialog-duration) ease-in,
      display var(--alef-dialog-duration) allow-discrete,
      overlay var(--alef-dialog-duration) allow-discrete;
  }

  .alef-dialog--center > .alef-dialog__panel {
    opacity: 0;
  }

  .alef-dialog__panel::backdrop {
    opacity: 0;
    transition:
      opacity var(--alef-dialog-duration) ease-out,
      display var(--alef-dialog-duration) allow-discrete,
      overlay var(--alef-dialog-duration) allow-discrete;
  }

  .alef-dialog > .alef-dialog__panel[open] {
    opacity: 1;
    translate: none;
    transition-timing-function: ease-out;
  }

  .alef-dialog__panel[open]::backdrop {
    opacity: var(--utrecht-backdrop-opacity);
  }

  @starting-style {
    .alef-dialog > .alef-dialog__panel[open] {
      translate: var(--alef-dialog-from);
    }

    .alef-dialog--center > .alef-dialog__panel[open] {
      opacity: 0;
    }

    .alef-dialog__panel[open]::backdrop {
      opacity: 0;
    }
  }
}

@media (prefers-reduced-motion: no-preference) and (prefers-reduced-transparency: reduce) {
  .alef-dialog__panel[open]::backdrop {
    opacity: var(--utrecht-backdrop-reduced-transparency-opacity);
  }

  @starting-style {
    .alef-dialog__panel[open]::backdrop {
      opacity: 0;
    }
  }
}

/* The page behind an open dialog does not scroll. It works by itself for several dialogs. */
html:has(.alef-dialog__panel:modal) {
  overflow: hidden;
}

html:has(.alef-dialog--gutter > .alef-dialog__panel:modal) {
  scrollbar-gutter: stable;
}

/* Windows High Contrast drops the background and the shadow, so the border shows the edge. */
@media (forced-colors: active) {
  .alef-dialog__panel {
    border-color: CanvasText;
  }
}
`})))()}export{init_dialog as n,t};