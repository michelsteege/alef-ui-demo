import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import{a as u,r as d,t as f}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{f as p,i as m,p as h,r as g}from"./demo-ZXca7VzM.js";import{_,g as v,i as y,r as b,s as x}from"./token-table-Da4cu57c.js";import{n as S,t as C}from"./stack-DZzzM-NK.js";import{n as w,t as T}from"./components-D4I6Wdly.js";import{n as E,t as D}from"./form-label-BshPkDXZ.js";import{n as O,t as k}from"./textarea-DtO5uKTn.js";import{n as A,t as j}from"./textbox-B7CdPVMS.js";import{n as M,t as N}from"./textarea-D3505MA1.js";var P=t({BorderContrast:()=>V,Disabled:()=>K,Focus:()=>H,Invalid:()=>q,Narrow:()=>Z,Placeholder:()=>W,Practice:()=>X,ReadOnly:()=>G,Rows:()=>U,Standard:()=>B,Tokens:()=>Q,WithAngularForms:()=>Y,__namedExportsOrder:()=>$,default:()=>z}),F,I,L,R,rootOf,tokenValue,resolveColor,fieldOf,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_textarea_stories(){return(init_textarea_stories=e((()=>{s(),l(),u(),i(),a(),p(),_(),x(),E(),S(),A(),O(),N(),w(),o(),{expect:F,userEvent:I,within:L}=__STORYBOOK_MODULE_TEST__,R=T.components.find(({name:e})=>e===`textarea`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolveColor=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.color=`var(${t})`;let r=getComputedStyle(n).color;return n.remove(),r},fieldOf=e=>e.querySelector(`textarea[alef-textarea]`),z={title:`Atoms/Textarea`,component:k,decorators:[c({imports:[k,j,D,C]})],parameters:{...h(`
      <label alef-form-label for="toelichting">Toelichting</label>
      <textarea alef-textarea id="toelichting" name="toelichting" rows="5"></textarea>
    `)},render:()=>({template:g(`<label alef-form-label for="toelichting">Toelichting</label>`,`<textarea alef-textarea id="toelichting" name="toelichting" rows="5"></textarea>`)})},B={name:`Standaard`,play:async({canvasElement:e})=>{let t=L(e).getByRole(`textbox`,{name:`Toelichting`});await F(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textarea-border-color`)),await F(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-textarea-background-color`)),await F(getComputedStyle(t).resize).toBe(`vertical`)}},V={name:`Contrast van de rand`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="toelichting">Toelichting</label>
      <textarea alef-textarea id="toelichting" name="toelichting" rows="5"></textarea>
    `)},play:async({canvasElement:e})=>{for(let t of[`light`,`dark`]){let i=e.ownerDocument.createElement(`div`);i.style.colorScheme=t,i.style.backgroundColor=`var(--basis-color-default-bg-document)`,i.innerHTML=`<textarea class="alef-textarea" aria-label="Meting"></textarea>`,rootOf(e).append(i);let a=r(getComputedStyle(i.firstElementChild).borderTopColor),o=r(getComputedStyle(i).backgroundColor),s=n(a,o);i.remove(),await F(s,`rand tegen achtergrond (${t})`).toBeGreaterThanOrEqual(3)}}},H={name:`Focus`,parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=fieldOf(e);await I.tab(),await F(t).toHaveFocus(),await F(getComputedStyle(t).outlineStyle).not.toBe(`none`),await F(Number.parseFloat(getComputedStyle(t).outlineWidth)).toBeGreaterThan(0),await F(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textarea-focus-border-color`))}},U={name:`Aantal regels`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="kort">Korte toelichting</label>
      <textarea alef-textarea id="kort" name="kort" rows="3"></textarea>

      <label alef-form-label for="lang">Lange toelichting</label>
      <textarea alef-textarea id="lang" name="lang" rows="10"></textarea>
    `)},render:()=>({template:m(g(`<label alef-form-label for="kort">Korte toelichting</label>`,`<textarea alef-textarea id="kort" name="kort" rows="3"></textarea>`),g(`<label alef-form-label for="lang">Lange toelichting</label>`,`<textarea alef-textarea id="lang" name="lang" rows="10"></textarea>`))}),play:async({canvasElement:e})=>{let t=L(e),height=e=>t.getByRole(`textbox`,{name:e}).getBoundingClientRect().height;await F(height(`Korte toelichting`)).toBeLessThan(height(`Lange toelichting`))}},W={name:`Placeholder`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="vraag">Uw vraag</label>
      <textarea alef-textarea id="vraag" name="vraag" rows="4" placeholder="Bijvoorbeeld: ik heb een brief gekregen over mijn aanslag."></textarea>
    `)},render:()=>({template:g(`<label alef-form-label for="vraag">Uw vraag</label>`,`<textarea alef-textarea id="vraag" name="vraag" rows="4" placeholder="Bijvoorbeeld: ik heb een brief gekregen over mijn aanslag."></textarea>`)}),play:async({canvasElement:e})=>{let t=L(e).getByRole(`textbox`,{name:`Uw vraag`});await F(t).toHaveAttribute(`placeholder`),await F(getComputedStyle(t,`::placeholder`).color).toBe(resolveColor(e,`--utrecht-textarea-placeholder-color`))}},G={name:`Alleen-lezen`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="besluit">Besluit</label>
      <textarea alef-textarea id="besluit" name="besluit" rows="3" readonly>Uw bezwaar is ontvangen.</textarea>
    `)},render:()=>({template:g(`<label alef-form-label for="besluit">Besluit</label>`,`<textarea alef-textarea id="besluit" name="besluit" rows="3" readonly>Uw bezwaar is ontvangen.</textarea>`)}),play:async({canvasElement:e})=>{let t=L(e).getByRole(`textbox`,{name:`Besluit`});await F(t).toHaveAttribute(`readonly`),await F(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textarea-read-only-border-color`)),await F(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-textarea-read-only-background-color`)),await I.tab(),await F(t).toHaveFocus()}},K={name:`Uitgeschakeld`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="opmerking">Opmerking</label>
      <textarea alef-textarea id="opmerking" name="opmerking" rows="3" disabled></textarea>
    `)},render:()=>({template:g(`<label alef-form-label for="opmerking">Opmerking</label>`,`<textarea alef-textarea id="opmerking" name="opmerking" rows="3" disabled>Niet meer te wijzigen.</textarea>`)}),play:async({canvasElement:e})=>{let t=L(e).getByRole(`textbox`,{name:`Opmerking`});await F(t).toBeDisabled(),await F(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-textarea-disabled-background-color`)),await F(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textarea-disabled-border-color`)),await I.tab(),await F(t).not.toHaveFocus()}},q={name:`Ongeldig`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="reden">Reden</label>
      <textarea alef-textarea id="reden" name="reden" rows="4"
        aria-invalid="true" aria-describedby="reden-fout"></textarea>
      <p id="reden-fout">Vul een reden in.</p>
    `)},render:()=>({template:g(`<label alef-form-label for="reden">Reden</label>`,`<textarea alef-textarea id="reden" name="reden" rows="4" aria-invalid="true" aria-describedby="reden-fout"></textarea>`,{error:`<p id="reden-fout" style="margin: 0">Vul een reden in.</p>`})}),play:async({canvasElement:e})=>{let t=L(e).getByRole(`textbox`,{name:`Reden`});await F(t).toHaveAttribute(`aria-invalid`,`true`),await F(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textarea-invalid-border-color`)),t.removeAttribute(`aria-invalid`),await F(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textarea-border-color`))}},J=new f(``,{nonNullable:!0}),Y={name:`Met Angular forms`,decorators:[c({imports:[d]})],parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="toelichting">Toelichting</label>
      <textarea alef-textarea id="toelichting" [formControl]="toelichting" rows="5"></textarea>
    `)},render:()=>(J.setValue(``),{props:{toelichting:J},template:g(`<label alef-form-label for="toelichting">Toelichting</label>`,`<textarea alef-textarea id="toelichting" [formControl]="toelichting" rows="5"></textarea>`)}),play:async({canvasElement:e})=>{let t=L(e).getByRole(`textbox`,{name:`Toelichting`});await I.type(t,`Eerste regel`),await F(J.value).toBe(`Eerste regel`),J.disable(),await F(t).toBeDisabled(),J.enable(),await F(t).toBeEnabled()}},X={name:`In de praktijk`,parameters:{controls:{disable:!0},...h(`
      <form>
        <label alef-form-label for="onderwerp">Onderwerp</label>
        <input alef-textbox id="onderwerp" name="onderwerp" />

        <label alef-form-label for="bericht">Uw bericht</label>
        <textarea alef-textarea id="bericht" name="bericht" rows="6"></textarea>
      </form>
    `)},render:()=>({template:`<form style="margin: 0">${m(g(`<label alef-form-label for="onderwerp">Onderwerp</label>`,`<input alef-textbox id="onderwerp" name="onderwerp" />`),g(`<label alef-form-label for="bericht">Uw bericht</label>`,`<textarea alef-textarea id="bericht" name="bericht" rows="6"></textarea>`))}</form>`}),play:async({canvasElement:e})=>{let t=L(e);await F(t.getByRole(`textbox`,{name:`Uw bericht`})).toHaveAttribute(`rows`,`6`)}},Z={name:`Smal`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="toelichting">Toelichting</label>
      <textarea alef-textarea id="toelichting" name="toelichting" rows="5"></textarea>
    `)},render:()=>({template:`
      <div style="inline-size: 200px; border: 1px dashed currentColor">${g(`<label alef-form-label for="toelichting">Toelichting</label>`,`<textarea alef-textarea id="toelichting" name="toelichting" rows="5"></textarea>`)}</div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`),n=L(e).getByRole(`textbox`,{name:`Toelichting`});await F(n.getBoundingClientRect().width).toBeLessThanOrEqual(t.clientWidth),await F(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>v(b(M,{caption:`Tokens die de CSS van het tekstvlak gebruikt`,tokenPrefix:R,referencedSummary:`Basis-tokens die het tekstvlak gebruikt`})),play:async({canvasElement:e})=>{let t=y(M);await F(rootOf(e)).toBeTruthy(),await F(t.length).toBeGreaterThan(0);for(let n of t)await F(tokenValue(e,n.name),n.name).not.toBe(``)}},$=[`Standard`,`BorderContrast`,`Focus`,`Rows`,`Placeholder`,`ReadOnly`,`Disabled`,`Invalid`,`WithAngularForms`,`Practice`,`Narrow`,`Tokens`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Toelichting' });

    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textarea-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-textarea-background-color'),
    );
    // De bezoeker kan alleen in de hoogte vergroten.
    await expect(getComputedStyle(field).resize).toBe('vertical');
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Contrast van de rand',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="toelichting">Toelichting</label>
      <textarea alef-textarea id="toelichting" name="toelichting" rows="5"></textarea>
    \`),
  },
  play: async ({ canvasElement }) => {
    // WCAG 1.4.11: de rand van een veld haalt 3:1 tegen de achtergrond erachter, in licht en in donker.
    for (const scheme of ['light', 'dark']) {
      const wrapper = canvasElement.ownerDocument.createElement('div');

      wrapper.style.colorScheme = scheme;
      wrapper.style.backgroundColor = 'var(--basis-color-default-bg-document)';
      wrapper.innerHTML = '<textarea class="alef-textarea" aria-label="Meting"></textarea>';
      rootOf(canvasElement).append(wrapper);

      const border = cssColorToRgb(
        getComputedStyle(wrapper.firstElementChild as HTMLElement).borderTopColor,
      )!;
      const background = cssColorToRgb(getComputedStyle(wrapper).backgroundColor)!;
      const ratio = contrastRatio(border, background);

      wrapper.remove();

      await expect(ratio, \`rand tegen achtergrond (\${scheme})\`).toBeGreaterThanOrEqual(3);
    }
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
      resolveColor(canvasElement, '--utrecht-textarea-focus-border-color'),
    );
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Aantal regels',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="kort">Korte toelichting</label>
      <textarea alef-textarea id="kort" name="kort" rows="3"></textarea>

      <label alef-form-label for="lang">Lange toelichting</label>
      <textarea alef-textarea id="lang" name="lang" rows="10"></textarea>
    \`),
  },
  render: () => ({
    template: demoFields(
      demoField(
        '<label alef-form-label for="kort">Korte toelichting</label>',
        '<textarea alef-textarea id="kort" name="kort" rows="3"></textarea>',
      ),
      demoField(
        '<label alef-form-label for="lang">Lange toelichting</label>',
        '<textarea alef-textarea id="lang" name="lang" rows="10"></textarea>',
      ),
    ),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const height = (name: string): number =>
      canvas.getByRole('textbox', { name }).getBoundingClientRect().height;

    await expect(height('Korte toelichting')).toBeLessThan(height('Lange toelichting'));
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Placeholder',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="vraag">Uw vraag</label>
      <textarea alef-textarea id="vraag" name="vraag" rows="4" placeholder="Bijvoorbeeld: ik heb een brief gekregen over mijn aanslag."></textarea>
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="vraag">Uw vraag</label>',
      '<textarea alef-textarea id="vraag" name="vraag" rows="4" placeholder="Bijvoorbeeld: ik heb een brief gekregen over mijn aanslag."></textarea>',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Uw vraag' });

    await expect(field).toHaveAttribute('placeholder');
    await expect(getComputedStyle(field, '::placeholder').color).toBe(
      resolveColor(canvasElement, '--utrecht-textarea-placeholder-color'),
    );
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Alleen-lezen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="besluit">Besluit</label>
      <textarea alef-textarea id="besluit" name="besluit" rows="3" readonly>Uw bezwaar is ontvangen.</textarea>
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="besluit">Besluit</label>',
      '<textarea alef-textarea id="besluit" name="besluit" rows="3" readonly>Uw bezwaar is ontvangen.</textarea>',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Besluit' });

    await expect(field).toHaveAttribute('readonly');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textarea-read-only-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-textarea-read-only-background-color'),
    );

    // Alleen-lezen is wel met Tab te bereiken, zodat de waarde te kopiëren is.
    await userEvent.tab();
    await expect(field).toHaveFocus();
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="opmerking">Opmerking</label>
      <textarea alef-textarea id="opmerking" name="opmerking" rows="3" disabled></textarea>
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="opmerking">Opmerking</label>',
      '<textarea alef-textarea id="opmerking" name="opmerking" rows="3" disabled>Niet meer te wijzigen.</textarea>',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Opmerking' });

    await expect(field).toBeDisabled();
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-textarea-disabled-background-color'),
    );
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textarea-disabled-border-color'),
    );

    await userEvent.tab();
    await expect(field).not.toHaveFocus();
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Ongeldig',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="reden">Reden</label>
      <textarea alef-textarea id="reden" name="reden" rows="4"
        aria-invalid="true" aria-describedby="reden-fout"></textarea>
      <p id="reden-fout">Vul een reden in.</p>
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="reden">Reden</label>',
      '<textarea alef-textarea id="reden" name="reden" rows="4" aria-invalid="true" aria-describedby="reden-fout"></textarea>',
      { error: '<p id="reden-fout" style="margin: 0">Vul een reden in.</p>' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Reden' });

    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textarea-invalid-border-color'),
    );

    // Zonder aria-invalid is het weer de gewone rand.
    field.removeAttribute('aria-invalid');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textarea-border-color'),
    );
  },
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="toelichting">Toelichting</label>
      <textarea alef-textarea id="toelichting" [formControl]="toelichting" rows="5"></textarea>
    \`),
  },
  render: () => {
    noteControl.setValue('');

    return {
      props: { toelichting: noteControl },
      template: demoField(
        '<label alef-form-label for="toelichting">Toelichting</label>',
        '<textarea alef-textarea id="toelichting" [formControl]="toelichting" rows="5"></textarea>',
      ),
    };
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Toelichting' });

    await userEvent.type(field, 'Eerste regel');
    await expect(noteControl.value).toBe('Eerste regel');

    noteControl.disable();
    await expect(field).toBeDisabled();
    noteControl.enable();
    await expect(field).toBeEnabled();
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <form>
        <label alef-form-label for="onderwerp">Onderwerp</label>
        <input alef-textbox id="onderwerp" name="onderwerp" />

        <label alef-form-label for="bericht">Uw bericht</label>
        <textarea alef-textarea id="bericht" name="bericht" rows="6"></textarea>
      </form>
    \`),
  },
  render: () => ({
    template: \`<form style="margin: 0">\${demoFields(
      demoField(
        '<label alef-form-label for="onderwerp">Onderwerp</label>',
        '<input alef-textbox id="onderwerp" name="onderwerp" />',
      ),
      demoField(
        '<label alef-form-label for="bericht">Uw bericht</label>',
        '<textarea alef-textarea id="bericht" name="bericht" rows="6"></textarea>',
      ),
    )}</form>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('textbox', { name: 'Uw bericht' })).toHaveAttribute('rows', '6');
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="toelichting">Toelichting</label>
      <textarea alef-textarea id="toelichting" name="toelichting" rows="5"></textarea>
    \`),
  },
  render: () => ({
    template: \`
      <div style="inline-size: 200px; border: 1px dashed currentColor">\${demoField(
        '<label alef-form-label for="toelichting">Toelichting</label>',
        '<textarea alef-textarea id="toelichting" name="toelichting" rows="5"></textarea>',
      )}</div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;
    const field = within(canvasElement).getByRole('textbox', { name: 'Toelichting' });

    await expect(field.getBoundingClientRect().width).toBeLessThanOrEqual(box.clientWidth);
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(textareaCss, {
        caption: 'Tokens die de CSS van het tekstvlak gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het tekstvlak gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(textareaCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{W as a,U as c,Y as d,init_textarea_stories as f,Z as i,B as l,H as n,X as o,P as p,q as r,G as s,K as t,Q as u};