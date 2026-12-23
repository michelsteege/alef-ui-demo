import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,p as s}from"./demo-ZXca7VzM.js";import{_ as c,g as l,i as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./heading-COH_HhEI.js";import{n as h,t as g}from"./paragraph-Bq8iBLg0.js";import{n as _,t as v}from"./stack-DZzzM-NK.js";import{n as y,t as b}from"./components-D4I6Wdly.js";import{n as x,t as S}from"./unordered-list-DuTQc6Y-.js";import{n as C,t as w}from"./unordered-list-FWCCmlD7.js";var T=t({Narrow:()=>N,Nested:()=>j,Practice:()=>M,Standard:()=>A,Tokens:()=>P,__namedExportsOrder:()=>F,default:()=>k}),E,D,O,rootOf,tokenValue,resolveLength,k,A,j,M,N,P,F;function init_unordered_list_stories(){return(init_unordered_list_stories=e((()=>{r(),a(),o(),c(),f(),p(),h(),_(),x(),w(),y(),n(),{expect:E,within:D}=__STORYBOOK_MODULE_TEST__,O=b.components.find(({name:e})=>e===`unordered-list`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolveLength=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.paddingInlineStart=`var(${t})`;let r=getComputedStyle(n).paddingInlineStart;return n.remove(),r},k={title:`Atoms/Unordered list`,component:S,decorators:[i({imports:[S,m,g,v]})],parameters:{...s(`
      <ul alef-unordered-list>
        <li>Uw DigiD</li>
        <li>Uw jaaropgaaf</li>
        <li>Uw bankrekeningnummer</li>
      </ul>
    `)},render:()=>({template:`
      <ul alef-unordered-list>
        <li>Uw DigiD</li>
        <li>Uw jaaropgaaf</li>
        <li>Uw bankrekeningnummer</li>
      </ul>
    `})},A={name:`Standaard`,play:async({canvasElement:e})=>{let t=D(e),n=t.getByRole(`list`);await E(t.getAllByRole(`listitem`)).toHaveLength(3),await E(getComputedStyle(n).listStyleType).not.toBe(`none`),await E(getComputedStyle(n).paddingInlineStart).toBe(resolveLength(e,`--utrecht-unordered-list-padding-inline-start`));let r=e.ownerDocument.createElement(`span`);rootOf(e).append(r),r.style.color=`var(--utrecht-unordered-list-marker-color)`,await E(getComputedStyle(t.getAllByRole(`listitem`)[0],`::marker`).color).toBe(getComputedStyle(r).color),r.remove()}},j={name:`Geneste lijst`,parameters:{controls:{disable:!0},...s(`
      <ul alef-unordered-list>
        <li>
          Inkomsten
          <ul alef-unordered-list>
            <li>Loon</li>
            <li>Uitkering</li>
          </ul>
        </li>
        <li>Aftrekposten</li>
      </ul>
    `)},render:()=>({template:`
      <ul alef-unordered-list>
        <li>
          Inkomsten
          <ul alef-unordered-list>
            <li>Loon</li>
            <li>Uitkering</li>
          </ul>
        </li>
        <li>Aftrekposten</li>
      </ul>
    `}),play:async({canvasElement:e})=>{let t=D(e).getAllByRole(`list`);await E(t).toHaveLength(2),await E(t[1].parentElement?.tagName).toBe(`LI`)}},M={name:`In de praktijk`,parameters:{controls:{disable:!0},...s(`
      <alef-stack gap="sm">
        <h2 alef-heading>Wat hebt u nodig</h2>
        <p alef-paragraph>Houd deze gegevens bij de hand voordat u begint met de aangifte.</p>
        <ul alef-unordered-list>
          <li>Uw DigiD</li>
          <li>Uw jaaropgaaf</li>
          <li>Uw bankrekeningnummer</li>
        </ul>
      </alef-stack>
    `)},render:()=>({template:`
      <alef-stack gap="sm">
        <h2 alef-heading>Wat hebt u nodig</h2>
        <p alef-paragraph>Houd deze gegevens bij de hand voordat u begint met de aangifte.</p>
        <ul alef-unordered-list>
          <li>Uw DigiD</li>
          <li>Uw jaaropgaaf</li>
          <li>Uw bankrekeningnummer</li>
        </ul>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=D(e);await E(t.getByRole(`heading`,{level:2})).toBeTruthy(),await E(t.getAllByRole(`listitem`)).toHaveLength(3)}},N={name:`Smal`,parameters:{controls:{disable:!0},...s(`<ul alef-unordered-list><li>Uw gegevens</li></ul>`)},render:()=>({template:`<div style="inline-size: 320px; border: 1px dashed currentColor"><ul alef-unordered-list><li>Een lange regel met https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/aangifte erin</li></ul></div>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`);await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},P={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>l(d(C,{caption:`Tokens die de CSS van de lijst gebruikt`,tokenPrefix:O,referencedSummary:`Basis-tokens die de lijst gebruikt`})),play:async({canvasElement:e})=>{let t=u(C);await E(rootOf(e)).toBeTruthy(),await E(t.length).toBeGreaterThan(0);for(let n of t)await E(tokenValue(e,n.name),n.name).not.toBe(``)}},F=[`Standard`,`Nested`,`Practice`,`Narrow`,`Tokens`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('list');

    await expect(canvas.getAllByRole('listitem')).toHaveLength(3);
    await expect(getComputedStyle(list).listStyleType).not.toBe('none');
    await expect(getComputedStyle(list).paddingInlineStart).toBe(
      resolveLength(canvasElement, '--utrecht-unordered-list-padding-inline-start'),
    );
    // De markerkleur komt van het token.
    const probe = canvasElement.ownerDocument.createElement('span');

    rootOf(canvasElement).append(probe);
    probe.style.color = 'var(--utrecht-unordered-list-marker-color)';
    await expect(getComputedStyle(canvas.getAllByRole('listitem')[0], '::marker').color).toBe(
      getComputedStyle(probe).color,
    );
    probe.remove();
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Geneste lijst',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <ul alef-unordered-list>
        <li>
          Inkomsten
          <ul alef-unordered-list>
            <li>Loon</li>
            <li>Uitkering</li>
          </ul>
        </li>
        <li>Aftrekposten</li>
      </ul>
    \`),
  },
  render: () => ({
    template: \`
      <ul alef-unordered-list>
        <li>
          Inkomsten
          <ul alef-unordered-list>
            <li>Loon</li>
            <li>Uitkering</li>
          </ul>
        </li>
        <li>Aftrekposten</li>
      </ul>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const lists = within(canvasElement).getAllByRole('list');

    await expect(lists).toHaveLength(2);
    await expect(lists[1].parentElement?.tagName).toBe('LI');
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-stack gap="sm">
        <h2 alef-heading>Wat hebt u nodig</h2>
        <p alef-paragraph>Houd deze gegevens bij de hand voordat u begint met de aangifte.</p>
        <ul alef-unordered-list>
          <li>Uw DigiD</li>
          <li>Uw jaaropgaaf</li>
          <li>Uw bankrekeningnummer</li>
        </ul>
      </alef-stack>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="sm">
        <h2 alef-heading>Wat hebt u nodig</h2>
        <p alef-paragraph>Houd deze gegevens bij de hand voordat u begint met de aangifte.</p>
        <ul alef-unordered-list>
          <li>Uw DigiD</li>
          <li>Uw jaaropgaaf</li>
          <li>Uw bankrekeningnummer</li>
        </ul>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('heading', { level: 2 })).toBeTruthy();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3);
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<ul alef-unordered-list><li>Uw gegevens</li></ul>\`),
  },
  render: () => ({
    template: \`<div style="inline-size: 320px; border: 1px dashed currentColor"><ul alef-unordered-list><li>Een lange regel met https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/aangifte erin</li></ul></div>\`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;

    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(listCss, {
        caption: 'Tokens die de CSS van de lijst gebruikt',
        tokenPrefix: listTokenPrefix,
        referencedSummary: 'Basis-tokens die de lijst gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(listCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...P.parameters?.docs?.source}}}})))()}export{P as a,A as i,j as n,init_unordered_list_stories as o,M as r,T as s,N as t};