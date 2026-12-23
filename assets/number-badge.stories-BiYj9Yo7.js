import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,p as s}from"./demo-ZXca7VzM.js";import{_ as c,g as l,i as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./link-CjSPAf7y.js";import{n as h,t as g}from"./components-D4I6Wdly.js";import{n as _,t as v}from"./number-badge-BvPSFrz7.js";import{n as y,t as b}from"./number-badge-BYCisy2m.js";var x=t({Large:()=>O,Practice:()=>D,Standard:()=>E,Tokens:()=>k,__namedExportsOrder:()=>A,default:()=>T}),S,C,w,rootOf,tokenValue,resolve,T,E,D,O,k,A;function init_number_badge_stories(){return(init_number_badge_stories=e((()=>{r(),a(),o(),c(),f(),p(),_(),b(),h(),n(),{expect:S,within:C}=__STORYBOOK_MODULE_TEST__,w=g.components.find(({name:e})=>e===`number-badge`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolve=(e,t,n)=>{let r=e.ownerDocument.createElement(`span`);rootOf(e).append(r),n===`height`?(r.style.display=`block`,r.style.blockSize=`var(${t})`):r.style[n]=`var(${t})`;let i=getComputedStyle(r)[n];return r.remove(),i},T={title:`Atoms/Number badge`,component:v,decorators:[i({imports:[v,m]})],parameters:{...s(`<alef-number-badge [value]="3" label="3 nieuwe berichten" />`)},argTypes:{value:{description:`Het getal dat zichtbaar is.`,control:`number`},label:{description:`De volledige tekst voor hulpmiddelen, zoals "3 nieuwe berichten".`,control:`text`}},args:{value:3,label:`3 nieuwe berichten`},render:e=>({props:e,template:`<alef-number-badge [value]="value" [label]="label" />`})},E={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`alef-number-badge`);await S(C(t).getByText(`3`)).toBeTruthy(),await S(C(t).getByText(`3`).getAttribute(`aria-hidden`)).toBe(`true`),await S(C(t).getByText(`3 nieuwe berichten`)).toBeTruthy(),await S(getComputedStyle(t).backgroundColor).toBe(resolve(e,`--nl-number-badge-background-color`,`color`)),await S(getComputedStyle(t).minHeight).not.toBe(`0px`)}},D={name:`In de praktijk`,parameters:{controls:{disable:!0},...s(`
      <a alef-link href="/berichten">
        Berichten
        <alef-number-badge [value]="3" label="3 nieuwe berichten" />
      </a>
    `)},render:()=>({template:`
      <a alef-link href="/berichten">
        Berichten
        <alef-number-badge [value]="3" label="3 nieuwe berichten" />
      </a>
    `}),play:async({canvasElement:e})=>{let t=C(e),n=t.getByRole(`link`,{name:/Berichten\s+3 nieuwe berichten/});await S(n).toBeTruthy(),await S(t.queryByRole(`link`,{name:/Berichten 3$/})).toBeNull()}},O={name:`Groot getal`,parameters:{controls:{disable:!0},...s(`<alef-number-badge [value]="1280" label="1280 nieuwe berichten" />`)},render:()=>({template:`<alef-number-badge [value]="1280" label="1280 nieuwe berichten" />`}),play:async({canvasElement:e})=>{let t=e.querySelector(`alef-number-badge`);await S(t.getBoundingClientRect().width).toBeGreaterThan(t.getBoundingClientRect().height)}},k={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>l(d(y,{caption:`Tokens die de CSS van het getalbadge gebruikt`,tokenPrefix:w,referencedSummary:`Basis-tokens die het getalbadge gebruikt`})),play:async({canvasElement:e})=>{let t=u(y);await S(rootOf(e)).toBeTruthy(),await S(t.length).toBeGreaterThan(0);for(let n of t)await S(tokenValue(e,n.name),n.name).not.toBe(``)}},A=[`Standard`,`Practice`,`Large`,`Tokens`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const badge = canvasElement.querySelector('alef-number-badge') as HTMLElement;

    // Zichtbaar is alleen het getal.
    await expect(within(badge).getByText('3')).toBeTruthy();
    await expect(within(badge).getByText('3').getAttribute('aria-hidden')).toBe('true');
    // De label-tekst staat in het element, visueel verborgen.
    await expect(within(badge).getByText('3 nieuwe berichten')).toBeTruthy();
    await expect(getComputedStyle(badge).backgroundColor).toBe(
      resolve(canvasElement, '--nl-number-badge-background-color', 'color'),
    );
    await expect(getComputedStyle(badge).minHeight).not.toBe('0px');
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <a alef-link href="/berichten">
        Berichten
        <alef-number-badge [value]="3" label="3 nieuwe berichten" />
      </a>
    \`),
  },
  render: () => ({
    template: \`
      <a alef-link href="/berichten">
        Berichten
        <alef-number-badge [value]="3" label="3 nieuwe berichten" />
      </a>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // De toegankelijke naam van de link bevat de linktekst en het label, niet een los "3".
    const link = canvas.getByRole('link', { name: /Berichten\\s+3 nieuwe berichten/ });

    await expect(link).toBeTruthy();
    await expect(canvas.queryByRole('link', { name: /Berichten 3$/ })).toBeNull();
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Groot getal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-number-badge [value]="1280" label="1280 nieuwe berichten" />\`),
  },
  render: () => ({
    template: \`<alef-number-badge [value]="1280" label="1280 nieuwe berichten" />\`,
  }),
  play: async ({ canvasElement }) => {
    const badge = canvasElement.querySelector('alef-number-badge') as HTMLElement;

    await expect(badge.getBoundingClientRect().width).toBeGreaterThan(
      badge.getBoundingClientRect().height,
    );
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(badgeCss, {
        caption: 'Tokens die de CSS van het getalbadge gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het getalbadge gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(badgeCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...k.parameters?.docs?.source}}}})))()}export{init_number_badge_stories as a,k as i,D as n,x as o,E as r,O as t};