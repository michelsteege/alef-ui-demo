import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,p as s}from"./demo-ZXca7VzM.js";import{_ as c,g as l,i as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as ee,t as p}from"./paragraph-Bq8iBLg0.js";import{n as te,t as m}from"./stack-DZzzM-NK.js";import{n as h,t as g}from"./components-D4I6Wdly.js";import{n as _,t as v}from"./button-DSy3ZWRm.js";import{n as y,t as b}from"./dialog-A1cOCBKK.js";import{n as x,t as ne}from"./form-field-CdrJggi4.js";import{n as re,t as ie}from"./form-label-BshPkDXZ.js";import{n as ae,t as oe}from"./textbox-B7CdPVMS.js";import{n as se,t as ce}from"./checkbox-CSHBOXeo.js";import{n as le,t as ue}from"./row-CCly525W.js";import{n as de,t as S}from"./fieldset-DmAeP8TQ.js";import{n as et,t as C}from"./dialog-u62U9ygs.js";var w=t({Actions:()=>R,ActionsTest:()=>z,BackdropClose:()=>H,BackdropCloseTest:()=>U,Behaviour:()=>K,Form:()=>B,FormTest:()=>V,LongContent:()=>W,LongContentTest:()=>G,Narrow:()=>X,NarrowTest:()=>Z,Placement:()=>I,PlacementTest:()=>L,Practice:()=>q,PracticeTest:()=>J,Standard:()=>P,StandardTest:()=>F,Tokens:()=>Q,__namedExportsOrder:()=>$,default:()=>N}),T,E,D,O,k,A,rootOf,tokenValue,panels,openWith,waitUntilClosed,clickBackdrop,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_dialog_stories(){return(init_dialog_stories=e((()=>{r(),a(),o(),c(),f(),_(),se(),de(),x(),re(),ee(),le(),te(),ae(),y(),et(),h(),n(),{expect:T,fireEvent:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A=g.components.find(({name:e})=>e===`dialog`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),panels=e=>Array.from(e.querySelectorAll(`dialog`)),openWith=async(e,t)=>{let n=k(e).getByRole(`button`,{name:t});await D.click(n),await O(()=>T(e.querySelector(`dialog[open]`)).not.toBeNull());let r=e.querySelector(`dialog[open]`);return await Promise.all(r.getAnimations().map(e=>e.finished)),{opener:n,dialog:r}},waitUntilClosed=e=>O(()=>{T(e.open).toBe(!1),T(getComputedStyle(e).display).toBe(`none`)}),clickBackdrop=async e=>{await D.pointer({keys:`[MouseLeft]`,target:e,coords:{clientX:2,clientY:2}})},j=Array.from({length:12},(e,t)=>`<p alef-paragraph>${t+1}. U geeft door wat er in uw situatie verandert. Wij passen daarna uw voorlopige aanslag aan en sturen u een nieuw overzicht.</p>`).join(``),M=[{placement:`center`,button:`In het midden`},{placement:`start`,button:`Aan het begin`},{placement:`end`,button:`Aan het einde`},{placement:`bottom`,button:`Onderaan`}],N={title:`Organisms/Dialog`,component:b,decorators:[i({imports:[b,v,ce,S,ne,ie,p,ue,m,oe]})],parameters:{...s(`
      <button alef-button type="button" (click)="open = true">Uitleg over de aangifte</button>

      <alef-dialog [(open)]="open" heading="Uitleg over de aangifte" closeLabel="Sluiten">
        <p alef-paragraph>U kunt uw aangifte doen vanaf 1 maart.</p>
      </alef-dialog>
    `)},args:{heading:`Uitleg over de aangifte`,closeLabel:`Sluiten`,placement:`center`,closeOnBackdrop:!1},argTypes:{open:{description:"Of het venster open is. Gebruik `[(open)]`.",control:!1},heading:{description:`De zichtbare titel en de naam van het venster.`},closeLabel:{description:`De naam van de sluitknop.`},placement:{description:`Waar het venster verschijnt.`,control:`select`,options:M.map(({placement:e})=>e)},closeOnBackdrop:{description:`Ook sluiten met een klik op de achtergrond.`}},render:e=>({props:{...e,open:!1},template:`
      <alef-stack gap="md">
        <div><button alef-button type="button" (click)="open = true">Uitleg over de aangifte</button></div>
        <p alef-paragraph>Het venster is {{ open ? 'open' : 'dicht' }}.</p>
      </alef-stack>
      <alef-dialog
        [(open)]="open"
        [heading]="heading"
        [closeLabel]="closeLabel"
        [placement]="placement"
        [closeOnBackdrop]="closeOnBackdrop"
      >
        <p alef-paragraph>U kunt uw aangifte doen vanaf 1 maart. Doe dit vóór 1 mei.</p>
      </alef-dialog>
    `})},P={name:`Standaard`},F={...P,name:`Test: standaard`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=k(e),n=e.ownerDocument.documentElement,r=panels(e)[0];await T(getComputedStyle(r).display).toBe(`none`);let{opener:i,dialog:a}=await openWith(e,`Uitleg over de aangifte`);await T(a.matches(`:modal`)).toBe(!0),await T(t.getByRole(`dialog`,{name:`Uitleg over de aangifte`})).toBe(a),await T(t.getByText(`Het venster is open.`)).toBeInTheDocument();let o=k(a).getByRole(`button`,{name:`Sluiten`});await T(o).toHaveFocus(),await T(o.getBoundingClientRect().width).toBeGreaterThanOrEqual(24),await T(getComputedStyle(n).overflow).toBe(`hidden`),await T(getComputedStyle(a.querySelector(`.alef-dialog__actions`)).display).toBe(`none`),a.requestClose(),await O(()=>T(t.getByText(`Het venster is dicht.`)).toBeInTheDocument()),await T(a.open).toBe(!1),await T(i).toHaveFocus(),await T(getComputedStyle(n).overflow).not.toBe(`hidden`),{opener:i,dialog:a}=await openWith(e,`Uitleg over de aangifte`),await D.click(k(a).getByRole(`button`,{name:`Sluiten`})),await waitUntilClosed(a),await T(i).toHaveFocus(),{dialog:a}=await openWith(e,`Uitleg over de aangifte`),await clickBackdrop(a),await T(a.open).toBe(!0),a.requestClose(),await waitUntilClosed(a)}},I={name:`Plaats`,parameters:{controls:{disable:!0},...s(`
      <alef-dialog [(open)]="open" placement="end" heading="Filters" closeLabel="Sluiten">
        …
      </alef-dialog>
    `)},render:()=>({props:{placements:M,open:{}},template:`
      <alef-row gap="md">
        @for (item of placements; track item.placement) {
          <button alef-button appearance="secondary" type="button" (click)="open[item.placement] = true">{{ item.button }}</button>
        }
      </alef-row>
      @for (item of placements; track item.placement) {
        <alef-dialog
          [open]="open[item.placement] ?? false"
          (openChange)="open[item.placement] = $event"
          [placement]="item.placement"
          [heading]="item.button"
          closeLabel="Sluiten"
        >
          <p alef-paragraph>Dit venster staat op de plaats <code>{{ item.placement }}</code>.</p>
        </alef-dialog>
      }
    `})},L={...I,name:`Test: plaats`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=e.ownerDocument.defaultView,n=e.ownerDocument.documentElement;for(let r of[!1,!0]){e.dir=r?`rtl`:`ltr`;for(let{placement:i,button:a}of M){let{dialog:o}=await openWith(e,a),s=o.getBoundingClientRect(),c=n.clientWidth,l=t.innerHeight,u=Math.abs(s.left)<=1,d=Math.abs(s.right-c)<=1;i===`center`?(await T(Math.abs(s.left-(c-s.right))).toBeLessThanOrEqual(1),await T(Math.abs(s.top-(l-s.bottom))).toBeLessThanOrEqual(1)):i===`bottom`?(await T(Math.abs(s.bottom-l)).toBeLessThanOrEqual(1),await T(u&&d).toBe(!0)):(await T(Math.abs(s.height-l)).toBeLessThanOrEqual(1),await T(i===`start`===r?d:u).toBe(!0)),o.requestClose(),await waitUntilClosed(o)}}e.removeAttribute(`dir`)}},R={name:`Met knoppen`,parameters:{controls:{disable:!0},...s(`
      <alef-dialog [(open)]="open" heading="Aangifte versturen?" closeLabel="Sluiten">
        <p alef-paragraph>Na het versturen kunt u de aangifte niet meer wijzigen.</p>
        <button alef-dialog-actions alef-button type="button" (click)="send()">Versturen</button>
        <button alef-dialog-actions alef-button appearance="secondary" type="button" (click)="open = false">
          Annuleren
        </button>
      </alef-dialog>
    `)},render:()=>({props:{open:!1,sent:!1},template:`
      <alef-stack gap="md">
        <div><button alef-button type="button" (click)="open = true; sent = false">Aangifte versturen</button></div>
        @if (sent) {
          <p alef-paragraph role="status">Uw aangifte is verstuurd.</p>
        }
      </alef-stack>
      <alef-dialog [(open)]="open" heading="Aangifte versturen?" closeLabel="Sluiten">
        <p alef-paragraph>Na het versturen kunt u de aangifte niet meer wijzigen.</p>
        <button alef-dialog-actions alef-button type="button" (click)="open = false; sent = true">Versturen</button>
        <button alef-dialog-actions alef-button appearance="secondary" type="button" (click)="open = false">Annuleren</button>
      </alef-dialog>
    `})},z={...R,name:`Test: met knoppen`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=k(e),n=await openWith(e,`Aangifte versturen`),{opener:r}=n,{dialog:i}=n;await T(k(i).getByRole(`button`,{name:`Versturen`}).getBoundingClientRect().top).toBeGreaterThan(i.querySelector(`p`).getBoundingClientRect().bottom),await D.click(k(i).getByRole(`button`,{name:`Annuleren`})),await waitUntilClosed(i),await T(r).toHaveFocus(),await T(t.queryByRole(`status`)).toBeNull(),{dialog:i}=await openWith(e,`Aangifte versturen`),await D.click(k(i).getByRole(`button`,{name:`Versturen`})),await waitUntilClosed(i),await T(t.getByRole(`status`)).toHaveTextContent(`Uw aangifte is verstuurd.`)}},B={name:`Formulier erin`,parameters:{controls:{disable:!0},...s(`
      <alef-dialog [(open)]="open" heading="Rekeningnummer wijzigen" closeLabel="Sluiten">
        <form id="account" (submit)="save($event)">
          <alef-form-field label="IBAN">
            <input alef-textbox name="iban" autocomplete="off" />
          </alef-form-field>
        </form>
        <button alef-dialog-actions alef-button type="submit" form="account">Opslaan</button>
      </alef-dialog>
    `)},render:()=>({props:{open:!1},template:`
      <button alef-button type="button" (click)="open = true">Rekeningnummer wijzigen</button>
      <alef-dialog [(open)]="open" heading="Rekeningnummer wijzigen" closeLabel="Sluiten">
        <form id="dialog-account" (submit)="$event.preventDefault(); open = false">
          <alef-form-field label="IBAN" hint="Het nummer begint met NL.">
            <input alef-textbox name="iban" autocomplete="off" />
          </alef-form-field>
        </form>
        <button alef-dialog-actions alef-button type="submit" form="dialog-account">Opslaan</button>
        <button alef-dialog-actions alef-button appearance="secondary" type="button" (click)="open = false">Annuleren</button>
      </alef-dialog>
    `})},V={...B,name:`Test: formulier erin`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let{dialog:t}=await openWith(e,`Rekeningnummer wijzigen`),n=k(t).getByRole(`textbox`,{name:`IBAN`});await D.type(n,`NL91`),await clickBackdrop(t),await T(t.open).toBe(!0),await T(n).toHaveValue(`NL91`),await D.click(k(t).getByRole(`button`,{name:`Opslaan`})),await waitUntilClosed(t),{dialog:t}=await openWith(e,`Rekeningnummer wijzigen`),t.requestClose(),await waitUntilClosed(t)}},H={name:`Sluit via achtergrond`,parameters:{controls:{disable:!0},...s(`
      <alef-dialog [(open)]="open" closeOnBackdrop heading="Openingstijden" closeLabel="Sluiten">
        <p alef-paragraph>De balie is op werkdagen open van 9.00 tot 17.00 uur.</p>
      </alef-dialog>
    `)},render:()=>({props:{open:!1},template:`
      <button alef-button type="button" (click)="open = true">Openingstijden</button>
      <alef-dialog [(open)]="open" closeOnBackdrop heading="Openingstijden" closeLabel="Sluiten">
        <p alef-paragraph>De balie is op werkdagen open van 9.00 tot 17.00 uur.</p>
      </alef-dialog>
    `})},U={...H,name:`Test: sluit via achtergrond`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let{opener:t,dialog:n}=await openWith(e,`Openingstijden`),r=n.querySelector(`p`);await D.click(r),await T(n.open).toBe(!0),await E.pointerDown(r),await E.click(n,{clientX:2,clientY:2}),await T(n.open).toBe(!0),await clickBackdrop(n),await waitUntilClosed(n),await T(t).toHaveFocus()}},W={name:`Lange inhoud`,parameters:{controls:{disable:!0},...s(`
      <alef-dialog [(open)]="open" heading="Voorwaarden" closeLabel="Sluiten">
        <p alef-paragraph>…</p>
        <button alef-dialog-actions alef-button type="button" (click)="open = false">Akkoord</button>
      </alef-dialog>
    `)},render:()=>({props:{open:!1},template:`
      <button alef-button type="button" (click)="open = true">Voorwaarden lezen</button>
      <alef-dialog [(open)]="open" heading="Voorwaarden" closeLabel="Sluiten">
        ${j}
        <button alef-dialog-actions alef-button type="button" (click)="open = false">Akkoord</button>
      </alef-dialog>
    `})},G={...W,name:`Test: lange inhoud`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=e.ownerDocument.defaultView,{dialog:n}=await openWith(e,`Voorwaarden lezen`),r=n.querySelector(`.alef-dialog__body`),i=k(n).getByRole(`button`,{name:`Akkoord`});await T(r.scrollHeight).toBeGreaterThan(r.clientHeight),await T(n.scrollHeight).toBeLessThanOrEqual(n.clientHeight+1),await T(i.getBoundingClientRect().bottom).toBeLessThanOrEqual(t.innerHeight),await T(k(n).getByRole(`button`,{name:`Sluiten`}).getBoundingClientRect().top).toBeGreaterThanOrEqual(0),await O(()=>T(r).toHaveAttribute(`tabindex`,`0`)),await D.tab(),await T(r).toHaveFocus(),await T(getComputedStyle(r).outlineStyle).not.toBe(`none`),n.requestClose(),await waitUntilClosed(n)}},K={name:`Test: venster in venster en verwijderen`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0},...s(`<alef-dialog [(open)]="open" heading="Venster" closeLabel="Sluiten">…</alef-dialog>`)},render:()=>({props:{first:!1,second:!1,present:!0},template:`
      <button alef-button type="button" (click)="first = true; present = true">Eerste venster</button>
      @if (present) {
        <alef-dialog [(open)]="first" heading="Eerste" closeLabel="Sluiten">
          <button alef-button type="button" (click)="second = true">Tweede venster</button>
          <button alef-button appearance="secondary" type="button" (click)="present = false">Verwijder</button>
        </alef-dialog>
      }
      <alef-dialog [(open)]="second" heading="Tweede" closeLabel="Sluiten tweede">
        <p alef-paragraph>Inhoud.</p>
      </alef-dialog>
    `}),play:async({canvasElement:e})=>{let t=e.ownerDocument.documentElement,{opener:n,dialog:r}=await openWith(e,`Eerste venster`),i=k(r).getByRole(`button`,{name:`Tweede venster`});await D.click(i),await O(()=>T(e.querySelectorAll(`dialog[open]`)).toHaveLength(2));let a=panels(e)[1];a.requestClose(),await waitUntilClosed(a),await T(i).toHaveFocus(),await T(getComputedStyle(t).overflow).toBe(`hidden`),await D.click(k(r).getByRole(`button`,{name:`Verwijder`})),await O(()=>T(r.isConnected).toBe(!1)),await T(getComputedStyle(t).overflow).not.toBe(`hidden`),await T(n).toHaveFocus()}},q={name:`In de praktijk`,parameters:{controls:{disable:!0},...s(`
      <button alef-button appearance="secondary" type="button" (click)="open = true">Filters</button>

      <alef-dialog [(open)]="open" placement="end" heading="Filters" closeLabel="Filters sluiten">
        <alef-fieldset legend="Belastingjaar">…</alef-fieldset>
        <button alef-dialog-actions alef-button type="button" (click)="apply()">Toon resultaten</button>
      </alef-dialog>
    `)},render:()=>({props:{open:!1,years:[`2026`,`2025`,`2024`]},template:`
      <button alef-button appearance="secondary" type="button" (click)="open = true">Filters</button>
      <alef-dialog [(open)]="open" placement="end" heading="Filters" closeLabel="Filters sluiten">
        <alef-fieldset legend="Belastingjaar">
          @for (year of years; track year) {
            <div style="display: flex; align-items: center">
              <input type="checkbox" alef-checkbox id="dialog-year-{{ year }}" />
              <label alef-form-label type="checkbox" for="dialog-year-{{ year }}">{{ year }}</label>
            </div>
          }
        </alef-fieldset>
        <button alef-dialog-actions alef-button type="button" (click)="open = false">Toon resultaten</button>
      </alef-dialog>
    `})},J={...q,name:`Test: in de praktijk`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let{dialog:t}=await openWith(e,`Filters`);await D.click(k(t).getByRole(`checkbox`,{name:`2025`})),await T(k(t).getByRole(`checkbox`,{name:`2025`})).toBeChecked(),await D.click(k(t).getByRole(`button`,{name:`Toon resultaten`})),await waitUntilClosed(t)}},Y=`inkomstenbelastingvoorlopigeaanslagherinneringsbericht`,X={name:`Smal`,globals:{viewport:{value:`narrow`}},parameters:{controls:{disable:!0},viewport:{options:{narrow:{name:`320 bij 400`,styles:{width:`320px`,height:`400px`}}}},...s(`
      <alef-dialog [(open)]="open" heading="Voorlopigeaanslag" closeLabel="Sluiten">
        …
      </alef-dialog>
    `)},render:()=>({props:{open:!1},template:`
      <button alef-button type="button" (click)="open = true">Aanslag wijzigen</button>
      <alef-dialog [(open)]="open" heading="Voorlopigeaanslaginkomstenbelasting wijzigen" closeLabel="Sluiten">
        <p alef-paragraph>Controleer het kenmerk ${Y}.</p>
        ${j}
        <button alef-dialog-actions alef-button type="button">Wijziging versturen</button>
        <button alef-dialog-actions alef-button appearance="secondary" type="button" (click)="open = false">Niets wijzigen</button>
      </alef-dialog>
    `})},Z={...X,name:`Test: smal`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=e.ownerDocument.defaultView,{dialog:n}=await openWith(e,`Aanslag wijzigen`),r=n.getBoundingClientRect(),i=n.querySelector(`.alef-dialog__body`);await T(t.innerWidth).toBe(320),await T(r.left).toBeGreaterThanOrEqual(0),await T(r.right).toBeLessThanOrEqual(t.innerWidth),await T(r.bottom).toBeLessThanOrEqual(t.innerHeight),await T(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth),await T(i.scrollWidth).toBeLessThanOrEqual(i.clientWidth);for(let e of[`Sluiten`,`Wijziging versturen`,`Niets wijzigen`]){let t=k(n).getByRole(`button`,{name:e});t.scrollIntoView({block:`nearest`}),await T(t.getBoundingClientRect().top).toBeGreaterThanOrEqual(r.top),await T(t.getBoundingClientRect().bottom).toBeLessThanOrEqual(r.bottom)}n.scrollTop=0,n.requestClose(),await waitUntilClosed(n)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>l(d(C,{caption:`Tokens die de CSS van de dialog gebruikt`,tokenPrefix:A,referencedSummary:`Andere tokens die de dialog gebruikt`})),play:async({canvasElement:e})=>{let t=u(C);await T(t.length).toBeGreaterThan(0);for(let n of t)await T(tokenValue(e,n.name),n.name).not.toBe(``)}},$=[`Standard`,`StandardTest`,`Placement`,`PlacementTest`,`Actions`,`ActionsTest`,`Form`,`FormTest`,`BackdropClose`,`BackdropCloseTest`,`LongContent`,`LongContentTest`,`Behaviour`,`Practice`,`PracticeTest`,`Narrow`,`NarrowTest`,`Tokens`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...Standard,
  name: 'Test: standaard',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.ownerDocument.documentElement;
    const closed = panels(canvasElement)[0];

    // Gesloten is er niets te zien.
    await expect(getComputedStyle(closed).display).toBe('none');

    let { opener, dialog } = await openWith(canvasElement, 'Uitleg over de aangifte');

    await expect(dialog.matches(':modal')).toBe(true);
    await expect(canvas.getByRole('dialog', { name: 'Uitleg over de aangifte' })).toBe(dialog);
    await expect(canvas.getByText('Het venster is open.')).toBeInTheDocument();
    // De eerste focus gaat naar de sluitknop.
    const close = within(dialog).getByRole('button', { name: 'Sluiten' });

    await expect(close).toHaveFocus();
    await expect(close.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
    // De pagina erachter schuift niet.
    await expect(getComputedStyle(root).overflow).toBe('hidden');
    // Zonder knoppen geen lege rij.
    await expect(getComputedStyle(dialog.querySelector('.alef-dialog__actions')!).display).toBe(
      'none',
    );

    // requestClose doet wat Escape doet: eerst cancel, dan close. Een nagebootste toets doet dat niet.
    dialog.requestClose();
    await waitFor(() => expect(canvas.getByText('Het venster is dicht.')).toBeInTheDocument());
    await expect(dialog.open).toBe(false);
    await expect(opener).toHaveFocus();
    await expect(getComputedStyle(root).overflow).not.toBe('hidden');

    // Daarna opent het weer, en de sluitknop sluit het.
    ({ opener, dialog } = await openWith(canvasElement, 'Uitleg over de aangifte'));
    await userEvent.click(within(dialog).getByRole('button', { name: 'Sluiten' }));
    await waitUntilClosed(dialog);
    await expect(opener).toHaveFocus();

    // Standaard sluit een klik op de achtergrond niet.
    ({ dialog } = await openWith(canvasElement, 'Uitleg over de aangifte'));
    await clickBackdrop(dialog);
    await expect(dialog.open).toBe(true);
    dialog.requestClose();
    await waitUntilClosed(dialog);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Plaats',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-dialog [(open)]="open" placement="end" heading="Filters" closeLabel="Sluiten">
        …
      </alef-dialog>
    \`),
  },
  render: () => ({
    props: { placements, open: {} as Record<string, boolean> },
    template: \`
      <alef-row gap="md">
        @for (item of placements; track item.placement) {
          <button alef-button appearance="secondary" type="button" (click)="open[item.placement] = true">{{ item.button }}</button>
        }
      </alef-row>
      @for (item of placements; track item.placement) {
        <alef-dialog
          [open]="open[item.placement] ?? false"
          (openChange)="open[item.placement] = $event"
          [placement]="item.placement"
          [heading]="item.button"
          closeLabel="Sluiten"
        >
          <p alef-paragraph>Dit venster staat op de plaats <code>{{ item.placement }}</code>.</p>
        </alef-dialog>
      }
    \`,
  }),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...Placement,
  name: 'Test: plaats',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const view = canvasElement.ownerDocument.defaultView!;
    const root = canvasElement.ownerDocument.documentElement;

    for (const rtl of [false, true]) {
      canvasElement.dir = rtl ? 'rtl' : 'ltr';

      for (const { placement, button } of placements) {
        const { dialog } = await openWith(canvasElement, button);
        const box = dialog.getBoundingClientRect();
        const width = root.clientWidth;
        const height = view.innerHeight;
        const atLeft = Math.abs(box.left) <= 1;
        const atRight = Math.abs(box.right - width) <= 1;

        if (placement === 'center') {
          await expect(Math.abs(box.left - (width - box.right))).toBeLessThanOrEqual(1);
          await expect(Math.abs(box.top - (height - box.bottom))).toBeLessThanOrEqual(1);
        } else if (placement === 'bottom') {
          await expect(Math.abs(box.bottom - height)).toBeLessThanOrEqual(1);
          await expect(atLeft && atRight).toBe(true);
        } else {
          await expect(Math.abs(box.height - height)).toBeLessThanOrEqual(1);
          await expect((placement === 'start') !== rtl ? atLeft : atRight).toBe(true);
        }

        dialog.requestClose();
        await waitUntilClosed(dialog);
      }
    }

    canvasElement.removeAttribute('dir');
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Met knoppen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-dialog [(open)]="open" heading="Aangifte versturen?" closeLabel="Sluiten">
        <p alef-paragraph>Na het versturen kunt u de aangifte niet meer wijzigen.</p>
        <button alef-dialog-actions alef-button type="button" (click)="send()">Versturen</button>
        <button alef-dialog-actions alef-button appearance="secondary" type="button" (click)="open = false">
          Annuleren
        </button>
      </alef-dialog>
    \`),
  },
  render: () => ({
    props: { open: false, sent: false },
    template: \`
      <alef-stack gap="md">
        <div><button alef-button type="button" (click)="open = true; sent = false">Aangifte versturen</button></div>
        @if (sent) {
          <p alef-paragraph role="status">Uw aangifte is verstuurd.</p>
        }
      </alef-stack>
      <alef-dialog [(open)]="open" heading="Aangifte versturen?" closeLabel="Sluiten">
        <p alef-paragraph>Na het versturen kunt u de aangifte niet meer wijzigen.</p>
        <button alef-dialog-actions alef-button type="button" (click)="open = false; sent = true">Versturen</button>
        <button alef-dialog-actions alef-button appearance="secondary" type="button" (click)="open = false">Annuleren</button>
      </alef-dialog>
    \`,
  }),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...Actions,
  name: 'Test: met knoppen',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = await openWith(canvasElement, 'Aangifte versturen');

    const { opener } = first;
    let { dialog } = first;

    // De knoppen staan onder de inhoud.
    await expect(
      within(dialog).getByRole('button', { name: 'Versturen' }).getBoundingClientRect().top,
    ).toBeGreaterThan(dialog.querySelector('p')!.getBoundingClientRect().bottom);

    await userEvent.click(within(dialog).getByRole('button', { name: 'Annuleren' }));
    await waitUntilClosed(dialog);
    await expect(opener).toHaveFocus();
    await expect(canvas.queryByRole('status')).toBeNull();

    ({ dialog } = await openWith(canvasElement, 'Aangifte versturen'));
    await userEvent.click(within(dialog).getByRole('button', { name: 'Versturen' }));
    await waitUntilClosed(dialog);
    await expect(canvas.getByRole('status')).toHaveTextContent('Uw aangifte is verstuurd.');
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Formulier erin',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-dialog [(open)]="open" heading="Rekeningnummer wijzigen" closeLabel="Sluiten">
        <form id="account" (submit)="save($event)">
          <alef-form-field label="IBAN">
            <input alef-textbox name="iban" autocomplete="off" />
          </alef-form-field>
        </form>
        <button alef-dialog-actions alef-button type="submit" form="account">Opslaan</button>
      </alef-dialog>
    \`),
  },
  render: () => ({
    props: { open: false },
    template: \`
      <button alef-button type="button" (click)="open = true">Rekeningnummer wijzigen</button>
      <alef-dialog [(open)]="open" heading="Rekeningnummer wijzigen" closeLabel="Sluiten">
        <form id="dialog-account" (submit)="$event.preventDefault(); open = false">
          <alef-form-field label="IBAN" hint="Het nummer begint met NL.">
            <input alef-textbox name="iban" autocomplete="off" />
          </alef-form-field>
        </form>
        <button alef-dialog-actions alef-button type="submit" form="dialog-account">Opslaan</button>
        <button alef-dialog-actions alef-button appearance="secondary" type="button" (click)="open = false">Annuleren</button>
      </alef-dialog>
    \`,
  }),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...Form,
  name: 'Test: formulier erin',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    let { dialog } = await openWith(canvasElement, 'Rekeningnummer wijzigen');
    const field = within(dialog).getByRole('textbox', { name: 'IBAN' });

    await userEvent.type(field, 'NL91');
    // Een klik op de achtergrond gooit de invoer niet weg.
    await clickBackdrop(dialog);
    await expect(dialog.open).toBe(true);
    await expect(field).toHaveValue('NL91');

    await userEvent.click(within(dialog).getByRole('button', { name: 'Opslaan' }));
    await waitUntilClosed(dialog);

    ({ dialog } = await openWith(canvasElement, 'Rekeningnummer wijzigen'));
    dialog.requestClose();
    await waitUntilClosed(dialog);
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Sluit via achtergrond',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-dialog [(open)]="open" closeOnBackdrop heading="Openingstijden" closeLabel="Sluiten">
        <p alef-paragraph>De balie is op werkdagen open van 9.00 tot 17.00 uur.</p>
      </alef-dialog>
    \`),
  },
  render: () => ({
    props: { open: false },
    template: \`
      <button alef-button type="button" (click)="open = true">Openingstijden</button>
      <alef-dialog [(open)]="open" closeOnBackdrop heading="Openingstijden" closeLabel="Sluiten">
        <p alef-paragraph>De balie is op werkdagen open van 9.00 tot 17.00 uur.</p>
      </alef-dialog>
    \`,
  }),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...BackdropClose,
  name: 'Test: sluit via achtergrond',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const { opener, dialog } = await openWith(canvasElement, 'Openingstijden');
    const text = dialog.querySelector('p')!;

    // Klikken in het venster sluit niet.
    await userEvent.click(text);
    await expect(dialog.open).toBe(true);

    // Indrukken in het venster en loslaten erbuiten, zoals bij tekst selecteren, sluit niet.
    await fireEvent.pointerDown(text);
    await fireEvent.click(dialog, { clientX: 2, clientY: 2 });
    await expect(dialog.open).toBe(true);

    await clickBackdrop(dialog);
    await waitUntilClosed(dialog);
    await expect(opener).toHaveFocus();
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Lange inhoud',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-dialog [(open)]="open" heading="Voorwaarden" closeLabel="Sluiten">
        <p alef-paragraph>…</p>
        <button alef-dialog-actions alef-button type="button" (click)="open = false">Akkoord</button>
      </alef-dialog>
    \`),
  },
  render: () => ({
    props: { open: false },
    template: \`
      <button alef-button type="button" (click)="open = true">Voorwaarden lezen</button>
      <alef-dialog [(open)]="open" heading="Voorwaarden" closeLabel="Sluiten">
        \${longText}
        <button alef-dialog-actions alef-button type="button" (click)="open = false">Akkoord</button>
      </alef-dialog>
    \`,
  }),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...LongContent,
  name: 'Test: lange inhoud',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const view = canvasElement.ownerDocument.defaultView!;
    const { dialog } = await openWith(canvasElement, 'Voorwaarden lezen');
    const body = dialog.querySelector<HTMLElement>('.alef-dialog__body')!;
    const agree = within(dialog).getByRole('button', { name: 'Akkoord' });

    // Alleen de inhoud schuift. Titel, sluitknop en knoppen blijven in beeld.
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    await expect(dialog.scrollHeight).toBeLessThanOrEqual(dialog.clientHeight + 1);
    await expect(agree.getBoundingClientRect().bottom).toBeLessThanOrEqual(view.innerHeight);
    await expect(
      within(dialog).getByRole('button', { name: 'Sluiten' }).getBoundingClientRect().top,
    ).toBeGreaterThanOrEqual(0);

    // Met het toetsenbord te schuiven: het gebied staat in de tabvolgorde.
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));
    await userEvent.tab();
    await expect(body).toHaveFocus();
    await expect(getComputedStyle(body).outlineStyle).not.toBe('none');

    dialog.requestClose();
    await waitUntilClosed(dialog);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Test: venster in venster en verwijderen',
  // Alleen een test: een venster vanuit een venster raden we niet aan.
  tags: ['!dev', '!autodocs'],
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-dialog [(open)]="open" heading="Venster" closeLabel="Sluiten">…</alef-dialog>\`),
  },
  render: () => ({
    props: { first: false, second: false, present: true },
    template: \`
      <button alef-button type="button" (click)="first = true; present = true">Eerste venster</button>
      @if (present) {
        <alef-dialog [(open)]="first" heading="Eerste" closeLabel="Sluiten">
          <button alef-button type="button" (click)="second = true">Tweede venster</button>
          <button alef-button appearance="secondary" type="button" (click)="present = false">Verwijder</button>
        </alef-dialog>
      }
      <alef-dialog [(open)]="second" heading="Tweede" closeLabel="Sluiten tweede">
        <p alef-paragraph>Inhoud.</p>
      </alef-dialog>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.ownerDocument.documentElement;
    const { opener, dialog } = await openWith(canvasElement, 'Eerste venster');
    const next = within(dialog).getByRole('button', { name: 'Tweede venster' });

    await userEvent.click(next);
    await waitFor(() => expect(canvasElement.querySelectorAll('dialog[open]')).toHaveLength(2));

    const second = panels(canvasElement)[1];

    // Pas als het laatste venster sluit, schuift de pagina weer.
    second.requestClose();
    await waitUntilClosed(second);
    await expect(next).toHaveFocus();
    await expect(getComputedStyle(root).overflow).toBe('hidden');

    // Verwijderd terwijl het open is: geen vergrendelde pagina en de focus terug.
    await userEvent.click(within(dialog).getByRole('button', { name: 'Verwijder' }));
    await waitFor(() => expect(dialog.isConnected).toBe(false));
    await expect(getComputedStyle(root).overflow).not.toBe('hidden');
    await expect(opener).toHaveFocus();
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button appearance="secondary" type="button" (click)="open = true">Filters</button>

      <alef-dialog [(open)]="open" placement="end" heading="Filters" closeLabel="Filters sluiten">
        <alef-fieldset legend="Belastingjaar">…</alef-fieldset>
        <button alef-dialog-actions alef-button type="button" (click)="apply()">Toon resultaten</button>
      </alef-dialog>
    \`),
  },
  render: () => ({
    props: { open: false, years: ['2026', '2025', '2024'] },
    template: \`
      <button alef-button appearance="secondary" type="button" (click)="open = true">Filters</button>
      <alef-dialog [(open)]="open" placement="end" heading="Filters" closeLabel="Filters sluiten">
        <alef-fieldset legend="Belastingjaar">
          @for (year of years; track year) {
            <div style="display: flex; align-items: center">
              <input type="checkbox" alef-checkbox id="dialog-year-{{ year }}" />
              <label alef-form-label type="checkbox" for="dialog-year-{{ year }}">{{ year }}</label>
            </div>
          }
        </alef-fieldset>
        <button alef-dialog-actions alef-button type="button" (click)="open = false">Toon resultaten</button>
      </alef-dialog>
    \`,
  }),
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...Practice,
  name: 'Test: in de praktijk',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const { dialog } = await openWith(canvasElement, 'Filters');

    await userEvent.click(within(dialog).getByRole('checkbox', { name: '2025' }));
    await expect(within(dialog).getByRole('checkbox', { name: '2025' })).toBeChecked();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Toon resultaten' }));
    await waitUntilClosed(dialog);
  },
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  globals: { viewport: { value: 'narrow' } },
  parameters: {
    controls: { disable: true },
    viewport: {
      options: { narrow: { name: '320 bij 400', styles: { width: '320px', height: '400px' } } },
    },
    ...usage(\`
      <alef-dialog [(open)]="open" heading="Voorlopigeaanslag" closeLabel="Sluiten">
        …
      </alef-dialog>
    \`),
  },
  render: () => ({
    props: { open: false },
    template: \`
      <button alef-button type="button" (click)="open = true">Aanslag wijzigen</button>
      <alef-dialog [(open)]="open" heading="Voorlopigeaanslaginkomstenbelasting wijzigen" closeLabel="Sluiten">
        <p alef-paragraph>Controleer het kenmerk \${longWord}.</p>
        \${longText}
        <button alef-dialog-actions alef-button type="button">Wijziging versturen</button>
        <button alef-dialog-actions alef-button appearance="secondary" type="button" (click)="open = false">Niets wijzigen</button>
      </alef-dialog>
    \`,
  }),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...Narrow,
  name: 'Test: smal',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const view = canvasElement.ownerDocument.defaultView!;
    const { dialog } = await openWith(canvasElement, 'Aanslag wijzigen');
    const box = dialog.getBoundingClientRect();
    const body = dialog.querySelector<HTMLElement>('.alef-dialog__body')!;

    await expect(view.innerWidth).toBe(320);
    await expect(box.left).toBeGreaterThanOrEqual(0);
    await expect(box.right).toBeLessThanOrEqual(view.innerWidth);
    await expect(box.bottom).toBeLessThanOrEqual(view.innerHeight);
    await expect(dialog.scrollWidth).toBeLessThanOrEqual(dialog.clientWidth);
    await expect(body.scrollWidth).toBeLessThanOrEqual(body.clientWidth);

    // Titel, sluitknop en knoppen zijn bereikbaar: in beeld, of het hele venster schuift.
    for (const name of ['Sluiten', 'Wijziging versturen', 'Niets wijzigen']) {
      const button = within(dialog).getByRole('button', { name });

      button.scrollIntoView({ block: 'nearest' });
      await expect(button.getBoundingClientRect().top).toBeGreaterThanOrEqual(box.top);
      await expect(button.getBoundingClientRect().bottom).toBeLessThanOrEqual(box.bottom);
    }

    dialog.scrollTop = 0;
    dialog.requestClose();
    await waitUntilClosed(dialog);
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(dialogCss, {
        caption: 'Tokens die de CSS van de dialog gebruikt',
        tokenPrefix,
        referencedSummary: 'Andere tokens die de dialog gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(dialogCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{X as a,P as c,init_dialog_stories as d,W as i,Q as l,H as n,I as o,B as r,q as s,R as t,w as u};