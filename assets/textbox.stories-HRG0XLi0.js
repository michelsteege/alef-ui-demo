import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a,s as o}from"./iframe-D7y_odCd.js";import{n as s,t as c}from"./runtime-CkPBUXtT.js";import{i as l,t as u}from"./dist-G6f_Z9H8.js";import{a as d,r as f,t as p}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{f as m,i as h,p as g,r as _}from"./demo-ZXca7VzM.js";import{_ as v,g as y,i as b,r as x,s as S}from"./token-table-Da4cu57c.js";import{n as C,t as w}from"./stack-DZzzM-NK.js";import{n as T,t as E}from"./components-D4I6Wdly.js";import{n as D,t as O}from"./form-label-BshPkDXZ.js";import{n as k,t as A}from"./textbox-B7CdPVMS.js";import{n as j,t as M}from"./textbox-OR7dYxOs.js";var N=t({BorderContrast:()=>B,Chars:()=>H,Disabled:()=>G,Focus:()=>V,Invalid:()=>K,Narrow:()=>X,Placeholder:()=>U,Practice:()=>Y,ReadOnly:()=>W,Standard:()=>z,Tokens:()=>Z,WithAngularForms:()=>J,__namedExportsOrder:()=>Q,default:()=>R}),P,F,I,L,rootOf,tokenValue,resolveColor,fieldOf,R,z,B,V,charsStory,H,U,W,G,K,q,J,Y,X,Z,Q;function init_textbox_stories(){return(init_textbox_stories=e((()=>{c(),u(),d(),i(),a(),m(),v(),S(),D(),C(),k(),M(),T(),s(),{expect:P,userEvent:F,within:I}=__STORYBOOK_MODULE_TEST__,L=E.components.find(({name:e})=>e===`textbox`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolveColor=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.color=`var(${t})`;let r=getComputedStyle(n).color;return n.remove(),r},fieldOf=e=>e.querySelector(`input[alef-textbox]`),R={title:`Atoms/Textbox`,component:A,decorators:[l({imports:[A,O,w]})],parameters:{...g(`
      <label alef-form-label for="naam">Naam</label>
      <input alef-textbox id="naam" name="naam" autocomplete="name" />
    `)},argTypes:{chars:{description:"De breedte in tekens. Hij laat de verwachte lengte van de invoer zien. Zonder `chars` is het veld zo breed als het thema toestaat.",control:`select`,options:[void 0,2,3,4,5,10,20]}},render:e=>({props:e,template:_(`<label alef-form-label for="naam">Naam</label>`,`<input alef-textbox id="naam" name="naam" autocomplete="name" [chars]="chars" />`)})},z={name:`Standaard`,play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`Naam`});await P(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textbox-border-color`)),await P(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-textbox-background-color`))}},B={name:`Contrast van de rand`,parameters:{controls:{disable:!0},...g(`
      <label alef-form-label for="naam">Naam</label>
      <input alef-textbox id="naam" name="naam" autocomplete="name" />
    `)},play:async({canvasElement:e})=>{for(let t of[`light`,`dark`]){let i=e.ownerDocument.createElement(`div`);i.style.colorScheme=t,i.style.backgroundColor=`var(--basis-color-default-bg-document)`,i.innerHTML=`<input class="alef-textbox" aria-label="Meting" />`,rootOf(e).append(i);let a=r(getComputedStyle(i.firstElementChild).borderTopColor),s=r(getComputedStyle(i).backgroundColor),c=n(a,s);i.remove(),await P(o(`rgb(${a.join(` `)})`),t).not.toBeNull(),await P(c,`rand tegen achtergrond (${t})`).toBeGreaterThanOrEqual(3)}}},V={name:`Focus`,parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=fieldOf(e);await F.tab(),await P(t).toHaveFocus(),await P(getComputedStyle(t).outlineStyle).not.toBe(`none`),await P(Number.parseFloat(getComputedStyle(t).outlineWidth)).toBeGreaterThan(0),await P(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textbox-focus-border-color`))}},charsStory=(e,t,n,r)=>_(`<label alef-form-label for="${n}">${t}</label>`,`<input alef-textbox id="${n}" name="${n}" autocomplete="${r}" chars="${e}" />`),H={name:`Breedte in tekens`,parameters:{controls:{disable:!0},...g(`
      <label alef-form-label for="huisnummer">Huisnummer</label>
      <input alef-textbox id="huisnummer" name="huisnummer" chars="5" />

      <label alef-form-label for="postcode">Postcode</label>
      <input alef-textbox id="postcode" name="postcode" autocomplete="postal-code" chars="10" />
    `)},render:()=>({template:h(charsStory(2,`Voorletters`,`voorletters`,`off`),charsStory(3,`Toevoeging`,`toevoeging`,`off`),charsStory(4,`Huisnummer`,`huisnummer`,`off`),charsStory(5,`Postcode (4 cijfers en 2 letters)`,`postcode`,`postal-code`),charsStory(10,`Geboortedatum`,`geboortedatum`,`bday`),charsStory(20,`Telefoonnummer`,`telefoon`,`tel`))}),play:async({canvasElement:e})=>{let t=I(e),width=e=>t.getByRole(`textbox`,{name:e}).getBoundingClientRect().width;await P(width(`Voorletters`)).toBeLessThan(width(`Toevoeging`)),await P(width(`Toevoeging`)).toBeLessThan(width(`Huisnummer`)),await P(width(`Huisnummer`)).toBeLessThan(width(`Postcode (4 cijfers en 2 letters)`)),await P(width(`Geboortedatum`)).toBeLessThan(width(`Telefoonnummer`));let n=e.ownerDocument.createElement(`span`),r=t.getByRole(`textbox`,{name:`Geboortedatum`});n.style.cssText=`display:inline-block;inline-size:5ch;font:${getComputedStyle(r).font}`,rootOf(e).append(n);let i=n.getBoundingClientRect().width;n.remove(),await P(Math.abs(width(`Geboortedatum`)-width(`Postcode (4 cijfers en 2 letters)`)-i)).toBeLessThan(1)}},U={name:`Placeholder`,parameters:{controls:{disable:!0},...g(`
      <label alef-form-label for="mail">E-mailadres</label>
      <input alef-textbox id="mail" name="mail" type="email" autocomplete="email" placeholder="naam@voorbeeld.nl" />
    `)},render:()=>({template:_(`<label alef-form-label for="mail">E-mailadres</label>`,`<input alef-textbox id="mail" name="mail" type="email" autocomplete="email" placeholder="naam@voorbeeld.nl" />`)}),play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`E-mailadres`});await P(t).toHaveAttribute(`placeholder`,`naam@voorbeeld.nl`),await P(getComputedStyle(t,`::placeholder`).color).toBe(resolveColor(e,`--utrecht-textbox-placeholder-color`))}},W={name:`Alleen-lezen`,parameters:{controls:{disable:!0},...g(`
      <label alef-form-label for="bsn">Uw aangiftenummer</label>
      <input alef-textbox id="bsn" name="aangiftenummer" value="2026-0481-7732" readonly />
    `)},render:()=>({template:_(`<label alef-form-label for="aangiftenummer">Uw aangiftenummer</label>`,`<input alef-textbox id="aangiftenummer" name="aangiftenummer" value="2026-0481-7732" readonly />`)}),play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`Uw aangiftenummer`});await P(t).toHaveAttribute(`readonly`),await P(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textbox-read-only-border-color`)),await P(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-textbox-read-only-background-color`)),await F.tab(),await P(t).toHaveFocus()}},G={name:`Uitgeschakeld`,parameters:{controls:{disable:!0},...g(`
      <label alef-form-label for="werkgever">Werkgever</label>
      <input alef-textbox id="werkgever" name="werkgever" disabled />
    `)},render:()=>({template:_(`<label alef-form-label for="werkgever">Werkgever</label>`,`<input alef-textbox id="werkgever" name="werkgever" value="Voorbeeld B.V." disabled />`)}),play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`Werkgever`});await P(t).toBeDisabled(),await P(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-textbox-disabled-background-color`)),await P(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textbox-disabled-border-color`)),await F.tab(),await P(t).not.toHaveFocus()}},K={name:`Ongeldig`,parameters:{controls:{disable:!0},...g(`
      <label alef-form-label for="mail">E-mailadres</label>
      <input alef-textbox id="mail" name="mail" type="email" autocomplete="email"
        value="naam@" aria-invalid="true" aria-describedby="mail-fout" />
      <p id="mail-fout">Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.</p>
    `)},render:()=>({template:_(`<label alef-form-label for="mail">E-mailadres</label>`,`<input alef-textbox id="mail" name="mail" type="email" autocomplete="email" value="naam@" aria-invalid="true" aria-describedby="mail-fout" />`,{error:`<p id="mail-fout" style="margin: 0">Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.</p>`})}),play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`E-mailadres`});await P(t).toHaveAttribute(`aria-invalid`,`true`),await P(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textbox-invalid-border-color`)),t.removeAttribute(`aria-invalid`),await P(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textbox-border-color`))}},q=new p(``,{nonNullable:!0}),J={name:`Met Angular forms`,decorators:[l({imports:[f]})],parameters:{controls:{disable:!0},...g(`
      <label alef-form-label for="naam">Naam</label>
      <input alef-textbox id="naam" [formControl]="naam" autocomplete="name" />
    `)},render:()=>(q.setValue(``),{props:{naam:q},template:_(`<label alef-form-label for="naam">Naam</label>`,`<input alef-textbox id="naam" [formControl]="naam" autocomplete="name" />`)}),play:async({canvasElement:e})=>{let t=I(e).getByRole(`textbox`,{name:`Naam`});await F.type(t,`Jansen`),await P(q.value).toBe(`Jansen`),q.disable(),await P(t).toBeDisabled(),q.enable(),await P(t).toBeEnabled()}},Y={name:`In de praktijk`,parameters:{controls:{disable:!0},...g(`
      <form>
        <label alef-form-label for="naam">Naam</label>
        <input alef-textbox id="naam" name="naam" autocomplete="name" />

        <label alef-form-label for="mail">E-mailadres</label>
        <input alef-textbox id="mail" name="mail" type="email" autocomplete="email" />

        <label alef-form-label for="postcode">Postcode</label>
        <input alef-textbox id="postcode" name="postcode" autocomplete="postal-code"
          chars="10" inputmode="text" />

        <label alef-form-label for="bsn">Burgerservicenummer</label>
        <input alef-textbox id="bsn" name="bsn" inputmode="numeric" chars="10" />
      </form>
    `)},render:()=>({template:`<form style="margin: 0">${h(_(`<label alef-form-label for="naam">Naam</label>`,`<input alef-textbox id="naam" name="naam" autocomplete="name" />`),_(`<label alef-form-label for="mail">E-mailadres</label>`,`<input alef-textbox id="mail" name="mail" type="email" autocomplete="email" />`),_(`<label alef-form-label for="postcode">Postcode</label>`,`<input alef-textbox id="postcode" name="postcode" autocomplete="postal-code" chars="10" inputmode="text" />`),_(`<label alef-form-label for="bsn">Burgerservicenummer</label>`,`<input alef-textbox id="bsn" name="bsn" inputmode="numeric" chars="10" />`))}</form>`}),play:async({canvasElement:e})=>{let t=I(e);await P(t.getByRole(`textbox`,{name:`E-mailadres`})).toHaveAttribute(`autocomplete`,`email`),await P(t.getByRole(`textbox`,{name:`Postcode`})).toHaveAttribute(`autocomplete`,`postal-code`),await P(t.getByRole(`textbox`,{name:`Burgerservicenummer`})).toHaveAttribute(`inputmode`,`numeric`)}},X={name:`Smal`,parameters:{controls:{disable:!0},...g(`
      <label alef-form-label for="telefoon">Telefoonnummer</label>
      <input alef-textbox id="telefoon" name="telefoon" autocomplete="tel" chars="20" />
    `)},render:()=>({template:`
      <div style="inline-size: 200px; border: 1px dashed currentColor">${_(`<label alef-form-label for="telefoon">Telefoonnummer</label>`,`<input alef-textbox id="telefoon" name="telefoon" autocomplete="tel" chars="20" />`)}</div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`),n=I(e).getByRole(`textbox`,{name:`Telefoonnummer`});await P(n.getBoundingClientRect().width).toBeLessThanOrEqual(t.clientWidth),await P(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},Z={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>y(x(j,{caption:`Tokens die de CSS van het tekstveld gebruikt`,tokenPrefix:L,referencedSummary:`Basis-tokens die het tekstveld gebruikt`})),play:async({canvasElement:e})=>{let t=b(j);await P(rootOf(e)).toBeTruthy(),await P(t.length).toBeGreaterThan(0);for(let n of t)await P(tokenValue(e,n.name),n.name).not.toBe(``)}},Q=[`Standard`,`BorderContrast`,`Focus`,`Chars`,`Placeholder`,`ReadOnly`,`Disabled`,`Invalid`,`WithAngularForms`,`Practice`,`Narrow`,`Tokens`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Naam' });

    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-background-color'),
    );
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Contrast van de rand',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="naam">Naam</label>
      <input alef-textbox id="naam" name="naam" autocomplete="name" />
    \`),
  },
  play: async ({ canvasElement }) => {
    // WCAG 1.4.11: de rand van een veld haalt 3:1 tegen de achtergrond erachter, in licht en in donker.
    for (const scheme of ['light', 'dark']) {
      const wrapper = canvasElement.ownerDocument.createElement('div');

      wrapper.style.colorScheme = scheme;
      wrapper.style.backgroundColor = 'var(--basis-color-default-bg-document)';
      wrapper.innerHTML = '<input class="alef-textbox" aria-label="Meting" />';
      rootOf(canvasElement).append(wrapper);

      const border = cssColorToRgb(
        getComputedStyle(wrapper.firstElementChild as HTMLElement).borderTopColor,
      )!;
      const background = cssColorToRgb(getComputedStyle(wrapper).backgroundColor)!;
      const ratio = contrastRatio(border, background);

      wrapper.remove();

      await expect(parseCssColor(\`rgb(\${border.join(' ')})\`), scheme).not.toBeNull();
      await expect(ratio, \`rand tegen achtergrond (\${scheme})\`).toBeGreaterThanOrEqual(3);
    }
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Focus',
  parameters: {
    controls: { disable: true },
  },
  play: async ({ canvasElement }) => {
    const field = fieldOf(canvasElement);

    await userEvent.tab();

    await expect(field).toHaveFocus();
    await expect(getComputedStyle(field).outlineStyle).not.toBe('none');
    await expect(Number.parseFloat(getComputedStyle(field).outlineWidth)).toBeGreaterThan(0);
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-focus-border-color'),
    );
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Breedte in tekens',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="huisnummer">Huisnummer</label>
      <input alef-textbox id="huisnummer" name="huisnummer" chars="5" />

      <label alef-form-label for="postcode">Postcode</label>
      <input alef-textbox id="postcode" name="postcode" autocomplete="postal-code" chars="10" />
    \`),
  },
  render: () => ({
    template: demoFields(
      charsStory(2, 'Voorletters', 'voorletters', 'off'),
      charsStory(3, 'Toevoeging', 'toevoeging', 'off'),
      charsStory(4, 'Huisnummer', 'huisnummer', 'off'),
      charsStory(5, 'Postcode (4 cijfers en 2 letters)', 'postcode', 'postal-code'),
      charsStory(10, 'Geboortedatum', 'geboortedatum', 'bday'),
      charsStory(20, 'Telefoonnummer', 'telefoon', 'tel'),
    ),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const width = (name: string): number =>
      canvas.getByRole('textbox', { name }).getBoundingClientRect().width;

    await expect(width('Voorletters')).toBeLessThan(width('Toevoeging'));
    await expect(width('Toevoeging')).toBeLessThan(width('Huisnummer'));
    await expect(width('Huisnummer')).toBeLessThan(width('Postcode (4 cijfers en 2 letters)'));
    await expect(width('Geboortedatum')).toBeLessThan(width('Telefoonnummer'));

    // Vijf tekens meer is vijf tekens breder: de breedte komt uit \`ch\`, niet uit een vaste maat.
    const probe = canvasElement.ownerDocument.createElement('span');
    const sample = canvas.getByRole('textbox', { name: 'Geboortedatum' });

    probe.style.cssText = \`display:inline-block;inline-size:5ch;font:\${getComputedStyle(sample).font}\`;
    rootOf(canvasElement).append(probe);

    const fiveChars = probe.getBoundingClientRect().width;

    probe.remove();

    await expect(
      Math.abs(width('Geboortedatum') - width('Postcode (4 cijfers en 2 letters)') - fiveChars),
    ).toBeLessThan(1);
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Placeholder',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="mail">E-mailadres</label>
      <input alef-textbox id="mail" name="mail" type="email" autocomplete="email" placeholder="naam@voorbeeld.nl" />
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="mail">E-mailadres</label>',
      '<input alef-textbox id="mail" name="mail" type="email" autocomplete="email" placeholder="naam@voorbeeld.nl" />',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'E-mailadres' });

    await expect(field).toHaveAttribute('placeholder', 'naam@voorbeeld.nl');
    await expect(getComputedStyle(field, '::placeholder').color).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-placeholder-color'),
    );
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Alleen-lezen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="bsn">Uw aangiftenummer</label>
      <input alef-textbox id="bsn" name="aangiftenummer" value="2026-0481-7732" readonly />
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="aangiftenummer">Uw aangiftenummer</label>',
      '<input alef-textbox id="aangiftenummer" name="aangiftenummer" value="2026-0481-7732" readonly />',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Uw aangiftenummer' });

    await expect(field).toHaveAttribute('readonly');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-read-only-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-read-only-background-color'),
    );

    // Alleen-lezen is wel met Tab te bereiken, zodat de waarde te kopiëren is.
    await userEvent.tab();
    await expect(field).toHaveFocus();
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="werkgever">Werkgever</label>
      <input alef-textbox id="werkgever" name="werkgever" disabled />
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="werkgever">Werkgever</label>',
      '<input alef-textbox id="werkgever" name="werkgever" value="Voorbeeld B.V." disabled />',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Werkgever' });

    await expect(field).toBeDisabled();
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-disabled-background-color'),
    );
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-disabled-border-color'),
    );

    await userEvent.tab();
    await expect(field).not.toHaveFocus();
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Ongeldig',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="mail">E-mailadres</label>
      <input alef-textbox id="mail" name="mail" type="email" autocomplete="email"
        value="naam@" aria-invalid="true" aria-describedby="mail-fout" />
      <p id="mail-fout">Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.</p>
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="mail">E-mailadres</label>',
      '<input alef-textbox id="mail" name="mail" type="email" autocomplete="email" value="naam@" aria-invalid="true" aria-describedby="mail-fout" />',
      {
        error:
          '<p id="mail-fout" style="margin: 0">Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.</p>',
      },
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'E-mailadres' });

    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-invalid-border-color'),
    );

    // Zonder aria-invalid is het weer de gewone rand.
    field.removeAttribute('aria-invalid');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-border-color'),
    );
  },
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="naam">Naam</label>
      <input alef-textbox id="naam" [formControl]="naam" autocomplete="name" />
    \`),
  },
  render: () => {
    nameControl.setValue('');

    return {
      props: { naam: nameControl },
      template: demoField(
        '<label alef-form-label for="naam">Naam</label>',
        '<input alef-textbox id="naam" [formControl]="naam" autocomplete="name" />',
      ),
    };
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Naam' });

    await userEvent.type(field, 'Jansen');
    await expect(nameControl.value).toBe('Jansen');

    nameControl.disable();
    await expect(field).toBeDisabled();
    nameControl.enable();
    await expect(field).toBeEnabled();
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <form>
        <label alef-form-label for="naam">Naam</label>
        <input alef-textbox id="naam" name="naam" autocomplete="name" />

        <label alef-form-label for="mail">E-mailadres</label>
        <input alef-textbox id="mail" name="mail" type="email" autocomplete="email" />

        <label alef-form-label for="postcode">Postcode</label>
        <input alef-textbox id="postcode" name="postcode" autocomplete="postal-code"
          chars="10" inputmode="text" />

        <label alef-form-label for="bsn">Burgerservicenummer</label>
        <input alef-textbox id="bsn" name="bsn" inputmode="numeric" chars="10" />
      </form>
    \`),
  },
  render: () => ({
    template: \`<form style="margin: 0">\${demoFields(
      demoField(
        '<label alef-form-label for="naam">Naam</label>',
        '<input alef-textbox id="naam" name="naam" autocomplete="name" />',
      ),
      demoField(
        '<label alef-form-label for="mail">E-mailadres</label>',
        '<input alef-textbox id="mail" name="mail" type="email" autocomplete="email" />',
      ),
      demoField(
        '<label alef-form-label for="postcode">Postcode</label>',
        '<input alef-textbox id="postcode" name="postcode" autocomplete="postal-code" chars="10" inputmode="text" />',
      ),
      demoField(
        '<label alef-form-label for="bsn">Burgerservicenummer</label>',
        '<input alef-textbox id="bsn" name="bsn" inputmode="numeric" chars="10" />',
      ),
    )}</form>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('textbox', { name: 'E-mailadres' })).toHaveAttribute(
      'autocomplete',
      'email',
    );
    await expect(canvas.getByRole('textbox', { name: 'Postcode' })).toHaveAttribute(
      'autocomplete',
      'postal-code',
    );
    await expect(canvas.getByRole('textbox', { name: 'Burgerservicenummer' })).toHaveAttribute(
      'inputmode',
      'numeric',
    );
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="telefoon">Telefoonnummer</label>
      <input alef-textbox id="telefoon" name="telefoon" autocomplete="tel" chars="20" />
    \`),
  },
  render: () => ({
    template: \`
      <div style="inline-size: 200px; border: 1px dashed currentColor">\${demoField(
        '<label alef-form-label for="telefoon">Telefoonnummer</label>',
        '<input alef-textbox id="telefoon" name="telefoon" autocomplete="tel" chars="20" />',
      )}</div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;
    const field = within(canvasElement).getByRole('textbox', { name: 'Telefoonnummer' });

    await expect(field.getBoundingClientRect().width).toBeLessThanOrEqual(box.clientWidth);
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(textboxCss, {
        caption: 'Tokens die de CSS van het tekstveld gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het tekstveld gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(textboxCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Z.parameters?.docs?.source}}}})))()}export{X as a,W as c,J as d,init_textbox_stories as f,K as i,z as l,G as n,U as o,N as p,V as r,Y as s,H as t,Z as u};