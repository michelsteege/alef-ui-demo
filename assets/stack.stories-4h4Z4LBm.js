import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,l as c,o as l,p as u,u as d}from"./demo-ZXca7VzM.js";import{n as f,t as p}from"./stack-DZzzM-NK.js";import{n as m,t as h}from"./button-DSy3ZWRm.js";import{n as g,t as _}from"./space-O-dBqMPb.js";var v=t({Align:()=>T,Gap:()=>w,Narrow:()=>D,Practice:()=>E,Standard:()=>S,__namedExportsOrder:()=>O,default:()=>x}),y,b,x,S,C,w,T,E,D,O;function init_stack_stories(){return(init_stack_stories=e((()=>{r(),a(),g(),m(),s(),f(),n(),{expect:y}=__STORYBOOK_MODULE_TEST__,b=l(3,{label:e=>[`Een langere regel tekst`,`Kort`,`Midden`][e]}),x={title:`Layout/Stack`,component:p,decorators:[i({imports:[p,h]})],argTypes:{gap:{description:`Afstand tussen de kinderen, uit de block-schaal.`,control:`select`,options:[..._,`section`]},align:{description:`Uitlijning in de dwarsrichting.`,control:`select`,options:[`start`,`center`,`end`,`stretch`]}},args:{gap:`md`,align:`stretch`},parameters:{...u(`
      <alef-stack gap="md">
        <p>Eerste blok</p>
        <p>Tweede blok</p>
        <p>Derde blok</p>
      </alef-stack>
    `)},render:e=>({props:e,template:d(`<alef-stack [gap]="gap" [align]="align">${b}</alef-stack>`)})},S={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-stack`);await y(t).toBeTruthy();let n=getComputedStyle(t);await y(n.display).toBe(`flex`),await y(n.flexDirection).toBe(`column`),await y(n.alignItems).toBe(`stretch`),await y(Number.parseFloat(n.rowGap)).toBeGreaterThan(0)}},C=[`start`,`center`,`end`,`stretch`],w={name:`Afstand`,parameters:{controls:{disable:!0},...u(`
      <alef-stack gap="lg">
        <p>Eerste blok</p>
        <p>Tweede blok</p>
      </alef-stack>
    `)},render:()=>({template:c(_,e=>d(`<alef-stack gap="${e}">${l(3)}</alef-stack>`),e=>`gap="${e}"`)})},T={name:`Uitlijning`,parameters:{controls:{disable:!0},...u(`
      <alef-stack align="start">
        <p>Eerste blok</p>
        <p>Tweede blok</p>
      </alef-stack>
    `)},render:()=>({template:c(C,e=>d(`<alef-stack align="${e}">${b}</alef-stack>`),e=>`align="${e}"`)}),play:async({canvasElement:e})=>{for(let t of e.querySelectorAll(`[align]`))await y(getComputedStyle(t).textAlign).toBe(`start`)}},E={name:`In de praktijk`,parameters:{controls:{disable:!0},...u(`
      <form>
        <alef-stack gap="lg">
          <alef-stack gap="2xs">
            <label for="naam">Naam</label>
            <input id="naam" type="text" autocomplete="name" />
          </alef-stack>
          <alef-stack gap="2xs">
            <label for="email">E-mailadres</label>
            <input id="email" type="email" autocomplete="email" />
          </alef-stack>
          <div><button alef-button type="submit">Verstuur</button></div>
        </alef-stack>
      </form>
    `)},render:()=>({template:`
      <form style="max-inline-size: 28rem" (submit)="$event.preventDefault()">
        <alef-stack gap="lg">
          <alef-stack gap="2xs">
            <label for="stack-naam">Naam</label>
            <input id="stack-naam" type="text" autocomplete="name" />
          </alef-stack>
          <alef-stack gap="2xs">
            <label for="stack-email">E-mailadres</label>
            <input id="stack-email" type="email" autocomplete="email" />
          </alef-stack>
          <div><button alef-button type="submit">Verstuur</button></div>
        </alef-stack>
      </form>
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`input`);await y(t.length).toBe(2),await y(e.querySelector(`label[for="stack-naam"]`)).toBeTruthy()}},D={name:`Smal`,parameters:{controls:{disable:!0},...u(`
      <alef-stack>
        <p>Een langere zin die in een smal vlak kan wikkelen.</p>
        <p>Tweede blok</p>
      </alef-stack>
    `)},render:()=>({template:o(d(`<alef-stack>${l(2,{label:e=>e===0?`Een langere zin die in een smal vlak moet kunnen wikkelen zonder opzij te schuiven.`:`Tweede blok`})}</alef-stack>`),{inlineSize:`320px`,caption:`Vlak van 320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.querySelector(`.alef-stack`);await y(n.scrollWidth).toBeLessThanOrEqual(t.clientWidth+1)}},O=[`Standard`,`Gap`,`Align`,`Practice`,`Narrow`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const stack = canvasElement.querySelector('.alef-stack');

    await expect(stack).toBeTruthy();

    const styles = getComputedStyle(stack as HTMLElement);

    await expect(styles.display).toBe('flex');
    await expect(styles.flexDirection).toBe('column');
    await expect(styles.alignItems).toBe('stretch');
    await expect(Number.parseFloat(styles.rowGap)).toBeGreaterThan(0);
  },
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Afstand',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-stack gap="lg">
        <p>Eerste blok</p>
        <p>Tweede blok</p>
      </alef-stack>
    \`),
  },
  render: () => ({
    template: demoScale(
      alefSpaceSteps,
      (gap) => demoSurface(\`<alef-stack gap="\${gap}">\${demoItems(3)}</alef-stack>\`),
      (gap) => \`gap="\${gap}"\`,
    ),
  }),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Uitlijning',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-stack align="start">
        <p>Eerste blok</p>
        <p>Tweede blok</p>
      </alef-stack>
    \`),
  },
  render: () => ({
    template: demoScale(
      aligns,
      (align) => demoSurface(\`<alef-stack align="\${align}">\${stackItems}</alef-stack>\`),
      (align) => \`align="\${align}"\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    // Alleen de blokken krijgen een andere plaats, niet de tekst erin.
    for (const element of canvasElement.querySelectorAll('[align]')) {
      await expect(getComputedStyle(element).textAlign).toBe('start');
    }
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <form>
        <alef-stack gap="lg">
          <alef-stack gap="2xs">
            <label for="naam">Naam</label>
            <input id="naam" type="text" autocomplete="name" />
          </alef-stack>
          <alef-stack gap="2xs">
            <label for="email">E-mailadres</label>
            <input id="email" type="email" autocomplete="email" />
          </alef-stack>
          <div><button alef-button type="submit">Verstuur</button></div>
        </alef-stack>
      </form>
    \`),
  },
  render: () => ({
    template: \`
      <form style="max-inline-size: 28rem" (submit)="$event.preventDefault()">
        <alef-stack gap="lg">
          <alef-stack gap="2xs">
            <label for="stack-naam">Naam</label>
            <input id="stack-naam" type="text" autocomplete="name" />
          </alef-stack>
          <alef-stack gap="2xs">
            <label for="stack-email">E-mailadres</label>
            <input id="stack-email" type="email" autocomplete="email" />
          </alef-stack>
          <div><button alef-button type="submit">Verstuur</button></div>
        </alef-stack>
      </form>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const fields = canvasElement.querySelectorAll('input');

    await expect(fields.length).toBe(2);
    await expect(canvasElement.querySelector('label[for="stack-naam"]')).toBeTruthy();
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-stack>
        <p>Een langere zin die in een smal vlak kan wikkelen.</p>
        <p>Tweede blok</p>
      </alef-stack>
    \`),
  },
  render: () => ({
    template: demoFrame(
      demoSurface(
        \`<alef-stack>\${demoItems(2, {
          label: (index) =>
            index === 0
              ? 'Een langere zin die in een smal vlak moet kunnen wikkelen zonder opzij te schuiven.'
              : 'Tweede blok',
        })}</alef-stack>\`,
      ),
      { inlineSize: '320px', caption: 'Vlak van 320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const stack = frame.querySelector('.alef-stack') as HTMLElement;

    await expect(stack.scrollWidth).toBeLessThanOrEqual(frame.clientWidth + 1);
  },
}`,...D.parameters?.docs?.source}}}})))()}export{S as a,E as i,w as n,init_stack_stories as o,D as r,v as s,T as t};