import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_filter_bar(){return(init_filter_bar=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The fields stand on one line at the bottom, so a field with a hint lines up with one without.
 * Too narrow: they wrap, without asking the viewport.
 */

.alef-filter-bar {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--basis-space-row-xl) var(--basis-space-column-xl);
  min-inline-size: 0;
  margin: 0;
}

.alef-filter-bar > * {
  min-inline-size: 0;
  max-inline-size: 100%;
}

/* As high as a field, so a switch or a link stands in the middle of the line. */
.alef-filter-bar > [alef-filter-bar-actions] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--basis-space-row-md) var(--basis-space-column-md);
  min-block-size: var(--basis-pointer-target-min-block-size);
  margin-inline-start: auto;
}
`})))()}export{init_filter_bar as n,t};