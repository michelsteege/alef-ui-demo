import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_page_footer(){return(init_page_footer=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The light compact tokens, lined up with Container and the page header.
 * Columns, bottom line and lists are plain elements of the app, found by attribute.
 */

.alef-page-footer {
  box-sizing: border-box;
  display: block;
  inline-size: 100%;
  min-inline-size: 0;
  background-color: var(--rhc-page-footer-compact-background-color);
  border-block-start: var(--basis-border-width-sm) solid var(--basis-color-accent-1-border-subtle);
  container: alef-page-footer / inline-size;
  color: var(--rhc-page-footer-compact-color);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
  overflow-wrap: anywhere;
}

.alef-page-footer__inner {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  row-gap: var(--rhc-page-footer-secondary-row-gap);
  inline-size: 100%;
  max-inline-size: var(--basis-page-max-inline-size);
  margin-inline: auto;
  padding-block: var(--basis-space-block-4xl);
  padding-inline: var(--alef-page-padding-inline);
}

.alef-page-footer__columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--alef-column-md)), 1fr));
  gap: var(--rhc-page-footer-navigation-bar-row-gap)
    var(--rhc-page-footer-navigation-bar-column-gap);
}

.alef-page-footer__columns:empty {
  display: none;
}

.alef-page-footer [alef-page-footer-column] {
  display: flex;
  flex-direction: column;
  row-gap: var(--basis-space-row-sm);
  min-inline-size: 0;
}

.alef-page-footer [alef-page-footer-column] > * {
  margin: 0;
  overflow-wrap: anywhere;
}

/* At the end of the row, in line with the edge of the content. Below each other it stays at the start. */
@container alef-page-footer (inline-size >= 40rem) {
  .alef-page-footer [alef-page-footer-column='end'] {
    justify-self: end;
  }
}

.alef-page-footer [alef-page-footer-bottom] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--basis-space-row-sm) var(--rhc-page-footer-navigation-bar-column-gap);
  min-inline-size: 0;
  margin: 0;
}

/* A separator only when there is something above it. */
.alef-page-footer__columns:not(:empty) + [alef-page-footer-bottom] {
  border-block-start: var(--basis-border-width-sm) solid var(--basis-color-accent-1-border-subtle);
  padding-block-start: var(--basis-space-block-lg);
}

.alef-page-footer [alef-page-footer-links] {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.alef-page-footer [alef-page-footer-bottom] [alef-page-footer-links],
.alef-page-footer [alef-page-footer-bottom][alef-page-footer-links] {
  flex-flow: row wrap;
  column-gap: var(--rhc-page-footer-navigation-bar-column-gap);
}

.alef-page-footer [alef-page-footer-links] > li {
  min-inline-size: 0;
  max-inline-size: 100%;
}

.alef-page-footer [alef-page-footer-links] > li > a {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--rhc-page-footer-navigation-bar-link-min-block-size);
  overflow-wrap: anywhere;
  text-decoration-line: var(--rhc-page-footer-navigation-bar-link-text-decoration-line);
}

.alef-page-footer [alef-page-footer-links] > li > a:hover {
  text-decoration-line: underline;
}
`})))()}export{t as n,init_page_footer as t};