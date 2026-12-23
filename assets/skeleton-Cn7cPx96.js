import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_skeleton(){return(init_skeleton=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * A line of text is exactly one line high (lh), and the bar stands inside it. So the text that replaces the
 * skeleton takes the same room, in the font of the place where the skeleton stands.
 * The transparent border is drawn in forced colors, where the background is gone.
 * No outer margin: the space around a skeleton is the job of the layout.
 */

.alef-skeleton {
  display: block;
  box-sizing: border-box;
  min-inline-size: 0;
}

.alef-skeleton--text {
  inline-size: 100%;
}

.alef-skeleton__line {
  display: flex;
  align-items: center;
  block-size: 1lh;
}

.alef-skeleton__line::before {
  content: '';
  box-sizing: border-box;
  inline-size: 100%;
  block-size: 0.75em;
}

.alef-skeleton__line::before,
.alef-skeleton--block,
.alef-skeleton--circle {
  border: var(--basis-border-width-sm) solid transparent;
  border-radius: var(--basis-border-radius-md);

  /* A tint of the text color: the light backgrounds of the theme are hardly visible in dark mode. */
  background-color: color-mix(in srgb, var(--basis-color-default-color-document) 24%, transparent);
}

.alef-skeleton--block {
  inline-size: 100%;
  min-block-size: var(--basis-size-2xl);
}

.alef-skeleton--circle {
  flex: none;
  inline-size: var(--basis-size-sm);
  block-size: var(--basis-size-sm);
  border-radius: var(--basis-border-radius-round);
}

.alef-skeleton__line:last-child:not(:first-child)::before {
  inline-size: 60%;
}

/* With a ratio the height follows the width. */
.alef-skeleton--block:is(
  .alef-skeleton--ratio-16-9,
  .alef-skeleton--ratio-4-3,
  .alef-skeleton--ratio-3-2,
  .alef-skeleton--ratio-1-1
) {
  min-block-size: 0;
}

.alef-skeleton--block.alef-skeleton--ratio-16-9 {
  aspect-ratio: 16 / 9;
}

.alef-skeleton--block.alef-skeleton--ratio-4-3 {
  aspect-ratio: 4 / 3;
}

.alef-skeleton--block.alef-skeleton--ratio-3-2 {
  aspect-ratio: 3 / 2;
}

.alef-skeleton--block.alef-skeleton--ratio-1-1 {
  aspect-ratio: 1;
}

/* A calm pulse says "not there yet". Without motion the surface stands still. */
@media (prefers-reduced-motion: no-preference) {
  .alef-skeleton {
    animation: alef-skeleton-pulse 1.6s ease-in-out infinite alternate;
  }
}

@keyframes alef-skeleton-pulse {
  to {
    opacity: 0.5;
  }
}

@media (forced-colors: active) {
  .alef-skeleton__line::before,
  .alef-skeleton--block,
  .alef-skeleton--circle {
    border-color: GrayText;
  }
}
`})))()}export{t as n,init_skeleton as t};