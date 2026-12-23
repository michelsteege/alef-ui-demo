import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import{a as u,r as d,t as f}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{a as p,f as m,i as h,p as g}from"./demo-ZXca7VzM.js";import{_,g as v,i as y,r as b,s as x}from"./token-table-Da4cu57c.js";import{n as S,t as C}from"./stack-DZzzM-NK.js";import{n as w,t as T}from"./form-label-BshPkDXZ.js";import{n as E,t as D}from"./switch-BIxiNSRB.js";import{n as O,t as k}from"./switch-CgLrWXLU.js";var A=t({Interaction:()=>R,Narrow:()=>H,Practice:()=>V,Standard:()=>I,States:()=>L,Tokens:()=>U,WithAngularForms:()=>B,__namedExportsOrder:()=>W,default:()=>F}),j,M,N,rootOf,setting,settle,thumbShift,P,F,I,L,R,z,B,V,H,U,W;function init_switch_stories(){return(init_switch_stories=e((()=>{s(),u(),l(),i(),a(),m(),_(),x(),w(),S(),E(),k(),o(),{expect:j,userEvent:M,within:N}=__STORYBOOK_MODULE_TEST__,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),setting=(e,t,n=``)=>`<div style="display: flex; align-items: center"><input type="checkbox" alef-switch id="${e}" ${n} /><label alef-form-label type="checkbox" for="${e}">${t}</label></div>`,settle=e=>Promise.all(e.getAnimations({subtree:!0}).map(e=>e.finished)),thumbShift=e=>new DOMMatrix(getComputedStyle(e,`::before`).transform).m41,P=`
  <input type="checkbox" alef-switch id="berichten" [checked]="on()" (change)="save($event)" />
  <label alef-form-label type="checkbox" for="berichten">Bericht per e-mail</label>
`,F={title:`Atoms/Switch`,component:D,decorators:[c({imports:[T,C,D]})],parameters:{...g(P)},render:()=>({template:setting(`berichten`,`Bericht per e-mail`)})},I={name:`Standaard`,play:async({canvasElement:e})=>{let t=N(e).getByRole(`switch`,{name:`Bericht per e-mail`}),n=t.getBoundingClientRect();await j(t).not.toBeChecked(),await j(n.width).toBeGreaterThanOrEqual(24),await j(n.height).toBeGreaterThanOrEqual(24)}},L={name:`Aan, uit en uitgeschakeld`,parameters:{controls:{disable:!0},...g(`
      <input type="checkbox" alef-switch id="aan" checked />
      <input type="checkbox" alef-switch id="vast" disabled />
    `)},render:()=>({template:h(setting(`uit`,`Uit`),setting(`aan`,`Aan`,`checked`),setting(`vast-uit`,`Uitgeschakeld, uit`,`disabled`),setting(`vast-aan`,`Uitgeschakeld, aan`,`disabled checked`))}),play:async({canvasElement:e})=>{let t=N(e),colorsOf=e=>{let n=t.getByRole(`switch`,{name:e}),i=getComputedStyle(n);return{border:r(i.borderTopColor),fill:r(i.backgroundColor),thumb:r(getComputedStyle(n,`::before`).backgroundColor)}},i=colorsOf(`Uit`),a=colorsOf(`Aan`);await j(n(i.border,i.fill)).toBeGreaterThanOrEqual(3),await j(n(i.thumb,i.fill)).toBeGreaterThanOrEqual(3),await j(n(a.thumb,a.fill)).toBeGreaterThanOrEqual(3),await j(n(a.fill,i.fill)).toBeGreaterThanOrEqual(3),await j(t.getByRole(`switch`,{name:`Uitgeschakeld, aan`})).toBeDisabled()}},R={name:`Bedienen (test)`,tags:[`!dev`,`!autodocs`],render:()=>({template:`${setting(`ltr`,`Links naar rechts`)}<div dir="rtl">${setting(`rtl`,`Rechts naar links`)}</div>`}),play:async({canvasElement:e})=>{let t=N(e),n=t.getByRole(`switch`,{name:`Links naar rechts`}),r=t.getByRole(`switch`,{name:`Rechts naar links`});await j(thumbShift(n)).toBe(0),await M.tab(),await j(n).toHaveFocus(),await j(getComputedStyle(n).outlineStyle).not.toBe(`none`),await M.keyboard(` `),await j(n).toBeChecked(),await settle(n),await j(thumbShift(n)).toBeGreaterThan(0);let i=getComputedStyle(n),a=Number.parseFloat(getComputedStyle(n,`::before`).width),o=Number.parseFloat(i.paddingLeft);await j(o+thumbShift(n)+a+o).toBeCloseTo(n.clientWidth,0),await M.click(t.getByText(`Links naar rechts`)),await j(n).not.toBeChecked(),await M.click(r),await settle(r),await j(thumbShift(r)).toBeLessThan(0)}},z=new f(!1,{nonNullable:!0}),B={name:`Met Angular forms`,decorators:[c({imports:[d]})],parameters:{controls:{disable:!0},...g(`
      <input type="checkbox" alef-switch id="herinnering" [formControl]="herinnering" />
      <label alef-form-label type="checkbox" for="herinnering">Herinnering sturen</label>
    `)},render:()=>(z.reset(),z.enable(),{props:{control:z},template:setting(`herinnering`,`Herinnering sturen`,`[formControl]="control"`)}),play:async({canvasElement:e})=>{let t=N(e).getByRole(`switch`);await M.click(t),await j(z.value).toBe(!0),z.setValue(!1),await j(t).not.toBeChecked(),z.disable(),await j(t).toBeDisabled(),z.enable()}},V={name:`In de praktijk`,parameters:{controls:{disable:!0},...g(`
      <fieldset>
        <legend>Berichten</legend>
        <input type="checkbox" alef-switch id="email" (change)="save()" />
        <label alef-form-label type="checkbox" for="email">E-mail bij een nieuw bericht</label>
        …
      </fieldset>
      <p role="status">{{ melding() }}</p>
    `)},render:()=>({props:{melding:``},template:`
      <alef-stack gap="md">
        <fieldset style="border: 0; margin: 0; padding: 0">
          <legend style="padding: 0; margin-block-end: var(--basis-space-block-md)">Berichten</legend>
          <alef-stack gap="sm">
            ${setting(`email`,`E-mail bij een nieuw bericht`,`checked (change)="melding = 'Uw keuze is opgeslagen.'"`)}
            ${setting(`herinner`,`Herinnering voor een betaling`,`(change)="melding = 'Uw keuze is opgeslagen.'"`)}
          </alef-stack>
        </fieldset>
        <p role="status" style="margin: 0">{{ melding }}</p>
      </alef-stack>
    `})},H={name:`Smal`,parameters:{controls:{disable:!0},...g(P)},render:()=>({template:p(setting(`smal`,`Stuur mij een herinnering als ik een aanslag nog niet heb betaald`),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=N(e).getByRole(`switch`);await j(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await j(n.offsetWidth).toBeGreaterThan(n.offsetHeight*1.5)}},U={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>v(b(O,{caption:`Tokens die de CSS van de switch gebruikt`,referencedSummary:`Basis-tokens die de switch gebruikt`})),play:async({canvasElement:e})=>{await j(rootOf(e)).toBeTruthy(),await j(y(O).length).toBeGreaterThan(0)}},W=[`Standard`,`States`,`Interaction`,`WithAngularForms`,`Practice`,`Narrow`,`Tokens`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('switch', { name: 'Bericht per e-mail' });
    const box = field.getBoundingClientRect();

    await expect(field).not.toBeChecked();
    await expect(box.width).toBeGreaterThanOrEqual(24);
    await expect(box.height).toBeGreaterThanOrEqual(24);
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Aan, uit en uitgeschakeld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-switch id="aan" checked />
      <input type="checkbox" alef-switch id="vast" disabled />
    \`),
  },
  render: () => ({
    template: demoFields(
      setting('uit', 'Uit'),
      setting('aan', 'Aan', 'checked'),
      setting('vast-uit', 'Uitgeschakeld, uit', 'disabled'),
      setting('vast-aan', 'Uitgeschakeld, aan', 'disabled checked'),
    ),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const colorsOf = (name: string) => {
      const field = canvas.getByRole('switch', { name });
      const style = getComputedStyle(field);

      return {
        border: cssColorToRgb(style.borderTopColor)!,
        fill: cssColorToRgb(style.backgroundColor)!,
        thumb: cssColorToRgb(getComputedStyle(field, '::before').backgroundColor)!,
      };
    };
    const off = colorsOf('Uit');
    const on = colorsOf('Aan');

    // WCAG 1.4.11: het vlak tegen de pagina en de schuif tegen het vlak.
    await expect(contrastRatio(off.border, off.fill)).toBeGreaterThanOrEqual(3);
    await expect(contrastRatio(off.thumb, off.fill)).toBeGreaterThanOrEqual(3);
    await expect(contrastRatio(on.thumb, on.fill)).toBeGreaterThanOrEqual(3);
    // Uit heeft de kleur van de pagina als vlak.
    await expect(contrastRatio(on.fill, off.fill)).toBeGreaterThanOrEqual(3);
    await expect(canvas.getByRole('switch', { name: 'Uitgeschakeld, aan' })).toBeDisabled();
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Bedienen (test)',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    template: \`\${setting('ltr', 'Links naar rechts')}<div dir="rtl">\${setting('rtl', 'Rechts naar links')}</div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('switch', { name: 'Links naar rechts' });
    const mirrored = canvas.getByRole('switch', { name: 'Rechts naar links' });

    await expect(thumbShift(field)).toBe(0);

    await userEvent.tab();
    await expect(field).toHaveFocus();
    await expect(getComputedStyle(field).outlineStyle).not.toBe('none');

    await userEvent.keyboard(' ');
    await expect(field).toBeChecked();
    await settle(field);
    await expect(thumbShift(field)).toBeGreaterThan(0);

    // De schuif staat aan beide kanten even ver van de rand.
    const style = getComputedStyle(field);
    const thumb = Number.parseFloat(getComputedStyle(field, '::before').width);
    const start = Number.parseFloat(style.paddingLeft);

    await expect(start + thumbShift(field) + thumb + start).toBeCloseTo(field.clientWidth, 0);

    // Een klik op het label wisselt ook.
    await userEvent.click(canvas.getByText('Links naar rechts'));
    await expect(field).not.toBeChecked();

    await userEvent.click(mirrored);
    await settle(mirrored);
    await expect(thumbShift(mirrored)).toBeLessThan(0);
  },
}`,...R.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-switch id="herinnering" [formControl]="herinnering" />
      <label alef-form-label type="checkbox" for="herinnering">Herinnering sturen</label>
    \`),
  },
  render: () => {
    control.reset();
    control.enable();

    return {
      props: { control },
      template: setting('herinnering', 'Herinnering sturen', '[formControl]="control"'),
    };
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('switch');

    await userEvent.click(field);
    await expect(control.value).toBe(true);
    control.setValue(false);
    await expect(field).not.toBeChecked();
    control.disable();
    await expect(field).toBeDisabled();
    control.enable();
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <fieldset>
        <legend>Berichten</legend>
        <input type="checkbox" alef-switch id="email" (change)="save()" />
        <label alef-form-label type="checkbox" for="email">E-mail bij een nieuw bericht</label>
        …
      </fieldset>
      <p role="status">{{ melding() }}</p>
    \`),
  },
  render: () => ({
    props: { melding: '' },
    template: \`
      <alef-stack gap="md">
        <fieldset style="border: 0; margin: 0; padding: 0">
          <legend style="padding: 0; margin-block-end: var(--basis-space-block-md)">Berichten</legend>
          <alef-stack gap="sm">
            \${setting('email', 'E-mail bij een nieuw bericht', \`checked (change)="melding = 'Uw keuze is opgeslagen.'"\`)}
            \${setting('herinner', 'Herinnering voor een betaling', \`(change)="melding = 'Uw keuze is opgeslagen.'"\`)}
          </alef-stack>
        </fieldset>
        <p role="status" style="margin: 0">{{ melding }}</p>
      </alef-stack>
    \`,
  }),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true }, ...usage(usageHtml) },
  render: () => ({
    template: demoFrame(
      setting('smal', 'Stuur mij een herinnering als ik een aanslag nog niet heb betaald'),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const field = within(canvasElement).getByRole('switch');

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    // De schakelaar houdt zijn vorm naast een lang label.
    await expect(field.offsetWidth).toBeGreaterThan(field.offsetHeight * 1.5);
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(switchCss, {
        caption: 'Tokens die de CSS van de switch gebruikt',
        referencedSummary: 'Basis-tokens die de switch gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(componentTokens(switchCss).length).toBeGreaterThan(0);
  },
}`,...U.parameters?.docs?.source}}}})))()}export{U as a,A as c,L as i,V as n,B as o,I as r,init_switch_stories as s,H as t};