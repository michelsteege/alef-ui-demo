import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./heading-COH_HhEI.js";import{n as h,t as g}from"./link-CjSPAf7y.js";import{n as _,t as v}from"./paragraph-Bq8iBLg0.js";import{n as y,t as b}from"./stack-DZzzM-NK.js";import{n as x,t as S}from"./code-CcAL_E-f.js";import{n as C,t as w}from"./code-DNXV08JU.js";var T=t({InText:()=>k,Narrow:()=>A,Standard:()=>O,Tokens:()=>j,__namedExportsOrder:()=>M,default:()=>D}),E,D,O,k,A,j,M;function init_code_stories(){return(init_code_stories=e((()=>{r(),a(),s(),l(),f(),p(),h(),_(),y(),x(),C(),n(),{expect:E}=__STORYBOOK_MODULE_TEST__,D={title:`Atoms/Code`,component:S,decorators:[i({imports:[S,m,g,v,b]})],parameters:{controls:{disable:!0}}},O={name:`Standaard`,parameters:{...c(`<code alef-code>1.0.0</code>`)},render:()=>({template:`<code alef-code>1.0.0</code>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`code`);await E(getComputedStyle(t).fontFamily).toContain(`monospace`)}},k={name:`In een tekst`,parameters:{...c(`
      <h2 alef-heading>Versie <code alef-code>1.0.0</code></h2>
      <p alef-paragraph>De dienst <code alef-code>uitleen</code> gebruikt <a alef-link href="/schema"><code alef-code>schema.xsd</code></a>.</p>
    `)},render:()=>({template:`<alef-stack>
      <h2 alef-heading>Versie <code alef-code>1.0.0</code></h2>
      <p alef-paragraph>De dienst <code alef-code>uitleen</code> gebruikt <a alef-link href="#schema"><code alef-code>schema.xsd</code></a>.</p>
    </alef-stack>`}),play:async({canvasElement:e})=>{let[t,n]=Array.from(e.querySelectorAll(`code`)).map(e=>parseFloat(getComputedStyle(e).fontSize));await E(t).toBeGreaterThan(n)}},A={name:`Smal`,parameters:{...c(`<code alef-code>https://voorbeeld.nl/schema/uitleen/versie-1</code>`)},render:()=>({template:o(`<p alef-paragraph>Adres: <code alef-code>https://voorbeeld.nl/schema/uitleen/berichten/versie-1/uitleen-aanvraag</code></p>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},j={name:`Tokens`,render:()=>u(d(w,{caption:`Tokens die de CSS van Code gebruikt`}))},M=[`Standard`,`InText`,`Narrow`,`Tokens`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: { ...usage(\`<code alef-code>1.0.0</code>\`) },
  render: () => ({ template: \`<code alef-code>1.0.0</code>\` }),
  play: async ({ canvasElement }) => {
    const code = canvasElement.querySelector('code') as HTMLElement;

    await expect(getComputedStyle(code).fontFamily).toContain('monospace');
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'In een tekst',
  parameters: {
    ...usage(\`
      <h2 alef-heading>Versie <code alef-code>1.0.0</code></h2>
      <p alef-paragraph>De dienst <code alef-code>uitleen</code> gebruikt <a alef-link href="/schema"><code alef-code>schema.xsd</code></a>.</p>
    \`),
  },
  render: () => ({
    template: \`<alef-stack>
      <h2 alef-heading>Versie <code alef-code>1.0.0</code></h2>
      <p alef-paragraph>De dienst <code alef-code>uitleen</code> gebruikt <a alef-link href="#schema"><code alef-code>schema.xsd</code></a>.</p>
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const [inHeading, inText] = Array.from(canvasElement.querySelectorAll('code')).map((code) =>
      parseFloat(getComputedStyle(code).fontSize),
    );

    // De maat volgt de tekst eromheen.
    await expect(inHeading).toBeGreaterThan(inText);
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    ...usage(\`<code alef-code>https://voorbeeld.nl/schema/uitleen/versie-1</code>\`),
  },
  render: () => ({
    template: demoFrame(
      \`<p alef-paragraph>Adres: <code alef-code>https://voorbeeld.nl/schema/uitleen/berichten/versie-1/uitleen-aanvraag</code></p>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  render: () =>
    htmlStory(componentTokenTable(codeCss, { caption: 'Tokens die de CSS van Code gebruikt' })),
}`,...j.parameters?.docs?.source}}}})))()}export{T as a,j as i,A as n,init_code_stories as o,O as r,k as t};