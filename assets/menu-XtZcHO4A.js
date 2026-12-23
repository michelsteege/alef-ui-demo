import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_menu(){return(init_menu=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The menu is a popover in the top layer. The script sets left and top, the only physical properties here.
 * Without popover (Firefox 120 to 124) it is a fixed box with a z-index.
 * The group tokens of the listbox are not used (a menu has no group labels), so their margins neither.
 * The padding of an option is smaller than the listbox tokens: a menu is compact.
 */

.alef-menu {
  position: fixed;
  z-index: 100;
  inset: auto;
  display: none;
  box-sizing: border-box;
  flex-direction: column;
  margin: 0;
  overflow: auto;
  overscroll-behavior: contain;
  inline-size: max-content;
  min-inline-size: min(12rem, calc(100vw - 16px));
  max-inline-size: min(var(--utrecht-listbox-inline-size), calc(100vw - 16px));
  block-size: fit-content;
  max-block-size: min(var(--utrecht-listbox-max-block-size), calc(100vh - 16px));
  padding-block: var(--utrecht-listbox-padding-block-start) var(--utrecht-listbox-padding-block-end);
  padding-inline: var(--utrecht-listbox-padding-inline-start)
    var(--utrecht-listbox-padding-inline-end);
  border: var(--utrecht-listbox-border-width) solid var(--utrecht-listbox-border-color);
  border-radius: var(--utrecht-listbox-border-radius);
  background-color: var(--utrecht-listbox-background-color);
  box-shadow: var(--basis-box-shadow-lg);
  color: var(--utrecht-listbox-option-color);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  font-weight: var(--utrecht-listbox-font-weight);
  line-height: var(--basis-text-line-height-md);
  text-align: start;
}

.alef-menu--open {
  display: flex;
}

/*
 * The menu comes in from the side of its anchor. The script sets the side after it measured and
 * placed the menu, so the motion does not change the measurement. The fade starts visible, so the
 * menu is there at once, also for a test of an app. Closing is at once.
 */
@media (prefers-reduced-motion: no-preference) {
  .alef-menu--open[data-alef-side='block-end'] {
    animation: alef-menu-down 0.15s ease-out;
  }

  .alef-menu--open[data-alef-side='block-start'] {
    animation: alef-menu-up 0.15s ease-out;
  }
}

@keyframes alef-menu-down {
  from {
    opacity: 0.4;
    transform: translateY(-4px);
  }
}

@keyframes alef-menu-up {
  from {
    opacity: 0.4;
    transform: translateY(4px);
  }
}

.alef-menu__item {
  display: flex;
  flex: none;
  align-items: center;
  box-sizing: border-box;
  column-gap: var(--basis-space-column-sm);
  inline-size: 100%;
  min-block-size: var(--utrecht-listbox-option-min-block-size);
  margin: 0;
  padding-block: var(--basis-space-block-xs);
  padding-inline: var(--basis-space-inline-md);
  border: 0;
  background-color: var(--utrecht-listbox-option-background-color);
  color: var(--utrecht-listbox-option-color);
  font: inherit;
  text-align: start;
  text-decoration: none;
  cursor: var(--basis-action-activate-cursor);
}

/* The display of an item would win over the attribute. */
.alef-menu__item[hidden] {
  display: none;
}

.alef-menu__item:hover,
.alef-menu__item:focus {
  background-color: var(--utrecht-listbox-option-hover-background-color);
  color: var(--utrecht-listbox-option-hover-color);
}

.alef-menu__item--danger,
.alef-menu__item--danger:hover,
.alef-menu__item--danger:focus {
  color: var(--basis-color-negative-color-default);
}

/* A lighter fill than the other items: on the hover color the red text has too little contrast. */
.alef-menu__item--danger:hover,
.alef-menu__item--danger:focus {
  background-color: var(--basis-color-default-bg-subtle);
}

.alef-menu__item[aria-disabled='true'] {
  background-color: var(--utrecht-listbox-option-background-color);
  color: var(--basis-color-disabled-color-default);
  cursor: default;
}

/* The outline lies inside the item: outside it, the scroll area of the menu would cut it off. */
.alef-menu__item:focus-visible,
.alef-menu__item--danger:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

.alef-menu__label {
  flex: 1;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.alef-menu__label > alef-icon {
  margin-inline-end: var(--basis-space-column-sm);
}

/* The column for check marks, only in a menu that has options, so all texts line up. */
.alef-menu__check {
  display: none;
  flex: none;
  justify-content: center;
  align-items: center;
  inline-size: 1em;
  block-size: 1em;
}

.alef-menu:has(> .alef-menu__item[aria-checked], > [role='group'] > [aria-checked])
  .alef-menu__check {
  display: inline-flex;
}

/* A check mark and a dot are shapes, drawn with borders: they stay in Windows High Contrast. */
[aria-checked='true'] > .alef-menu__check::before {
  content: '';
}

[role='menuitemcheckbox'][aria-checked='true'] > .alef-menu__check::before {
  inline-size: 0.3em;
  block-size: 0.6em;
  border: solid currentcolor;
  border-width: 0 0.15em 0.15em 0;
  transform: translateY(-0.08em) rotate(45deg);
}

[role='menuitemradio'][aria-checked='true'] > .alef-menu__check::before {
  border: 0.25em solid currentcolor;
  border-radius: var(--basis-border-radius-round);
}

.alef-menu__shortcut {
  flex: none;

  /* Room on top of the gap, so the keys do not read as part of the text. */
  margin-inline-start: var(--basis-space-column-lg);
  color: var(--basis-color-default-color-default);
  font-size: var(--basis-text-font-size-sm);
}

.alef-menu__item:focus-visible > .alef-menu__shortcut {
  color: inherit;
}

.alef-menu__item[aria-disabled='true'] > .alef-menu__shortcut {
  color: inherit;
}

.alef-menu__separator {
  flex: none;
  margin-block: var(--basis-space-block-2xs);
  margin-inline: 0;
  border: 0;
  border-block-start: var(--utrecht-listbox-border-width) solid var(--utrecht-listbox-border-color);
}

@media (forced-colors: active) {
  .alef-menu__item:hover,
  .alef-menu__item:focus {
    outline: var(--basis-focus-outline-width) solid Highlight;
    outline-offset: calc(-1 * var(--basis-focus-outline-width));
  }

  .alef-menu__item[aria-disabled='true'] {
    color: GrayText;
  }
}
`})))()}export{t as n,init_menu as t};