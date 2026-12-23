import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./paragraph-Bq8iBLg0.js";import{n as h,t as g}from"./stack-DZzzM-NK.js";import{n as _,t as v}from"./term-D7fEfIno.js";import{n as y,t as b}from"./term-legend-BE-jwruA.js";import{n as x,t as S}from"./term-legend-DAxCxun2.js";var C=t({Narrow:()=>A,Practice:()=>k,Standard:()=>O,Tokens:()=>j,__namedExportsOrder:()=>M,default:()=>D}),w,T,E,D,O,k,A,j,M;function init_term_legend_stories(){return(init_term_legend_stories=e((()=>{r(),a(),s(),l(),f(),p(),h(),_(),y(),S(),n(),{expect:w,within:T}=__STORYBOOK_MODULE_TEST__,E=[{kind:`Persoon`,color:1},{kind:`Gegeven`,color:2},{kind:`Bedrag`,color:3}],D={title:`Molecules/Term legend`,component:b,decorators:[i({imports:[m,g,v,b]})],parameters:{...c(`
      // In de component-class:
      protected readonly kinds: AlefTermKind[] = [
        { kind: 'Persoon', color: 1 },
        { kind: 'Gegeven', color: 2 },
      ];

      // In de template:
      <alef-term-legend label="Soorten" [items]="kinds" />
    `)},argTypes:{label:{description:`De naam van de lijst voor een schermlezer.`},items:{description:`De soorten met hun kleur, in de volgorde van de legenda.`}},args:{label:`Soorten`,items:E},render:e=>({props:e,template:`<alef-term-legend [label]="label" [items]="items" />`})},O={name:`Standaard`,play:async({canvasElement:e})=>{let t=T(e).getByRole(`list`,{name:`Soorten`});await w(T(t).getAllByRole(`listitem`).map(e=>e.textContent?.trim())).toEqual([`Persoon`,`Gegeven`,`Bedrag`])}},k={name:`In de praktijk`,parameters:{controls:{disable:!0}},render:()=>({props:{items:E},template:`<alef-stack>
      <alef-term-legend label="Soorten in deze tekst" [items]="items" />
      <p alef-paragraph>Een <span alef-term kind="Persoon" color="1">lezer</span> betaalt een <span alef-term kind="Bedrag" color="3">boete</span> als de <span alef-term kind="Gegeven" color="2">inleverdatum</span> voorbij is.</p>
    </alef-stack>`}),play:async({canvasElement:e})=>{let color=t=>getComputedStyle(e.querySelector(t)).color;await w(color(`li .alef-term`)).toBe(color(`p .alef-term`))}},A={name:`Smal`,parameters:{controls:{disable:!0}},render:()=>({props:{items:[...E,{kind:`Voorwaarde uit de overeenkomst`,color:4}]},template:o(`<alef-term-legend label="Soorten" [items]="items" />`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},j={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>u(d(x,{caption:`Tokens die de CSS van de legenda gebruikt`}))},M=[`Standard`,`Practice`,`Narrow`,`Tokens`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', { name: 'Soorten' });

    await expect(
      within(list)
        .getAllByRole('listitem')
        .map((item) => item.textContent?.trim()),
    ) //
      .toEqual(['Persoon', 'Gegeven', 'Bedrag']);
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { items },
    template: \`<alef-stack>
      <alef-term-legend label="Soorten in deze tekst" [items]="items" />
      <p alef-paragraph>Een <span alef-term kind="Persoon" color="1">lezer</span> betaalt een <span alef-term kind="Bedrag" color="3">boete</span> als de <span alef-term kind="Gegeven" color="2">inleverdatum</span> voorbij is.</p>
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const color = (selector: string): string =>
      getComputedStyle(canvasElement.querySelector(selector)!).color;

    await expect(color('li .alef-term')).toBe(color('p .alef-term'));
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { items: [...items, { kind: 'Voorwaarde uit de overeenkomst', color: 4 }] },
    template: demoFrame(\`<alef-term-legend label="Soorten" [items]="items" />\`, {
      inlineSize: '320px',
      caption: '320 px',
    }),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(legendCss, { caption: 'Tokens die de CSS van de legenda gebruikt' }),
    ),
}`,...j.parameters?.docs?.source}}}})))()}export{init_term_legend_stories as a,j as i,k as n,C as o,O as r,A as t};