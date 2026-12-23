import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_page_header(){return(init_page_header=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The line spans the full width, the inner box lines up with Container and the page footer.
 */

.alef-page-header {
  /* The header draws the line: a navigation bar inside it must not add a second one. */
  --rhc-navigation-bar-border-block-end-width: 0;

  box-sizing: border-box;
  display: block;
  inline-size: 100%;
  min-inline-size: 0;
  background-color: var(--rhc-page-header-background-color);
  border-block-end: var(--basis-border-width-sm) solid var(--basis-color-accent-1-border-subtle);
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  overflow-wrap: break-word;
}

.alef-page-header__inner {
  box-sizing: border-box;
  display: flex;
  flex-flow: row wrap;
  align-items: center;
  column-gap: var(--basis-space-column-3xl);
  inline-size: 100%;
  max-inline-size: var(--basis-page-max-inline-size);
  margin-inline: auto;
  padding-inline: var(--alef-page-padding-inline);
}

.alef-page-header__logo {
  display: flex;
  flex: none;
  min-inline-size: 0;
  max-inline-size: 100%;
  padding-block: var(--basis-space-block-lg);
}

.alef-page-header__logo:empty {
  display: none;
}

/* A logo in the middle has a line of its own. */
.alef-page-header--logo-center .alef-page-header__logo {
  flex: 1 0 100%;
  justify-content: center;
}

.alef-page-header__logo > * {
  display: inline-flex;
  min-inline-size: 0;
  max-inline-size: 100%;
  margin: 0;
  color: var(--basis-color-accent-1-color-default);
}

.alef-page-header__logo img,
.alef-page-header__logo svg {
  max-inline-size: 100%;
  block-size: auto;
}

.alef-page-header__logo > :focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}

/*
 * Beside the logo, and below it when there is no room for the links (the
 * threshold of the bar). A navigation has its own inline space: its text lines up with the logo and the page content.
 */
.alef-page-header__inner > nav {
  flex: 1 1 40rem;
  min-inline-size: 0;
  margin-inline: calc(-1 * var(--basis-space-inline-lg));
}

/* Above the content that sticks below it, under everything that floats. */
.alef-page-header--sticky {
  position: sticky;
  z-index: 10;
  inset-block-start: 0;
}

.alef-page-header--hidden {
  transform: translateY(-100%);
}

/* An open menu can be taller than the window: then the header itself scrolls. */
.alef-page-header--sticky:has([aria-expanded='true']) {
  max-block-size: 100dvh;
  overflow-y: auto;
}

@media (prefers-reduced-motion: no-preference) {
  .alef-page-header--sticky {
    transition: transform 0.2s ease;
  }
}

@media print {
  .alef-page-header--sticky {
    position: static;
    transform: none;
  }
}
`})))()}export{t as n,init_page_header as t};