import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import{a as u,r as d,t as f}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{f as p,i as m,p as h,r as g}from"./demo-ZXca7VzM.js";import{_,g as v,i as y,r as b,s as x}from"./token-table-Da4cu57c.js";import{n as S,t as C}from"./stack-DZzzM-NK.js";import{n as w,t as T}from"./components-D4I6Wdly.js";import{n as E,t as D}from"./form-label-BshPkDXZ.js";import{n as O,t as k}from"./radio-button-DRgYDtm2.js";import{n as A,t as j}from"./radio-button-D2VJzIVa.js";var M=t({BorderContrast:()=>z,Checked:()=>B,Disabled:()=>H,Focus:()=>V,Invalid:()=>U,Narrow:()=>q,Practice:()=>K,Standard:()=>R,Tokens:()=>J,WithAngularForms:()=>G,__namedExportsOrder:()=>Y,default:()=>L}),N,P,F,I,rootOf,tokenValue,resolveColor,choice,L,R,z,B,V,H,U,W,G,K,q,J,Y;function init_radio_button_stories(){return(init_radio_button_stories=e((()=>{s(),l(),u(),i(),a(),p(),_(),x(),E(),S(),O(),j(),w(),o(),{expect:N,userEvent:P,within:F}=__STORYBOOK_MODULE_TEST__,I=T.components.find(({name:e})=>e===`radio-button`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolveColor=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.color=`var(${t})`;let r=getComputedStyle(n).color;return n.remove(),r},choice=(e,t,n=``,r=`contact`)=>`<div style="display: flex; align-items: center"><input type="radio" alef-radio-button id="${e}" name="${r}" value="${e}" ${n} /><label alef-form-label type="radio" for="${e}">${t}</label></div>`,L={title:`Atoms/Radio button`,component:k,decorators:[c({imports:[k,D,C]})],parameters:{...h(`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" />
      <label alef-form-label type="radio" for="post">Per post</label>
    `)},render:()=>({template:choice(`post`,`Per post`)})},R={name:`Standaard`,play:async({canvasElement:e})=>{let t=F(e).getByRole(`radio`,{name:`Per post`});await N(t).not.toBeChecked(),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-radio-button-border-color`)),await N(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-radio-button-background-color`)),await N(getComputedStyle(t).appearance).toBe(`none`);let n=t.getBoundingClientRect();await N(n.width).toBeGreaterThanOrEqual(24),await N(n.height).toBeGreaterThanOrEqual(24)}},z={name:`Contrast van de rand`,parameters:{controls:{disable:!0},...h(`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" aria-label="Meting" />
    `)},play:async({canvasElement:e})=>{for(let t of[`light`,`dark`]){let i=e.ownerDocument.createElement(`div`);i.style.colorScheme=t,i.style.backgroundColor=`var(--basis-color-default-bg-document)`,i.innerHTML=`<input type="radio" class="alef-radio-button" name="meting" aria-label="Meting" /><input type="radio" class="alef-radio-button" name="meting" aria-label="Meting gekozen" checked />`,rootOf(e).append(i);let[a,o]=Array.from(i.querySelectorAll(`input`)),s=r(getComputedStyle(i).backgroundColor),c=r(getComputedStyle(a).borderTopColor),l=r(getComputedStyle(o).color),u=r(getComputedStyle(o).backgroundColor),d={border:n(c,s),dot:n(l,u)};i.remove(),await N(d.border,`rand tegen achtergrond (${t})`).toBeGreaterThanOrEqual(3),await N(d.dot,`stip tegen rondje (${t})`).toBeGreaterThanOrEqual(3)}}},B={name:`Gekozen`,parameters:{controls:{disable:!0},...h(`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" checked />
      <label alef-form-label type="radio" for="post">Per post</label>
    `)},render:()=>({template:choice(`post`,`Per post`,`checked`)}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`radio`);await N(t).toBeChecked(),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-radio-button-checked-border-color`)),await N(getComputedStyle(t).color).toBe(resolveColor(e,`--utrecht-radio-button-checked-color`));let n=getComputedStyle(t,`::before`);await N(n.content).not.toBe(`none`),await N(Number.parseFloat(n.width)).toBeGreaterThan(0),await N(n.backgroundColor).toBe(getComputedStyle(t).color)}},V={name:`Focus`,parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=F(e).getByRole(`radio`);await P.tab(),await N(t).toHaveFocus(),await N(getComputedStyle(t).outlineStyle).not.toBe(`none`),await N(Number.parseFloat(getComputedStyle(t).outlineWidth)).toBeGreaterThan(0),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-radio-button-focus-border-color`))}},H={name:`Uitgeschakeld`,parameters:{controls:{disable:!0},...h(`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" disabled />
      <label alef-form-label type="radio" for="post">Per post</label>
    `)},render:()=>({template:m(choice(`uit`,`Uitgeschakeld`,`disabled`,`a`),choice(`uit-gekozen`,`Uitgeschakeld en gekozen`,`disabled checked`,`b`))}),play:async({canvasElement:e})=>{let t=F(e),n=t.getByRole(`radio`,{name:`Uitgeschakeld`}),r=t.getByRole(`radio`,{name:`Uitgeschakeld en gekozen`});await N(n).toBeDisabled(),await N(getComputedStyle(n).backgroundColor).toBe(resolveColor(e,`--utrecht-radio-button-disabled-background-color`)),await N(getComputedStyle(n).borderTopColor).toBe(resolveColor(e,`--utrecht-radio-button-disabled-border-color`)),await N(getComputedStyle(r).color).toBe(resolveColor(e,`--utrecht-radio-button-disabled-color`)),await P.tab(),await N(n).not.toHaveFocus(),await N(r).not.toHaveFocus(),await P.click(n),await N(n).not.toBeChecked()}},U={name:`Ongeldig`,parameters:{controls:{disable:!0},...h(`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" aria-invalid="true" aria-describedby="contact-fout" />
      <label alef-form-label type="radio" for="post">Per post</label>
      <p id="contact-fout">Kies hoe u contact wilt.</p>
    `)},render:()=>({template:g(choice(`post`,`Per post`,`aria-invalid="true" aria-describedby="contact-fout"`),``,{error:`<p id="contact-fout" style="margin: 0">Kies hoe u contact wilt.</p>`})}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`radio`);await N(t).toHaveAttribute(`aria-invalid`,`true`),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-radio-button-invalid-border-color`)),await N(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-radio-button-invalid-background-color`)),t.removeAttribute(`aria-invalid`),await N(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-radio-button-border-color`))}},W=new f(``,{nonNullable:!0}),G={name:`Met Angular forms`,decorators:[c({imports:[d]})],parameters:{controls:{disable:!0},...h(`
      <input type="radio" alef-radio-button id="post" value="post" [formControl]="contact" />
      <label alef-form-label type="radio" for="post">Per post</label>

      <input type="radio" alef-radio-button id="mail" value="mail" [formControl]="contact" />
      <label alef-form-label type="radio" for="mail">Per e-mail</label>
    `)},render:()=>(W.setValue(``),W.enable(),{props:{contact:W},template:`<alef-stack gap="sm">
        <div style="display: flex; align-items: center"><input type="radio" alef-radio-button id="post" value="post" [formControl]="contact" /><label alef-form-label type="radio" for="post">Per post</label></div>
        <div style="display: flex; align-items: center"><input type="radio" alef-radio-button id="mail" value="mail" [formControl]="contact" /><label alef-form-label type="radio" for="mail">Per e-mail</label></div>
      </alef-stack>`}),play:async({canvasElement:e})=>{let t=F(e),n=t.getByRole(`radio`,{name:`Per e-mail`});await P.click(n),await N(W.value).toBe(`mail`),W.setValue(`post`),await N(t.getByRole(`radio`,{name:`Per post`})).toBeChecked(),await N(n).not.toBeChecked(),W.disable(),await N(n).toBeDisabled(),W.enable(),await N(n).toBeEnabled()}},K={name:`In de praktijk`,parameters:{controls:{disable:!0},...h(`
      <fieldset>
        <legend>Hoe wilt u contact?</legend>
        <input type="radio" alef-radio-button id="post" name="contact" value="post" />
        <label alef-form-label type="radio" for="post">Per post</label>

        <input type="radio" alef-radio-button id="mail" name="contact" value="mail" />
        <label alef-form-label type="radio" for="mail">Per e-mail</label>

        <input type="radio" alef-radio-button id="telefoon" name="contact" value="telefoon" />
        <label alef-form-label type="radio" for="telefoon">Per telefoon</label>
      </fieldset>
    `)},render:()=>({template:`
      <fieldset style="border: 0; margin: 0; padding: 0">
        <legend style="padding: 0; margin-block-end: var(--basis-space-block-md)">Hoe wilt u contact?</legend>
        <alef-stack gap="sm">
          ${choice(`post`,`Per post`)}
          ${choice(`mail`,`Per e-mail`)}
          ${choice(`telefoon`,`Per telefoon`)}
        </alef-stack>
      </fieldset>
    `}),play:async({canvasElement:e})=>{let t=F(e).getByRole(`group`,{name:`Hoe wilt u contact?`}),[n,r,i]=F(t).getAllByRole(`radio`);await P.tab(),await N(n).toHaveFocus(),await P.keyboard(`{ArrowDown}`),await N(r).toHaveFocus(),await N(r).toBeChecked(),await P.keyboard(`{ArrowDown}`),await N(i).toBeChecked(),await P.keyboard(`{ArrowUp}`),await N(r).toBeChecked(),await N(i).not.toBeChecked(),await P.click(n),await N(n).toBeChecked(),await N(r).not.toBeChecked()}},q={name:`Smal`,parameters:{controls:{disable:!0},...h(`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" />
      <label alef-form-label type="radio" for="post">Per post naar het adres waar ik op dit moment woon</label>
    `)},render:()=>({template:`
      <div style="inline-size: 200px; border: 1px dashed currentColor">${choice(`post`,`Per post naar het adres waar ik op dit moment woon`)}</div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`),n=F(e).getByRole(`radio`);await N(n.getBoundingClientRect().width).toBeGreaterThanOrEqual(24),await N(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},J={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>v(b(A,{caption:`Tokens die de CSS van de radio button gebruikt`,tokenPrefix:I,referencedSummary:`Basis-tokens die de radio button gebruikt`})),play:async({canvasElement:e})=>{let t=y(A);await N(rootOf(e)).toBeTruthy(),await N(t.length).toBeGreaterThan(0);for(let n of t)await N(tokenValue(e,n.name),n.name).not.toBe(``)}},Y=[`Standard`,`BorderContrast`,`Checked`,`Focus`,`Disabled`,`Invalid`,`WithAngularForms`,`Practice`,`Narrow`,`Tokens`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('radio', { name: 'Per post' });

    await expect(field).not.toBeChecked();
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-background-color'),
    );
    // De browser tekent het rondje niet: de tokens doen dat.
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
      <input type="radio" alef-radio-button id="post" name="contact" value="post" aria-label="Meting" />
    \`),
  },
  play: async ({ canvasElement }) => {
    // WCAG 1.4.11: de rand van het rondje haalt 3:1 tegen de achtergrond erachter, in licht en in donker.
    // De stip heeft 3:1 tegen de achtergrond van het rondje.
    for (const scheme of ['light', 'dark']) {
      const wrapper = canvasElement.ownerDocument.createElement('div');

      wrapper.style.colorScheme = scheme;
      wrapper.style.backgroundColor = 'var(--basis-color-default-bg-document)';
      wrapper.innerHTML =
        '<input type="radio" class="alef-radio-button" name="meting" aria-label="Meting" /><input type="radio" class="alef-radio-button" name="meting" aria-label="Meting gekozen" checked />';
      rootOf(canvasElement).append(wrapper);

      const [unchecked, checked] = Array.from(wrapper.querySelectorAll('input'));
      const background = cssColorToRgb(getComputedStyle(wrapper).backgroundColor)!;
      const border = cssColorToRgb(getComputedStyle(unchecked).borderTopColor)!;
      const dot = cssColorToRgb(getComputedStyle(checked).color)!;
      const inside = cssColorToRgb(getComputedStyle(checked).backgroundColor)!;
      const ratios = {
        border: contrastRatio(border, background),
        dot: contrastRatio(dot, inside),
      };

      wrapper.remove();

      await expect(ratios.border, \`rand tegen achtergrond (\${scheme})\`).toBeGreaterThanOrEqual(3);
      await expect(ratios.dot, \`stip tegen rondje (\${scheme})\`).toBeGreaterThanOrEqual(3);
    }
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Gekozen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" checked />
      <label alef-form-label type="radio" for="post">Per post</label>
    \`),
  },
  render: () => ({
    template: choice('post', 'Per post', 'checked'),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('radio');

    await expect(field).toBeChecked();
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-checked-border-color'),
    );
    await expect(getComputedStyle(field).color).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-checked-color'),
    );
    // De stip is er: het ::before heeft de maat van het icoon, in de kleur van het token.
    const dot = getComputedStyle(field, '::before');

    await expect(dot.content).not.toBe('none');
    await expect(Number.parseFloat(dot.width)).toBeGreaterThan(0);
    await expect(dot.backgroundColor).toBe(getComputedStyle(field).color);
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Focus',
  parameters: {
    controls: { disable: true },
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('radio');

    await userEvent.tab();

    await expect(field).toHaveFocus();
    await expect(getComputedStyle(field).outlineStyle).not.toBe('none');
    await expect(Number.parseFloat(getComputedStyle(field).outlineWidth)).toBeGreaterThan(0);
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-focus-border-color'),
    );
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" disabled />
      <label alef-form-label type="radio" for="post">Per post</label>
    \`),
  },
  render: () => ({
    template: demoFields(
      choice('uit', 'Uitgeschakeld', 'disabled', 'a'),
      choice('uit-gekozen', 'Uitgeschakeld en gekozen', 'disabled checked', 'b'),
    ),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('radio', { name: 'Uitgeschakeld' });
    const checked = canvas.getByRole('radio', { name: 'Uitgeschakeld en gekozen' });

    await expect(field).toBeDisabled();
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-disabled-background-color'),
    );
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-disabled-border-color'),
    );
    await expect(getComputedStyle(checked).color).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-disabled-color'),
    );

    // Een uitgeschakeld rondje is niet te bereiken met Tab en niet te kiezen.
    await userEvent.tab();
    await expect(field).not.toHaveFocus();
    await expect(checked).not.toHaveFocus();
    await userEvent.click(field);
    await expect(field).not.toBeChecked();
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Ongeldig',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" aria-invalid="true" aria-describedby="contact-fout" />
      <label alef-form-label type="radio" for="post">Per post</label>
      <p id="contact-fout">Kies hoe u contact wilt.</p>
    \`),
  },
  render: () => ({
    template: demoField(
      choice('post', 'Per post', 'aria-invalid="true" aria-describedby="contact-fout"'),
      '',
      { error: '<p id="contact-fout" style="margin: 0">Kies hoe u contact wilt.</p>' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('radio');

    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-invalid-border-color'),
    );
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-invalid-background-color'),
    );

    // Zonder aria-invalid is het weer de gewone rand.
    field.removeAttribute('aria-invalid');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-radio-button-border-color'),
    );
  },
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="radio" alef-radio-button id="post" value="post" [formControl]="contact" />
      <label alef-form-label type="radio" for="post">Per post</label>

      <input type="radio" alef-radio-button id="mail" value="mail" [formControl]="contact" />
      <label alef-form-label type="radio" for="mail">Per e-mail</label>
    \`),
  },
  render: () => {
    contactControl.setValue('');
    contactControl.enable();

    return {
      props: { contact: contactControl },
      template: \`<alef-stack gap="sm">
        <div style="display: flex; align-items: center"><input type="radio" alef-radio-button id="post" value="post" [formControl]="contact" /><label alef-form-label type="radio" for="post">Per post</label></div>
        <div style="display: flex; align-items: center"><input type="radio" alef-radio-button id="mail" value="mail" [formControl]="contact" /><label alef-form-label type="radio" for="mail">Per e-mail</label></div>
      </alef-stack>\`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const mail = canvas.getByRole('radio', { name: 'Per e-mail' });

    await userEvent.click(mail);
    await expect(contactControl.value).toBe('mail');

    contactControl.setValue('post');
    await expect(canvas.getByRole('radio', { name: 'Per post' })).toBeChecked();
    await expect(mail).not.toBeChecked();

    contactControl.disable();
    await expect(mail).toBeDisabled();
    contactControl.enable();
    await expect(mail).toBeEnabled();
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <fieldset>
        <legend>Hoe wilt u contact?</legend>
        <input type="radio" alef-radio-button id="post" name="contact" value="post" />
        <label alef-form-label type="radio" for="post">Per post</label>

        <input type="radio" alef-radio-button id="mail" name="contact" value="mail" />
        <label alef-form-label type="radio" for="mail">Per e-mail</label>

        <input type="radio" alef-radio-button id="telefoon" name="contact" value="telefoon" />
        <label alef-form-label type="radio" for="telefoon">Per telefoon</label>
      </fieldset>
    \`),
  },
  render: () => ({
    template: \`
      <fieldset style="border: 0; margin: 0; padding: 0">
        <legend style="padding: 0; margin-block-end: var(--basis-space-block-md)">Hoe wilt u contact?</legend>
        <alef-stack gap="sm">
          \${choice('post', 'Per post')}
          \${choice('mail', 'Per e-mail')}
          \${choice('telefoon', 'Per telefoon')}
        </alef-stack>
      </fieldset>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Hoe wilt u contact?' });
    const [post, mail, phone] = within(group).getAllByRole('radio');

    // Pijltjestoetsen verplaatsen de keuze binnen de groep: dat is native gedrag.
    await userEvent.tab();
    await expect(post).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(mail).toHaveFocus();
    await expect(mail).toBeChecked();
    await userEvent.keyboard('{ArrowDown}');
    await expect(phone).toBeChecked();
    await userEvent.keyboard('{ArrowUp}');
    await expect(mail).toBeChecked();
    await expect(phone).not.toBeChecked();

    // Precies één keuze: een klik op een ander rondje neemt de vorige weg.
    await userEvent.click(post);
    await expect(post).toBeChecked();
    await expect(mail).not.toBeChecked();
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="radio" alef-radio-button id="post" name="contact" value="post" />
      <label alef-form-label type="radio" for="post">Per post naar het adres waar ik op dit moment woon</label>
    \`),
  },
  render: () => ({
    template: \`
      <div style="inline-size: 200px; border: 1px dashed currentColor">\${choice('post', 'Per post naar het adres waar ik op dit moment woon')}</div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;
    const field = within(canvasElement).getByRole('radio');

    // Het rondje blijft 24 px, ook als het label over meer regels loopt.
    await expect(field.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(radioCss, {
        caption: 'Tokens die de CSS van de radio button gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de radio button gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(radioCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...J.parameters?.docs?.source}}}})))()}export{q as a,J as c,M as d,U as i,G as l,H as n,K as o,V as r,R as s,B as t,init_radio_button_stories as u};