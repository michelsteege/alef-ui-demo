import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_icon(){return(init_icon=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * A square box. The font size is the size of the box, so an icon font fills it without its own size.
 * The color is the one of the text around it. The box does not shrink and cuts off what does not fit:
 * the name of a ligature icon stays small when its font does not load.
 */

.alef-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  block-size: 1em;
  inline-size: 1em;
  overflow: hidden;
  font-size: var(--basis-size-icon-md);
  line-height: 1;
  vertical-align: middle;
}

.alef-icon--sm {
  font-size: var(--basis-size-icon-sm);
}

.alef-icon--lg {
  font-size: var(--basis-size-icon-lg);
}

.alef-icon--xl {
  font-size: var(--basis-size-icon-xl);
}

/* The class is repeated to win from the single class of an icon font that sets its own size. */
.alef-icon.alef-icon > * {
  flex: none;
  font-size: inherit;
  line-height: inherit;
}

.alef-icon > svg,
.alef-icon > img {
  block-size: 100%;
  inline-size: 100%;
}
`})))()}export{init_icon as n,t};