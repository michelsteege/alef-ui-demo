import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,l as c,o as l,p as u,u as d}from"./demo-ZXca7VzM.js";import{n as f,t as p}from"./space-O-dBqMPb.js";import{n as m,t as h}from"./container-CLfOvpxE.js";var g=t({MaxWidth:()=>x,Narrow:()=>w,Padding:()=>S,Practice:()=>C,Standard:()=>b,__namedExportsOrder:()=>T,default:()=>y}),_,v,y,b,x,S,C,w,T;function init_container_stories(){return(init_container_stories=e((()=>{r(),a(),f(),s(),m(),n(),{expect:_}=__STORYBOOK_MODULE_TEST__,v=l(1,{label:()=>`Inhoud van de pagina`}),y={title:`Layout/Container`,component:h,decorators:[i({imports:[h]})],argTypes:{padding:{description:`Binnenruimte, dezelfde trap voor blok en inline.`,control:`select`,options:[`page`,...p]}},args:{padding:`page`},parameters:{layout:`fullscreen`,...u(`
      <alef-container>
        <p>Inhoud van de pagina.</p>
      </alef-container>
    `)},render:e=>({props:e,template:d(`<alef-container [padding]="padding">${v}</alef-container>`)})},b={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-container`),n=t.parentElement;await _(t).toBeTruthy();let r=getComputedStyle(t);await _(r.maxInlineSize).not.toBe(`none`),await _(Number.parseFloat(r.maxInlineSize)).toBeGreaterThan(0),await _(Number.parseFloat(r.paddingInlineStart)).toBeGreaterThan(0),n.style.setProperty(`--basis-page-max-inline-size`,`20rem`);let i=t.getBoundingClientRect(),a=n.getBoundingClientRect(),o=Number.parseFloat(getComputedStyle(n).paddingInlineStart),s=Number.parseFloat(getComputedStyle(t).maxInlineSize);await _(Math.abs(i.width-s)).toBeLessThan(1),await _(Math.abs(i.left-a.left-o-(a.right-o-i.right))).toBeLessThan(1),n.style.removeProperty(`--basis-page-max-inline-size`)}},x={name:`Maximale breedte`,parameters:{controls:{disable:!0},...u(`
      <alef-container>
        <p>Inhoud van de pagina.</p>
      </alef-container>
    `)},render:()=>({template:o(`<div class="alef-demo__page-limit">${d(`<alef-container>${v}</alef-container>`)}</div>`,{inlineSize:`48rem`,caption:`Vlak van 48rem, grens hier 24rem in plaats van 84rem`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-container`),n=t.parentElement,r=t.getBoundingClientRect(),i=n.getBoundingClientRect(),a=getComputedStyle(n),o=Number.parseFloat(a.paddingInlineStart);await _(Math.round(r.width)).toBe(384),await _(Math.abs(r.left-i.left-o-(i.right-o-r.right))).toBeLessThan(1)}},S={name:`Ruimte`,parameters:{controls:{disable:!0},...u(`
      <alef-container padding="xl">
        <p>Inhoud van de pagina.</p>
      </alef-container>
    `)},render:()=>({template:c(p,e=>d(`<alef-container padding="${e}">${v}</alef-container>`),e=>`padding="${e}"`)})},C={name:`In de praktijk`,parameters:{controls:{disable:!0},...u(`
      <alef-container>
        <h1>Toeslagen</h1>
        <p>Hier ziet u welke toeslagen u krijgt en wat u kunt doorgeven.</p>
      </alef-container>
    `)},render:()=>({template:`
      <alef-container>
        <h1>Toeslagen</h1>
        <p>Hier ziet u welke toeslagen u krijgt en wat u kunt doorgeven.</p>
      </alef-container>
    `}),play:async({canvasElement:e})=>{await _(e.querySelector(`.alef-container > h1`)).toBeTruthy(),await _(e.querySelector(`.alef-container > p`)).toBeTruthy()}},w={name:`Smal`,parameters:{controls:{disable:!0},...u(`
      <alef-container>
        <p>Een langere zin die in een smal vlak moet kunnen wikkelen.</p>
      </alef-container>
    `)},render:()=>({template:o(d(`<alef-container>${l(1,{label:()=>`Een langere zin die in een smal vlak moet kunnen wikkelen.`})}</alef-container>`),{inlineSize:`320px`,caption:`Vlak van 320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.querySelector(`.alef-container`);await _(n.scrollWidth).toBeLessThanOrEqual(t.clientWidth+1),await _(n.clientWidth).toBeLessThanOrEqual(t.clientWidth)}},T=[`Standard`,`MaxWidth`,`Padding`,`Practice`,`Narrow`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const container = canvasElement.querySelector('.alef-container') as HTMLElement;
    const surface = container.parentElement as HTMLElement;

    await expect(container).toBeTruthy();

    const styles = getComputedStyle(container);

    await expect(styles.maxInlineSize).not.toBe('none');
    await expect(Number.parseFloat(styles.maxInlineSize)).toBeGreaterThan(0);
    await expect(Number.parseFloat(styles.paddingInlineStart)).toBeGreaterThan(0);

    // Het vlak is in Storybook smaller dan 84rem. Zet de grens daarom tijdelijk op 20rem
    // en meet het resultaat: de container is precies zo breed en staat in het midden.
    surface.style.setProperty('--basis-page-max-inline-size', '20rem');

    const box = container.getBoundingClientRect();
    const outer = surface.getBoundingClientRect();
    const inset = Number.parseFloat(getComputedStyle(surface).paddingInlineStart);
    const maxWidth = Number.parseFloat(getComputedStyle(container).maxInlineSize);

    await expect(Math.abs(box.width - maxWidth)).toBeLessThan(1);
    await expect(
      Math.abs(box.left - outer.left - inset - (outer.right - inset - box.right)),
    ).toBeLessThan(1);

    surface.style.removeProperty('--basis-page-max-inline-size');
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Maximale breedte',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-container>
        <p>Inhoud van de pagina.</p>
      </alef-container>
    \`),
  },
  render: () => ({
    // De echte grens is 84rem, breder dan dit vlak. Hier staat hij op 24rem, zodat je hem ziet.
    template: demoFrame(
      \`<div class="alef-demo__page-limit">\${demoSurface(
        \`<alef-container>\${content}</alef-container>\`,
      )}</div>\`,
      {
        inlineSize: '48rem',
        caption: 'Vlak van 48rem, grens hier 24rem in plaats van 84rem',
      },
    ),
  }),
  play: async ({ canvasElement }) => {
    const container = canvasElement.querySelector('.alef-container') as HTMLElement;
    const surface = container.parentElement as HTMLElement;
    const box = container.getBoundingClientRect();
    const outer = surface.getBoundingClientRect();
    const surfaceStyles = getComputedStyle(surface);
    const inset = Number.parseFloat(surfaceStyles.paddingInlineStart);

    await expect(Math.round(box.width)).toBe(Math.round(24 * 16));
    await expect(
      Math.abs(box.left - outer.left - inset - (outer.right - inset - box.right)),
    ).toBeLessThan(1);
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Ruimte',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-container padding="xl">
        <p>Inhoud van de pagina.</p>
      </alef-container>
    \`),
  },
  render: () => ({
    template: demoScale(
      alefSpaceSteps,
      (padding) => demoSurface(\`<alef-container padding="\${padding}">\${content}</alef-container>\`),
      (padding) => \`padding="\${padding}"\`,
    ),
  }),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-container>
        <h1>Toeslagen</h1>
        <p>Hier ziet u welke toeslagen u krijgt en wat u kunt doorgeven.</p>
      </alef-container>
    \`),
  },
  render: () => ({
    template: \`
      <alef-container>
        <h1>Toeslagen</h1>
        <p>Hier ziet u welke toeslagen u krijgt en wat u kunt doorgeven.</p>
      </alef-container>
    \`,
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.alef-container > h1')).toBeTruthy();
    await expect(canvasElement.querySelector('.alef-container > p')).toBeTruthy();
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-container>
        <p>Een langere zin die in een smal vlak moet kunnen wikkelen.</p>
      </alef-container>
    \`),
  },
  render: () => ({
    template: demoFrame(
      demoSurface(
        \`<alef-container>\${demoItems(1, {
          label: () => 'Een langere zin die in een smal vlak moet kunnen wikkelen.',
        })}</alef-container>\`,
      ),
      { inlineSize: '320px', caption: 'Vlak van 320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const container = frame.querySelector('.alef-container') as HTMLElement;

    await expect(container.scrollWidth).toBeLessThanOrEqual(frame.clientWidth + 1);
    await expect(container.clientWidth).toBeLessThanOrEqual(frame.clientWidth);
  },
}`,...w.parameters?.docs?.source}}}})))()}export{b as a,C as i,w as n,g as o,S as r,init_container_stories as s,x as t};