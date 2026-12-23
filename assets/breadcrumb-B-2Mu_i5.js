import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_breadcrumb(){return(init_breadcrumb=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The path is a wrapping row. A separator is part of the item after it, so the two never part.
 * The separator is a chevron made of two borders: no text, so nothing is read aloud, and borders
 * stay visible in forced colors. Logical borders plus the mirrored turn point it the other way
 * in right-to-left text.
 * The item padding is on the link, so it is part of the click target.
 */

.alef-breadcrumb {
  min-inline-size: 0;
  font-family: var(--utrecht-breadcrumb-nav-font-family);
  font-size: var(--utrecht-breadcrumb-nav-font-size);
  line-height: var(--utrecht-breadcrumb-nav-line-height);
}

.alef-breadcrumb > ol {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
  list-style: none;
}

.alef-breadcrumb > ol > li {
  display: flex;
  align-items: center;
  min-inline-size: 0;
  max-inline-size: 100%;
}

.alef-breadcrumb > ol > li + li::before {
  content: '';
  flex: none;
  box-sizing: border-box;

  /* Room on both sides, so the focus ring of a neighbor does not cover the separator. */
  margin-inline: calc(var(--basis-focus-outline-width) + var(--basis-focus-outline-offset));
  inline-size: calc(var(--utrecht-breadcrumb-nav-separator-icon-size) / 3);
  block-size: calc(var(--utrecht-breadcrumb-nav-separator-icon-size) / 3);
  border-block-start: var(--basis-border-width-md) solid
    var(--utrecht-breadcrumb-nav-separator-color);
  border-inline-end: var(--basis-border-width-md) solid
    var(--utrecht-breadcrumb-nav-separator-color);
  transform: rotate(45deg);
}

.alef-breadcrumb > ol > li + li:dir(rtl)::before {
  transform: rotate(-45deg);
}

/* A crumb is a link, or a span for a current page without a link. */
.alef-breadcrumb > ol > li > a,
.alef-breadcrumb > ol > li > span {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  min-inline-size: 0;
  min-block-size: var(--utrecht-breadcrumb-nav-min-block-size);
  padding-block: var(--utrecht-breadcrumb-nav-item-padding-block-start)
    var(--utrecht-breadcrumb-nav-item-padding-block-end);
  padding-inline: var(--utrecht-breadcrumb-nav-item-padding-inline-start)
    var(--utrecht-breadcrumb-nav-item-padding-inline-end);
  overflow-wrap: anywhere;
}

.alef-breadcrumb > ol > li:first-child > a,
.alef-breadcrumb > ol > li:first-child > span {
  padding-inline-start: var(--utrecht-breadcrumb-nav-item-first-padding-inline-start);
}

.alef-breadcrumb__link {
  color: var(--utrecht-breadcrumb-nav-link-color);
  text-decoration-line: var(--utrecht-breadcrumb-nav-link-text-decoration);
}

.alef-breadcrumb__link:hover {
  color: var(--utrecht-breadcrumb-nav-link-hover-color);
  text-decoration-line: var(--utrecht-breadcrumb-nav-link-hover-text-decoration);
}

.alef-breadcrumb__link:active {
  color: var(--utrecht-breadcrumb-nav-link-active-color);
  text-decoration-line: var(--utrecht-breadcrumb-nav-link-active-text-decoration);
}

/* The current page: another color and no line, so the difference is not color alone. */
.alef-breadcrumb > ol > li > [aria-current='page'] {
  font-weight: var(--utrecht-breadcrumb-nav-link-current-font-weight);
}

.alef-breadcrumb > ol > li > span[aria-current='page'],
.alef-breadcrumb__link[aria-current='page'] {
  color: var(--rhc-breadcrumb-nav-link-current-color);
  text-decoration-line: none;
}

.alef-breadcrumb__link[aria-current='page']:hover {
  text-decoration-line: var(--utrecht-breadcrumb-nav-link-hover-text-decoration);
}

.alef-breadcrumb__link:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);
  outline-offset: var(--basis-focus-outline-offset);
}
`})))()}export{init_breadcrumb as n,t};