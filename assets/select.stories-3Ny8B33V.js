import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import{a as u,r as d,t as f}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{f as p,i as m,p as h,r as g}from"./demo-ZXca7VzM.js";import{_,g as v,i as y,r as b,s as x}from"./token-table-Da4cu57c.js";import{n as S,t as C}from"./stack-DZzzM-NK.js";import{n as w,t as T}from"./components-D4I6Wdly.js";import{n as E,t as D}from"./form-label-BshPkDXZ.js";import{n as O,t as k}from"./select-DBdb6GW7.js";import{n as A,t as j}from"./select-D1fOVnDL.js";var M=t({BorderContrast:()=>B,Disabled:()=>U,Focus:()=>V,Invalid:()=>W,Narrow:()=>J,Practice:()=>q,Standard:()=>z,Tokens:()=>Y,WithAngularForms:()=>K,WithOptgroup:()=>H,__namedExportsOrder:()=>X,default:()=>R}),N,P,F,I,rootOf,tokenValue,resolveColor,fieldOf,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function init_select_stories(){return(init_select_stories=e((()=>{s(),l(),u(),i(),a(),p(),_(),x(),E(),S(),O(),j(),w(),o(),{expect:N,userEvent:P,within:F}=__STORYBOOK_MODULE_TEST__,I=T.components.find(({name:e})=>e===`select`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolveColor=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.color=`var(${t})`;let r=getComputedStyle(n).color;return n.remove(),r},fieldOf=e=>e.querySelector(`select[alef-select]`),L=`<option value="">Kies een land</option><option value="nl">Nederland</option><option value="be">België</option><option value="de">Duitsland</option>`,R={title:`Atoms/Select`,component:k,decorators:[c({imports:[k,D,C]})],parameters:{...h(`
      <label alef-form-label for="land">Land</label>
      <select alef-select id="land" name="land" autocomplete="country">
        <option value="">Kies een land</option>
        <option value="nl">Nederland</option>
        <option value="be">België</option>
        <option value="de">Duitsland</option>
      </select>
    `)},render:()=>({template:g(`<label alef-form-label for="land">Land</label>`,`<select alef-select id="land" name="land" autocomplete="country">${L}</select>`)})},z={name:`Standaard`,play:async({canvasElement:e})=>{let t=F(e).getByRole(`combobox`,{name:`Land`});await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-select-border-color`)),await N(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-select-background-color`)),await N(getComputedStyle(t).appearance).toBe(`auto`)}},B={name:`Contrast van de rand`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="land">Land</label>
      <select alef-select id="land" name="land" autocomplete="country">
        <option value="nl">Nederland</option>
      </select>
    `)},play:async({canvasElement:e})=>{for(let t of[`light`,`dark`]){let i=e.ownerDocument.createElement(`div`);i.style.colorScheme=t,i.style.backgroundColor=`var(--basis-color-default-bg-document)`,i.innerHTML=`<select class="alef-select" aria-label="Meting"></select>`,rootOf(e).append(i);let a=r(getComputedStyle(i.firstElementChild).borderTopColor),o=r(getComputedStyle(i).backgroundColor),s=n(a,o);i.remove(),await N(s,`rand tegen achtergrond (${t})`).toBeGreaterThanOrEqual(3)}}},V={name:`Focus`,parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=fieldOf(e);await P.tab(),await N(t).toHaveFocus(),await N(getComputedStyle(t).outlineStyle).not.toBe(`none`),await N(Number.parseFloat(getComputedStyle(t).outlineWidth)).toBeGreaterThan(0),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-select-focus-border-color`))}},H={name:`Met groepen`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="provincie">Provincie</label>
      <select alef-select id="provincie" name="provincie">
        <option value="">Kies een provincie</option>
        <optgroup label="Noord">
          <option value="gr">Groningen</option>
          <option value="fr">Friesland</option>
        </optgroup>
        <optgroup label="West">
          <option value="nh">Noord-Holland</option>
          <option value="zh">Zuid-Holland</option>
        </optgroup>
      </select>
    `)},render:()=>({template:g(`<label alef-form-label for="provincie">Provincie</label>`,`<select alef-select id="provincie" name="provincie"><option value="">Kies een provincie</option><optgroup label="Noord"><option value="gr">Groningen</option><option value="fr">Friesland</option></optgroup><optgroup label="West"><option value="nh">Noord-Holland</option><option value="zh">Zuid-Holland</option></optgroup></select>`)}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`combobox`,{name:`Provincie`});await N(t.querySelectorAll(`optgroup`)).toHaveLength(2),await P.selectOptions(t,`zh`),await N(t.value).toBe(`zh`)}},U={name:`Uitgeschakeld`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="land">Land</label>
      <select alef-select id="land" name="land" disabled>
        <option value="nl">Nederland</option>
      </select>
    `)},render:()=>({template:g(`<label alef-form-label for="land">Land</label>`,`<select alef-select id="land" name="land" disabled><option value="nl">Nederland</option></select>`)}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`combobox`,{name:`Land`});await N(t).toBeDisabled(),await N(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-select-disabled-background-color`)),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-select-disabled-border-color`)),await P.tab(),await N(t).not.toHaveFocus()}},W={name:`Ongeldig`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="land">Land</label>
      <select alef-select id="land" name="land" aria-invalid="true" aria-describedby="land-fout">
        <option value="">Kies een land</option>
        <option value="nl">Nederland</option>
      </select>
      <p id="land-fout">Kies een land.</p>
    `)},render:()=>({template:g(`<label alef-form-label for="land">Land</label>`,`<select alef-select id="land" name="land" aria-invalid="true" aria-describedby="land-fout">${L}</select>`,{error:`<p id="land-fout" style="margin: 0">Kies een land.</p>`})}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`combobox`,{name:`Land`});await N(t).toHaveAttribute(`aria-invalid`,`true`),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-select-invalid-border-color`)),await N(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-select-invalid-background-color`)),t.removeAttribute(`aria-invalid`),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-select-border-color`))}},G=new f(``,{nonNullable:!0}),K={name:`Met Angular forms`,decorators:[c({imports:[d]})],parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="land">Land</label>
      <select alef-select id="land" [formControl]="land">
        <option value="">Kies een land</option>
        <option value="nl">Nederland</option>
        <option value="be">België</option>
      </select>
    `)},render:()=>(G.setValue(``),{props:{land:G},template:g(`<label alef-form-label for="land">Land</label>`,`<select alef-select id="land" [formControl]="land">${L}</select>`)}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`combobox`,{name:`Land`});await P.selectOptions(t,`be`),await N(G.value).toBe(`be`),G.disable(),await N(t).toBeDisabled(),G.enable(),await N(t).toBeEnabled()}},q={name:`In de praktijk`,parameters:{controls:{disable:!0},...h(`
      <form>
        <label alef-form-label for="land">Land</label>
        <select alef-select id="land" name="land" autocomplete="country">
          <option value="">Kies een land</option>
          <option value="nl">Nederland</option>
          <option value="be">België</option>
        </select>

        <label alef-form-label for="reden">Reden van uw bezwaar</label>
        <select alef-select id="reden" name="reden">
          <option value="">Kies een reden</option>
          <option value="hoogte">De hoogte van de aanslag</option>
          <option value="gegevens">Onjuiste gegevens</option>
        </select>
      </form>
    `)},render:()=>({template:`<form style="margin: 0">${m(g(`<label alef-form-label for="land">Land</label>`,`<select alef-select id="land" name="land" autocomplete="country">${L}</select>`),g(`<label alef-form-label for="reden">Reden van uw bezwaar</label>`,`<select alef-select id="reden" name="reden"><option value="">Kies een reden</option><option value="hoogte">De hoogte van de aanslag</option><option value="gegevens">Onjuiste gegevens</option></select>`))}</form>`}),play:async({canvasElement:e})=>{let t=F(e);await N(t.getByRole(`combobox`,{name:`Land`})).toHaveAttribute(`autocomplete`,`country`),await N(t.getAllByRole(`combobox`)).toHaveLength(2)}},J={name:`Smal`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="reden">Reden van uw bezwaar</label>
      <select alef-select id="reden" name="reden">
        <option value="gegevens">Onjuiste gegevens in mijn aangifte of in de aanslag</option>
      </select>
    `)},render:()=>({template:`
      <div style="inline-size: 200px; border: 1px dashed currentColor">${g(`<label alef-form-label for="reden">Reden van uw bezwaar</label>`,`<select alef-select id="reden" name="reden"><option value="gegevens">Onjuiste gegevens in mijn aangifte of in de aanslag</option></select>`)}</div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`),n=F(e).getByRole(`combobox`,{name:`Reden van uw bezwaar`});await N(n.getBoundingClientRect().width).toBeLessThanOrEqual(t.clientWidth),await N(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},Y={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>v(b(A,{caption:`Tokens die de CSS van de keuzelijst gebruikt`,tokenPrefix:I,referencedSummary:`Basis-tokens die de keuzelijst gebruikt`})),play:async({canvasElement:e})=>{let t=y(A);await N(rootOf(e)).toBeTruthy(),await N(t.length).toBeGreaterThan(0);for(let n of t)await N(tokenValue(e,n.name),n.name).not.toBe(``)}},X=[`Standard`,`BorderContrast`,`Focus`,`WithOptgroup`,`Disabled`,`Invalid`,`WithAngularForms`,`Practice`,`Narrow`,`Tokens`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('combobox', { name: 'Land' });

    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-select-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-select-background-color'),
    );
    // De pijl is de native: de browser tekent hem en volgt color-scheme.
    await expect(getComputedStyle(field).appearance).toBe('auto');
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Contrast van de rand',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="land">Land</label>
      <select alef-select id="land" name="land" autocomplete="country">
        <option value="nl">Nederland</option>
      </select>
    \`),
  },
  play: async ({ canvasElement }) => {
    // WCAG 1.4.11: de rand van een veld haalt 3:1 tegen de achtergrond erachter, in licht en in donker.
    for (const scheme of ['light', 'dark']) {
      const wrapper = canvasElement.ownerDocument.createElement('div');

      wrapper.style.colorScheme = scheme;
      wrapper.style.backgroundColor = 'var(--basis-color-default-bg-document)';
      wrapper.innerHTML = '<select class="alef-select" aria-label="Meting"></select>';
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
      resolveColor(canvasElement, '--utrecht-select-focus-border-color'),
    );
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Met groepen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="provincie">Provincie</label>
      <select alef-select id="provincie" name="provincie">
        <option value="">Kies een provincie</option>
        <optgroup label="Noord">
          <option value="gr">Groningen</option>
          <option value="fr">Friesland</option>
        </optgroup>
        <optgroup label="West">
          <option value="nh">Noord-Holland</option>
          <option value="zh">Zuid-Holland</option>
        </optgroup>
      </select>
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="provincie">Provincie</label>',
      '<select alef-select id="provincie" name="provincie"><option value="">Kies een provincie</option><optgroup label="Noord"><option value="gr">Groningen</option><option value="fr">Friesland</option></optgroup><optgroup label="West"><option value="nh">Noord-Holland</option><option value="zh">Zuid-Holland</option></optgroup></select>',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('combobox', { name: 'Provincie' });

    await expect(field.querySelectorAll('optgroup')).toHaveLength(2);
    await userEvent.selectOptions(field, 'zh');
    await expect((field as HTMLSelectElement).value).toBe('zh');
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="land">Land</label>
      <select alef-select id="land" name="land" disabled>
        <option value="nl">Nederland</option>
      </select>
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="land">Land</label>',
      '<select alef-select id="land" name="land" disabled><option value="nl">Nederland</option></select>',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('combobox', { name: 'Land' });

    await expect(field).toBeDisabled();
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-select-disabled-background-color'),
    );
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-select-disabled-border-color'),
    );

    await userEvent.tab();
    await expect(field).not.toHaveFocus();
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Ongeldig',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="land">Land</label>
      <select alef-select id="land" name="land" aria-invalid="true" aria-describedby="land-fout">
        <option value="">Kies een land</option>
        <option value="nl">Nederland</option>
      </select>
      <p id="land-fout">Kies een land.</p>
    \`),
  },
  render: () => ({
    template: demoField(
      '<label alef-form-label for="land">Land</label>',
      \`<select alef-select id="land" name="land" aria-invalid="true" aria-describedby="land-fout">\${options}</select>\`,
      { error: '<p id="land-fout" style="margin: 0">Kies een land.</p>' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('combobox', { name: 'Land' });

    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-select-invalid-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-select-invalid-background-color'),
    );

    // Zonder aria-invalid is het weer de gewone rand.
    field.removeAttribute('aria-invalid');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-select-border-color'),
    );
  },
}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="land">Land</label>
      <select alef-select id="land" [formControl]="land">
        <option value="">Kies een land</option>
        <option value="nl">Nederland</option>
        <option value="be">België</option>
      </select>
    \`),
  },
  render: () => {
    countryControl.setValue('');

    return {
      props: { land: countryControl },
      template: demoField(
        '<label alef-form-label for="land">Land</label>',
        \`<select alef-select id="land" [formControl]="land">\${options}</select>\`,
      ),
    };
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('combobox', { name: 'Land' });

    await userEvent.selectOptions(field, 'be');
    await expect(countryControl.value).toBe('be');

    countryControl.disable();
    await expect(field).toBeDisabled();
    countryControl.enable();
    await expect(field).toBeEnabled();
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <form>
        <label alef-form-label for="land">Land</label>
        <select alef-select id="land" name="land" autocomplete="country">
          <option value="">Kies een land</option>
          <option value="nl">Nederland</option>
          <option value="be">België</option>
        </select>

        <label alef-form-label for="reden">Reden van uw bezwaar</label>
        <select alef-select id="reden" name="reden">
          <option value="">Kies een reden</option>
          <option value="hoogte">De hoogte van de aanslag</option>
          <option value="gegevens">Onjuiste gegevens</option>
        </select>
      </form>
    \`),
  },
  render: () => ({
    template: \`<form style="margin: 0">\${demoFields(
      demoField(
        '<label alef-form-label for="land">Land</label>',
        \`<select alef-select id="land" name="land" autocomplete="country">\${options}</select>\`,
      ),
      demoField(
        '<label alef-form-label for="reden">Reden van uw bezwaar</label>',
        '<select alef-select id="reden" name="reden"><option value="">Kies een reden</option><option value="hoogte">De hoogte van de aanslag</option><option value="gegevens">Onjuiste gegevens</option></select>',
      ),
    )}</form>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('combobox', { name: 'Land' })).toHaveAttribute(
      'autocomplete',
      'country',
    );
    await expect(canvas.getAllByRole('combobox')).toHaveLength(2);
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="reden">Reden van uw bezwaar</label>
      <select alef-select id="reden" name="reden">
        <option value="gegevens">Onjuiste gegevens in mijn aangifte of in de aanslag</option>
      </select>
    \`),
  },
  render: () => ({
    template: \`
      <div style="inline-size: 200px; border: 1px dashed currentColor">\${demoField(
        '<label alef-form-label for="reden">Reden van uw bezwaar</label>',
        '<select alef-select id="reden" name="reden"><option value="gegevens">Onjuiste gegevens in mijn aangifte of in de aanslag</option></select>',
      )}</div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;
    const field = within(canvasElement).getByRole('combobox', { name: 'Reden van uw bezwaar' });

    await expect(field.getBoundingClientRect().width).toBeLessThanOrEqual(box.clientWidth);
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(selectCss, {
        caption: 'Tokens die de CSS van de keuzelijst gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de keuzelijst gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(selectCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Y.parameters?.docs?.source}}}})))()}export{q as a,K as c,M as d,J as i,H as l,V as n,z as o,W as r,Y as s,U as t,init_select_stories as u};