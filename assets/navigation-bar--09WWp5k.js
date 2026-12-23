import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_navigation_bar(){return(init_navigation_bar=e((()=>{t=`/*
 * Encapsulation is None, so token names stay as they are in the theme.
 * The bar is a wrapping row of lists. A second list moves to the end with an auto margin.
 * The current page is bold with a line under it, so it does not depend on color alone.
 * Links have a minimum height, not a fixed one, so long labels and wrapped rows can grow.
 *
 * The wrapper around the lists does not exist for the layout (display: contents), except in a
 * collapsible bar that is narrow. "Narrow" is the width of the bar itself (a container query),
 * not of the viewport. The threshold is a fixed 40rem: a custom property, so also a token,
 * cannot be used in the condition of a container query.
 */

.alef-navigation-bar {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--rhc-navigation-bar-column-gap);
  min-inline-size: 0;
  background-color: var(--rhc-navigation-bar-background-color);
  border-block-end: var(--rhc-navigation-bar-border-block-end-width) solid
    var(--rhc-navigation-bar-border-color);
  font-family: var(--rhc-navigation-bar-item-font-family);
  font-size: var(--rhc-navigation-bar-item-font-size);
  line-height: var(--rhc-navigation-bar-item-line-height);
}

.alef-navigation-bar__menu {
  display: contents;
}

.alef-navigation-bar__menu > ul {
  display: flex;
  flex-wrap: wrap;
  min-inline-size: 0;
  max-inline-size: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.alef-navigation-bar__menu > ul + ul {
  margin-inline-start: auto;
}

.alef-navigation-bar__menu > ul > li {
  display: flex;
  min-inline-size: 0;
}

.alef-navigation-bar__link {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  min-inline-size: 0;
  min-block-size: max(
    var(--rhc-navigation-bar-block-size),
    var(--basis-pointer-target-min-block-size)
  );
  padding-inline: var(--rhc-navigation-bar-item-padding-inline-start)
    var(--rhc-navigation-bar-item-padding-inline-end);
  background-color: var(--rhc-navigation-bar-link-background-color);

  /* Always there, so the text of the current page does not move. */
  border-block-end: var(--rhc-navigation-bar-link-current-border-block-end-width) solid transparent;
  color: var(--rhc-navigation-bar-link-color);
  font-weight: var(--rhc-navigation-bar-item-font-weight);
  overflow-wrap: anywhere;
  text-decoration-line: none;
}

.alef-navigation-bar__link:hover {
  background-color: var(--rhc-navigation-bar-link-hover-background-color);
  color: var(--rhc-navigation-bar-link-hover-color);
}

.alef-navigation-bar__link:active {
  background-color: var(--rhc-navigation-bar-link-active-background-color);
  color: var(--rhc-navigation-bar-link-active-color);
}

.alef-navigation-bar__link[aria-current='page'] {
  border-block-end-color: var(--rhc-navigation-bar-link-current-border-color);
  font-weight: var(--rhc-navigation-bar-link-current-font-weight);
}

.alef-navigation-bar__link[aria-current='page']:hover {
  border-block-end-color: var(--rhc-navigation-bar-link-current-hover-border-color);
}

.alef-navigation-bar__link[aria-current='page']:active {
  border-block-end-color: var(--rhc-navigation-bar-link-current-active-border-color);
}

.alef-navigation-bar__link:focus-visible {
  background-color: var(--basis-focus-background-color);
  color: var(--basis-focus-color);
  outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style)
    var(--basis-focus-outline-color);

  /* Inside the link: in a narrow page header the link touches the edge of the window. */
  outline-offset: calc(-1 * var(--basis-focus-outline-width));
}

/* Size containment only when needed: a bar without a menu keeps its own intrinsic width. */
.alef-navigation-bar--collapsible {
  container: alef-navigation-bar / inline-size;
}

.alef-navigation-bar > .alef-navigation-bar__toggle {
  display: none;
}

@container alef-navigation-bar (inline-size < 40rem) {
  /* The text of the button lines up with the text of the links. */
  .alef-navigation-bar--ready > .alef-navigation-bar__toggle {
    display: inline-flex;
    max-inline-size: 100%;
    padding-inline: var(--rhc-navigation-bar-item-padding-inline-start)
      var(--rhc-navigation-bar-item-padding-inline-end);
    overflow-wrap: anywhere;
  }

  .alef-navigation-bar--ready > .alef-navigation-bar__menu {
    display: none;
  }

  .alef-navigation-bar--ready.alef-navigation-bar--open > .alef-navigation-bar__menu {
    display: block;
    flex-basis: 100%;
    min-inline-size: 0;
  }

  /* The links come in when the menu opens. Closing is at once. */
  @media (prefers-reduced-motion: no-preference) {
    .alef-navigation-bar--ready.alef-navigation-bar--open > .alef-navigation-bar__menu {
      transition:
        opacity 0.15s ease-out,
        transform 0.15s ease-out;

      @starting-style {
        opacity: 0.4;
        transform: translateY(-4px);
      }
    }
  }

  .alef-navigation-bar--ready .alef-navigation-bar__menu > ul {
    flex-direction: column;
    margin-inline: 0;
    border-block-start: var(--basis-border-width-sm) solid var(--rhc-navigation-bar-border-color);
  }

  .alef-navigation-bar--ready .alef-navigation-bar__menu > ul > li {
    flex-direction: column;
  }

  /*
   * Below each other the line of the current page is at the start, not below. Only the current
   * page has a border: in forced colors a transparent one would show on every link.
   */
  .alef-navigation-bar--ready .alef-navigation-bar__link {
    border-block-end-width: 0;
  }

  .alef-navigation-bar--ready .alef-navigation-bar__link[aria-current='page'] {
    padding-inline-start: calc(
      var(--rhc-navigation-bar-item-padding-inline-start) -
        var(--rhc-navigation-bar-link-current-border-block-end-width)
    );
    border-inline-start: var(--rhc-navigation-bar-link-current-border-block-end-width) solid
      var(--rhc-navigation-bar-link-current-border-color);
  }

  .alef-navigation-bar--ready .alef-navigation-bar__link[aria-current='page']:hover {
    border-inline-start-color: var(--rhc-navigation-bar-link-current-hover-border-color);
  }

  .alef-navigation-bar--ready .alef-navigation-bar__link[aria-current='page']:active {
    border-inline-start-color: var(--rhc-navigation-bar-link-current-active-border-color);
  }

  /* Inside the button, like the links: at the edge of the window nothing cuts it off. */
  .alef-navigation-bar--ready > .alef-navigation-bar__toggle:focus-visible {
    outline-offset: calc(-1 * var(--basis-focus-outline-width));
  }
}

/* Forced colors paint a transparent border too. Then only the current page may show its line. */
@media (forced-colors: active) {
  .alef-navigation-bar__link:not([aria-current='page']) {
    border-color: Canvas;
  }
}
`})))()}export{t as n,init_navigation_bar as t};