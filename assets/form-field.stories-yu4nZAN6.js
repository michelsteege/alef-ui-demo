import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as ee}from"./dist-G6f_Z9H8.js";import{a as l,i as u,r as d,t as f}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{f as p,i as m,p as h}from"./demo-ZXca7VzM.js";import{_ as g,g as _,i as v,r as y,s as b}from"./token-table-Da4cu57c.js";import{n as x,t as S}from"./stack-DZzzM-NK.js";import{n as C,t as w}from"./components-D4I6Wdly.js";import{n as T,t as E}from"./form-field-CdrJggi4.js";import{n as D,t as O}from"./file-input-DFGYO-A-.js";import{n as te,t as ne}from"./select-DBdb6GW7.js";import{n as re,t as k}from"./textarea-DtO5uKTn.js";import{n as ie,t as ae}from"./textbox-B7CdPVMS.js";import{n as oe,t as A}from"./form-field-DwjIbpb3.js";var j=t({ErrorContrast:()=>U,Narrow:()=>X,OwnIdAndDescription:()=>W,Practice:()=>Y,Standard:()=>z,TextareaAndSelect:()=>G,Tokens:()=>Q,WithAngularForms:()=>J,WithError:()=>V,WithFileInput:()=>q,WithHint:()=>B,WithHintAndError:()=>H,WithoutField:()=>Z,__namedExportsOrder:()=>$,default:()=>R}),M,N,P,F,I,L,rootOf,tokenValue,resolve,fieldElement,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_form_field_stories(){return(init_form_field_stories=e((()=>{s(),ee(),l(),i(),a(),p(),g(),b(),D(),te(),x(),re(),ie(),T(),oe(),C(),o(),{expect:M,spyOn:N,userEvent:P,waitFor:F,within:I}=__STORYBOOK_MODULE_TEST__,L=w.components.find(({name:e})=>e===`form-field`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolve=(e,t,n)=>{let r=e.ownerDocument.createElement(`span`);rootOf(e).append(r),t===`color`?r.style.color=`var(${n})`:r.style.inlineSize=`var(${n})`;let i=t===`color`?getComputedStyle(r).color:getComputedStyle(r).inlineSize;return r.remove(),i},fieldElement=e=>e.querySelector(`alef-form-field`),R={title:`Molecules/Form field`,component:E,decorators:[c({imports:[E,ae,k,ne,O,S]})],parameters:{...h(`
      <alef-form-field label="E-mailadres">
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    `)},args:{label:`E-mailadres`,hint:void 0,error:void 0},argTypes:{label:{description:`Het zichtbare label. Het wordt aan het veld gekoppeld. De tekst komt van de app.`},hint:{description:`Een korte uitleg die bij het veld wordt voorgelezen, zoals de vorm van de invoer.`},error:{description:"De foutmelding. Zolang hij gevuld is, is het veld ongeldig (`aria-invalid`). Leeg betekent geen fout."}},render:e=>({props:e,template:`
      <alef-form-field [label]="label" [hint]="hint" [error]="error">
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    `})},z={name:`Standaard`,play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`E-mailadres`}),n=e.querySelector(`label`);await M(t.id).toMatch(/^alef-form-field-\d+-field$/),await M(n).toHaveAttribute(`for`,t.id),await M(t).not.toHaveAttribute(`aria-invalid`),await M(t).not.toHaveAttribute(`aria-describedby`),await P.click(n),await M(t).toHaveFocus()}},B={name:`Met hint`,args:{hint:`We sturen de bevestiging naar dit adres.`},parameters:{...h(`
      <alef-form-field label="E-mailadres" hint="We sturen de bevestiging naar dit adres.">
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    `)},play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`E-mailadres`});await M(t).toHaveAccessibleDescription(`We sturen de bevestiging naar dit adres.`),await M(t).not.toHaveAttribute(`aria-invalid`)}},V={name:`Met foutmelding`,args:{error:`Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.`},parameters:{...h(`
      <alef-form-field label="E-mailadres" error="Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.">
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    `)},play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`E-mailadres`});await M(t).toHaveAttribute(`aria-invalid`,`true`),await M(t).toHaveAccessibleDescription(`Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.`),await M(getComputedStyle(t).borderTopColor).toBe(resolve(e,`color`,`--utrecht-textbox-invalid-border-color`)),await M(getComputedStyle(t).backgroundColor).toBe(resolve(e,`color`,`--utrecht-textbox-invalid-background-color`));let n=getComputedStyle(fieldElement(e));await M(n.borderInlineStartColor).toBe(resolve(e,`color`,`--utrecht-form-field-invalid-border-inline-start-color`)),await M(n.borderInlineStartWidth).toBe(resolve(e,`width`,`--utrecht-form-field-invalid-border-inline-start-width`)),await M(n.paddingInlineStart).toBe(resolve(e,`width`,`--utrecht-form-field-invalid-padding-inline-start`)),await M(getComputedStyle(e.querySelector(`.alef-form-field__error`)).color).toBe(resolve(e,`color`,`--utrecht-form-field-error-message-color`))}},H={name:`Hint en foutmelding`,args:{hint:`We sturen de bevestiging naar dit adres.`,error:`Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.`},parameters:{...h(`
      <alef-form-field
        label="E-mailadres"
        hint="We sturen de bevestiging naar dit adres."
        error="Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl."
      >
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    `)},play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`E-mailadres`});await M(t).toHaveAccessibleDescription(`We sturen de bevestiging naar dit adres. Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.`);let n=Array.from(fieldElement(e).children).map(e=>e.matches(`label`)?`label`:e.matches(`.alef-form-field__hint`)?`hint`:e.matches(`.alef-form-field__error`)?`fout`:e.matches(`input`)?`veld`:e.tagName);await M(n).toEqual([`label`,`hint`,`fout`,`veld`])}},U={name:`Contrast van de foutmelding`,parameters:{controls:{disable:!0},...h(`
      <alef-form-field label="E-mailadres" error="Vul een geldig e-mailadres in.">
        <input alef-textbox type="email" name="email" />
      </alef-form-field>
    `)},render:()=>({template:`
      <alef-form-field label="E-mailadres" error="Vul een geldig e-mailadres in.">
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    `}),play:async({canvasElement:e})=>{for(let t of[`light`,`dark`]){let i=e.ownerDocument.createElement(`div`);i.style.colorScheme=t,i.style.backgroundColor=`var(--basis-color-default-bg-document)`,i.innerHTML=`<p class="alef-form-field__error">Vul een geldig e-mailadres in.</p>`,rootOf(e).append(i);let a=r(getComputedStyle(i.firstElementChild).color),o=r(getComputedStyle(i).backgroundColor),s=n(a,o);i.remove(),await M(s,`foutmelding tegen achtergrond (${t})`).toBeGreaterThanOrEqual(4.5)}}},W={name:`Eigen id en aria-describedby`,parameters:{controls:{disable:!0},...h(`
      <alef-form-field label="Telefoonnummer" hint="Met netnummer." error="Vul een telefoonnummer in.">
        <input alef-textbox id="telefoon" type="tel" aria-describedby="telefoon-uitleg" />
      </alef-form-field>
      <p id="telefoon-uitleg">We bellen alleen op werkdagen.</p>
    `)},render:()=>({template:`
      <alef-form-field label="Telefoonnummer" hint="Met netnummer." error="Vul een telefoonnummer in.">
        <input alef-textbox id="telefoon" type="tel" autocomplete="tel" aria-describedby="telefoon-uitleg" />
      </alef-form-field>
      <p id="telefoon-uitleg" style="margin: 0">We bellen alleen op werkdagen.</p>
    `}),play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`Telefoonnummer`});await M(t).toHaveAttribute(`id`,`telefoon`),await M(e.querySelector(`label`)).toHaveAttribute(`for`,`telefoon`),await M(t).toHaveAccessibleDescription(`We bellen alleen op werkdagen. Met netnummer. Vul een telefoonnummer in.`)}},G={name:`Tekstvlak en keuzelijst`,parameters:{controls:{disable:!0},...h(`
      <alef-form-field label="Opmerking" hint="Maximaal 500 tekens.">
        <textarea alef-textarea name="opmerking" rows="4"></textarea>
      </alef-form-field>

      <alef-form-field label="Provincie" error="Kies een provincie.">
        <select alef-select name="provincie">
          <option value="">Maak een keuze</option>
          <option value="utrecht">Utrecht</option>
        </select>
      </alef-form-field>
    `)},render:()=>({template:`<alef-stack gap="lg">
      <alef-form-field label="Opmerking" hint="Maximaal 500 tekens.">
        <textarea alef-textarea name="opmerking" rows="4"></textarea>
      </alef-form-field>
      <alef-form-field label="Provincie" error="Kies een provincie.">
        <select alef-select name="provincie">
          <option value="">Maak een keuze</option>
          <option value="utrecht">Utrecht</option>
          <option value="zeeland">Zeeland</option>
        </select>
      </alef-form-field>
    </alef-stack>`}),play:async({canvasElement:e})=>{let t=I(e),n=t.getByRole(`textbox`,{name:`Opmerking`}),r=t.getByRole(`combobox`,{name:`Provincie`});await M(n).toHaveAccessibleDescription(`Maximaal 500 tekens.`),await M(n).not.toHaveAttribute(`aria-invalid`),await M(r).toHaveAccessibleDescription(`Kies een provincie.`),await M(r).toHaveAttribute(`aria-invalid`,`true`),await M(getComputedStyle(r).borderTopColor).toBe(resolve(e,`color`,`--utrecht-select-invalid-border-color`)),await M(getComputedStyle(r).backgroundColor).toBe(resolve(e,`color`,`--utrecht-select-invalid-background-color`))}},K=new f(``,{nonNullable:!0,validators:[u.required,u.email]}),q={name:`Met een bestandsveld`,parameters:{controls:{disable:!0},...h(`
      <alef-form-field label="Jaaropgaaf" hint="PDF, maximaal 10 MB.">
        <input alef-file-input type="file" accept=".pdf" />
      </alef-form-field>
    `)},render:()=>({template:`
      <alef-form-field label="Jaaropgaaf" hint="PDF, maximaal 10 MB." error="Kies een bestand">
        <input alef-file-input type="file" accept=".pdf" />
      </alef-form-field>
    `}),play:async({canvasElement:e})=>{let t=I(e).getByLabelText(`Jaaropgaaf`);await M(t).toHaveAttribute(`type`,`file`),await M(t).toHaveAccessibleDescription(`PDF, maximaal 10 MB. Kies een bestand`),await M(t).toHaveAttribute(`aria-invalid`,`true`)}},J={name:`Met Angular forms`,decorators:[c({imports:[d]})],parameters:{controls:{disable:!0},...h(`
      <alef-form-field
        label="E-mailadres"
        [error]="email.invalid && email.dirty ? 'Vul een geldig e-mailadres in.' : ''"
      >
        <input alef-textbox type="email" autocomplete="email" [formControl]="email" />
      </alef-form-field>
    `)},render:()=>(K.reset(``),{props:{email:K},template:`
        <alef-form-field label="E-mailadres" [error]="email.invalid && email.dirty ? 'Vul een geldig e-mailadres in.' : ''">
          <input alef-textbox type="email" autocomplete="email" [formControl]="email" />
        </alef-form-field>
      `}),play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`E-mailadres`});await M(t).not.toHaveAttribute(`aria-invalid`),await P.type(t,`naam@`),await F(()=>M(t).toHaveAttribute(`aria-invalid`,`true`)),await M(t).toHaveAccessibleDescription(`Vul een geldig e-mailadres in.`),await P.type(t,`voorbeeld.nl`),await F(()=>M(t).not.toHaveAttribute(`aria-invalid`)),await M(t).not.toHaveAttribute(`aria-describedby`),await M(e.querySelector(`.alef-form-field__error`)).toBeNull(),await M(K.value).toBe(`naam@voorbeeld.nl`)}},Y={name:`In de praktijk`,parameters:{controls:{disable:!0},...h(`
      <form>
        <alef-form-field label="Naam">
          <input alef-textbox name="naam" autocomplete="name" />
        </alef-form-field>

        <alef-form-field label="Postcode" hint="Vier cijfers en twee letters, zoals 1234 AB.">
          <input alef-textbox name="postcode" autocomplete="postal-code" chars="10" />
        </alef-form-field>

        <alef-form-field label="Opmerking">
          <textarea alef-textarea name="opmerking" rows="4"></textarea>
        </alef-form-field>
      </form>
    `)},render:()=>({template:`<form style="margin: 0">${m(`<alef-form-field label="Naam">
        <input alef-textbox name="naam" autocomplete="name" />
      </alef-form-field>`,`<alef-form-field label="Postcode" hint="Vier cijfers en twee letters, zoals 1234 AB." error="Vul een postcode in.">
        <input alef-textbox name="postcode" autocomplete="postal-code" chars="10" />
      </alef-form-field>`,`<alef-form-field label="Opmerking">
        <textarea alef-textarea name="opmerking" rows="4"></textarea>
      </alef-form-field>`)}</form>`}),play:async({canvasElement:e})=>{let t=I(e);await M(t.getByRole(`textbox`,{name:`Naam`})).toBeInTheDocument(),await M(t.getByRole(`textbox`,{name:`Postcode`})).toHaveAccessibleDescription(`Vier cijfers en twee letters, zoals 1234 AB. Vul een postcode in.`),await M(t.getByRole(`textbox`,{name:`Opmerking`})).toBeInTheDocument();let n=Array.from(e.querySelectorAll(`input, textarea`)).map(e=>e.id);await M(new Set(n).size).toBe(n.length)}},X={name:`Smal`,parameters:{controls:{disable:!0},...h(`
      <alef-form-field
        label="Telefoonnummer"
        hint="Met netnummer, zonder spaties of streepjes."
        error="Vul een telefoonnummer in."
      >
        <input alef-textbox type="tel" autocomplete="tel" />
      </alef-form-field>
    `)},render:()=>({template:`
      <div style="inline-size: 200px; border: 1px dashed currentColor">
        <alef-form-field label="Telefoonnummer" hint="Met netnummer, zonder spaties of streepjes." error="Vul een telefoonnummer in.">
          <input alef-textbox type="tel" autocomplete="tel" />
        </alef-form-field>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`),n=I(e).getByRole(`textbox`,{name:`Telefoonnummer`});await M(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right),await M(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},Z={name:`Zonder veld (melding in dev-modus)`,parameters:{controls:{disable:!0}},beforeEach:()=>{let e=N(console,`error`).mockImplementation(()=>void 0);return()=>e.mockRestore()},render:()=>({template:`<alef-form-field label="E-mailadres"></alef-form-field>`}),play:async({canvasElement:e})=>{let t=console.error.mock.calls.map(([e])=>String(e));await M(t.filter(e=>e.startsWith(`alef-form-field: geen Textbox`))).toHaveLength(1),await M(e.querySelector(`alef-form-field`)).toBeTruthy()}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>_(y(A,{caption:`Tokens die de CSS van het formulierveld gebruikt`,tokenPrefix:L,referencedSummary:`Basis-tokens die het formulierveld gebruikt`})),play:async({canvasElement:e})=>{let t=v(A);await M(rootOf(e)).toBeTruthy(),await M(t.length).toBeGreaterThan(0);for(let n of t)await M(tokenValue(e,n.name),n.name).not.toBe(``)}},$=[`Standard`,`WithHint`,`WithError`,`WithHintAndError`,`ErrorContrast`,`OwnIdAndDescription`,`TextareaAndSelect`,`WithFileInput`,`WithAngularForms`,`Practice`,`Narrow`,`WithoutField`,`Tokens`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'E-mailadres' });
    const label = canvasElement.querySelector('label') as HTMLLabelElement;

    // Het label is gekoppeld, ook zonder dat de app een id zette.
    await expect(field.id).toMatch(/^alef-form-field-\\d+-field$/);
    await expect(label).toHaveAttribute('for', field.id);
    await expect(field).not.toHaveAttribute('aria-invalid');
    await expect(field).not.toHaveAttribute('aria-describedby');

    // Een klik op het label zet de focus in het veld.
    await userEvent.click(label);
    await expect(field).toHaveFocus();
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Met hint',
  args: { hint: 'We sturen de bevestiging naar dit adres.' },
  parameters: {
    ...usage(\`
      <alef-form-field label="E-mailadres" hint="We sturen de bevestiging naar dit adres.">
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    \`),
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'E-mailadres' });

    await expect(field).toHaveAccessibleDescription('We sturen de bevestiging naar dit adres.');
    await expect(field).not.toHaveAttribute('aria-invalid');
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Met foutmelding',
  args: { error: 'Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.' },
  parameters: {
    ...usage(\`
      <alef-form-field label="E-mailadres" error="Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.">
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    \`),
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'E-mailadres' });

    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(
      'Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.',
    );

    // Het veld zelf krijgt het ongeldige uiterlijk van het thema, zoals bij de Textbox met aria-invalid.
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolve(canvasElement, 'color', '--utrecht-textbox-invalid-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolve(canvasElement, 'color', '--utrecht-textbox-invalid-background-color'),
    );

    // De rand aan de beginkant komt van de tokens voor ongeldig.
    const host = getComputedStyle(fieldElement(canvasElement));

    await expect(host.borderInlineStartColor).toBe(
      resolve(canvasElement, 'color', '--utrecht-form-field-invalid-border-inline-start-color'),
    );
    await expect(host.borderInlineStartWidth).toBe(
      resolve(canvasElement, 'width', '--utrecht-form-field-invalid-border-inline-start-width'),
    );
    await expect(host.paddingInlineStart).toBe(
      resolve(canvasElement, 'width', '--utrecht-form-field-invalid-padding-inline-start'),
    );
    await expect(
      getComputedStyle(canvasElement.querySelector('.alef-form-field__error')!).color,
    ).toBe(resolve(canvasElement, 'color', '--utrecht-form-field-error-message-color'));
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Hint en foutmelding',
  args: {
    hint: 'We sturen de bevestiging naar dit adres.',
    error: 'Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.',
  },
  parameters: {
    ...usage(\`
      <alef-form-field
        label="E-mailadres"
        hint="We sturen de bevestiging naar dit adres."
        error="Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl."
      >
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    \`),
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'E-mailadres' });

    await expect(field).toHaveAccessibleDescription(
      'We sturen de bevestiging naar dit adres. Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.',
    );

    // De volgorde in de DOM: label, hint, foutmelding, veld.
    const order = Array.from(fieldElement(canvasElement).children).map((child) =>
      child.matches('label')
        ? 'label'
        : child.matches('.alef-form-field__hint')
          ? 'hint'
          : child.matches('.alef-form-field__error')
            ? 'fout'
            : child.matches('input')
              ? 'veld'
              : child.tagName,
    );

    await expect(order).toEqual(['label', 'hint', 'fout', 'veld']);
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Contrast van de foutmelding',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-form-field label="E-mailadres" error="Vul een geldig e-mailadres in.">
        <input alef-textbox type="email" name="email" />
      </alef-form-field>
    \`),
  },
  render: () => ({
    template: \`
      <alef-form-field label="E-mailadres" error="Vul een geldig e-mailadres in.">
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
    \`,
  }),
  play: async ({ canvasElement }) => {
    // WCAG 1.4.3: de tekst van de foutmelding haalt 4,5:1 tegen de achtergrond, in licht en in donker.
    for (const scheme of ['light', 'dark']) {
      const wrapper = canvasElement.ownerDocument.createElement('div');

      wrapper.style.colorScheme = scheme;
      wrapper.style.backgroundColor = 'var(--basis-color-default-bg-document)';
      wrapper.innerHTML = '<p class="alef-form-field__error">Vul een geldig e-mailadres in.</p>';
      rootOf(canvasElement).append(wrapper);

      const text = cssColorToRgb(getComputedStyle(wrapper.firstElementChild as HTMLElement).color)!;
      const background = cssColorToRgb(getComputedStyle(wrapper).backgroundColor)!;
      const ratio = contrastRatio(text, background);

      wrapper.remove();

      await expect(ratio, \`foutmelding tegen achtergrond (\${scheme})\`).toBeGreaterThanOrEqual(4.5);
    }
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Eigen id en aria-describedby',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-form-field label="Telefoonnummer" hint="Met netnummer." error="Vul een telefoonnummer in.">
        <input alef-textbox id="telefoon" type="tel" aria-describedby="telefoon-uitleg" />
      </alef-form-field>
      <p id="telefoon-uitleg">We bellen alleen op werkdagen.</p>
    \`),
  },
  render: () => ({
    template: \`
      <alef-form-field label="Telefoonnummer" hint="Met netnummer." error="Vul een telefoonnummer in.">
        <input alef-textbox id="telefoon" type="tel" autocomplete="tel" aria-describedby="telefoon-uitleg" />
      </alef-form-field>
      <p id="telefoon-uitleg" style="margin: 0">We bellen alleen op werkdagen.</p>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Telefoonnummer' });

    // Een vast id op het veld blijft staan en het label wijst ernaar.
    await expect(field).toHaveAttribute('id', 'telefoon');
    await expect(canvasElement.querySelector('label')).toHaveAttribute('for', 'telefoon');

    // De eigen aria-describedby blijft, met de hint en de foutmelding erbij.
    await expect(field).toHaveAccessibleDescription(
      'We bellen alleen op werkdagen. Met netnummer. Vul een telefoonnummer in.',
    );
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Tekstvlak en keuzelijst',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-form-field label="Opmerking" hint="Maximaal 500 tekens.">
        <textarea alef-textarea name="opmerking" rows="4"></textarea>
      </alef-form-field>

      <alef-form-field label="Provincie" error="Kies een provincie.">
        <select alef-select name="provincie">
          <option value="">Maak een keuze</option>
          <option value="utrecht">Utrecht</option>
        </select>
      </alef-form-field>
    \`),
  },
  render: () => ({
    template: \`<alef-stack gap="lg">
      <alef-form-field label="Opmerking" hint="Maximaal 500 tekens.">
        <textarea alef-textarea name="opmerking" rows="4"></textarea>
      </alef-form-field>
      <alef-form-field label="Provincie" error="Kies een provincie.">
        <select alef-select name="provincie">
          <option value="">Maak een keuze</option>
          <option value="utrecht">Utrecht</option>
          <option value="zeeland">Zeeland</option>
        </select>
      </alef-form-field>
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole('textbox', { name: 'Opmerking' });
    const select = canvas.getByRole('combobox', { name: 'Provincie' });

    await expect(textarea).toHaveAccessibleDescription('Maximaal 500 tekens.');
    await expect(textarea).not.toHaveAttribute('aria-invalid');
    await expect(select).toHaveAccessibleDescription('Kies een provincie.');
    await expect(select).toHaveAttribute('aria-invalid', 'true');
    await expect(getComputedStyle(select).borderTopColor).toBe(
      resolve(canvasElement, 'color', '--utrecht-select-invalid-border-color'),
    );
    await expect(getComputedStyle(select).backgroundColor).toBe(
      resolve(canvasElement, 'color', '--utrecht-select-invalid-background-color'),
    );
  },
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Met een bestandsveld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-form-field label="Jaaropgaaf" hint="PDF, maximaal 10 MB.">
        <input alef-file-input type="file" accept=".pdf" />
      </alef-form-field>
    \`),
  },
  render: () => ({
    template: \`
      <alef-form-field label="Jaaropgaaf" hint="PDF, maximaal 10 MB." error="Kies een bestand">
        <input alef-file-input type="file" accept=".pdf" />
      </alef-form-field>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Jaaropgaaf');

    await expect(field).toHaveAttribute('type', 'file');
    await expect(field).toHaveAccessibleDescription('PDF, maximaal 10 MB. Kies een bestand');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-form-field
        label="E-mailadres"
        [error]="email.invalid && email.dirty ? 'Vul een geldig e-mailadres in.' : ''"
      >
        <input alef-textbox type="email" autocomplete="email" [formControl]="email" />
      </alef-form-field>
    \`),
  },
  render: () => {
    email.reset('');

    return {
      props: { email },
      template: \`
        <alef-form-field label="E-mailadres" [error]="email.invalid && email.dirty ? 'Vul een geldig e-mailadres in.' : ''">
          <input alef-textbox type="email" autocomplete="email" [formControl]="email" />
        </alef-form-field>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'E-mailadres' });

    await expect(field).not.toHaveAttribute('aria-invalid');

    // Een ongeldige invoer: de fout verschijnt en het veld is ongeldig.
    await userEvent.type(field, 'naam@');
    await waitFor(() => expect(field).toHaveAttribute('aria-invalid', 'true'));
    await expect(field).toHaveAccessibleDescription('Vul een geldig e-mailadres in.');

    // Een geldige invoer: de fout verdwijnt weer.
    await userEvent.type(field, 'voorbeeld.nl');
    await waitFor(() => expect(field).not.toHaveAttribute('aria-invalid'));
    await expect(field).not.toHaveAttribute('aria-describedby');
    await expect(canvasElement.querySelector('.alef-form-field__error')).toBeNull();
    await expect(email.value).toBe('naam@voorbeeld.nl');
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <form>
        <alef-form-field label="Naam">
          <input alef-textbox name="naam" autocomplete="name" />
        </alef-form-field>

        <alef-form-field label="Postcode" hint="Vier cijfers en twee letters, zoals 1234 AB.">
          <input alef-textbox name="postcode" autocomplete="postal-code" chars="10" />
        </alef-form-field>

        <alef-form-field label="Opmerking">
          <textarea alef-textarea name="opmerking" rows="4"></textarea>
        </alef-form-field>
      </form>
    \`),
  },
  render: () => ({
    template: \`<form style="margin: 0">\${demoFields(
      \`<alef-form-field label="Naam">
        <input alef-textbox name="naam" autocomplete="name" />
      </alef-form-field>\`,
      \`<alef-form-field label="Postcode" hint="Vier cijfers en twee letters, zoals 1234 AB." error="Vul een postcode in.">
        <input alef-textbox name="postcode" autocomplete="postal-code" chars="10" />
      </alef-form-field>\`,
      \`<alef-form-field label="Opmerking">
        <textarea alef-textarea name="opmerking" rows="4"></textarea>
      </alef-form-field>\`,
    )}</form>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('textbox', { name: 'Naam' })).toBeInTheDocument();
    await expect(canvas.getByRole('textbox', { name: 'Postcode' })).toHaveAccessibleDescription(
      'Vier cijfers en twee letters, zoals 1234 AB. Vul een postcode in.',
    );
    await expect(canvas.getByRole('textbox', { name: 'Opmerking' })).toBeInTheDocument();

    // Elk veld heeft zijn eigen id.
    const ids = Array.from(canvasElement.querySelectorAll('input, textarea')).map((el) => el.id);

    await expect(new Set(ids).size).toBe(ids.length);
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-form-field
        label="Telefoonnummer"
        hint="Met netnummer, zonder spaties of streepjes."
        error="Vul een telefoonnummer in."
      >
        <input alef-textbox type="tel" autocomplete="tel" />
      </alef-form-field>
    \`),
  },
  render: () => ({
    template: \`
      <div style="inline-size: 200px; border: 1px dashed currentColor">
        <alef-form-field label="Telefoonnummer" hint="Met netnummer, zonder spaties of streepjes." error="Vul een telefoonnummer in.">
          <input alef-textbox type="tel" autocomplete="tel" />
        </alef-form-field>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;
    const field = within(canvasElement).getByRole('textbox', { name: 'Telefoonnummer' });

    await expect(field.getBoundingClientRect().right).toBeLessThanOrEqual(
      box.getBoundingClientRect().right,
    );
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Zonder veld (melding in dev-modus)',
  parameters: { controls: { disable: true } },
  // Het formulierveld meldt het eenmalig in de console als er geen Textbox, Textarea of Select in staat.
  beforeEach: () => {
    const spy = spyOn(console, 'error').mockImplementation(() => undefined);

    return () => spy.mockRestore();
  },
  render: () => ({ template: \`<alef-form-field label="E-mailadres"></alef-form-field>\` }),
  play: async ({ canvasElement }) => {
    const calls = (console.error as unknown as { mock: { calls: unknown[][] } }).mock.calls;
    const messages = calls.map(([message]) => String(message));

    await expect(
      messages.filter((m) => m.startsWith('alef-form-field: geen Textbox')),
    ).toHaveLength(1);
    await expect(canvasElement.querySelector('alef-form-field')).toBeTruthy();
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(formFieldCss, {
        caption: 'Tokens die de CSS van het formulierveld gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het formulierveld gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(formFieldCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{G as a,V as c,H as d,j as f,z as i,q as l,W as n,Q as o,init_form_field_stories as p,Y as r,J as s,X as t,B as u};