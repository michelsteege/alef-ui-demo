import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_button_group(){return(init_button_group=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The buttons are matched as elements with a child combinator: a group only styles its own buttons.
 * Other children, such as the menu of a split button, do not change the corners.
 * The group has no outer margin: the space around it is the job of the layout.
 */

.alef-button-group {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  gap: var(--utrecht-action-group-row-gap) var(--utrecht-action-group-column-gap);
  min-inline-size: 0;
  padding-block: var(--utrecht-action-group-padding-block-start)
    var(--utrecht-action-group-padding-block-end);
  background-color: var(--utrecht-action-group-background-color);
}

.alef-button-group > button {
  max-inline-size: 100%;
  overflow-wrap: anywhere;
}

/* A button with an icon is a flex box, which would win from the hidden attribute. */
.alef-button-group > button[hidden] {
  display: none;
}

/*
 * Attached. Every button moves one border width back, so two borders become one line, also between
 * lines when the buttons wrap. The same room on the group keeps the first ones inside it.
 */
.alef-button-group--attached {
  gap: 0;
  padding-block-start: calc(
    var(--utrecht-action-group-padding-block-start) + var(--nl-button-default-border-width)
  );
  padding-inline-start: var(--nl-button-default-border-width);
}

.alef-button-group--attached > button {
  margin-block: calc(-1 * var(--nl-button-default-border-width)) 0;
  margin-inline: calc(-1 * var(--nl-button-default-border-width)) 0;
}

/*
 * A button that needs its whole border or ring lies above its neighbours. Flex items take a z-index
 * without a position.
 */
.alef-button-group--attached > button:hover {
  z-index: 1;
}

.alef-button-group--attached > button[aria-pressed='true'] {
  z-index: 2;
}

.alef-button-group--attached > button:focus-visible {
  z-index: 3;
}

/* Only the outer corners are round. Hidden buttons do not count. */
.alef-button-group--attached > button:not([hidden]) ~ button {
  border-start-start-radius: 0;
  border-end-start-radius: 0;

  /*
   * A primary button has a transparent border, so two of them would look like one. From the second
   * button on, the start side of that border gets the color of the text on the fill. A border-color
   * has no logical values, so right to left has its own rule below. Other appearances do not read
   * these tokens.
   */
  --alef-button-group-divider: var(--basis-color-transparent) var(--basis-color-transparent)
    var(--basis-color-transparent) var(--basis-color-default-inverse-color-document);
  --nl-button-primary-border-color: var(--alef-button-group-divider);
  --nl-button-primary-hover-border-color: var(--alef-button-group-divider);
  --nl-button-primary-active-border-color: var(--alef-button-group-divider);
  --nl-button-primary-disabled-border-color: var(--alef-button-group-divider);
}

.alef-button-group--attached > button:has(~ button:not([hidden])) {
  border-start-end-radius: 0;
  border-end-end-radius: 0;
}

.alef-button-group--attached > button:not([hidden]) ~ button:dir(rtl) {
  --alef-button-group-divider: var(--basis-color-transparent)
    var(--basis-color-default-inverse-color-document) var(--basis-color-transparent)
    var(--basis-color-transparent);
}
`})))()}export{init_button_group as n,t};