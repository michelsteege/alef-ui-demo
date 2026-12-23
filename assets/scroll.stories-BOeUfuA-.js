import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{f as o,p as s}from"./demo-ZXca7VzM.js";import{n as c,t as l}from"./heading-COH_HhEI.js";import{n as u,t as d}from"./link-CjSPAf7y.js";import{n as f,t as p}from"./paragraph-Bq8iBLg0.js";import{n as m,t as h}from"./stack-DZzzM-NK.js";import{r as g,t as _}from"./scroll-IhlFXsGB.js";var v=t({LinkTest:()=>T,Standard:()=>w,__namedExportsOrder:()=>E,default:()=>C}),y,b,x,S,page,C,w,T,E;function init_scroll_stories(){return(init_scroll_stories=e((()=>{r(),a(),o(),c(),u(),f(),m(),g(),n(),{expect:y,waitFor:b,within:x}=__STORYBOOK_MODULE_TEST__,S=`Een lezer leent een boek voor drie weken en brengt het daarna terug. `.repeat(25),page=e=>`
  <div data-area tabindex="0" role="group" aria-label="Voorbeeldpagina" style="block-size: 16rem; overflow: auto">
    <alef-stack>
      <h2 alef-heading appearance="level-3" id="${e}-begin">Lenen</h2>
      <p alef-paragraph><a alef-link alef-scroll-to href="#${e}-boete">Naar de boete</a></p>
      <p alef-paragraph>${S}</p>
      <details>
        <summary>Boete</summary>
        <h3 alef-heading appearance="level-4" id="${e}-boete">Hoe hoog is de boete?</h3>
        <p alef-paragraph>${S}</p>
      </details>
      <p alef-paragraph><a alef-link alef-scroll-to href="#${e}-begin">Naar het begin</a></p>
    </alef-stack>
  </div>`,C={title:`Hulpmiddelen/Scrollen`,decorators:[i({imports:[l,d,p,_,h]})],parameters:{controls:{disable:!0},...s(`
      <a alef-link alef-scroll-to href="#boete">Naar de boete</a>
      <a alef-link alef-scroll-to href="#top">Naar boven</a>
    `)}},w={name:`Standaard`,render:()=>({template:page(`scroll`)})},T={name:`Test: links`,tags:[`!dev`,`!autodocs`],render:()=>({template:`${page(`test`)}
      <div style="block-size: 200vh"></div>
      <a alef-link alef-scroll-to href="#top">Naar boven</a>
      <a alef-link alef-scroll-to href="#bestaat-niet">Nergens</a>`}),play:async({canvasElement:e})=>{let t=x(e),n=e.querySelector(`[data-area]`),r=!matchMedia(`(prefers-reduced-motion: reduce)`).matches;t.getByRole(`link`,{name:`Naar de boete`}).click(),r&&await y(n.scrollTop).toBeLessThan(20),await y(location.hash).toBe(`#test-boete`);let i=await t.findByRole(`heading`,{name:`Hoe hoog is de boete?`});await b(()=>y(Math.abs(i.getBoundingClientRect().top-n.getBoundingClientRect().top)).toBeLessThan(2),{timeout:3e3});let a=t.getByRole(`link`,{name:`Naar boven`}),o=document.scrollingElement;a.focus({preventScroll:!0}),o.scrollTo({top:o.scrollHeight,behavior:`instant`}),await y(o.scrollTop).toBeGreaterThan(100),a.click(),await y(a).not.toHaveFocus(),await y(document.body).not.toHaveAttribute(`tabindex`),await b(()=>y(o.scrollTop).toBe(0),{timeout:3e3});let s=!0;e.addEventListener(`click`,e=>{s=e.defaultPrevented,e.preventDefault()},{once:!0}),t.getByRole(`link`,{name:`Nergens`}).click(),await y(s).toBe(!1)}},E=[`Standard`,`LinkTest`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  render: () => ({ template: page('scroll') }),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Test: links',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    template: \`\${page('test')}
      <div style="block-size: 200vh"></div>
      <a alef-link alef-scroll-to href="#top">Naar boven</a>
      <a alef-link alef-scroll-to href="#bestaat-niet">Nergens</a>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const area = canvasElement.querySelector<HTMLElement>('[data-area]')!;
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;

    // De dichte details gaat open, en de pagina scrolt.
    canvas.getByRole('link', { name: 'Naar de boete' }).click();
    if (smooth) await expect(area.scrollTop).toBeLessThan(20);
    await expect(location.hash).toBe('#test-boete');

    const heading = await canvas.findByRole('heading', { name: 'Hoe hoog is de boete?' });

    await waitFor(
      () =>
        expect(
          Math.abs(heading.getBoundingClientRect().top - area.getBoundingClientRect().top),
        ).toBeLessThan(2),
      { timeout: 3000 },
    );

    // Naar de bovenkant van de pagina, en Tab begint daar weer.
    const up = canvas.getByRole('link', { name: 'Naar boven' });
    const root = document.scrollingElement!;

    up.focus({ preventScroll: true });
    root.scrollTo({ top: root.scrollHeight, behavior: 'instant' });
    await expect(root.scrollTop).toBeGreaterThan(100);
    up.click();
    await expect(up).not.toHaveFocus();
    await expect(document.body).not.toHaveAttribute('tabindex');
    await waitFor(() => expect(root.scrollTop).toBe(0), { timeout: 3000 });

    // Bestaat de plek niet, dan blijft het aan de browser.
    let prevented = true;

    canvasElement.addEventListener(
      'click',
      (event) => {
        prevented = event.defaultPrevented;
        event.preventDefault();
      },
      { once: true },
    );
    canvas.getByRole('link', { name: 'Nergens' }).click();
    await expect(prevented).toBe(false);
  },
}`,...T.parameters?.docs?.source}}}})))()}export{init_scroll_stories as n,v as r,w as t};