import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t;function init_image(){return(init_image=e((()=>{t=`/*
 * Encapsulation is None, so custom properties are not rewritten.
 * The background is the calm box while the image loads. It goes away once the image is there, so it does
 * not show behind a transparent image. The color and the font are for the alt text of an image that does not load.
 * object-fit is always set: a layout that stretches the box then crops the image and does not distort it.
 * No outer margin: the space around an image is the job of the layout.
 */

.alef-image {
  display: block;
  box-sizing: border-box;
  max-inline-size: 100%;
  min-inline-size: 0;
  block-size: auto;
  object-fit: cover;
  overflow-wrap: anywhere;
  background-color: var(--basis-color-default-bg-subtle);
  color: var(--basis-color-default-color-document);
  font-family: var(--basis-text-font-family-default);
  font-size: var(--basis-text-font-size-md);
  line-height: var(--basis-text-line-height-md);
}

/* A \`contain\` image keeps the box: it fills the room next to the image. */
.alef-image--loaded:not(.alef-image--contain) {
  background-color: transparent;
}

.alef-image--contain {
  object-fit: contain;
}

.alef-image--rounded {
  border-radius: var(--basis-border-radius-md);
}

.alef-image--ratio-16-9 {
  aspect-ratio: 16 / 9;
}

.alef-image--ratio-4-3 {
  aspect-ratio: 4 / 3;
}

.alef-image--ratio-3-2 {
  aspect-ratio: 3 / 2;
}

.alef-image--ratio-1-1 {
  aspect-ratio: 1;
}

/* Without a width attribute the box has no size before the image is there: then it fills the container. */
:is(
  .alef-image--ratio-16-9,
  .alef-image--ratio-4-3,
  .alef-image--ratio-3-2,
  .alef-image--ratio-1-1
):not([width]) {
  inline-size: 100%;
}
`})))()}export{init_image as n,t};