import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_toast(){return(init_toast=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The list is a popover in the top layer, at the bottom of the window. Without popover (Firefox 120
 * to 124) it is a fixed box with a z-index. Narrow: a toast fills the width. Wide: it stays at the end.
 * The list lets every click through, only the toasts themselves take it.
 */

.alef-toast__host {
  display: contents;
}

/* Out of the flow, so it takes no room in a layout or a dialog. */
.alef-toast {
  position: absolute;
  inline-size: 0;
  block-size: 0;
  color: var(--basis-color-default-color-default);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
  text-align: start;
}

/* For a screen reader only. */
.alef-toast__status {
  position: absolute;
  overflow: hidden;
  clip-path: inset(50%);
  inline-size: 1px;
  block-size: 1px;
  white-space: nowrap;
}

.alef-toast__list {
  position: fixed;
  z-index: 100;
  inset: auto 0 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  box-sizing: border-box;
  inline-size: auto;
  block-size: fit-content;
  max-block-size: 100%;
  overflow: hidden auto;
  margin: 0;
  padding-block: var(--basis-space-block-md);
  padding-inline: var(--basis-space-inline-md);
  border: 0;
  background: transparent;
  color: inherit;
  list-style: none;
  pointer-events: none;
}

.alef-toast__item {
  display: grid;
  flex: none;
  grid-template-rows: 1fr;
  grid-template-columns: minmax(0, 1fr);
  inline-size: 100%;
  max-inline-size: 26rem;
  pointer-events: auto;
}

.alef-toast__item + .alef-toast__item {
  margin-block-start: var(--basis-space-block-md);
}

.alef-toast__card {
  min-block-size: 0;
  border-radius: var(--utrecht-alert-border-radius);
  box-shadow: var(--basis-box-shadow-lg);
}

.alef-toast__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  /* The second part takes back the negative margin of the buttons when they wrap below the text. */
  gap: calc(var(--basis-space-block-xs) + (var(--basis-pointer-target-min-block-size) - 1lh) / 2)
    var(--basis-space-column-sm);
}

.alef-toast__row > .alef-toast__text {
  flex: 1 1 10rem;
  min-inline-size: 0;
  margin: 0;
}

.alef-toast__buttons {
  display: flex;
  align-items: center;
  column-gap: var(--basis-space-column-sm);
  max-inline-size: 100%;

  /* A button takes one line of room, so one line of text stays level with the icon. */
  margin-block: calc((1lh - var(--basis-pointer-target-min-block-size)) / 2);
  margin-inline-start: auto;
}

/*
 * In: the toast fades in and moves up. Out: it fades and then gives up its room, so the toasts above
 * slide down and do not jump.
 */
@media (prefers-reduced-motion: no-preference) {
  .alef-toast__item--enter {
    animation: alef-toast-in 0.15s ease-out;
  }

  .alef-toast__item--leave {
    animation: alef-toast-out 0.25s ease-out forwards;
    pointer-events: none;
  }

  .alef-toast__item--leave > .alef-toast__card {
    overflow: hidden;
  }
}

@keyframes alef-toast-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

@keyframes alef-toast-out {
  40% {
    grid-template-rows: 1fr;
    opacity: 0;
  }

  100% {
    grid-template-rows: 0fr;
    margin-block-start: 0;
    opacity: 0;
  }
}
`})))()}export{t as n,init_toast as t};