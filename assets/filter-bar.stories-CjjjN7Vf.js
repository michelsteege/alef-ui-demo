import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./button-DSy3ZWRm.js";import{n as h,t as g}from"./form-field-CdrJggi4.js";import{n as _,t as v}from"./select-DBdb6GW7.js";import{n as y,t as b}from"./textbox-B7CdPVMS.js";import{n as x,t as S}from"./filter-bar-DskKBiGA.js";import{n as C,t as w}from"./filter-bar-yqxP6xGK.js";var T=t({Narrow:()=>j,Standard:()=>A,Tokens:()=>M,__namedExportsOrder:()=>N,default:()=>k}),E,D,O,k,A,j,M,N;function init_filter_bar_stories(){return(init_filter_bar_stories=e((()=>{r(),a(),s(),l(),f(),p(),h(),_(),y(),x(),C(),n(),{expect:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O=`
  <form alef-filter-bar role="search" aria-label="Uitleningen">
    <alef-form-field label="Zoek op titel"><input alef-textbox type="search" /></alef-form-field>
    <alef-form-field label="Status">
      <select alef-select><option>Alle</option><option>Te laat</option></select>
    </alef-form-field>
    <div alef-filter-bar-actions>
      <button alef-button type="button" appearance="secondary">Wissen</button>
    </div>
  </form>`,k={title:`Molecules/Filter bar`,component:S,decorators:[i({imports:[m,S,g,v,b]})],parameters:{...c(`
      <form alef-filter-bar role="search" aria-label="Uitleningen">
        <alef-form-field label="Zoek op titel">
          <input alef-textbox type="search" />
        </alef-form-field>
        <div alef-filter-bar-actions>
          <button alef-button type="button" appearance="secondary">Wissen</button>
        </div>
      </form>
    `)}},A={name:`Standaard`,parameters:{controls:{disable:!0}},render:()=>({template:O}),play:async({canvasElement:e})=>{let t=e.querySelector(`input`).getBoundingClientRect(),n=e.querySelector(`button`).getBoundingClientRect(),r=e.querySelector(`.alef-filter-bar`).getBoundingClientRect();await E(Math.abs(t.bottom-n.bottom)).toBeLessThan(4),await E(Math.abs(r.right-n.right)).toBeLessThan(2)}},j={name:`Smal`,parameters:{controls:{disable:!0}},render:()=>({template:o(O,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await D(()=>E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth))}},M={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>u(d(w,{caption:`Tokens die de CSS van Filter bar gebruikt`}))},N=[`Standard`,`Narrow`,`Tokens`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: { controls: { disable: true } },
  render: () => ({ template: bar }),
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('input')!.getBoundingClientRect();
    const button = canvasElement.querySelector('button')!.getBoundingClientRect();
    const host = canvasElement.querySelector('.alef-filter-bar')!.getBoundingClientRect();

    // De knop staat op de lijn van de velden, aan het einde van de rij.
    await expect(Math.abs(input.bottom - button.bottom)).toBeLessThan(4);
    await expect(Math.abs(host.right - button.right)).toBeLessThan(2);
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true } },
  render: () => ({ template: demoFrame(bar, { inlineSize: '320px', caption: '320 px' }) }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await waitFor(() => expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth));
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(componentTokenTable(css, { caption: 'Tokens die de CSS van Filter bar gebruikt' })),
}`,...M.parameters?.docs?.source}}}})))()}export{init_filter_bar_stories as a,T as i,A as n,M as r,j as t};