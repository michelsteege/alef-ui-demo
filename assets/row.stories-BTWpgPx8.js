import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{B as o,I as s,Qt as c,S as l,g as u,rn as d,x as f}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as p,f as m,l as h,o as g,p as _,u as v}from"./demo-ZXca7VzM.js";import{n as y,t as b}from"./button-DSy3ZWRm.js";import{n as x,t as S}from"./space-O-dBqMPb.js";import{n as C,t as w}from"./row-CCly525W.js";var T;function init_row_item(){return(init_row_item=e((()=>{d(),f(),T=class RowItem{grow=l(!1,{transform:u});shrink=l(!0,{transform:u});push=l(!1,{transform:u});basis=l();align=l();static propDecorators={grow:[{type:o,args:[{isSignal:!0,alias:`grow`,required:!1}]}],shrink:[{type:o,args:[{isSignal:!0,alias:`shrink`,required:!1}]}],push:[{type:o,args:[{isSignal:!0,alias:`push`,required:!1}]}],basis:[{type:o,args:[{isSignal:!0,alias:`basis`,required:!1}]}],align:[{type:o,args:[{isSignal:!0,alias:`align`,required:!1}]}]}},T=c([s({selector:`[alef-row-item]`,standalone:!0,host:{class:`alef-row__item`,"[class.alef-row__item--grow]":`grow()`,"[class.alef-row__item--no-shrink]":`!shrink()`,"[class.alef-row__item--push]":`push()`,"[class.alef-row__item--basis-sm]":`basis() === "sm"`,"[class.alef-row__item--basis-md]":`basis() === "md"`,"[class.alef-row__item--basis-lg]":`basis() === "lg"`,"[class.alef-row__item--basis-xl]":`basis() === "xl"`,"[class.alef-row__item--basis-2xl]":`basis() === "2xl"`,"[class.alef-row__item--align-start]":`align() === "start"`,"[class.alef-row__item--align-center]":`align() === "center"`,"[class.alef-row__item--align-end]":`align() === "end"`,"[class.alef-row__item--align-stretch]":`align() === "stretch"`}})],T)})))()}var E=t({Align:()=>N,Gap:()=>M,ItemAlign:()=>V,ItemColumns:()=>R,ItemGrow:()=>L,ItemNoShrink:()=>z,ItemPush:()=>B,Justify:()=>P,Narrow:()=>I,Practice:()=>F,Standard:()=>j,__namedExportsOrder:()=>H,default:()=>O}),D,O,k,A,j,M,N,P,F,I,item,L,R,z,B,V,H;function init_row_stories(){return(init_row_stories=e((()=>{r(),a(),x(),y(),m(),C(),init_row_item(),n(),{expect:D}=__STORYBOOK_MODULE_TEST__,O={title:`Layout/Row`,component:w,decorators:[i({imports:[w,T,b]})],argTypes:{gap:{description:`Afstand tussen de kinderen, dezelfde trap voor rijen en kolommen.`,control:`select`,options:[...S]},align:{description:`Uitlijning in de dwarsrichting.`,control:`select`,options:[`start`,`center`,`end`,`stretch`]},justify:{description:`Verdeling over de regel.`,control:`select`,options:[`start`,`center`,`end`,`space-between`]}},args:{gap:`md`,align:`stretch`,justify:`start`},parameters:{..._(`
      <alef-row gap="md">
        <button alef-button appearance="primary">Opslaan</button>
        <button alef-button appearance="secondary">Annuleren</button>
        <button alef-button appearance="subtle">Wissen</button>
      </alef-row>
    `)},render:e=>({props:e,template:v(`<alef-row [gap]="gap" [align]="align" [justify]="justify">${g(3)}</alef-row>`)})},k=[`start`,`center`,`end`,`stretch`],A=[`start`,`center`,`end`,`space-between`],j={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-row`);await D(t).toBeTruthy();let n=getComputedStyle(t);await D(n.display).toBe(`flex`),await D(n.flexDirection).toBe(`row`),await D(n.flexWrap).toBe(`wrap`),await D(Number.parseFloat(n.columnGap)).toBeGreaterThan(0)}},M={name:`Afstand`,parameters:{controls:{disable:!0},..._(`
      <alef-row gap="lg">
        <button alef-button>Eerste</button>
        <button alef-button>Tweede</button>
      </alef-row>
    `)},render:()=>({template:h(S,e=>v(`<alef-row gap="${e}">${g(3)}</alef-row>`),e=>`gap="${e}"`)})},N={name:`Uitlijning`,parameters:{controls:{disable:!0},..._(`
      <alef-row align="center">
        <button alef-button>Kort</button>
        <p>Een tekst van meerdere regels naast de knop.</p>
      </alef-row>
    `)},render:()=>({template:h(k,e=>v(`<alef-row align="${e}"><div class="alef-demo__item">Kort</div><div class="alef-demo__item" style="min-block-size: 5rem">Hoog</div><div class="alef-demo__item">Kort</div></alef-row>`),e=>`align="${e}"`)}),play:async({canvasElement:e})=>{for(let t of e.querySelectorAll(`[align]`))await D(getComputedStyle(t).textAlign).toBe(`start`)}},P={name:`Verdeling`,parameters:{controls:{disable:!0},..._(`
      <alef-row justify="space-between">
        <button alef-button appearance="secondary">Terug</button>
        <button alef-button appearance="primary">Verder</button>
      </alef-row>
    `)},render:()=>({template:h(A,e=>v(`<alef-row justify="${e}">${g(3,{sizes:[`sm`]})}</alef-row>`),e=>`justify="${e}"`)})},F={name:`In de praktijk`,parameters:{controls:{disable:!0},..._(`
      <alef-row gap="sm">
        <button alef-button appearance="primary">Opslaan</button>
        <button alef-button appearance="secondary">Annuleren</button>
      </alef-row>
    `)},render:()=>({template:`
      <div style="display: grid; gap: var(--basis-space-block-xl)">
        <alef-row gap="sm">
          <button alef-button appearance="primary">Opslaan</button>
          <button alef-button appearance="secondary">Annuleren</button>
        </alef-row>
        <div style="max-inline-size: 24rem">
          <alef-row gap="xs">
            ${g(6,{label:e=>[`Inkomstenbelasting`,`Toeslagen`,`Box 3`,`Aangifte`,`Betalen`,`Bezwaar`][e]})}
          </alef-row>
        </div>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`button`);await D(t.length).toBe(2);let n=e.querySelectorAll(`.alef-demo__item`);await D(n[n.length-1].offsetTop).toBeGreaterThan(n[0].offsetTop)}},I={name:`Smal`,parameters:{controls:{disable:!0},..._(`
      <alef-row>
        <button alef-button>Eerste</button>
        <button alef-button>Tweede</button>
        <button alef-button>Derde</button>
      </alef-row>
    `)},render:()=>({template:p(v(`<alef-row>${g(3,{sizes:[`lg`]})}</alef-row>`),{inlineSize:`320px`,caption:`Vlak van 320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.querySelector(`.alef-row`),r=n.querySelectorAll(`.alef-demo__item`);await D(n.scrollWidth).toBeLessThanOrEqual(t.clientWidth+1),await D(r[2].offsetTop).toBeGreaterThan(r[0].offsetTop)}},item=(e,t)=>`<div alef-row-item class="alef-demo__item" ${e}>${t}</div>`,L={name:`Blok vult de rest`,parameters:{controls:{disable:!0},..._(`
      <alef-row>
        <input alef-row-item grow type="search" aria-label="Zoeken" />
        <button alef-button>Zoeken</button>
      </alef-row>
    `)},render:()=>({template:v(`<alef-row><input alef-row-item grow type="search" aria-label="Zoeken" class="alef-demo__item" /><button alef-button>Zoeken</button></alef-row>`)}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-row`),n=t.querySelector(`input`),r=t.querySelector(`button`),i=Number.parseFloat(getComputedStyle(t).columnGap);await D(Math.abs(n.offsetWidth+r.offsetWidth+i-t.clientWidth)).toBeLessThanOrEqual(1)}},R={name:`Kolommen`,parameters:{controls:{disable:!0},..._(`
      <alef-row>
        <div alef-row-item basis="md" grow>Eerste</div>
        <div alef-row-item basis="md" grow>Tweede</div>
        <div alef-row-item basis="md" grow>Derde</div>
      </alef-row>
    `)},render:()=>({template:`<div style="display: grid; gap: var(--basis-space-block-xl)">`+[[`54rem`,`Vlak van 54rem`],[`320px`,`Vlak van 320 px`]].map(([e,t])=>p(v(`<alef-row>${[1,2,3].map(e=>item(`basis="md" grow`,`Blok ${e}`)).join(``)}</alef-row>`),{inlineSize:e,caption:t})).join(``)+`</div>`}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.alef-demo__frame`),n=t[0].querySelectorAll(`.alef-row__item`),r=t[1].querySelectorAll(`.alef-row__item`);await D(n[0].offsetTop).toBe(n[1].offsetTop),await D(n[1].offsetTop).toBe(n[2].offsetTop),await D(r[1].offsetTop).toBeGreaterThan(r[0].offsetTop),await D(r[2].offsetTop).toBeGreaterThan(r[1].offsetTop),await D(t[1].scrollWidth).toBeLessThanOrEqual(t[1].clientWidth+1)}},z={name:`Niet krimpen`,parameters:{controls:{disable:!0},..._(`
      <alef-row>
        <p alef-row-item>Een lange tekst die mag krimpen.</p>
        <div alef-row-item [shrink]="false">Houdt zijn breedte</div>
      </alef-row>
    `)},render:()=>({template:p(v(`<alef-row>`+item(``,`Een lange tekst die mag krimpen en daarom over meerdere regels loopt als er te weinig ruimte is.`)+item(`[shrink]="false"`,`Houdt zijn breedte`)+`</alef-row>`),{inlineSize:`24rem`,caption:`Vlak van 24rem`})}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.alef-row__item`),n=t[1];await D(n.classList.contains(`alef-row__item--no-shrink`)).toBe(!0);let r=document.createRange();r.selectNodeContents(n),await D(r.getClientRects().length).toBe(1),await D(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth),await D(t[0].offsetWidth).toBeGreaterThan(0)}},B={name:`Naar het einde`,parameters:{controls:{disable:!0},..._(`
      <alef-row>
        <button alef-button alef-row-item appearance="secondary">Annuleren</button>
        <button alef-button alef-row-item push appearance="primary">Opslaan</button>
      </alef-row>
    `)},render:()=>({template:v(`<alef-row><button alef-button alef-row-item appearance="secondary">Annuleren</button><button alef-button alef-row-item push appearance="primary">Opslaan</button></alef-row>`)}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-row`),n=t.querySelectorAll(`button`);await D(Math.abs(n[1].getBoundingClientRect().right-t.getBoundingClientRect().right)).toBeLessThanOrEqual(1),await D(Math.abs(n[0].getBoundingClientRect().left-t.getBoundingClientRect().left)).toBeLessThanOrEqual(1)}},V={name:`Uitlijnen per blok`,parameters:{controls:{disable:!0},..._(`
      <alef-row>
        <div alef-row-item>Hoog blok met meer tekst</div>
        <div alef-row-item align="end">Onderaan</div>
      </alef-row>
    `)},render:()=>({template:v(`<alef-row><div class="alef-demo__item" style="min-block-size: 5rem">Hoog</div>`+item(`align="end"`,`Onderaan`)+`</alef-row>`)}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-row`),n=t.children[0],r=t.children[1];await D(r.offsetHeight).toBeLessThan(n.offsetHeight),await D(Math.abs(r.getBoundingClientRect().bottom-n.getBoundingClientRect().bottom)).toBeLessThanOrEqual(1)}},H=[`Standard`,`Gap`,`Align`,`Justify`,`Practice`,`Narrow`,`ItemGrow`,`ItemColumns`,`ItemNoShrink`,`ItemPush`,`ItemAlign`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('.alef-row');

    await expect(row).toBeTruthy();

    const styles = getComputedStyle(row as HTMLElement);

    await expect(styles.display).toBe('flex');
    await expect(styles.flexDirection).toBe('row');
    await expect(styles.flexWrap).toBe('wrap');
    await expect(Number.parseFloat(styles.columnGap)).toBeGreaterThan(0);
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Afstand',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row gap="lg">
        <button alef-button>Eerste</button>
        <button alef-button>Tweede</button>
      </alef-row>
    \`),
  },
  render: () => ({
    template: demoScale(
      alefSpaceSteps,
      (gap) => demoSurface(\`<alef-row gap="\${gap}">\${demoItems(3)}</alef-row>\`),
      (gap) => \`gap="\${gap}"\`,
    ),
  }),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Uitlijning',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row align="center">
        <button alef-button>Kort</button>
        <p>Een tekst van meerdere regels naast de knop.</p>
      </alef-row>
    \`),
  },
  render: () => ({
    template: demoScale(
      aligns,
      (align) =>
        demoSurface(
          \`<alef-row align="\${align}">\` +
            \`<div class="alef-demo__item">Kort</div>\` +
            \`<div class="alef-demo__item" style="min-block-size: 5rem">Hoog</div>\` +
            \`<div class="alef-demo__item">Kort</div></alef-row>\`,
        ),
      (align) => \`align="\${align}"\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    // Alleen de blokken krijgen een andere plaats, niet de tekst erin.
    for (const element of canvasElement.querySelectorAll('[align]')) {
      await expect(getComputedStyle(element).textAlign).toBe('start');
    }
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Verdeling',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row justify="space-between">
        <button alef-button appearance="secondary">Terug</button>
        <button alef-button appearance="primary">Verder</button>
      </alef-row>
    \`),
  },
  render: () => ({
    template: demoScale(
      justifies,
      (justify) =>
        demoSurface(\`<alef-row justify="\${justify}">\${demoItems(3, { sizes: ['sm'] })}</alef-row>\`),
      (justify) => \`justify="\${justify}"\`,
    ),
  }),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row gap="sm">
        <button alef-button appearance="primary">Opslaan</button>
        <button alef-button appearance="secondary">Annuleren</button>
      </alef-row>
    \`),
  },
  render: () => ({
    template: \`
      <div style="display: grid; gap: var(--basis-space-block-xl)">
        <alef-row gap="sm">
          <button alef-button appearance="primary">Opslaan</button>
          <button alef-button appearance="secondary">Annuleren</button>
        </alef-row>
        <div style="max-inline-size: 24rem">
          <alef-row gap="xs">
            \${demoItems(6, {
              label: (index) =>
                ['Inkomstenbelasting', 'Toeslagen', 'Box 3', 'Aangifte', 'Betalen', 'Bezwaar'][
                  index
                ],
            })}
          </alef-row>
        </div>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll('button');

    await expect(buttons.length).toBe(2);

    const items = canvasElement.querySelectorAll('.alef-demo__item');

    await expect((items[items.length - 1] as HTMLElement).offsetTop).toBeGreaterThan(
      (items[0] as HTMLElement).offsetTop,
    );
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row>
        <button alef-button>Eerste</button>
        <button alef-button>Tweede</button>
        <button alef-button>Derde</button>
      </alef-row>
    \`),
  },
  render: () => ({
    template: demoFrame(demoSurface(\`<alef-row>\${demoItems(3, { sizes: ['lg'] })}</alef-row>\`), {
      inlineSize: '320px',
      caption: 'Vlak van 320 px',
    }),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const row = frame.querySelector('.alef-row') as HTMLElement;
    const items = row.querySelectorAll('.alef-demo__item');

    await expect(row.scrollWidth).toBeLessThanOrEqual(frame.clientWidth + 1);
    await expect((items[2] as HTMLElement).offsetTop).toBeGreaterThan(
      (items[0] as HTMLElement).offsetTop,
    );
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Blok vult de rest',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row>
        <input alef-row-item grow type="search" aria-label="Zoeken" />
        <button alef-button>Zoeken</button>
      </alef-row>
    \`),
  },
  render: () => ({
    template: demoSurface(
      \`<alef-row>\` +
        \`<input alef-row-item grow type="search" aria-label="Zoeken" class="alef-demo__item" />\` +
        \`<button alef-button>Zoeken</button></alef-row>\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('.alef-row') as HTMLElement;
    const field = row.querySelector('input') as HTMLElement;
    const button = row.querySelector('button') as HTMLElement;
    const gap = Number.parseFloat(getComputedStyle(row).columnGap);

    await expect(
      Math.abs(field.offsetWidth + button.offsetWidth + gap - row.clientWidth),
    ).toBeLessThanOrEqual(1);
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Kolommen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row>
        <div alef-row-item basis="md" grow>Eerste</div>
        <div alef-row-item basis="md" grow>Tweede</div>
        <div alef-row-item basis="md" grow>Derde</div>
      </alef-row>
    \`),
  },
  render: () => ({
    template:
      \`<div style="display: grid; gap: var(--basis-space-block-xl)">\` +
      [
        ['54rem', 'Vlak van 54rem'],
        ['320px', 'Vlak van 320 px'],
      ]
        .map(([inlineSize, caption]) =>
          demoFrame(
            demoSurface(
              \`<alef-row>\${[1, 2, 3].map((n) => item('basis="md" grow', \`Blok \${n}\`)).join('')}</alef-row>\`,
            ),
            { inlineSize, caption },
          ),
        )
        .join('') +
      \`</div>\`,
  }),
  play: async ({ canvasElement }) => {
    const frames = canvasElement.querySelectorAll<HTMLElement>('.alef-demo__frame');
    const wide = frames[0].querySelectorAll<HTMLElement>('.alef-row__item');
    const narrow = frames[1].querySelectorAll<HTMLElement>('.alef-row__item');

    await expect(wide[0].offsetTop).toBe(wide[1].offsetTop);
    await expect(wide[1].offsetTop).toBe(wide[2].offsetTop);
    await expect(narrow[1].offsetTop).toBeGreaterThan(narrow[0].offsetTop);
    await expect(narrow[2].offsetTop).toBeGreaterThan(narrow[1].offsetTop);
    await expect(frames[1].scrollWidth).toBeLessThanOrEqual(frames[1].clientWidth + 1);
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Niet krimpen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row>
        <p alef-row-item>Een lange tekst die mag krimpen.</p>
        <div alef-row-item [shrink]="false">Houdt zijn breedte</div>
      </alef-row>
    \`),
  },
  render: () => ({
    template: demoFrame(
      demoSurface(
        \`<alef-row>\` +
          item(
            '',
            'Een lange tekst die mag krimpen en daarom over meerdere regels loopt als er te weinig ruimte is.',
          ) +
          item('[shrink]="false"', 'Houdt zijn breedte') +
          \`</alef-row>\`,
      ),
      { inlineSize: '24rem', caption: 'Vlak van 24rem' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.alef-row__item');
    const fixed = items[1];

    await expect(fixed.classList.contains('alef-row__item--no-shrink')).toBe(true);
    const text = document.createRange();

    text.selectNodeContents(fixed);

    // De tekst staat op één regel: het blok is niet smaller geworden dan zijn inhoud.
    await expect(text.getClientRects().length).toBe(1);
    await expect(fixed.scrollWidth).toBeLessThanOrEqual(fixed.clientWidth);
    await expect(items[0].offsetWidth).toBeGreaterThan(0);
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Naar het einde',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row>
        <button alef-button alef-row-item appearance="secondary">Annuleren</button>
        <button alef-button alef-row-item push appearance="primary">Opslaan</button>
      </alef-row>
    \`),
  },
  render: () => ({
    template: demoSurface(
      \`<alef-row>\` +
        \`<button alef-button alef-row-item appearance="secondary">Annuleren</button>\` +
        \`<button alef-button alef-row-item push appearance="primary">Opslaan</button>\` +
        \`</alef-row>\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('.alef-row') as HTMLElement;
    const buttons = row.querySelectorAll<HTMLElement>('button');

    await expect(
      Math.abs(buttons[1].getBoundingClientRect().right - row.getBoundingClientRect().right),
    ).toBeLessThanOrEqual(1);
    await expect(
      Math.abs(buttons[0].getBoundingClientRect().left - row.getBoundingClientRect().left),
    ).toBeLessThanOrEqual(1);
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Uitlijnen per blok',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row>
        <div alef-row-item>Hoog blok met meer tekst</div>
        <div alef-row-item align="end">Onderaan</div>
      </alef-row>
    \`),
  },
  render: () => ({
    template: demoSurface(
      \`<alef-row>\` +
        \`<div class="alef-demo__item" style="min-block-size: 5rem">Hoog</div>\` +
        item('align="end"', 'Onderaan') +
        \`</alef-row>\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('.alef-row') as HTMLElement;
    const tall = row.children[0] as HTMLElement;
    const end = row.children[1] as HTMLElement;

    await expect(end.offsetHeight).toBeLessThan(tall.offsetHeight);
    await expect(
      Math.abs(end.getBoundingClientRect().bottom - tall.getBoundingClientRect().bottom),
    ).toBeLessThanOrEqual(1);
  },
}`,...V.parameters?.docs?.source}}}})))()}export{L as a,P as c,j as d,init_row_stories as f,R as i,I as l,M as n,z as o,E as p,V as r,B as s,N as t,F as u};