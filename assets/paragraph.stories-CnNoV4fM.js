import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,p as s}from"./demo-ZXca7VzM.js";import{_ as c,g as l,i as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./heading-COH_HhEI.js";import{n as h,t as g}from"./paragraph-Bq8iBLg0.js";import{n as _,t as v}from"./stack-DZzzM-NK.js";import{n as y,t as b}from"./components-D4I6Wdly.js";import{n as x,t as S}from"./paragraph-DdeDF_ls.js";var C=t({Lead:()=>k,Narrow:()=>j,Practice:()=>A,Standard:()=>O,Tokens:()=>M,__namedExportsOrder:()=>N,default:()=>D}),w,T,rootOf,resolveLength,E,D,O,k,A,j,M,N;function init_paragraph_stories(){return(init_paragraph_stories=e((()=>{r(),a(),o(),c(),f(),p(),_(),h(),S(),y(),n(),{expect:w}=__STORYBOOK_MODULE_TEST__,T=b.components.find(({name:e})=>e===`paragraph`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),resolveLength=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.fontSize=`var(${t})`;let r=getComputedStyle(n).fontSize;return n.remove(),r},E=`U moet uw aangifte inkomstenbelasting elk jaar vóór 1 mei doen. Hebt u uitstel aangevraagd, dan krijgt u meer tijd.`,D={title:`Atoms/Paragraph`,component:g,decorators:[i({imports:[g,m,v]})],parameters:{...s(`<p alef-paragraph>Een alinea tekst.</p>`)},argTypes:{lead:{description:`Een grotere inleidende alinea aan het begin van een pagina of sectie.`,control:`boolean`}},args:{lead:!1},render:e=>({props:e,template:`<p alef-paragraph [lead]="lead">${E}</p>`})},O={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`p`),n=getComputedStyle(t);await w(t.tagName).toBe(`P`),await w(n.fontSize).toBe(resolveLength(e,`--nl-paragraph-font-size`)),await w(n.marginBlockStart).toBe(`0px`)}},k={name:`Lead`,parameters:{controls:{disable:!0},...s(`<p alef-paragraph lead>Een inleidende alinea.</p>`)},args:{lead:!0},play:async({canvasElement:e})=>{let t=e.querySelector(`p`);await w(getComputedStyle(t).fontSize).toBe(resolveLength(e,`--nl-paragraph-lead-font-size`)),await w(getComputedStyle(t).fontSize).not.toBe(resolveLength(e,`--nl-paragraph-font-size`))}},A={name:`In de praktijk`,parameters:{controls:{disable:!0},...s(`
      <alef-stack gap="sm">
        <h1 alef-heading>Aangifte inkomstenbelasting 2025</h1>
        <p alef-paragraph lead>Controleer uw gegevens en verstuur uw aangifte voor 1 mei.</p>
        <p alef-paragraph>Hebt u uitstel nodig, dan vraagt u dat aan voor 1 mei.</p>
      </alef-stack>
    `)},render:()=>({template:`
      <alef-stack gap="sm">
        <h1 alef-heading>Aangifte inkomstenbelasting 2025</h1>
        <p alef-paragraph lead>Controleer uw gegevens en verstuur uw aangifte voor 1 mei.</p>
        <p alef-paragraph>Hebt u uitstel nodig, dan vraagt u dat aan voor 1 mei.</p>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`p`));await w(t).toHaveLength(2),await w(Number.parseFloat(getComputedStyle(t[0]).fontSize)).toBeGreaterThan(Number.parseFloat(getComputedStyle(t[1]).fontSize))}},j={name:`Smal`,parameters:{controls:{disable:!0},...s(`<p alef-paragraph>Een lange alinea die wikkelt.</p>`)},render:()=>({template:`<div style="inline-size: 320px; border: 1px dashed currentColor"><p alef-paragraph>${E}</p></div>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`p`);await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},M={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>l(d(x,{caption:`Tokens die de CSS van de alinea gebruikt`,tokenPrefix:T,referencedSummary:`Basis-tokens die de alinea gebruikt`})),play:async({canvasElement:e})=>{let t=u(x),n=rootOf(e);await w(n).toBeTruthy(),await w(t.length).toBeGreaterThan(0);for(let e of t)await w(getComputedStyle(n).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},N=[`Standard`,`Lead`,`Practice`,`Narrow`,`Tokens`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const paragraph = canvasElement.querySelector('p') as HTMLElement;
    const styles = getComputedStyle(paragraph);

    await expect(paragraph.tagName).toBe('P');
    await expect(styles.fontSize).toBe(resolveLength(canvasElement, '--nl-paragraph-font-size'));
    await expect(styles.marginBlockStart).toBe('0px');
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Lead',
  parameters: {
    controls: { disable: true },
    ...usage(\`<p alef-paragraph lead>Een inleidende alinea.</p>\`),
  },
  args: {
    lead: true,
  },
  play: async ({ canvasElement }) => {
    const paragraph = canvasElement.querySelector('p') as HTMLElement;

    await expect(getComputedStyle(paragraph).fontSize).toBe(
      resolveLength(canvasElement, '--nl-paragraph-lead-font-size'),
    );
    await expect(getComputedStyle(paragraph).fontSize).not.toBe(
      resolveLength(canvasElement, '--nl-paragraph-font-size'),
    );
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-stack gap="sm">
        <h1 alef-heading>Aangifte inkomstenbelasting 2025</h1>
        <p alef-paragraph lead>Controleer uw gegevens en verstuur uw aangifte voor 1 mei.</p>
        <p alef-paragraph>Hebt u uitstel nodig, dan vraagt u dat aan voor 1 mei.</p>
      </alef-stack>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="sm">
        <h1 alef-heading>Aangifte inkomstenbelasting 2025</h1>
        <p alef-paragraph lead>Controleer uw gegevens en verstuur uw aangifte voor 1 mei.</p>
        <p alef-paragraph>Hebt u uitstel nodig, dan vraagt u dat aan voor 1 mei.</p>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const paragraphs = Array.from(canvasElement.querySelectorAll('p'));

    await expect(paragraphs).toHaveLength(2);
    await expect(Number.parseFloat(getComputedStyle(paragraphs[0]).fontSize)).toBeGreaterThan(
      Number.parseFloat(getComputedStyle(paragraphs[1]).fontSize),
    );
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<p alef-paragraph>Een lange alinea die wikkelt.</p>\`),
  },
  render: () => ({
    template: \`<div style="inline-size: 320px; border: 1px dashed currentColor"><p alef-paragraph>\${text}</p></div>\`,
  }),
  play: async ({ canvasElement }) => {
    const paragraph = canvasElement.querySelector('p') as HTMLElement;

    await expect(paragraph.scrollWidth).toBeLessThanOrEqual(paragraph.clientWidth);
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(paragraphCss, {
        caption: 'Tokens die de CSS van de alinea gebruikt',
        tokenPrefix: paragraphTokenPrefix,
        referencedSummary: 'Basis-tokens die de alinea gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(paragraphCss);
    const root = rootOf(canvasElement);

    await expect(root).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...M.parameters?.docs?.source}}}})))()}export{M as a,O as i,j as n,init_paragraph_stories as o,A as r,C as s,k as t};