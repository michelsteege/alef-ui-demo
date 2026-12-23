import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,l as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,i as d,r as f,s as p}from"./token-table-Da4cu57c.js";import{n as m,t as h}from"./heading-COH_HhEI.js";import{n as g,t as _}from"./paragraph-Bq8iBLg0.js";import{n as v,t as y}from"./stack-DZzzM-NK.js";import{n as b,t as x}from"./components-D4I6Wdly.js";import{n as S,t as C}from"./heading-CXZJ03_7.js";var w=t({Appearance:()=>M,Levels:()=>j,Narrow:()=>P,Practice:()=>N,Standard:()=>A,Tokens:()=>F,__namedExportsOrder:()=>I,default:()=>k}),T,E,D,O,rootOf,tokenValue,resolveLength,k,A,j,M,N,P,F,I;function init_heading_stories(){return(init_heading_stories=e((()=>{r(),a(),o(),l(),p(),g(),v(),m(),S(),b(),n(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D=x.components.find(({name:e})=>e===`heading`)?.tokenPrefix,O=[1,2,3,4,5,6],rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolveLength=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.fontSize=`var(${t})`;let r=getComputedStyle(n).fontSize;return n.remove(),r},k={title:`Atoms/Heading`,component:h,decorators:[i({imports:[h,_,y]})],parameters:{...c(`<h2 alef-heading>Uw aangifte</h2>`)},argTypes:{appearance:{description:`Alleen het uiterlijk. Het niveau in de koppenstructuur is de tag. Zonder waarde volgt het uiterlijk de tag.`,control:`select`,options:[void 0,`level-1`,`level-2`,`level-3`,`level-4`,`level-5`,`level-6`]}},args:{appearance:void 0},render:e=>({props:e,template:`<h2 alef-heading [appearance]="appearance">Uw aangifte inkomstenbelasting</h2>`})},A={name:`Standaard`,play:async({canvasElement:e})=>{let t=E(e).getByRole(`heading`,{level:2});await T(t).toHaveAccessibleName(`Uw aangifte inkomstenbelasting`),await T(getComputedStyle(t).fontSize).toBe(resolveLength(e,`--nl-heading-level-2-font-size`))}},j={name:`Niveaus`,parameters:{controls:{disable:!0},...c(`
      <h1 alef-heading>Kop 1</h1>
      <h2 alef-heading>Kop 2</h2>
      <h3 alef-heading>Kop 3</h3>
    `)},render:()=>({template:s(O,e=>`<h${e} alef-heading>Belastingdienst</h${e}>`,e=>`h${e}`)}),play:async({canvasElement:e})=>{let t=E(e);for(let n of O){let r=t.getByRole(`heading`,{level:n});await T(r,`h${n}`).toBeTruthy(),await T(getComputedStyle(r).fontSize,`h${n}`).toBe(resolveLength(e,`--nl-heading-level-${n}-font-size`))}}},M={name:`Uiterlijk los van niveau`,parameters:{controls:{disable:!0},...c(`<h2 alef-heading appearance="level-4">Een kop van niveau 2 met het uiterlijk van niveau 4</h2>`)},render:()=>({template:`<h2 alef-heading appearance="level-4">Een kop van niveau 2 met het uiterlijk van niveau 4</h2>`}),play:async({canvasElement:e})=>{let t=E(e).getByRole(`heading`,{level:2});await T(t.tagName).toBe(`H2`),await T(getComputedStyle(t).fontSize).toBe(resolveLength(e,`--nl-heading-level-4-font-size`)),await T(getComputedStyle(t).fontSize).not.toBe(resolveLength(e,`--nl-heading-level-2-font-size`))}},N={name:`In de praktijk`,parameters:{controls:{disable:!0},...c(`
      <alef-stack gap="sm">
        <h1 alef-heading>Aangifte inkomstenbelasting 2025</h1>
        <p alef-paragraph lead>Controleer uw gegevens en verstuur uw aangifte voor 1 mei.</p>
        <h2 alef-heading>Wat u nodig hebt</h2>
        <p alef-paragraph>Houd uw jaaropgaaf en uw DigiD bij de hand.</p>
      </alef-stack>
    `)},render:()=>({template:`
      <alef-stack gap="sm">
        <h1 alef-heading>Aangifte inkomstenbelasting 2025</h1>
        <p alef-paragraph lead>Controleer uw gegevens en verstuur uw aangifte voor 1 mei.</p>
        <h2 alef-heading>Wat u nodig hebt</h2>
        <p alef-paragraph>Houd uw jaaropgaaf en uw DigiD bij de hand.</p>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=E(e),n=t.getByRole(`heading`,{level:1}),r=t.getByRole(`heading`,{level:2});await T(n).toHaveAccessibleName(`Aangifte inkomstenbelasting 2025`),await T(Number.parseFloat(getComputedStyle(n).fontSize)).toBeGreaterThan(Number.parseFloat(getComputedStyle(r).fontSize)),await T(getComputedStyle(r).marginBlockStart).toBe(`0px`)}},P={name:`Smal`,parameters:{controls:{disable:!0},...c(`<h1 alef-heading>Aangifte inkomstenbelasting</h1>`)},render:()=>({template:`<div style="inline-size: 320px; border: 1px dashed currentColor"><h1 alef-heading>Uw aangifte inkomstenbelasting met een lange titel die over meerdere regels loopt</h1></div>`}),play:async({canvasElement:e})=>{let t=E(e).getByRole(`heading`,{level:1});await T(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await T(t.getBoundingClientRect().height).toBeGreaterThan(Number.parseFloat(getComputedStyle(t).lineHeight)*1.5)}},F={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>u(f(C,{caption:`Tokens die de CSS van de kop gebruikt`,tokenPrefix:D,referencedSummary:`Basis-tokens die de kop gebruikt`})),play:async({canvasElement:e})=>{let t=d(C);await T(rootOf(e)).toBeTruthy(),await T(t.length).toBeGreaterThan(0);for(let n of t)await T(tokenValue(e,n.name),n.name).not.toBe(``)}},I=[`Standard`,`Levels`,`Appearance`,`Practice`,`Narrow`,`Tokens`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const heading = within(canvasElement).getByRole('heading', { level: 2 });

    await expect(heading).toHaveAccessibleName('Uw aangifte inkomstenbelasting');
    await expect(getComputedStyle(heading).fontSize).toBe(
      resolveLength(canvasElement, '--nl-heading-level-2-font-size'),
    );
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Niveaus',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <h1 alef-heading>Kop 1</h1>
      <h2 alef-heading>Kop 2</h2>
      <h3 alef-heading>Kop 3</h3>
    \`),
  },
  render: () => ({
    template: demoScale(
      levels,
      (level) => \`<h\${level} alef-heading>Belastingdienst</h\${level}>\`,
      (level) => \`h\${level}\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const level of levels) {
      const heading = canvas.getByRole('heading', { level });

      await expect(heading, \`h\${level}\`).toBeTruthy();
      await expect(getComputedStyle(heading).fontSize, \`h\${level}\`).toBe(
        resolveLength(canvasElement, \`--nl-heading-level-\${level}-font-size\`),
      );
    }
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Uiterlijk los van niveau',
  parameters: {
    controls: { disable: true },
    ...usage(
      \`<h2 alef-heading appearance="level-4">Een kop van niveau 2 met het uiterlijk van niveau 4</h2>\`,
    ),
  },
  render: () => ({
    template: \`<h2 alef-heading appearance="level-4">Een kop van niveau 2 met het uiterlijk van niveau 4</h2>\`,
  }),
  play: async ({ canvasElement }) => {
    // Het niveau blijft 2 in de toegankelijkheidsboom. Alleen de grootte is die van level-4.
    const heading = within(canvasElement).getByRole('heading', { level: 2 });

    await expect(heading.tagName).toBe('H2');
    await expect(getComputedStyle(heading).fontSize).toBe(
      resolveLength(canvasElement, '--nl-heading-level-4-font-size'),
    );
    await expect(getComputedStyle(heading).fontSize).not.toBe(
      resolveLength(canvasElement, '--nl-heading-level-2-font-size'),
    );
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-stack gap="sm">
        <h1 alef-heading>Aangifte inkomstenbelasting 2025</h1>
        <p alef-paragraph lead>Controleer uw gegevens en verstuur uw aangifte voor 1 mei.</p>
        <h2 alef-heading>Wat u nodig hebt</h2>
        <p alef-paragraph>Houd uw jaaropgaaf en uw DigiD bij de hand.</p>
      </alef-stack>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="sm">
        <h1 alef-heading>Aangifte inkomstenbelasting 2025</h1>
        <p alef-paragraph lead>Controleer uw gegevens en verstuur uw aangifte voor 1 mei.</p>
        <h2 alef-heading>Wat u nodig hebt</h2>
        <p alef-paragraph>Houd uw jaaropgaaf en uw DigiD bij de hand.</p>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const h1 = canvas.getByRole('heading', { level: 1 });
    const h2 = canvas.getByRole('heading', { level: 2 });

    await expect(h1).toHaveAccessibleName('Aangifte inkomstenbelasting 2025');
    await expect(Number.parseFloat(getComputedStyle(h1).fontSize)).toBeGreaterThan(
      Number.parseFloat(getComputedStyle(h2).fontSize),
    );
    // De afstand komt van de stack, niet van de kop.
    await expect(getComputedStyle(h2).marginBlockStart).toBe('0px');
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<h1 alef-heading>Aangifte inkomstenbelasting</h1>\`),
  },
  render: () => ({
    template: \`<div style="inline-size: 320px; border: 1px dashed currentColor"><h1 alef-heading>Uw aangifte inkomstenbelasting met een lange titel die over meerdere regels loopt</h1></div>\`,
  }),
  play: async ({ canvasElement }) => {
    const heading = within(canvasElement).getByRole('heading', { level: 1 });

    await expect(heading.scrollWidth).toBeLessThanOrEqual(heading.clientWidth);
    await expect(heading.getBoundingClientRect().height).toBeGreaterThan(
      Number.parseFloat(getComputedStyle(heading).lineHeight) * 1.5,
    );
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(headingCss, {
        caption: 'Tokens die de CSS van de kop gebruikt',
        tokenPrefix: headingTokenPrefix,
        referencedSummary: 'Basis-tokens die de kop gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(headingCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...F.parameters?.docs?.source}}}})))()}export{A as a,init_heading_stories as c,N as i,j as n,F as o,P as r,w as s,M as t};