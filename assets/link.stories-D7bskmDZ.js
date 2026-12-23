import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,p as s}from"./demo-ZXca7VzM.js";import{_ as c,g as l,i as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./link-CjSPAf7y.js";import{n as h,t as g}from"./paragraph-Bq8iBLg0.js";import{n as _,t as v}from"./components-D4I6Wdly.js";import{n as y,t as b}from"./link-CF1Zyq37.js";var x=t({Current:()=>k,Focus:()=>O,InText:()=>A,Narrow:()=>j,Standard:()=>D,Tokens:()=>M,__namedExportsOrder:()=>N,default:()=>E}),S,C,w,T,rootOf,tokenValue,resolveColor,E,D,O,k,A,j,M,N;function init_link_stories(){return(init_link_stories=e((()=>{r(),a(),o(),c(),f(),h(),p(),b(),_(),n(),{expect:S,userEvent:C,within:w}=__STORYBOOK_MODULE_TEST__,T=v.components.find(({name:e})=>e===`link`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolveColor=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.color=`var(${t})`;let r=getComputedStyle(n).color;return n.remove(),r},E={title:`Atoms/Link`,component:m,decorators:[i({imports:[m,g]})],parameters:{...s(`<a alef-link href="/voorwaarden">Lees de voorwaarden</a>`)},render:()=>({template:`<a alef-link href="#voorwaarden">Lees de voorwaarden</a>`})},D={name:`Standaard`,play:async({canvasElement:e})=>{let t=w(e).getByRole(`link`,{name:`Lees de voorwaarden`});await S(getComputedStyle(t).color).toBe(resolveColor(e,`--nl-link-color`)),await S(getComputedStyle(t).textDecorationLine).toBe(`underline`)}},O={name:`Focus`,parameters:{controls:{disable:!0},...s(`<a alef-link href="/voorwaarden">Lees de voorwaarden</a>`)},play:async({canvasElement:e})=>{let t=w(e).getByRole(`link`,{name:`Lees de voorwaarden`});await C.tab(),await S(t).toHaveFocus(),await S(getComputedStyle(t).outlineStyle).not.toBe(`none`),await S(Number.parseFloat(getComputedStyle(t).outlineWidth)).toBeGreaterThan(0)}},k={name:`Huidige pagina`,parameters:{controls:{disable:!0},...s(`<a alef-link href="/aangifte" aria-current="page">Uw aangifte</a>`)},render:()=>({template:`<a alef-link href="#aangifte" aria-current="page">Uw aangifte</a>`}),play:async({canvasElement:e})=>{let t=w(e).getByRole(`link`,{name:`Uw aangifte`});await S(t).toHaveAttribute(`aria-current`,`page`),await S(getComputedStyle(t).color).toBe(resolveColor(e,`--nl-link-active-color`)),await S(getComputedStyle(t).cursor).toBe(tokenValue(e,`--nl-link-current-cursor`))}},A={name:`In een alinea`,parameters:{controls:{disable:!0},...s(`
      <p alef-paragraph>
        Lees <a alef-link href="/voorwaarden">de voorwaarden</a> voordat u uw aangifte verstuurt.
        Meer over <a alef-link href="https://www.rijksoverheid.nl" target="_blank" rel="noopener">DigiD (opent in een nieuw venster)</a>.
      </p>
    `)},render:()=>({template:`
      <p alef-paragraph>
        Lees <a alef-link href="#voorwaarden">de voorwaarden</a> voordat u uw aangifte verstuurt.
        Meer over <a alef-link href="https://www.rijksoverheid.nl" target="_blank" rel="noopener">DigiD (opent in een nieuw venster)</a>.
      </p>
    `}),play:async({canvasElement:e})=>{let t=w(e);await S(t.getByRole(`link`,{name:`de voorwaarden`})).toBeTruthy(),await S(t.getByRole(`link`,{name:`DigiD (opent in een nieuw venster)`})).toBeTruthy()}},j={name:`Smal`,parameters:{controls:{disable:!0},...s(`<a alef-link href="/voorwaarden">Lees de voorwaarden</a>`)},render:()=>({template:`<div style="inline-size: 320px; border: 1px dashed currentColor"><a alef-link href="#x">https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/aangifte</a></div>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`);await S(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},M={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>l(d(y,{caption:`Tokens die de CSS van de link gebruikt`,tokenPrefix:T,referencedSummary:`Basis-tokens die de link gebruikt`})),play:async({canvasElement:e})=>{let t=u(y);await S(rootOf(e)).toBeTruthy(),await S(t.length).toBeGreaterThan(0);for(let n of t)await S(tokenValue(e,n.name),n.name).not.toBe(``)}},N=[`Standard`,`Focus`,`Current`,`InText`,`Narrow`,`Tokens`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Lees de voorwaarden' });

    await expect(getComputedStyle(link).color).toBe(resolveColor(canvasElement, '--nl-link-color'));
    await expect(getComputedStyle(link).textDecorationLine).toBe('underline');
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Focus',
  parameters: {
    controls: { disable: true },
    ...usage(\`<a alef-link href="/voorwaarden">Lees de voorwaarden</a>\`),
  },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Lees de voorwaarden' });

    await userEvent.tab();

    await expect(link).toHaveFocus();
    await expect(getComputedStyle(link).outlineStyle).not.toBe('none');
    await expect(Number.parseFloat(getComputedStyle(link).outlineWidth)).toBeGreaterThan(0);
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Huidige pagina',
  parameters: {
    controls: { disable: true },
    ...usage(\`<a alef-link href="/aangifte" aria-current="page">Uw aangifte</a>\`),
  },
  render: () => ({
    template: \`<a alef-link href="#aangifte" aria-current="page">Uw aangifte</a>\`,
  }),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Uw aangifte' });

    await expect(link).toHaveAttribute('aria-current', 'page');
    await expect(getComputedStyle(link).color).toBe(
      resolveColor(canvasElement, '--nl-link-active-color'),
    );
    await expect(getComputedStyle(link).cursor).toBe(
      tokenValue(canvasElement, '--nl-link-current-cursor'),
    );
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'In een alinea',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <p alef-paragraph>
        Lees <a alef-link href="/voorwaarden">de voorwaarden</a> voordat u uw aangifte verstuurt.
        Meer over <a alef-link href="https://www.rijksoverheid.nl" target="_blank" rel="noopener">DigiD (opent in een nieuw venster)</a>.
      </p>
    \`),
  },
  render: () => ({
    template: \`
      <p alef-paragraph>
        Lees <a alef-link href="#voorwaarden">de voorwaarden</a> voordat u uw aangifte verstuurt.
        Meer over <a alef-link href="https://www.rijksoverheid.nl" target="_blank" rel="noopener">DigiD (opent in een nieuw venster)</a>.
      </p>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('link', { name: 'de voorwaarden' })).toBeTruthy();
    await expect(
      canvas.getByRole('link', { name: 'DigiD (opent in een nieuw venster)' }),
    ).toBeTruthy();
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<a alef-link href="/voorwaarden">Lees de voorwaarden</a>\`),
  },
  render: () => ({
    template: \`<div style="inline-size: 320px; border: 1px dashed currentColor"><a alef-link href="#x">https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/aangifte</a></div>\`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;

    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(linkCss, {
        caption: 'Tokens die de CSS van de link gebruikt',
        tokenPrefix: linkTokenPrefix,
        referencedSummary: 'Basis-tokens die de link gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(linkCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...M.parameters?.docs?.source}}}})))()}export{D as a,x as c,j as i,O as n,M as o,A as r,init_link_stories as s,k as t};