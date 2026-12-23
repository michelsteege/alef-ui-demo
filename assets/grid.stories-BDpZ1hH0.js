import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{B as o,I as s,Qt as c,S as l,rn as u,x as d}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as f,f as p,l as m,n as h,o as g,p as _,u as v}from"./demo-ZXca7VzM.js";import{n as y,t as b}from"./grid-CBrtVpuR.js";import{n as x,t as S}from"./space-O-dBqMPb.js";var C;function init_grid_item(){return(init_grid_item=e((()=>{u(),d(),C=class GridItem{span=l();static propDecorators={span:[{type:o,args:[{isSignal:!0,alias:`span`,required:!1}]}]}},C=c([s({selector:`[alef-grid-item]`,standalone:!0,host:{class:`alef-grid__item`,"[class.alef-grid__item--span-full]":`span() === "full"`}})],C)})))()}var w=t({Columns:()=>N,Gap:()=>M,ItemSpanFull:()=>L,MinColumn:()=>P,Narrow:()=>I,Practice:()=>F,Standard:()=>k,__namedExportsOrder:()=>R,default:()=>O}),T,E,D,inFrame,O,k,A,j,M,N,P,F,I,L,R;function init_grid_stories(){return(init_grid_stories=e((()=>{r(),a(),x(),p(),y(),init_grid_item(),n(),{expect:T}=__STORYBOOK_MODULE_TEST__,E=`54rem`,D=g(8),inFrame=(e,t=E)=>f(v(e),{inlineSize:t,caption:`Vlak van ${t}`}),O={title:`Layout/Grid`,component:b,decorators:[i({imports:[b,C]})],argTypes:{gap:{description:`Afstand tussen de cellen, dezelfde trap voor rijen en kolommen.`,control:`select`,options:[...S]},columns:{description:`Maximum aantal kolommen. auto laat de minimale kolombreedte het aantal bepalen.`,control:`select`,options:[`auto`,1,2,3,4,5,6]},minColumn:{description:`Kleinste kolom, een maat-trap van sm tot 2xl.`,control:`select`,options:[`sm`,`md`,`lg`,`xl`,`2xl`]}},args:{gap:`md`,columns:`auto`,minColumn:`md`},parameters:{..._(`
      <alef-grid columns="3" minColumn="md">
        <p>Eerste</p>
        <p>Tweede</p>
        <p>Derde</p>
      </alef-grid>
    `)},render:e=>({props:e,template:inFrame(`<alef-grid [gap]="gap" [columns]="columns" [minColumn]="minColumn">${D}</alef-grid>`)})},k={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-grid`);await T(t).toBeTruthy();let n=getComputedStyle(t);await T(n.display).toBe(`grid`),await T(Number.parseFloat(n.columnGap)).toBeGreaterThan(0),await T(Number.parseFloat(n.rowGap)).toBeGreaterThan(0)}},A=[`auto`,1,2,3,4,5,6],j=[`sm`,`md`,`lg`,`xl`,`2xl`],M={name:`Afstand`,parameters:{controls:{disable:!0},..._(`
      <alef-grid gap="lg">
        <p>Eerste</p>
        <p>Tweede</p>
      </alef-grid>
    `)},render:()=>({template:m(S,e=>inFrame(`<alef-grid gap="${e}" columns="3">${g(6)}</alef-grid>`),e=>`gap="${e}"`)})},N={name:`Kolommen`,parameters:{controls:{disable:!0},..._(`
      <alef-grid columns="3">
        <p>Eerste</p>
        <p>Tweede</p>
        <p>Derde</p>
      </alef-grid>
    `)},render:()=>({template:m(A,e=>inFrame(`<alef-grid columns="${e}" minColumn="sm">${D}</alef-grid>`),e=>e===6?`columns="6" minColumn="sm" (in dit vlak passen er vijf, net als bij 5)`:`columns="${e}" minColumn="sm"`)}),play:async({canvasElement:e})=>{let t=e.querySelector(`alef-grid[columns="3"]`);await T(t.classList.contains(`alef-grid--columns-3`)).toBe(!0);let n=Array.from(e.querySelectorAll(`.alef-grid`)).map(e=>getComputedStyle(e).gridTemplateColumns.split(` `).length);await T(n).toEqual([5,1,2,3,4,5,5])}},P={name:`Minimale kolom`,parameters:{controls:{disable:!0},..._(`
      <alef-grid minColumn="lg">
        <p>Eerste</p>
        <p>Tweede</p>
        <p>Derde</p>
      </alef-grid>
    `)},render:()=>({template:m(j,e=>inFrame(`<alef-grid minColumn="${e}">${D}</alef-grid>`),e=>e===`xl`?`minColumn="${e}" (in dit vlak twee kolommen, net als lg)`:`minColumn="${e}"`)})},F={name:`In de praktijk`,parameters:{controls:{disable:!0},..._(`
      <alef-grid columns="3" minColumn="md">
        <article>
          <h3>Aangifte doen</h3>
          <p>Doe uw aangifte inkomstenbelasting online.</p>
        </article>
        <article>
          <h3>Toeslagen</h3>
          <p>Bekijk en wijzig uw toeslagen.</p>
        </article>
        <article>
          <h3>Post</h3>
          <p>Lees uw berichten van de Belastingdienst.</p>
        </article>
      </alef-grid>
    `)},render:()=>({template:f(`<alef-grid columns="3" minColumn="md">${[[`Aangifte doen`,`Doe uw aangifte inkomstenbelasting online.`],[`Toeslagen`,`Bekijk en wijzig uw toeslagen.`],[`Post`,`Lees uw berichten van de Belastingdienst.`],[`Betalen`,`Betaal een aanslag of regel een betalingsregeling.`],[`Bezwaar`,`Maak bezwaar tegen een beslissing.`],[`Contact`,`Neem contact op met de Belastingdienst.`]].map(([e,t])=>h(e,t)).join(``)}</alef-grid>`,{inlineSize:E,caption:`Vlak van ${E}`})}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`article`);await T(t.length).toBe(6),await T(e.querySelectorAll(`article > h3`).length).toBe(6)}},I={name:`Smal`,parameters:{controls:{disable:!0},..._(`
      <alef-grid minColumn="2xl">
        <p>Eerste</p>
        <p>Tweede</p>
        <p>Derde</p>
      </alef-grid>
    `)},render:()=>({template:f(v(`<alef-grid minColumn="2xl">${g(4)}</alef-grid>`),{inlineSize:`320px`,caption:`Vlak van 320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.querySelector(`.alef-grid`),r=n.querySelectorAll(`.alef-demo__item`);await T(n.scrollWidth).toBeLessThanOrEqual(t.clientWidth+1),await T(r[2].offsetTop).toBeGreaterThan(r[0].offsetTop)}},L={name:`Hele breedte`,parameters:{controls:{disable:!0},..._(`
      <alef-grid>
        <h2 alef-grid-item span="full">Overzicht</h2>
        <article>Eerste</article>
        <article>Tweede</article>
      </alef-grid>
    `)},render:()=>({template:[E,`320px`].map(e=>inFrame(`<alef-grid><h2 alef-grid-item span="full" class="alef-demo__item">Overzicht</h2>`+[[`Toeslagen`,`Wat u kunt krijgen.`],[`Aangifte`,`Doe uw aangifte.`],[`Betalen`,`Betaal veilig.`]].map(([e,t])=>h(e,t)).join(``)+`</alef-grid>`,e)).join(``)}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.alef-demo__frame`);for(let e of Array.from(t)){let t=e.querySelector(`.alef-grid`),n=t.querySelector(`.alef-grid__item`);await T(Math.abs(n.offsetWidth-t.clientWidth)).toBeLessThanOrEqual(1),await T(t.scrollWidth).toBeLessThanOrEqual(e.clientWidth+1)}}},R=[`Standard`,`Gap`,`Columns`,`MinColumn`,`Practice`,`Narrow`,`ItemSpanFull`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('.alef-grid');

    await expect(grid).toBeTruthy();

    const styles = getComputedStyle(grid as HTMLElement);

    await expect(styles.display).toBe('grid');
    await expect(Number.parseFloat(styles.columnGap)).toBeGreaterThan(0);
    await expect(Number.parseFloat(styles.rowGap)).toBeGreaterThan(0);
  },
}`,...k.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Afstand',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-grid gap="lg">
        <p>Eerste</p>
        <p>Tweede</p>
      </alef-grid>
    \`),
  },
  render: () => ({
    template: demoScale(
      alefSpaceSteps,
      (gap) => inFrame(\`<alef-grid gap="\${gap}" columns="3">\${demoItems(6)}</alef-grid>\`),
      (gap) => \`gap="\${gap}"\`,
    ),
  }),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Kolommen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-grid columns="3">
        <p>Eerste</p>
        <p>Tweede</p>
        <p>Derde</p>
      </alef-grid>
    \`),
  },
  render: () => ({
    template: demoScale(
      columnCounts,
      (columns) =>
        inFrame(\`<alef-grid columns="\${columns}" minColumn="sm">\${gridItems}</alef-grid>\`),
      (columns) =>
        columns === 6
          ? \`columns="6" minColumn="sm" (in dit vlak passen er vijf, net als bij 5)\`
          : \`columns="\${columns}" minColumn="sm"\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    // Een plat attribuut columns="3" is een tekst en moet toch werken.
    const three = canvasElement.querySelector('alef-grid[columns="3"]') as HTMLElement;

    await expect(three.classList.contains('alef-grid--columns-3')).toBe(true);

    // Elke waarde van 1 tot en met 4 geeft een ander aantal. In dit vlak passen er hooguit 5.
    const counts = Array.from(canvasElement.querySelectorAll<HTMLElement>('.alef-grid')).map(
      (grid) => getComputedStyle(grid).gridTemplateColumns.split(' ').length,
    );

    await expect(counts).toEqual([5, 1, 2, 3, 4, 5, 5]);
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Minimale kolom',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-grid minColumn="lg">
        <p>Eerste</p>
        <p>Tweede</p>
        <p>Derde</p>
      </alef-grid>
    \`),
  },
  render: () => ({
    template: demoScale(
      minColumns,
      (minColumn) => inFrame(\`<alef-grid minColumn="\${minColumn}">\${gridItems}</alef-grid>\`),
      (minColumn) =>
        minColumn === 'xl'
          ? \`minColumn="\${minColumn}" (in dit vlak twee kolommen, net als lg)\`
          : \`minColumn="\${minColumn}"\`,
    ),
  }),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-grid columns="3" minColumn="md">
        <article>
          <h3>Aangifte doen</h3>
          <p>Doe uw aangifte inkomstenbelasting online.</p>
        </article>
        <article>
          <h3>Toeslagen</h3>
          <p>Bekijk en wijzig uw toeslagen.</p>
        </article>
        <article>
          <h3>Post</h3>
          <p>Lees uw berichten van de Belastingdienst.</p>
        </article>
      </alef-grid>
    \`),
  },
  render: () => ({
    template: demoFrame(
      \`<alef-grid columns="3" minColumn="md">\${[
        ['Aangifte doen', 'Doe uw aangifte inkomstenbelasting online.'],
        ['Toeslagen', 'Bekijk en wijzig uw toeslagen.'],
        ['Post', 'Lees uw berichten van de Belastingdienst.'],
        ['Betalen', 'Betaal een aanslag of regel een betalingsregeling.'],
        ['Bezwaar', 'Maak bezwaar tegen een beslissing.'],
        ['Contact', 'Neem contact op met de Belastingdienst.'],
      ]
        .map(([title, text]) => demoCard(title, text))
        .join('')}</alef-grid>\`,
      { inlineSize: frameWidth, caption: \`Vlak van \${frameWidth}\` },
    ),
  }),
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('article');

    await expect(cards.length).toBe(6);
    await expect(canvasElement.querySelectorAll('article > h3').length).toBe(6);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-grid minColumn="2xl">
        <p>Eerste</p>
        <p>Tweede</p>
        <p>Derde</p>
      </alef-grid>
    \`),
  },
  render: () => ({
    template: demoFrame(demoSurface(\`<alef-grid minColumn="2xl">\${demoItems(4)}</alef-grid>\`), {
      inlineSize: '320px',
      caption: 'Vlak van 320 px',
    }),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const grid = frame.querySelector('.alef-grid') as HTMLElement;
    const cells = grid.querySelectorAll<HTMLElement>('.alef-demo__item');

    await expect(grid.scrollWidth).toBeLessThanOrEqual(frame.clientWidth + 1);
    await expect(cells[2].offsetTop).toBeGreaterThan(cells[0].offsetTop);
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Hele breedte',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-grid>
        <h2 alef-grid-item span="full">Overzicht</h2>
        <article>Eerste</article>
        <article>Tweede</article>
      </alef-grid>
    \`),
  },
  render: () => ({
    template: [frameWidth, '320px']
      .map((inlineSize) =>
        inFrame(
          \`<alef-grid><h2 alef-grid-item span="full" class="alef-demo__item">Overzicht</h2>\` +
            [
              ['Toeslagen', 'Wat u kunt krijgen.'],
              ['Aangifte', 'Doe uw aangifte.'],
              ['Betalen', 'Betaal veilig.'],
            ]
              .map(([title, text]) => demoCard(title, text))
              .join('') +
            \`</alef-grid>\`,
          inlineSize,
        ),
      )
      .join(''),
  }),
  play: async ({ canvasElement }) => {
    const frames = canvasElement.querySelectorAll<HTMLElement>('.alef-demo__frame');

    for (const frame of Array.from(frames)) {
      const grid = frame.querySelector('.alef-grid') as HTMLElement;
      const heading = grid.querySelector('.alef-grid__item') as HTMLElement;

      await expect(Math.abs(heading.offsetWidth - grid.clientWidth)).toBeLessThanOrEqual(1);
      await expect(grid.scrollWidth).toBeLessThanOrEqual(frame.clientWidth + 1);
    }
  },
}`,...L.parameters?.docs?.source}}}})))()}export{I as a,w as c,P as i,init_grid_stories as l,M as n,F as o,L as r,k as s,N as t};