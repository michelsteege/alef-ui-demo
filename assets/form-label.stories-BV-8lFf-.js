import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,p as s,r as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,i as d,r as f,s as p}from"./token-table-Da4cu57c.js";import{n as m,t as h}from"./stack-DZzzM-NK.js";import{n as g,t as _}from"./components-D4I6Wdly.js";import{n as v,t as y}from"./form-label-BshPkDXZ.js";import{n as b,t as x}from"./checkbox-CSHBOXeo.js";import{n as S,t as C}from"./radio-button-DRgYDtm2.js";import{n as w,t as T}from"./form-label-Ci4mzCAe.js";var E=t({Narrow:()=>N,Standard:()=>j,Tokens:()=>P,WithChoice:()=>M,__namedExportsOrder:()=>F,default:()=>A}),D,O,k,rootOf,tokenValue,resolve,A,j,M,N,P,F;function init_form_label_stories(){return(init_form_label_stories=e((()=>{r(),a(),o(),l(),p(),b(),S(),m(),v(),w(),g(),n(),{expect:D,within:O}=__STORYBOOK_MODULE_TEST__,k=_.components.find(({name:e})=>e===`form-label`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolve=(e,t,n)=>{let r=e.ownerDocument.createElement(`span`);rootOf(e).append(r),r.style[n]=`var(${t})`;let i=getComputedStyle(r)[n];return r.remove(),i},A={title:`Atoms/Form label`,component:y,decorators:[i({imports:[y,h,x,C]})],parameters:{...s(`
      <label alef-form-label for="naam">Naam</label>
      <input id="naam" name="naam" autocomplete="name" />
    `)},argTypes:{type:{description:"Zet dit als het label naast een vinkje of keuzerondje staat. Het label krijgt dan het gewicht en de kleur van zo'n label. Zonder `type` is het het label van een veld.",control:`select`,options:[void 0,`checkbox`,`radio`]}},render:e=>({props:e,template:c(`<label alef-form-label for="naam" [type]="type">Naam</label>`,`<input id="naam" name="naam" autocomplete="name" />`)})},j={name:`Standaard`,play:async({canvasElement:e})=>{let t=O(e).getByText(`Naam`);await D(getComputedStyle(t).color).toBe(resolve(e,`--utrecht-form-label-color`,`color`)),await D(getComputedStyle(t).fontWeight).toBe(resolve(e,`--utrecht-form-label-font-weight`,`fontWeight`)),await D(O(e).getByLabelText(`Naam`)).toBeTruthy()}},M={name:`Bij checkbox of radio`,parameters:{controls:{disable:!0},...s(`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" />
      <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>

      <input type="radio" alef-radio-button id="post" name="contact" value="post" />
      <label alef-form-label type="radio" for="post">Per post</label>
    `)},render:()=>({template:`
      <alef-stack gap="md">
        <div style="display: flex; align-items: center">
          <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" />
          <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
        </div>
        <div style="display: flex; align-items: center">
          <input type="radio" alef-radio-button id="post" name="contact" value="post" />
          <label alef-form-label type="radio" for="post">Per post</label>
        </div>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=O(e);await D(getComputedStyle(t.getByText(`Ik wil de nieuwsbrief ontvangen`)).fontWeight).toBe(resolve(e,`--utrecht-form-label-checkbox-font-weight`,`fontWeight`)),await D(getComputedStyle(t.getByText(`Per post`)).color).toBe(resolve(e,`--utrecht-form-label-radio-color`,`color`)),await D(t.getByRole(`checkbox`,{name:`Ik wil de nieuwsbrief ontvangen`})).toBeTruthy()}},N={name:`Smal`,parameters:{controls:{disable:!0},...s(`
      <label alef-form-label for="toelichting">Wat is de reden dat u uw aangifte later indient dan de uiterste datum?</label>
      <input id="toelichting" name="toelichting" />
    `)},render:()=>({template:`
      <div style="inline-size: 200px; border: 1px dashed currentColor">
        ${c(`<label alef-form-label for="toelichting">Wat is de reden dat u uw aangifte later indient dan de uiterste datum?</label>`,`<input id="toelichting" name="toelichting" style="inline-size: 100%; box-sizing: border-box" />`)}
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`);await D(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},P={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>u(f(T,{caption:`Tokens die de CSS van het label gebruikt`,tokenPrefix:k,referencedSummary:`Basis-tokens die het label gebruikt`})),play:async({canvasElement:e})=>{let t=d(T);await D(rootOf(e)).toBeTruthy(),await D(t.length).toBeGreaterThan(0);for(let n of t)await D(tokenValue(e,n.name),n.name).not.toBe(``)}},F=[`Standard`,`WithChoice`,`Narrow`,`Tokens`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText('Naam');

    await expect(getComputedStyle(label).color).toBe(
      resolve(canvasElement, '--utrecht-form-label-color', 'color'),
    );
    await expect(getComputedStyle(label).fontWeight).toBe(
      resolve(canvasElement, '--utrecht-form-label-font-weight', 'fontWeight'),
    );
    await expect(within(canvasElement).getByLabelText('Naam')).toBeTruthy();
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Bij checkbox of radio',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" />
      <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>

      <input type="radio" alef-radio-button id="post" name="contact" value="post" />
      <label alef-form-label type="radio" for="post">Per post</label>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="md">
        <div style="display: flex; align-items: center">
          <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" />
          <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
        </div>
        <div style="display: flex; align-items: center">
          <input type="radio" alef-radio-button id="post" name="contact" value="post" />
          <label alef-form-label type="radio" for="post">Per post</label>
        </div>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      getComputedStyle(canvas.getByText('Ik wil de nieuwsbrief ontvangen')).fontWeight,
    ).toBe(resolve(canvasElement, '--utrecht-form-label-checkbox-font-weight', 'fontWeight'));
    await expect(getComputedStyle(canvas.getByText('Per post')).color).toBe(
      resolve(canvasElement, '--utrecht-form-label-radio-color', 'color'),
    );
    // De koppeling werkt: het label geeft de checkbox zijn naam.
    await expect(
      canvas.getByRole('checkbox', { name: 'Ik wil de nieuwsbrief ontvangen' }),
    ).toBeTruthy();
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="toelichting">Wat is de reden dat u uw aangifte later indient dan de uiterste datum?</label>
      <input id="toelichting" name="toelichting" />
    \`),
  },
  render: () => ({
    template: \`
      <div style="inline-size: 200px; border: 1px dashed currentColor">
        \${demoField(
          '<label alef-form-label for="toelichting">Wat is de reden dat u uw aangifte later indient dan de uiterste datum?</label>',
          '<input id="toelichting" name="toelichting" style="inline-size: 100%; box-sizing: border-box" />',
        )}
      </div>
    \`,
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
      componentTokenTable(labelCss, {
        caption: 'Tokens die de CSS van het label gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het label gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(labelCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...P.parameters?.docs?.source}}}})))()}export{E as a,M as i,j as n,init_form_label_stories as o,P as r,N as t};