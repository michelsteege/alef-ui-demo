import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{F as o,P as s,Qt as c,Y as l,rn as u,x as d}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{f,p}from"./demo-ZXca7VzM.js";import{_ as m,g as h,i as g,r as _,s as v}from"./token-table-Da4cu57c.js";import{n as y,t as b}from"./components-D4I6Wdly.js";import{n as x,t as S}from"./separator-D9qNuKFO.js";var C;function init_separator(){return(init_separator=e((()=>{C=`.alef-separator{box-sizing:border-box;background-color:var(--utrecht-separator-color);block-size:var(--utrecht-separator-block-size);margin-block:var(--utrecht-separator-margin-block-start) var(--utrecht-separator-margin-block-end);border:0}`})))()}var w;function init_separator$1(){return(init_separator$1=e((()=>{u(),init_separator(),d(),w=class Separator{},w=c([o({selector:`hr[alef-separator]`,standalone:!0,changeDetection:s.OnPush,encapsulation:l.None,template:``,host:{class:`alef-separator`},styles:[C]})],w)})))()}var T=t({Standard:()=>A,Tokens:()=>j,__namedExportsOrder:()=>M,default:()=>k}),E,D,O,rootOf,tokenValue,resolve,k,A,j,M;function init_separator_stories(){return(init_separator_stories=e((()=>{r(),a(),f(),m(),v(),init_separator$1(),S(),y(),n(),{expect:E,within:D}=__STORYBOOK_MODULE_TEST__,O=b.components.find(({name:e})=>e===`separator`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolve=(e,t,n)=>{let r=e.ownerDocument.createElement(`span`);rootOf(e).append(r),n===`height`?(r.style.display=`block`,r.style.blockSize=`var(${t})`):r.style[n]=`var(${t})`;let i=getComputedStyle(r)[n];return r.remove(),i},k={title:`Atoms/Separator`,component:w,decorators:[i({imports:[w]})],parameters:{...p(`<hr alef-separator />`)},render:()=>({template:`
      <p>Boven de scheiding</p>
      <hr alef-separator />
      <p>Onder de scheiding</p>
    `})},A={name:`Standaard`,play:async({canvasElement:e})=>{let t=D(e).getByRole(`separator`),n=getComputedStyle(t);await E(t.tagName).toBe(`HR`),await E(n.backgroundColor).toBe(resolve(e,`--utrecht-separator-color`,`color`)),await E(n.height).toBe(resolve(e,`--utrecht-separator-block-size`,`height`)),await E(n.borderTopWidth).toBe(`0px`),await E(n.marginBlockStart).not.toBe(`0px`)}},j={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>h(_(x,{caption:`Tokens die de CSS van de scheiding gebruikt`,tokenPrefix:O,referencedSummary:`Basis-tokens die de scheiding gebruikt`})),play:async({canvasElement:e})=>{let t=g(x);await E(rootOf(e)).toBeTruthy(),await E(t.length).toBeGreaterThan(0);for(let n of t)await E(tokenValue(e,n.name),n.name).not.toBe(``)}},M=[`Standard`,`Tokens`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const separator = within(canvasElement).getByRole('separator');
    const styles = getComputedStyle(separator);

    await expect(separator.tagName).toBe('HR');
    await expect(styles.backgroundColor).toBe(
      resolve(canvasElement, '--utrecht-separator-color', 'color'),
    );
    await expect(styles.height).toBe(
      resolve(canvasElement, '--utrecht-separator-block-size', 'height'),
    );
    await expect(styles.borderTopWidth).toBe('0px');
    await expect(styles.marginBlockStart).not.toBe('0px');
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(separatorCss, {
        caption: 'Tokens die de CSS van de scheiding gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de scheiding gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(separatorCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...j.parameters?.docs?.source}}}})))()}export{T as i,j as n,init_separator_stories as r,A as t};