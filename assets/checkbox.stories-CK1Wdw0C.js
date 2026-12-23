import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import{a as u,r as d,t as f}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{f as p,i as m,p as h,r as g}from"./demo-ZXca7VzM.js";import{_,g as v,i as y,r as b,s as x}from"./token-table-Da4cu57c.js";import{n as S,t as C}from"./stack-DZzzM-NK.js";import{n as w,t as T}from"./components-D4I6Wdly.js";import{n as E,t as D}from"./form-label-BshPkDXZ.js";import{n as O,t as k}from"./checkbox-CSHBOXeo.js";import{n as A,t as j}from"./checkbox-BaFQN5vY.js";var M=t({BorderContrast:()=>z,Checked:()=>B,Disabled:()=>W,Focus:()=>H,Indeterminate:()=>V,Invalid:()=>G,Keyboard:()=>U,Narrow:()=>Y,Practice:()=>J,Standard:()=>R,Tokens:()=>X,WithAngularForms:()=>q,__namedExportsOrder:()=>Z,default:()=>L}),N,P,F,I,rootOf,tokenValue,resolveColor,choice,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function init_checkbox_stories(){return(init_checkbox_stories=e((()=>{s(),l(),u(),i(),a(),p(),_(),x(),E(),S(),O(),A(),w(),o(),{expect:N,userEvent:P,within:F}=__STORYBOOK_MODULE_TEST__,I=T.components.find(({name:e})=>e===`checkbox`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolveColor=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.color=`var(${t})`;let r=getComputedStyle(n).color;return n.remove(),r},choice=(e,t,n=``)=>`<div style="display: flex; align-items: center"><input type="checkbox" alef-checkbox id="${e}" name="${e}" ${n} /><label alef-form-label type="checkbox" for="${e}">${t}</label></div>`,L={title:`Atoms/Checkbox`,component:k,decorators:[c({imports:[k,D,C]})],parameters:{...h(`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" />
      <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
    `)},render:()=>({template:choice(`nieuwsbrief`,`Ik wil de nieuwsbrief ontvangen`)})},R={name:`Standaard`,play:async({canvasElement:e})=>{let t=F(e).getByRole(`checkbox`,{name:`Ik wil de nieuwsbrief ontvangen`});await N(t).not.toBeChecked(),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-checkbox-border-color`)),await N(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-checkbox-background-color`)),await N(getComputedStyle(t).appearance).toBe(`none`);let n=t.getBoundingClientRect();await N(n.width).toBeGreaterThanOrEqual(24),await N(n.height).toBeGreaterThanOrEqual(24)}},z={name:`Contrast van de rand`,parameters:{controls:{disable:!0},...h(`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" aria-label="Meting" />
    `)},play:async({canvasElement:e})=>{for(let t of[`light`,`dark`]){let i=e.ownerDocument.createElement(`div`);i.style.colorScheme=t,i.style.backgroundColor=`var(--basis-color-default-bg-document)`,i.innerHTML=`<input type="checkbox" class="alef-checkbox" aria-label="Meting" /><input type="checkbox" class="alef-checkbox" aria-label="Meting aangevinkt" checked />`,rootOf(e).append(i);let[a,o]=Array.from(i.querySelectorAll(`input`)),s=r(getComputedStyle(i).backgroundColor),c=r(getComputedStyle(a).borderTopColor),l=r(getComputedStyle(o).backgroundColor),u=r(getComputedStyle(o).color),d={border:n(c,s),fill:n(l,s),mark:n(u,l)};i.remove(),await N(d.border,`rand tegen achtergrond (${t})`).toBeGreaterThanOrEqual(3),await N(d.fill,`vulling tegen achtergrond (${t})`).toBeGreaterThanOrEqual(3),await N(d.mark,`vinkje tegen vulling (${t})`).toBeGreaterThanOrEqual(3)}}},B={name:`Aangevinkt`,parameters:{controls:{disable:!0},...h(`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" checked />
      <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
    `)},render:()=>({template:choice(`nieuwsbrief`,`Ik wil de nieuwsbrief ontvangen`,`checked`)}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`checkbox`);await N(t).toBeChecked(),await N(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-checkbox-checked-background-color`)),await N(getComputedStyle(t).color).toBe(resolveColor(e,`--utrecht-checkbox-checked-color`));let n=getComputedStyle(t,`::before`);await N(n.content).not.toBe(`none`),await N(Number.parseFloat(n.width)).toBeGreaterThan(0),await N(n.backgroundColor).toBe(getComputedStyle(t).color)}},V={name:`Gedeeltelijk`,parameters:{controls:{disable:!0},...h(`
      <input type="checkbox" alef-checkbox id="alles" name="alles" />
      <label alef-form-label type="checkbox" for="alles">Alle meldingen</label>
    `)},render:()=>({template:choice(`alles`,`Alle meldingen`,`[indeterminate]="true"`)}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`checkbox`,{name:`Alle meldingen`});await N(t).toBePartiallyChecked(),await N(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-checkbox-indeterminate-background-color`)),await N(getComputedStyle(t,`::before`).maskImage).not.toBe(`none`)}},H={name:`Focus`,parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=F(e).getByRole(`checkbox`);await P.tab(),await N(t).toHaveFocus(),await N(getComputedStyle(t).outlineStyle).not.toBe(`none`),await N(Number.parseFloat(getComputedStyle(t).outlineWidth)).toBeGreaterThan(0),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-checkbox-focus-border-color`))}},U={name:`Toetsenbord`,parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=F(e).getByRole(`checkbox`);await P.tab(),await N(t).toHaveFocus(),await N(t).not.toBeChecked(),await P.keyboard(` `),await N(t).toBeChecked(),await P.keyboard(` `),await N(t).not.toBeChecked(),await P.click(F(e).getByText(`Ik wil de nieuwsbrief ontvangen`)),await N(t).toBeChecked()}},W={name:`Uitgeschakeld`,parameters:{controls:{disable:!0},...h(`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" disabled />
      <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
    `)},render:()=>({template:m(choice(`uit`,`Uitgeschakeld`,`disabled`),choice(`uit-aan`,`Uitgeschakeld en aangevinkt`,`disabled checked`))}),play:async({canvasElement:e})=>{let t=F(e),n=t.getByRole(`checkbox`,{name:`Uitgeschakeld`}),r=t.getByRole(`checkbox`,{name:`Uitgeschakeld en aangevinkt`});await N(n).toBeDisabled(),await N(getComputedStyle(n).backgroundColor).toBe(resolveColor(e,`--utrecht-checkbox-disabled-background-color`)),await N(getComputedStyle(n).borderTopColor).toBe(resolveColor(e,`--utrecht-checkbox-disabled-border-color`)),await N(getComputedStyle(r).backgroundColor).toBe(resolveColor(e,`--utrecht-checkbox-checked-disabled-background-color`)),await N(getComputedStyle(r).color).toBe(resolveColor(e,`--utrecht-checkbox-checked-disabled-color`)),await P.tab(),await N(n).not.toHaveFocus(),await N(r).not.toHaveFocus(),await P.click(n),await N(n).not.toBeChecked()}},G={name:`Ongeldig`,parameters:{controls:{disable:!0},...h(`
      <input type="checkbox" alef-checkbox id="voorwaarden" name="voorwaarden" aria-invalid="true" aria-describedby="voorwaarden-fout" />
      <label alef-form-label type="checkbox" for="voorwaarden">Ik ga akkoord met de voorwaarden</label>
      <p id="voorwaarden-fout">U moet akkoord gaan met de voorwaarden.</p>
    `)},render:()=>({template:g(choice(`voorwaarden`,`Ik ga akkoord met de voorwaarden`,`aria-invalid="true" aria-describedby="voorwaarden-fout"`),``,{error:`<p id="voorwaarden-fout" style="margin: 0">U moet akkoord gaan met de voorwaarden.</p>`})}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`checkbox`);await N(t).toHaveAttribute(`aria-invalid`,`true`),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-checkbox-invalid-border-color`)),await N(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-checkbox-invalid-background-color`)),t.removeAttribute(`aria-invalid`),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-checkbox-border-color`))}},K=new f(!1,{nonNullable:!0}),q={name:`Met Angular forms`,decorators:[c({imports:[d]})],parameters:{controls:{disable:!0},...h(`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" [formControl]="nieuwsbrief" />
      <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
    `)},render:()=>(K.setValue(!1),K.enable(),{props:{nieuwsbrief:K},template:`<div style="display: flex; align-items: center"><input type="checkbox" alef-checkbox id="nieuwsbrief" [formControl]="nieuwsbrief" /><label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label></div>`}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`checkbox`);await P.click(t),await N(K.value).toBe(!0),K.setValue(!1),await N(t).not.toBeChecked(),K.disable(),await N(t).toBeDisabled(),K.enable(),await N(t).toBeEnabled()}},J={name:`In de praktijk`,parameters:{controls:{disable:!0},...h(`
      <fieldset>
        <legend>Waarover wilt u bericht ontvangen?</legend>
        <input type="checkbox" alef-checkbox id="aangifte" name="bericht" value="aangifte" />
        <label alef-form-label type="checkbox" for="aangifte">Mijn aangifte</label>

        <input type="checkbox" alef-checkbox id="toeslagen" name="bericht" value="toeslagen" />
        <label alef-form-label type="checkbox" for="toeslagen">Mijn toeslagen</label>

        <input type="checkbox" alef-checkbox id="nieuwsbrief" name="bericht" value="nieuwsbrief" />
        <label alef-form-label type="checkbox" for="nieuwsbrief">De nieuwsbrief</label>
      </fieldset>
    `)},render:()=>({template:`
      <fieldset style="border: 0; margin: 0; padding: 0">
        <legend style="padding: 0; margin-block-end: var(--basis-space-block-md)">Waarover wilt u bericht ontvangen?</legend>
        <alef-stack gap="sm">
          ${choice(`aangifte`,`Mijn aangifte`,`value="aangifte"`)}
          ${choice(`toeslagen`,`Mijn toeslagen`,`value="toeslagen"`)}
          ${choice(`nieuwsbrief`,`De nieuwsbrief`,`value="nieuwsbrief"`)}
        </alef-stack>
      </fieldset>
    `}),play:async({canvasElement:e})=>{let t=F(e),n=t.getByRole(`group`,{name:`Waarover wilt u bericht ontvangen?`});await N(F(n).getAllByRole(`checkbox`)).toHaveLength(3),await P.click(t.getByRole(`checkbox`,{name:`Mijn aangifte`})),await P.click(t.getByRole(`checkbox`,{name:`De nieuwsbrief`})),await N(t.getByRole(`checkbox`,{name:`Mijn aangifte`})).toBeChecked(),await N(t.getByRole(`checkbox`,{name:`Mijn toeslagen`})).not.toBeChecked(),await N(t.getByRole(`checkbox`,{name:`De nieuwsbrief`})).toBeChecked()}},Y={name:`Smal`,parameters:{controls:{disable:!0},...h(`
      <input type="checkbox" alef-checkbox id="akkoord" name="akkoord" />
      <label alef-form-label type="checkbox" for="akkoord">Ik verklaar dat ik de aangifte naar waarheid heb ingevuld en ga akkoord</label>
    `)},render:()=>({template:`
      <div style="inline-size: 200px; border: 1px dashed currentColor">${choice(`akkoord`,`Ik verklaar dat ik de aangifte naar waarheid heb ingevuld en ga akkoord`)}</div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`),n=F(e).getByRole(`checkbox`);await N(n.getBoundingClientRect().width).toBeGreaterThanOrEqual(24),await N(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},X={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>v(b(j,{caption:`Tokens die de CSS van de checkbox gebruikt`,tokenPrefix:I,referencedSummary:`Basis-tokens die de checkbox gebruikt`})),play:async({canvasElement:e})=>{let t=y(j);await N(rootOf(e)).toBeTruthy(),await N(t.length).toBeGreaterThan(0);for(let n of t)await N(tokenValue(e,n.name),n.name).not.toBe(``)}},Z=[`Standard`,`BorderContrast`,`Checked`,`Indeterminate`,`Focus`,`Keyboard`,`Disabled`,`Invalid`,`WithAngularForms`,`Practice`,`Narrow`,`Tokens`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('checkbox', {
      name: 'Ik wil de nieuwsbrief ontvangen',
    });

    await expect(field).not.toBeChecked();
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-background-color'),
    );
    // De browser tekent het vakje niet: de tokens doen dat.
    await expect(getComputedStyle(field).appearance).toBe('none');

    // WCAG 2.5.8: het doel is minstens 24 bij 24 px.
    const box = field.getBoundingClientRect();

    await expect(box.width).toBeGreaterThanOrEqual(24);
    await expect(box.height).toBeGreaterThanOrEqual(24);
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Contrast van de rand',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" aria-label="Meting" />
    \`),
  },
  play: async ({ canvasElement }) => {
    // WCAG 1.4.11: de rand van het vakje haalt 3:1 tegen de achtergrond erachter, in licht en in donker.
    // Het aangevinkte vakje heeft een gevulde achtergrond: die meten we tegen de achtergrond erachter.
    for (const scheme of ['light', 'dark']) {
      const wrapper = canvasElement.ownerDocument.createElement('div');

      wrapper.style.colorScheme = scheme;
      wrapper.style.backgroundColor = 'var(--basis-color-default-bg-document)';
      wrapper.innerHTML =
        '<input type="checkbox" class="alef-checkbox" aria-label="Meting" /><input type="checkbox" class="alef-checkbox" aria-label="Meting aangevinkt" checked />';
      rootOf(canvasElement).append(wrapper);

      const [unchecked, checked] = Array.from(wrapper.querySelectorAll('input'));
      const background = cssColorToRgb(getComputedStyle(wrapper).backgroundColor)!;
      const border = cssColorToRgb(getComputedStyle(unchecked).borderTopColor)!;
      const fill = cssColorToRgb(getComputedStyle(checked).backgroundColor)!;
      const mark = cssColorToRgb(getComputedStyle(checked).color)!;
      const ratios = {
        border: contrastRatio(border, background),
        fill: contrastRatio(fill, background),
        mark: contrastRatio(mark, fill),
      };

      wrapper.remove();

      await expect(ratios.border, \`rand tegen achtergrond (\${scheme})\`).toBeGreaterThanOrEqual(3);
      await expect(ratios.fill, \`vulling tegen achtergrond (\${scheme})\`).toBeGreaterThanOrEqual(3);
      await expect(ratios.mark, \`vinkje tegen vulling (\${scheme})\`).toBeGreaterThanOrEqual(3);
    }
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Aangevinkt',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" checked />
      <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
    \`),
  },
  render: () => ({
    template: choice('nieuwsbrief', 'Ik wil de nieuwsbrief ontvangen', 'checked'),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('checkbox');

    await expect(field).toBeChecked();
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-checked-background-color'),
    );
    await expect(getComputedStyle(field).color).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-checked-color'),
    );
    // Het vinkje is er: het ::before heeft de maat van het icoon.
    const mark = getComputedStyle(field, '::before');

    await expect(mark.content).not.toBe('none');
    await expect(Number.parseFloat(mark.width)).toBeGreaterThan(0);
    await expect(mark.backgroundColor).toBe(getComputedStyle(field).color);
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Gedeeltelijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-checkbox id="alles" name="alles" />
      <label alef-form-label type="checkbox" for="alles">Alle meldingen</label>
    \`),
  },
  render: () => ({
    // De app zet de toestand met de property, niet met een attribuut.
    template: choice('alles', 'Alle meldingen', '[indeterminate]="true"'),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('checkbox', {
      name: 'Alle meldingen',
    }) as HTMLInputElement;

    await expect(field).toBePartiallyChecked();
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-indeterminate-background-color'),
    );
    await expect(getComputedStyle(field, '::before').maskImage).not.toBe('none');
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Focus',
  parameters: {
    controls: { disable: true },
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('checkbox');

    await userEvent.tab();

    await expect(field).toHaveFocus();
    await expect(getComputedStyle(field).outlineStyle).not.toBe('none');
    await expect(Number.parseFloat(getComputedStyle(field).outlineWidth)).toBeGreaterThan(0);
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-focus-border-color'),
    );
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Toetsenbord',
  parameters: {
    controls: { disable: true },
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('checkbox');

    await userEvent.tab();
    await expect(field).toHaveFocus();
    await expect(field).not.toBeChecked();

    // Spatie wisselt het vakje.
    await userEvent.keyboard(' ');
    await expect(field).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(field).not.toBeChecked();

    // Een klik op het label wisselt het ook: het label is gekoppeld.
    await userEvent.click(within(canvasElement).getByText('Ik wil de nieuwsbrief ontvangen'));
    await expect(field).toBeChecked();
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" disabled />
      <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
    \`),
  },
  render: () => ({
    template: demoFields(
      choice('uit', 'Uitgeschakeld', 'disabled'),
      choice('uit-aan', 'Uitgeschakeld en aangevinkt', 'disabled checked'),
    ),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('checkbox', { name: 'Uitgeschakeld' });
    const checked = canvas.getByRole('checkbox', { name: 'Uitgeschakeld en aangevinkt' });

    await expect(field).toBeDisabled();
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-disabled-background-color'),
    );
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-disabled-border-color'),
    );
    await expect(getComputedStyle(checked).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-checked-disabled-background-color'),
    );
    await expect(getComputedStyle(checked).color).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-checked-disabled-color'),
    );

    // Een uitgeschakeld vakje is niet te bereiken met Tab en niet te wisselen.
    await userEvent.tab();
    await expect(field).not.toHaveFocus();
    await expect(checked).not.toHaveFocus();
    await userEvent.click(field);
    await expect(field).not.toBeChecked();
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Ongeldig',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-checkbox id="voorwaarden" name="voorwaarden" aria-invalid="true" aria-describedby="voorwaarden-fout" />
      <label alef-form-label type="checkbox" for="voorwaarden">Ik ga akkoord met de voorwaarden</label>
      <p id="voorwaarden-fout">U moet akkoord gaan met de voorwaarden.</p>
    \`),
  },
  render: () => ({
    template: demoField(
      choice(
        'voorwaarden',
        'Ik ga akkoord met de voorwaarden',
        'aria-invalid="true" aria-describedby="voorwaarden-fout"',
      ),
      '',
      {
        error:
          '<p id="voorwaarden-fout" style="margin: 0">U moet akkoord gaan met de voorwaarden.</p>',
      },
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('checkbox');

    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-invalid-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-invalid-background-color'),
    );

    // Zonder aria-invalid is het weer de gewone rand.
    field.removeAttribute('aria-invalid');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-checkbox-border-color'),
    );
  },
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-checkbox id="nieuwsbrief" [formControl]="nieuwsbrief" />
      <label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
    \`),
  },
  render: () => {
    newsletterControl.setValue(false);
    newsletterControl.enable();

    return {
      props: { nieuwsbrief: newsletterControl },
      template: \`<div style="display: flex; align-items: center"><input type="checkbox" alef-checkbox id="nieuwsbrief" [formControl]="nieuwsbrief" /><label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label></div>\`,
    };
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('checkbox');

    await userEvent.click(field);
    await expect(newsletterControl.value).toBe(true);

    newsletterControl.setValue(false);
    await expect(field).not.toBeChecked();

    newsletterControl.disable();
    await expect(field).toBeDisabled();
    newsletterControl.enable();
    await expect(field).toBeEnabled();
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <fieldset>
        <legend>Waarover wilt u bericht ontvangen?</legend>
        <input type="checkbox" alef-checkbox id="aangifte" name="bericht" value="aangifte" />
        <label alef-form-label type="checkbox" for="aangifte">Mijn aangifte</label>

        <input type="checkbox" alef-checkbox id="toeslagen" name="bericht" value="toeslagen" />
        <label alef-form-label type="checkbox" for="toeslagen">Mijn toeslagen</label>

        <input type="checkbox" alef-checkbox id="nieuwsbrief" name="bericht" value="nieuwsbrief" />
        <label alef-form-label type="checkbox" for="nieuwsbrief">De nieuwsbrief</label>
      </fieldset>
    \`),
  },
  render: () => ({
    template: \`
      <fieldset style="border: 0; margin: 0; padding: 0">
        <legend style="padding: 0; margin-block-end: var(--basis-space-block-md)">Waarover wilt u bericht ontvangen?</legend>
        <alef-stack gap="sm">
          \${choice('aangifte', 'Mijn aangifte', 'value="aangifte"')}
          \${choice('toeslagen', 'Mijn toeslagen', 'value="toeslagen"')}
          \${choice('nieuwsbrief', 'De nieuwsbrief', 'value="nieuwsbrief"')}
        </alef-stack>
      </fieldset>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Waarover wilt u bericht ontvangen?' });

    await expect(within(group).getAllByRole('checkbox')).toHaveLength(3);

    // Meerdere keuzes tegelijk: elk vakje wisselt los.
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Mijn aangifte' }));
    await userEvent.click(canvas.getByRole('checkbox', { name: 'De nieuwsbrief' }));
    await expect(canvas.getByRole('checkbox', { name: 'Mijn aangifte' })).toBeChecked();
    await expect(canvas.getByRole('checkbox', { name: 'Mijn toeslagen' })).not.toBeChecked();
    await expect(canvas.getByRole('checkbox', { name: 'De nieuwsbrief' })).toBeChecked();
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-checkbox id="akkoord" name="akkoord" />
      <label alef-form-label type="checkbox" for="akkoord">Ik verklaar dat ik de aangifte naar waarheid heb ingevuld en ga akkoord</label>
    \`),
  },
  render: () => ({
    template: \`
      <div style="inline-size: 200px; border: 1px dashed currentColor">\${choice('akkoord', 'Ik verklaar dat ik de aangifte naar waarheid heb ingevuld en ga akkoord')}</div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;
    const field = within(canvasElement).getByRole('checkbox');

    // Het vakje blijft 24 px, ook als het label over meer regels loopt.
    await expect(field.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(checkboxCss, {
        caption: 'Tokens die de CSS van de checkbox gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de checkbox gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(checkboxCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...X.parameters?.docs?.source}}}})))()}export{G as a,R as c,M as d,init_checkbox_stories as f,V as i,X as l,W as n,Y as o,H as r,J as s,B as t,q as u};