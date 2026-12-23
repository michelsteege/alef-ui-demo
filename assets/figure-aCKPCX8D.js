import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_figure(){return(init_figure=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * A grid, so that an image keeps its own width. The column may shrink: a wide table scrolls in its own
 * container and does not make the figure wider.
 * The margin of the browser is removed: the space around a figure is the job of the layout.
 */

.alef-figure {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: var(--todo-figure-row-gap);
  margin: 0;
  min-inline-size: 0;
}

.alef-figure > .alef-figure__caption {
  overflow-wrap: anywhere;
  color: var(--utrecht-figure-caption-color);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--utrecht-figure-caption-font-size);
  line-height: var(--utrecht-figure-caption-line-height);
}
`})))()}export{init_figure as n,t};