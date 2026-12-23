import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{D as o,Et as s,F as ee,P as te,Qt as ne,Tt as re,Z as ie,p as c,rn as ae,vt as oe,x as se}from"./angular-platform-BIeuJyZU.js";import{a as ce,i as l,n as le,r as ue,t as u}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{a as de,f as et,p as d}from"./demo-ZXca7VzM.js";import{_ as tt,g as f,i as p,r as m,s as nt}from"./token-table-Da4cu57c.js";import{n as rt,t as h}from"./heading-COH_HhEI.js";import{n as it,t as g}from"./paragraph-Bq8iBLg0.js";import{n as at,t as _}from"./stack-DZzzM-NK.js";import{n as ot,t as v}from"./button-DSy3ZWRm.js";import{n as st,t as y}from"./form-field-CdrJggi4.js";import{n as ct,t as b}from"./form-label-BshPkDXZ.js";import{n as lt,t as x}from"./textbox-B7CdPVMS.js";import{n as ut,t as S}from"./error-summary-D9CKmrjO.js";import{n as dt,t as C}from"./fieldset-DmAeP8TQ.js";import{n as w,t as T}from"./radio-button-DRgYDtm2.js";import{n as E,t as D}from"./error-summary-pd_Fr-xn.js";var O=t({Focused:()=>W,Group:()=>K,Keyboard:()=>G,MissingField:()=>q,Narrow:()=>Z,NoErrors:()=>U,Practice:()=>Y,SingleError:()=>H,Standard:()=>V,Tokens:()=>Q,WithAngularForms:()=>J,__namedExportsOrder:()=>$,default:()=>B}),k,A,j,M,N,rootOf,tokenValue,summaryOf,inView,P,F,I,L,summary,field,fieldsErrors,fields,radio,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_error_summary_stories(){return(init_error_summary_stories=e((()=>{r(),ae(),se(),ce(),a(),et(),tt(),nt(),ot(),dt(),st(),ct(),rt(),it(),w(),at(),lt(),ut(),E(),n(),{expect:k,spyOn:A,userEvent:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),summaryOf=e=>e.querySelector(`alef-error-summary`),inView=e=>{let{top:t,bottom:n}=e.getBoundingClientRect();return t>=0&&n<=e.ownerDocument.defaultView.innerHeight},P=`Controleer uw antwoorden`,F=`Vul uw naam in.`,I=`Vul uw e-mailadres in.`,L=`Kies hoe u bericht wilt ontvangen.`,summary=e=>`<alef-error-summary ${e}>
    <h2 alef-heading appearance="level-4">${P}</h2>
  </alef-error-summary>`,field=(e,t,n,r=`text`)=>`<alef-form-field label="${t}" error="${n}">
    <input alef-textbox id="${e}" type="${r}" autocomplete="off" />
  </alef-form-field>`,fieldsErrors=e=>[{fieldId:`${e}-naam`,message:F},{fieldId:`${e}-email`,message:I}],fields=e=>field(`${e}-naam`,`Naam`,F)+field(`${e}-email`,`E-mailadres`,I,`email`),radio=(e,t,n,r,i=``)=>`<div style="display: flex; align-items: center"><input type="radio" alef-radio-button id="${e}" name="${t}" value="${n}" ${i} /><label alef-form-label type="radio" for="${e}">${r}</label></div>`,R=`
  <alef-error-summary [errors]="errors">
    <h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2>
  </alef-error-summary>

  <alef-form-field label="Naam" [error]="nameError">
    <input alef-textbox id="naam" />
  </alef-form-field>
`,z=class DemoErrorSummaryForm{form=new le({naam:new u(``,l.required),bericht:new u(``,l.required),email:new u(``,l.required)});errors=s([]);sent=s(!1);injector=re(oe);summary=o.required(S);errorFor(e){return this.errors().find(t=>t.fieldId===e)?.message??``}submit(){let{naam:e,bericht:t,email:n}=this.form.controls,r=[];e.invalid&&r.push({fieldId:`es-form-naam`,message:F}),t.invalid&&r.push({fieldId:`es-form-bericht-post`,message:L}),n.invalid&&r.push({fieldId:`es-form-email`,message:I}),this.errors.set(r),this.sent.set(r.length===0),r.length&&ie(()=>this.summary().focus(),{injector:this.injector})}static propDecorators={summary:[{type:c,args:[S,{isSignal:!0}]}]}},z=ne([ee({selector:`alef-demo-error-summary-form`,standalone:!0,changeDetection:te.OnPush,imports:[v,S,C,y,b,h,g,T,ue,_,x],template:`
    <alef-stack gap="lg">
      @if (sent()) {
        <p alef-paragraph role="status">Uw gegevens zijn verstuurd.</p>
      }
      <alef-error-summary [errors]="errors()">
        <h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2>
      </alef-error-summary>
      <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <alef-stack gap="lg">
          <alef-form-field label="Naam" [error]="errorFor('es-form-naam')">
            <input alef-textbox id="es-form-naam" formControlName="naam" autocomplete="name" />
          </alef-form-field>
          <alef-fieldset
            legend="Hoe wilt u bericht ontvangen?"
            [error]="errorFor('es-form-bericht-post')"
          >
            <div style="display: flex; align-items: center">
              <input
                type="radio"
                alef-radio-button
                id="es-form-bericht-post"
                formControlName="bericht"
                value="post"
              />
              <label alef-form-label type="radio" for="es-form-bericht-post">Per post</label>
            </div>
            <div style="display: flex; align-items: center">
              <input
                type="radio"
                alef-radio-button
                id="es-form-bericht-email"
                formControlName="bericht"
                value="email"
              />
              <label alef-form-label type="radio" for="es-form-bericht-email">Per e-mail</label>
            </div>
          </alef-fieldset>
          <alef-form-field label="E-mailadres" [error]="errorFor('es-form-email')">
            <input
              alef-textbox
              id="es-form-email"
              type="email"
              formControlName="email"
              autocomplete="email"
            />
          </alef-form-field>
          <div><button alef-button type="submit">Versturen</button></div>
        </alef-stack>
      </form>
    </alef-stack>
  `})],z),B={title:`Organisms/Error summary`,component:S,decorators:[i({imports:[v,z,S,C,y,b,h,g,T,_,x]})],parameters:{...d(R)},argTypes:{errors:{description:"De fouten, in de volgorde van het formulier: `{ fieldId, message }`. `fieldId` is het `id` van het veld, `message` dezelfde tekst als bij het veld. Een lege lijst toont niets."},focus:{description:`Methode: zet de focus op de samenvatting. Roep hem aan na een mislukte verzending, als de fouten zijn gerenderd.`}},args:{errors:fieldsErrors(`es-standaard`)},render:e=>({props:e,template:`
      <alef-stack gap="lg">
        ${summary(`[errors]="errors"`)}
        ${fields(`es-standaard`)}
      </alef-stack>
    `})},V={name:`Standaard`,play:async({canvasElement:e})=>{let t=N(e),n=summaryOf(e);await k(t.getByRole(`group`,{name:P})).toBe(n),await k(n).toHaveAttribute(`tabindex`,`-1`),await k(n.querySelector(`[aria-live], [role="alert"], [role="status"]`)).toBeNull();let r=N(n).getAllByRole(`link`);await k(r.map(e=>e.textContent.trim())).toEqual([F,I]),await k(r[0]).toHaveAttribute(`href`,`#es-standaard-naam`);for(let e of r)await k(e.getBoundingClientRect().height).toBeGreaterThanOrEqual(24),await k(e.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);let i=e.ownerDocument.location.href;await j.click(r[1]),await k(t.getByRole(`textbox`,{name:`E-mailadres`})).toHaveFocus(),await k(e.ownerDocument.location.href).toBe(i)}},H={name:`Eén fout`,parameters:{controls:{disable:!0},...d(R)},render:()=>({props:{errors:[{fieldId:`es-een-naam`,message:F}]},template:`
      <alef-stack gap="lg">
        ${summary(`[errors]="errors"`)}
        ${field(`es-een-naam`,`Naam`,F)}
      </alef-stack>
    `}),play:async({canvasElement:e})=>{await k(N(summaryOf(e)).getAllByRole(`listitem`)).toHaveLength(1)}},U={name:`Zonder fouten`,parameters:{controls:{disable:!0},...d(R)},render:()=>({props:{errors:[]},template:`
      <alef-stack gap="lg">
        ${summary(`[errors]="errors"`)}
        <p alef-paragraph>Zonder fouten staat hier boven niets.</p>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=summaryOf(e);await k(t).not.toBeVisible(),await k(t.getBoundingClientRect().height).toBe(0),await k(t).not.toHaveAttribute(`role`),await k(t).not.toHaveAttribute(`tabindex`),await k(t).not.toHaveAttribute(`aria-labelledby`),await k(t.textContent.trim()).toBe(``),await k(N(e).queryByRole(`heading`)).toBeNull()}},W={name:`Met focus`,parameters:{controls:{disable:!0},...d(`
      <alef-error-summary #summary [errors]="errors">…</alef-error-summary>

      <!-- Na een mislukte verzending, als de fouten zijn gerenderd: summary.focus() -->
    `)},render:()=>({props:{errors:fieldsErrors(`es-focus`)},template:`
      <alef-stack gap="lg">
        <alef-error-summary #summary [errors]="errors">
          <h2 alef-heading appearance="level-4">${P}</h2>
        </alef-error-summary>
        ${fields(`es-focus`)}
        <div><button alef-button type="button" (click)="summary.focus()">Zet de focus op de samenvatting</button></div>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=N(e),n=summaryOf(e);await j.click(t.getByRole(`button`)),await k(n).toHaveFocus(),await k(getComputedStyle(n).outlineStyle).toBe(`solid`),await k(parseFloat(getComputedStyle(n).outlineWidth)).toBeGreaterThan(0)}},G={name:`Toetsenbord en klikken`,parameters:{controls:{disable:!0},...d(R)},render:()=>({props:{errors:[{fieldId:`es-toets-naam`,message:F}]},template:`
      <alef-stack gap="lg">
        ${summary(`[errors]="errors"`)}
        <div data-spacer></div>
        ${field(`es-toets-naam`,`Naam`,F)}
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=N(e),n=summaryOf(e),r=N(n).getByRole(`link`),i=t.getByRole(`textbox`,{name:`Naam`}),a=e.querySelector(`label`),o=e.querySelector(`[data-spacer]`);o.style.blockSize=`200vh`,await k(inView(i)).toBe(!1),n.focus(),await j.tab(),await k(r).toHaveFocus(),await j.keyboard(`{Enter}`),await k(i).toHaveFocus(),await k(inView(a)).toBe(!0),await k(inView(i)).toBe(!0),o.style.blockSize=``,n.scrollIntoView();let s,record=e=>{s=e.defaultPrevented,e.preventDefault()};e.addEventListener(`click`,record);for(let e of[`ctrlKey`,`metaKey`,`shiftKey`])i.blur(),r.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,[e]:!0})),await k(s,e).toBe(!1),await k(i,e).not.toHaveFocus();e.removeEventListener(`click`,record)}},K={name:`Naar een groep`,parameters:{controls:{disable:!0},...d(`
      <!-- errors: [{ fieldId: 'bericht-post', message: 'Kies hoe u bericht wilt ontvangen.' }] -->
      <alef-error-summary [errors]="errors">…</alef-error-summary>

      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="Kies hoe u bericht wilt ontvangen.">
        <div>
          <input type="radio" alef-radio-button id="bericht-post" name="bericht" value="post" />
          <label alef-form-label type="radio" for="bericht-post">Per post</label>
        </div>
        …
      </alef-fieldset>
    `)},render:()=>({props:{errors:[{fieldId:`es-groep-post`,message:L}]},template:`
      <alef-stack gap="lg">
        ${summary(`[errors]="errors"`)}
        <div data-spacer></div>
        <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="${L}">
          ${radio(`es-groep-post`,`es-groep`,`post`,`Per post`)}
          ${radio(`es-groep-email`,`es-groep`,`email`,`Per e-mail`)}
        </alef-fieldset>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=N(e),n=e.querySelector(`[data-spacer]`);n.style.blockSize=`200vh`,await j.click(N(summaryOf(e)).getByRole(`link`)),await k(t.getByRole(`radio`,{name:`Per post`})).toHaveFocus(),await k(t.getByRole(`radio`,{name:`Per post`})).not.toBeChecked(),await k(inView(e.querySelector(`legend`))).toBe(!0),n.style.blockSize=``}},q={name:`Ontbrekend veld`,parameters:{controls:{disable:!0},...d(R)},render:()=>({props:{errors:[{fieldId:`es-bestaat-niet`,message:F}]},template:summary(`[errors]="errors"`)}),play:async({canvasElement:e})=>{let t=N(summaryOf(e)).getByRole(`link`),n=A(console,`error`).mockImplementation(()=>void 0),r,record=e=>{r=e.defaultPrevented,e.preventDefault()};e.addEventListener(`click`,record),await j.click(t),e.removeEventListener(`click`,record),await k(n).toHaveBeenCalledWith(k.stringContaining(`es-bestaat-niet`)),await k(r).toBe(!1),n.mockRestore()}},J={name:`Met Angular forms`,parameters:{controls:{disable:!0},docs:{source:{language:`typescript`,code:`private readonly injector = inject(Injector);
private readonly summary = viewChild.required(ErrorSummary);
protected readonly errors = signal<AlefFormError[]>([]);

protected submit(): void {
  const errors: AlefFormError[] = [];

  // Dezelfde volgorde als in het formulier.
  if (this.form.controls.naam.invalid) {
    errors.push({ fieldId: 'naam', message: 'Vul uw naam in.' });
  }

  this.errors.set(errors);

  if (errors.length) {
    afterNextRender(() => this.summary().focus(), { injector: this.injector });
  }
}`}}},render:()=>({template:`<alef-demo-error-summary-form />`}),play:async({canvasElement:e})=>{let t=N(e),n=summaryOf(e),r=t.getByRole(`button`,{name:`Versturen`}),i=t.getByRole(`textbox`,{name:`Naam`}),a=t.getByRole(`textbox`,{name:`E-mailadres`}),o=t.getByRole(`radio`,{name:`Per post`});await k(n).not.toBeVisible(),await j.click(r),await M(()=>k(n).toHaveFocus()),await k(t.getByRole(`group`,{name:P})).toBe(n),await k(N(n).getAllByRole(`link`).map(e=>e.textContent.trim())).toEqual([F,L,I]),await k(i).toHaveAccessibleDescription(F),await j.click(N(n).getByRole(`link`,{name:I})),await k(a).toHaveFocus(),await j.click(N(n).getByRole(`link`,{name:L})),await k(o).toHaveFocus(),await j.click(N(n).getByRole(`link`,{name:F})),await k(i).toHaveFocus(),await j.type(i,`Sam de Vries`),await k(i).toHaveFocus(),await k(N(n).getAllByRole(`link`)).toHaveLength(3),await j.click(r),await M(()=>k(N(n).getAllByRole(`link`)).toHaveLength(2)),await M(()=>k(n).toHaveFocus()),await j.click(o),await j.type(a,`sam@example.org`),await j.click(r),await M(()=>k(n).not.toBeVisible()),await k(t.getByRole(`status`)).toHaveTextContent(`Uw gegevens zijn verstuurd.`)}},Y={name:`In de praktijk`,parameters:{controls:{disable:!0},...d(R)},render:()=>({props:{errors:[{fieldId:`es-praktijk-rekening`,message:`Vul uw rekeningnummer in, zoals NL00 BANK 0123 4567 89.`},{fieldId:`es-praktijk-naam`,message:`Vul de naam van de rekeninghouder in.`}]},template:`
      <alef-stack gap="lg">
        <h1 alef-heading>Uw rekeningnummer doorgeven</h1>
        ${summary(`[errors]="errors"`)}
        ${field(`es-praktijk-rekening`,`Rekeningnummer`,`Vul uw rekeningnummer in, zoals NL00 BANK 0123 4567 89.`)}
        ${field(`es-praktijk-naam`,`Naam van de rekeninghouder`,`Vul de naam van de rekeninghouder in.`)}
        <div><button alef-button type="button">Versturen</button></div>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=N(e);await j.click(t.getByRole(`link`,{name:`Vul de naam van de rekeninghouder in.`})),await k(t.getByRole(`textbox`,{name:`Naam van de rekeninghouder`})).toHaveFocus()}},X=`inkomstenbelastingvoorlopigeaanslagherinneringsbericht`,Z={name:`Smal`,parameters:{controls:{disable:!0},...d(R)},render:()=>({props:{errors:[{fieldId:`es-smal-kenmerk`,message:`Vul het kenmerk van uw ${X} in.`},{fieldId:`es-smal-naam`,message:F}]},template:de(`<alef-stack gap="lg">
        <alef-error-summary [errors]="errors">
          <h2 alef-heading appearance="level-4">Controleer uw voorlopigeaanslaginkomstenbelasting</h2>
        </alef-error-summary>
        ${field(`es-smal-kenmerk`,`Kenmerk`,`Vul het kenmerk van uw ${X} in.`)}
        ${field(`es-smal-naam`,`Naam`,F)}
      </alef-stack>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=summaryOf(e);await k(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await k(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth);for(let e of Array.from(n.querySelectorAll(`h2, li, a`)))await k(e.getBoundingClientRect().right).toBeLessThanOrEqual(n.getBoundingClientRect().right)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>f(m(D,{caption:`Tokens die de CSS van de error summary gebruikt`})),play:async({canvasElement:e})=>{let t=p(D);await k(t.length).toBeGreaterThan(0);for(let n of t)await k(tokenValue(e,n.name),n.name).not.toBe(``)}},$=[`Standard`,`SingleError`,`NoErrors`,`Focused`,`Keyboard`,`Group`,`MissingField`,`WithAngularForms`,`Practice`,`Narrow`,`Tokens`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = summaryOf(canvasElement);

    // Een groep met de kop als naam, en geen live region.
    await expect(canvas.getByRole('group', { name: heading })).toBe(host);
    await expect(host).toHaveAttribute('tabindex', '-1');
    await expect(host.querySelector('[aria-live], [role="alert"], [role="status"]')).toBeNull();

    const links = within(host).getAllByRole('link');

    await expect(links.map((link) => link.textContent!.trim())).toEqual([nameError, emailError]);
    await expect(links[0]).toHaveAttribute('href', '#es-standaard-naam');

    for (const link of links) {
      await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
      await expect(link.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
    }

    // Een klik zet de focus op het veld, zonder de native navigatie.
    const location = canvasElement.ownerDocument.location.href;

    await userEvent.click(links[1]);
    await expect(canvas.getByRole('textbox', { name: 'E-mailadres' })).toHaveFocus();
    await expect(canvasElement.ownerDocument.location.href).toBe(location);
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Eén fout',
  parameters: { controls: { disable: true }, ...usage(usageCode) },
  render: () => ({
    props: { errors: [{ fieldId: 'es-een-naam', message: nameError }] },
    template: \`
      <alef-stack gap="lg">
        \${summary('[errors]="errors"')}
        \${field('es-een-naam', 'Naam', nameError)}
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    await expect(within(summaryOf(canvasElement)).getAllByRole('listitem')).toHaveLength(1);
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Zonder fouten',
  parameters: { controls: { disable: true }, ...usage(usageCode) },
  render: () => ({
    props: { errors: [] },
    template: \`
      <alef-stack gap="lg">
        \${summary('[errors]="errors"')}
        <p alef-paragraph>Zonder fouten staat hier boven niets.</p>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const host = summaryOf(canvasElement);

    await expect(host).not.toBeVisible();
    await expect(host.getBoundingClientRect().height).toBe(0);
    await expect(host).not.toHaveAttribute('role');
    await expect(host).not.toHaveAttribute('tabindex');
    await expect(host).not.toHaveAttribute('aria-labelledby');
    await expect(host.textContent!.trim()).toBe('');
    await expect(within(canvasElement).queryByRole('heading')).toBeNull();
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Met focus',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-error-summary #summary [errors]="errors">…</alef-error-summary>

      <!-- Na een mislukte verzending, als de fouten zijn gerenderd: summary.focus() -->
    \`),
  },
  render: () => ({
    props: { errors: fieldsErrors('es-focus') },
    template: \`
      <alef-stack gap="lg">
        <alef-error-summary #summary [errors]="errors">
          <h2 alef-heading appearance="level-4">\${heading}</h2>
        </alef-error-summary>
        \${fields('es-focus')}
        <div><button alef-button type="button" (click)="summary.focus()">Zet de focus op de samenvatting</button></div>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = summaryOf(canvasElement);

    // Ook na een klik met de muis is de ring zichtbaar.
    await userEvent.click(canvas.getByRole('button'));
    await expect(host).toHaveFocus();
    await expect(getComputedStyle(host).outlineStyle).toBe('solid');
    await expect(parseFloat(getComputedStyle(host).outlineWidth)).toBeGreaterThan(0);
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Toetsenbord en klikken',
  parameters: { controls: { disable: true }, ...usage(usageCode) },
  render: () => ({
    props: { errors: [{ fieldId: 'es-toets-naam', message: nameError }] },
    template: \`
      <alef-stack gap="lg">
        \${summary('[errors]="errors"')}
        <div data-spacer></div>
        \${field('es-toets-naam', 'Naam', nameError)}
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = summaryOf(canvasElement);
    const link = within(host).getByRole('link');
    const input = canvas.getByRole('textbox', { name: 'Naam' });
    const label = canvasElement.querySelector('label')!;
    const spacer = canvasElement.querySelector('[data-spacer]') as HTMLElement;

    // Enter op de link, met het veld ver buiten beeld: label en veld komen allebei in beeld.
    spacer.style.blockSize = '200vh';
    await expect(inView(input)).toBe(false);
    host.focus();
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(input).toHaveFocus();
    await expect(inView(label)).toBe(true);
    await expect(inView(input)).toBe(true);
    spacer.style.blockSize = '';
    host.scrollIntoView();

    // Een klik met een toets erbij blijft van de browser.
    let prevented: boolean | undefined;
    const record = (event: Event): void => {
      prevented = event.defaultPrevented;
      // Alleen in deze test: geen nieuw tabblad openen.
      event.preventDefault();
    };

    canvasElement.addEventListener('click', record);

    for (const modifier of ['ctrlKey', 'metaKey', 'shiftKey']) {
      input.blur();
      link.dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true, [modifier]: true }),
      );
      await expect(prevented, modifier).toBe(false);
      await expect(input, modifier).not.toHaveFocus();
    }

    canvasElement.removeEventListener('click', record);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Naar een groep',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <!-- errors: [{ fieldId: 'bericht-post', message: 'Kies hoe u bericht wilt ontvangen.' }] -->
      <alef-error-summary [errors]="errors">…</alef-error-summary>

      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="Kies hoe u bericht wilt ontvangen.">
        <div>
          <input type="radio" alef-radio-button id="bericht-post" name="bericht" value="post" />
          <label alef-form-label type="radio" for="bericht-post">Per post</label>
        </div>
        …
      </alef-fieldset>
    \`),
  },
  render: () => ({
    props: { errors: [{ fieldId: 'es-groep-post', message: choiceError }] },
    template: \`
      <alef-stack gap="lg">
        \${summary('[errors]="errors"')}
        <div data-spacer></div>
        <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="\${choiceError}">
          \${radio('es-groep-post', 'es-groep', 'post', 'Per post')}
          \${radio('es-groep-email', 'es-groep', 'email', 'Per e-mail')}
        </alef-fieldset>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const spacer = canvasElement.querySelector('[data-spacer]') as HTMLElement;

    spacer.style.blockSize = '200vh';
    await userEvent.click(within(summaryOf(canvasElement)).getByRole('link'));

    // De focus staat op de eerste keuze, en de vraag van de groep is in beeld.
    await expect(canvas.getByRole('radio', { name: 'Per post' })).toHaveFocus();
    await expect(canvas.getByRole('radio', { name: 'Per post' })).not.toBeChecked();
    await expect(inView(canvasElement.querySelector('legend')!)).toBe(true);
    spacer.style.blockSize = '';
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Ontbrekend veld',
  parameters: { controls: { disable: true }, ...usage(usageCode) },
  render: () => ({
    props: { errors: [{ fieldId: 'es-bestaat-niet', message: nameError }] },
    template: summary('[errors]="errors"'),
  }),
  play: async ({ canvasElement }) => {
    const link = within(summaryOf(canvasElement)).getByRole('link');
    const error = spyOn(console, 'error').mockImplementation(() => undefined);
    let prevented: boolean | undefined;
    const record = (event: Event): void => {
      prevented = event.defaultPrevented;
      // Alleen in deze test: de link niet volgen.
      event.preventDefault();
    };

    canvasElement.addEventListener('click', record);
    await userEvent.click(link);
    canvasElement.removeEventListener('click', record);

    // Het component meldt het ontbrekende veld en laat de link verder met rust.
    await expect(error).toHaveBeenCalledWith(expect.stringContaining('es-bestaat-niet'));
    await expect(prevented).toBe(false);
    error.mockRestore();
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        language: 'typescript',
        code: \`private readonly injector = inject(Injector);
private readonly summary = viewChild.required(ErrorSummary);
protected readonly errors = signal<AlefFormError[]>([]);

protected submit(): void {
  const errors: AlefFormError[] = [];

  // Dezelfde volgorde als in het formulier.
  if (this.form.controls.naam.invalid) {
    errors.push({ fieldId: 'naam', message: 'Vul uw naam in.' });
  }

  this.errors.set(errors);

  if (errors.length) {
    afterNextRender(() => this.summary().focus(), { injector: this.injector });
  }
}\`,
      },
    },
  },
  render: () => ({ template: '<alef-demo-error-summary-form />' }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = summaryOf(canvasElement);
    const submit = canvas.getByRole('button', { name: 'Versturen' });
    const name = canvas.getByRole('textbox', { name: 'Naam' });
    const email = canvas.getByRole('textbox', { name: 'E-mailadres' });
    const post = canvas.getByRole('radio', { name: 'Per post' });

    // Voor het versturen is er geen samenvatting, ook niet tijdens het typen.
    await expect(host).not.toBeVisible();

    await userEvent.click(submit);
    await waitFor(() => expect(host).toHaveFocus());
    await expect(canvas.getByRole('group', { name: heading })).toBe(host);
    await expect(
      within(host)
        .getAllByRole('link')
        .map((link) => link.textContent!.trim()),
    ).toEqual([nameError, choiceError, emailError]);
    await expect(name).toHaveAccessibleDescription(nameError);

    await userEvent.click(within(host).getByRole('link', { name: emailError }));
    await expect(email).toHaveFocus();
    await userEvent.click(within(host).getByRole('link', { name: choiceError }));
    await expect(post).toHaveFocus();
    await userEvent.click(within(host).getByRole('link', { name: nameError }));
    await expect(name).toHaveFocus();

    // Typen verandert de samenvatting niet en verplaatst de focus niet.
    await userEvent.type(name, 'Sam de Vries');
    await expect(name).toHaveFocus();
    await expect(within(host).getAllByRole('link')).toHaveLength(3);

    // Opnieuw versturen: alleen wat nog ontbreekt, weer met de focus.
    await userEvent.click(submit);
    await waitFor(() => expect(within(host).getAllByRole('link')).toHaveLength(2));
    await waitFor(() => expect(host).toHaveFocus());

    await userEvent.click(post);
    await userEvent.type(email, 'sam@example.org');
    await userEvent.click(submit);

    await waitFor(() => expect(host).not.toBeVisible());
    await expect(canvas.getByRole('status')).toHaveTextContent('Uw gegevens zijn verstuurd.');
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: { controls: { disable: true }, ...usage(usageCode) },
  render: () => ({
    props: {
      errors: [
        {
          fieldId: 'es-praktijk-rekening',
          message: 'Vul uw rekeningnummer in, zoals NL00 BANK 0123 4567 89.',
        },
        { fieldId: 'es-praktijk-naam', message: 'Vul de naam van de rekeninghouder in.' },
      ],
    },
    template: \`
      <alef-stack gap="lg">
        <h1 alef-heading>Uw rekeningnummer doorgeven</h1>
        \${summary('[errors]="errors"')}
        \${field('es-praktijk-rekening', 'Rekeningnummer', 'Vul uw rekeningnummer in, zoals NL00 BANK 0123 4567 89.')}
        \${field('es-praktijk-naam', 'Naam van de rekeninghouder', 'Vul de naam van de rekeninghouder in.')}
        <div><button alef-button type="button">Versturen</button></div>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('link', { name: 'Vul de naam van de rekeninghouder in.' }),
    );
    await expect(canvas.getByRole('textbox', { name: 'Naam van de rekeninghouder' })).toHaveFocus();
  },
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true }, ...usage(usageCode) },
  render: () => ({
    props: {
      errors: [
        { fieldId: 'es-smal-kenmerk', message: \`Vul het kenmerk van uw \${longWord} in.\` },
        { fieldId: 'es-smal-naam', message: nameError },
      ],
    },
    template: demoFrame(
      \`<alef-stack gap="lg">
        <alef-error-summary [errors]="errors">
          <h2 alef-heading appearance="level-4">Controleer uw voorlopigeaanslaginkomstenbelasting</h2>
        </alef-error-summary>
        \${field('es-smal-kenmerk', 'Kenmerk', \`Vul het kenmerk van uw \${longWord} in.\`)}
        \${field('es-smal-naam', 'Naam', nameError)}
      </alef-stack>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const host = summaryOf(canvasElement);

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth);

    for (const child of Array.from(host.querySelectorAll('h2, li, a'))) {
      await expect(child.getBoundingClientRect().right).toBeLessThanOrEqual(
        host.getBoundingClientRect().right,
      );
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(errorSummaryCss, {
        caption: 'Tokens die de CSS van de error summary gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(errorSummaryCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{Z as a,H as c,J as d,O as f,q as i,V as l,K as n,U as o,init_error_summary_stories as p,G as r,Y as s,W as t,Q as u};