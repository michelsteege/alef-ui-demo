import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{Et as o,k as s,x as c}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as l,f as u,i as ee,p as d}from"./demo-ZXca7VzM.js";import{_ as f,g as p,i as te,r as ne,s as m}from"./token-table-Da4cu57c.js";import{n as h,t as g}from"./heading-COH_HhEI.js";import{n as _,t as v}from"./stack-DZzzM-NK.js";import{n as re,t as ie}from"./button-DSy3ZWRm.js";import{n as ae,t as y}from"./dialog-A1cOCBKK.js";import{n as b,t as x}from"./error-summary-D9CKmrjO.js";import{n as S,t as C}from"./combobox-2kkF8WiU.js";import{n as w,t as T}from"./combobox-DHosdoJu.js";var E=t({Behaviour:()=>X,Disabled:()=>U,FollowsField:()=>Q,InDialog:()=>K,InDialogBehaviour:()=>q,LongList:()=>W,Narrow:()=>G,Practice:()=>J,ServerSearch:()=>B,Standard:()=>R,Tokens:()=>Z,WithDescription:()=>z,WithError:()=>H,__namedExportsOrder:()=>$,default:()=>L}),D,O,k,A,j,rootOf,M,N,P,townCount,resultCount,F,I,comboboxOf,names,L,gapOf,R,z,serverSearch,B,V,H,U,W,G,K,q,practiceForm,J,behaviourHost,Y,X,Z,Q,$;function init_combobox_stories(){return(init_combobox_stories=e((()=>{r(),c(),a(),u(),f(),m(),re(),ae(),b(),h(),_(),S(),w(),n(),{expect:D,fn:O,userEvent:k,waitFor:A,within:j}=__STORYBOOK_MODULE_TEST__,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),M=`Alkmaar.Almere.Amersfoort.Amstelveen.Amsterdam.Apeldoorn.Arnhem.Assen.Breda.Delft.Den Haag.Deventer.Dordrecht.Eindhoven.Emmen.Enschede.Gouda.Groningen.Haarlem.Heerlen.Leeuwarden.Leiden.Maastricht.Middelburg.Nijmegen.Rotterdam.Súdwest-Fryslân.Tilburg.Utrecht.Venlo.Zwolle`.split(`.`).map(e=>({value:e.toLowerCase().replaceAll(` `,`-`),label:e})),N=[{value:`phone`,label:`Bellen`,description:`Op werkdagen van 8.00 tot 20.00 uur`},{value:`letter`,label:`Brief`,description:`Antwoord binnen vier weken`},{value:`desk`,label:`Balie`,description:`Alleen op afspraak`},{value:`chat`,label:`Chatten`,description:`Nu niet beschikbaar`,disabled:!0},{value:`message`,label:`Bericht in Mijn omgeving`,description:`Antwoord binnen twee weken`}],P=Array.from({length:500},(e,t)=>({value:String(t+1),label:`Aanslag ${String(t+1).padStart(3,`0`)}`})),townCount=e=>e===1?`1 gemeente gevonden`:`${e} gemeenten gevonden`,resultCount=e=>e===1?`1 resultaat`:`${e} resultaten`,F=`toggleLabel="Toon gemeenten" emptyText="Geen gemeente gevonden" [resultText]="townCount"`,I=`
  <alef-combobox
    label="Gemeente"
    hint="Typ de eerste letters"
    [options]="towns"
    [(value)]="town"
    toggleLabel="Toon gemeenten"
    emptyText="Geen gemeente gevonden"
    [resultText]="townCount"
  />

  <!-- townCount = (count: number) => count === 1 ? '1 gemeente gevonden' : count + ' gemeenten gevonden'; -->
`,comboboxOf=(e,t)=>{let n=j(e).getByRole(`combobox`,{name:t}),r=n.closest(`alef-combobox`),i=r.querySelector(`.alef-combobox__popup`),options=()=>Array.from(i.querySelectorAll(`[role="option"]`)),activeName=()=>document.getElementById(n.getAttribute(`aria-activedescendant`)??``)?.querySelector(`.alef-combobox__name`)?.textContent?.trim()??``,open=()=>i.matches(`:popover-open`),status=()=>r.querySelector(`[role="status"]`).textContent.trim();return{field:n,host:r,popup:i,options,activeName,open,status}},names=e=>e.map(e=>e.querySelector(`.alef-combobox__name`).textContent.trim()),L={title:`Molecules/Combobox`,component:C,decorators:[i({imports:[C,ie,y,x,g,v]})],parameters:{...d(I)},args:{label:`Gemeente`,hint:`Typ de eerste letters`,error:``,emptyText:`Geen gemeente gevonden`,toggleLabel:`Toon gemeenten`,disabled:!1,required:!1},render:e=>({props:{...e,towns:M,townCount},template:`
      <alef-combobox
        [label]="label"
        [hint]="hint"
        [error]="error"
        [options]="towns"
        [emptyText]="emptyText"
        [resultText]="townCount"
        [toggleLabel]="toggleLabel"
        [disabled]="disabled"
        [required]="required"
      />
    `})},gapOf=(e,t)=>{let n=e.parentElement.getBoundingClientRect(),r=t.getBoundingClientRect();return Math.min(Math.abs(r.top-n.bottom),Math.abs(n.top-r.bottom))},R={name:`Standaard`,play:async({canvasElement:e})=>{let{field:t,popup:n,options:r,activeName:i,open:a,status:o}=comboboxOf(e,`Gemeente`);await D(t).toHaveAccessibleDescription(`Typ de eerste letters`),await D(t).toHaveAttribute(`aria-expanded`,`false`),await D(t).toHaveAttribute(`aria-autocomplete`,`list`),await k.type(t,`ams`),await A(()=>D(a()).toBe(!0)),await D(t).toHaveAttribute(`aria-expanded`,`true`),await D(names(r())).toEqual([`Amstelveen`,`Amsterdam`]),await D(r()[0].querySelector(`.alef-combobox__match`)).toHaveTextContent(`Ams`),await D(r()[0]).toHaveAccessibleName(`Amstelveen`),await D(t).not.toHaveAttribute(`aria-activedescendant`),await A(()=>D(o()).toBe(`2 gemeenten gevonden`));let s=t.parentElement.getBoundingClientRect(),c=n.getBoundingClientRect();await D(Math.abs(c.width-s.width)).toBeLessThan(1),await A(()=>D(gapOf(t,n)).toBe(4)),await k.keyboard(`{ArrowDown}{ArrowDown}`),await D(i()).toBe(`Amsterdam`),await D(t).toHaveFocus(),await k.keyboard(`{Enter}`),await D(t).toHaveValue(`Amsterdam`),await D(t).toHaveAttribute(`aria-expanded`,`false`),await D(a()).toBe(!1),await k.keyboard(`{ArrowDown}`),await A(()=>D(r().length).toBe(M.length)),await D(i()).toBe(`Amsterdam`),await D(r()[4]).toHaveAttribute(`aria-selected`,`true`),await k.keyboard(`{Escape}`),await D(a()).toBe(!1)}},z={name:`Met omschrijving`,parameters:{controls:{disable:!0},...d(`
      <alef-combobox
        label="Contact"
        [options]="[
          { value: 'phone', label: 'Bellen', description: 'Op werkdagen van 8.00 tot 20.00 uur' },
          { value: 'chat', label: 'Chatten', description: 'Nu niet beschikbaar', disabled: true },
        ]"
        …
      />
    `)},render:()=>({props:{contacts:N,resultCount},template:`<alef-combobox label="Hoe wilt u contact?" [options]="contacts" toggleLabel="Toon keuzes" emptyText="Niets gevonden" [resultText]="resultCount" />`}),play:async({canvasElement:e})=>{let t=j(e),{field:n,options:r,activeName:i,open:a}=comboboxOf(e,`Hoe wilt u contact?`);await k.click(t.getByRole(`button`,{name:`Toon keuzes`})),await A(()=>D(a()).toBe(!0)),await D(n).toHaveFocus(),await D(r()[0]).toHaveAccessibleName(/^Bellen\s*Op werkdagen van 8\.00 tot 20\.00 uur$/),await k.keyboard(`{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}`),await D(i()).toBe(`Chatten`),await D(r()[3]).toHaveAttribute(`aria-disabled`,`true`),await k.keyboard(`{Enter}`),await D(a()).toBe(!0),await D(n).toHaveValue(``),await k.click(r()[1]),await D(n).toHaveValue(`Brief`),await D(n).toHaveFocus(),await k.click(t.getByRole(`button`,{name:`Toon keuzes`})),await A(()=>D(r()[1]).toHaveAttribute(`aria-selected`,`true`))}},serverSearch=()=>{let e=o([]),t=o(!1),n,search=r=>{clearTimeout(n),t.set(!0),n=setTimeout(()=>{let n=r.trim().toLowerCase();e.set(M.filter(e=>e.label.toLowerCase().startsWith(n))),t.set(!1)},300)};return{options:e,loading:t,search}},B={name:`Zoeken op een server`,parameters:{controls:{disable:!0},...d(`
      <alef-combobox
        label="Gemeente"
        filter="none"
        [options]="options()"
        [loading]="loading()"
        loadingText="Zoeken…"
        (queryChange)="search($event)"
        [(value)]="town"
        emptyText="Geen gemeente gevonden"
        [resultText]="townCount"
      />
    `)},render:()=>({props:{server:serverSearch(),townCount},template:`
      <alef-combobox label="Gemeente" filter="none" [options]="server.options()" [loading]="server.loading()"
        loadingText="Zoeken…" (queryChange)="server.search($event)" ${F} />
    `}),play:async({canvasElement:e})=>{let{field:t,popup:n,options:r,open:i}=comboboxOf(e,`Gemeente`);await k.type(t,`ut`),await A(()=>D(i()).toBe(!0)),await D(n).toHaveTextContent(`Zoeken…`),await D(t).toHaveAttribute(`aria-expanded`,`false`),await A(()=>D(names(r())).toEqual([`Utrecht`])),await D(t).toHaveAttribute(`aria-expanded`,`true`),await k.keyboard(`{ArrowDown}{Enter}`),await D(t).toHaveValue(`Utrecht`)}},V=`Kies een gemeente uit de lijst.`,H={name:`Fout`,args:{error:V},parameters:{...d(`
      <alef-combobox
        label="Gemeente"
        [error]="town() === null ? 'Kies een gemeente uit de lijst.' : ''"
        [(value)]="town"
        …
      />
    `)},render:e=>({props:{...e,towns:M,townCount},template:`<alef-combobox [label]="label" [hint]="hint" [error]="error" [options]="towns" query="Utreg" ${F} />`}),play:async({canvasElement:e})=>{let{field:t}=comboboxOf(e,`Gemeente`);await D(t).toHaveValue(`Utreg`),await D(t).toHaveAttribute(`aria-invalid`,`true`),await D(t).toHaveAccessibleDescription(`Typ de eerste letters ${V}`)}},U={name:`Uitgeschakeld`,args:{disabled:!0},parameters:{...d(`
      <alef-combobox label="Gemeente" [options]="towns" value="utrecht" disabled … />
    `)},render:e=>({props:{...e,towns:M,townCount},template:`<alef-combobox [label]="label" [hint]="hint" [options]="towns" value="utrecht" [disabled]="disabled" ${F} />`}),play:async({canvasElement:e})=>{let{field:t}=comboboxOf(e,`Gemeente`);await D(t).toBeDisabled(),await D(t).toHaveValue(`Utrecht`),await D(j(e).getByRole(`button`,{name:`Toon gemeenten`})).toBeDisabled()}},W={name:`Lange lijst`,parameters:{controls:{disable:!0},...d(`
      <alef-combobox
        label="Aanslag"
        moreText="Typ verder voor meer aanslagen"
        hint="Typ het nummer. De lijst toont er hoogstens 50."
        [options]="assessments"
        …
      />
    `)},render:()=>({props:{assessments:P,resultCount},template:`<alef-combobox label="Aanslag" hint="Typ het nummer. De lijst toont er hoogstens 50." [options]="assessments" moreText="Typ verder voor meer aanslagen" toggleLabel="Toon aanslagen" emptyText="Geen aanslag gevonden" [resultText]="resultCount" />`}),play:async({canvasElement:e})=>{let{field:t,popup:n,options:r,activeName:i,status:a}=comboboxOf(e,`Aanslag`),o=n.querySelector(`[role="listbox"]`);await k.click(t),await A(()=>D(r().length).toBe(50)),await A(()=>D(a()).toBe(`500 resultaten`)),await D(j(e).getByText(`Typ verder voor meer aanslagen`)).toBeVisible(),await D(o.scrollHeight).toBeGreaterThan(o.clientHeight),await k.keyboard(`{ArrowUp}{ArrowUp}{ArrowUp}`);let inView=()=>{let e=document.getElementById(t.getAttribute(`aria-activedescendant`)).getBoundingClientRect(),n=o.getBoundingClientRect();return e.top>=n.top-1&&e.bottom<=n.bottom+1};await A(()=>D(i()).toBe(`Aanslag 048`)),await A(()=>D(inView()).toBe(!0)),await k.type(t,`499`),await A(()=>D(names(r())).toEqual([`Aanslag 499`]))}},G={name:`Smal`,parameters:{controls:{disable:!0},...d(`
      <alef-combobox label="In welke gemeente woont u nu?" … />
    `)},render:()=>({props:{contacts:N,resultCount},template:l(`<alef-combobox label="Op welke manier wilt u het liefst contact met ons?" hint="U kunt dit later nog wijzigen in Mijn omgeving." error="Kies een manier uit de lijst." [options]="contacts" toggleLabel="Toon keuzes" emptyText="Niets gevonden" [resultText]="resultCount" />`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),{field:n,popup:r,open:i}=comboboxOf(e,/contact/),a=j(e).getByRole(`button`,{name:`Toon keuzes`}).getBoundingClientRect();await D(Math.min(a.width,a.height)).toBeGreaterThanOrEqual(24),await D(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await D(a.right).toBeLessThanOrEqual(t.getBoundingClientRect().right),await k.click(n),await A(()=>D(i()).toBe(!0));let o=r.querySelector(`[role="listbox"]`);await D(o.scrollWidth).toBeLessThanOrEqual(o.clientWidth),await k.keyboard(`{Escape}`)}},K={name:`In een Dialog`,parameters:{controls:{disable:!0},...d(`
      <button alef-button (click)="dialogOpen.set(true)">Gemeente wijzigen</button>
      <alef-dialog heading="Gemeente wijzigen" closeLabel="Sluiten" [(open)]="dialogOpen">
        <alef-combobox label="Nieuwe gemeente" … />
      </alef-dialog>
    `)},render:()=>({props:{dialogOpen:o(!1),towns:M,townCount},template:`
      <button alef-button appearance="secondary" (click)="dialogOpen.set(true)">Gemeente wijzigen</button>
      <alef-dialog heading="Gemeente wijzigen" closeLabel="Sluiten" [(open)]="dialogOpen">
        <alef-combobox label="Nieuwe gemeente" [options]="towns" ${F} />
      </alef-dialog>
    `})},q={...K,name:`In een Dialog (test)`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=j(e);await k.click(t.getByRole(`button`,{name:`Gemeente wijzigen`}));let n=e.querySelector(`dialog`);await A(()=>D(n.open).toBe(!0));let{field:r,options:i,open:a}=comboboxOf(e,`Nieuwe gemeente`);await k.type(r,`del`),await A(()=>D(a()).toBe(!0));let o=i()[0].getBoundingClientRect(),s=document.elementFromPoint(o.left+5,o.top+5);await D(i()[0].contains(s)).toBe(!0),await k.keyboard(`{Escape}`),await D(a()).toBe(!1),await D(r).toHaveValue(`del`),await k.keyboard(`{Escape}`),await D(r).toHaveValue(``),await D(n.open).toBe(!0),await k.type(r,`del`),await k.click(i()[0]),await D(r).toHaveValue(`Delft`),await D(n.open).toBe(!0)}},practiceForm=()=>{let e=o(null),t=o(``),n=o(!1),r=s(()=>!n()||e()!==null?``:t().trim()?V:`Vul uw gemeente in.`);return{town:e,query:t,sent:n,error:r,errors:s(()=>r()?[{fieldId:`contact-gemeente`,message:r()}]:[])}},J={name:`In de praktijk`,parameters:{controls:{disable:!0},...d(`
      <form novalidate (submit)="submit($event)">
        <alef-error-summary [errors]="errors()">
          <h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2>
        </alef-error-summary>
        <alef-combobox inputId="town" label="Gemeente" [(value)]="town" [(query)]="query" [error]="error()" … />
        <button alef-button type="submit">Versturen</button>
      </form>

      // error = town() === null ? (query() ? 'Kies een gemeente uit de lijst.' : 'Vul uw gemeente in.') : ''
    `)},render:()=>({props:{form:practiceForm(),towns:M,townCount,submitted:O()},template:`
      <form novalidate style="margin: 0" (submit)="$event.preventDefault(); form.sent.set(true); submitted()">
        ${ee(`<alef-error-summary [errors]="form.errors()"><h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2></alef-error-summary>`,`<alef-combobox inputId="contact-gemeente" label="Gemeente" hint="Typ de eerste letters" [options]="towns" [(value)]="form.town" [(query)]="form.query" [error]="form.error()" ${F} />`,`<div><button alef-button type="submit">Versturen</button></div>`)}
      </form>
    `}),play:async({canvasElement:e})=>{let t=j(e),{field:n,open:r}=comboboxOf(e,`Gemeente`);await k.type(n,`Utreg`),await k.tab(),await D(r()).toBe(!1),await D(n).toHaveValue(`Utreg`),await k.click(t.getByRole(`button`,{name:`Versturen`})),await k.click(await t.findByRole(`link`,{name:V})),await D(n).toHaveFocus(),await D(n).toHaveAttribute(`aria-invalid`,`true`)}},behaviourHost=()=>({town:o(null),query:o(``),options:o([]),submit:O()}),Y=behaviourHost(),X={name:`Waarde, toetsen en formulier`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>(Y=behaviourHost(),{props:{host:Y,townCount},template:`
        <form (submit)="$event.preventDefault(); host.submit()">
          <alef-combobox label="Gemeente" [options]="host.options()" [(value)]="host.town" [(query)]="host.query" ${F} />
          <button alef-button type="submit">Versturen</button>
        </form>
      `}),play:async({canvasElement:e})=>{let{field:t,popup:n,options:r,activeName:i,open:a,status:o}=comboboxOf(e,`Gemeente`);Y.town.set(`utrecht`),Y.options.set(M),await A(()=>D(t).toHaveValue(`Utrecht`)),Y.town.set(null),await A(()=>D(t).toHaveValue(``)),await k.type(t,`SUDWEST`),await A(()=>D(names(r())).toEqual([`Súdwest-Fryslân`])),await D(r()[0].querySelector(`.alef-combobox__match`)).toHaveTextContent(`Súdwest`),await k.clear(t),await k.type(t,`xyz`),await D(n).toHaveTextContent(`Geen gemeente gevonden`),await D(t).toHaveAttribute(`aria-expanded`,`false`),await A(()=>D(o()).toBe(`Geen gemeente gevonden`)),await k.clear(t),await k.type(t,`den`),await k.keyboard(`{ArrowDown}`),await D(i()).toBe(`Den Haag`),await k.keyboard(`{Home}`),await D(t.selectionStart).toBe(0),await D(t).not.toHaveAttribute(`aria-activedescendant`),t.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,isComposing:!0,bubbles:!0})),await D(a()).toBe(!0),await k.keyboard(`{ArrowDown}{Enter}`),await D(Y.town()).toBe(`den-haag`),await D(Y.query()).toBe(`Den Haag`),await D(Y.submit).not.toHaveBeenCalled(),await k.keyboard(`{Enter}`),await D(Y.submit).toHaveBeenCalledTimes(1),await k.type(t,`x`),await D(Y.town()).toBeNull(),await D(t).toHaveValue(`Den Haagx`),await k.keyboard(`{Escape}`),await D(a()).toBe(!1),await D(t).toHaveValue(`Den Haagx`),await k.keyboard(`{Escape}`),await D(t).toHaveValue(``);let s=t.closest(`form`);s.style.cssText=`position: fixed; inset-inline: 16px; inset-block-end: 16px`,await k.keyboard(`{ArrowDown}`),await A(()=>D(a()).toBe(!0)),await D(n.getBoundingClientRect().bottom).toBeLessThanOrEqual(t.getBoundingClientRect().top),await D(n.getBoundingClientRect().top).toBeGreaterThanOrEqual(0),await k.tab(),await D(a()).toBe(!1),s.style.cssText=``}},Z={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>p(ne(T,{caption:`Tokens die de CSS van de combobox gebruikt`})),play:async({canvasElement:e})=>{let t=te(T);await D(t.length).toBeGreaterThan(0);for(let n of t)await D(getComputedStyle(rootOf(e)).getPropertyValue(n.name).trim(),n.name).not.toBe(``)}},Q={name:`Test: lijst volgt het veld`,tags:[`!dev`,`!autodocs`],render:()=>({props:{towns:M,townCount,problem:``},template:`<alef-combobox label="Gemeente" [options]="towns" [error]="problem" emptyText="Geen gemeente gevonden" [resultText]="townCount" (keydown.f9)="problem = 'Kies een gemeente uit de lijst'" />`}),play:async({canvasElement:e})=>{let{field:t,popup:n,open:r}=comboboxOf(e,`Gemeente`);await k.type(t,`ams`),await A(()=>D(r()).toBe(!0));let i=t.getBoundingClientRect().top;await k.keyboard(`{F9}`),await A(()=>D(t.getBoundingClientRect().top).toBeGreaterThan(i)),await D(r()).toBe(!0),await A(()=>D(gapOf(t,n)).toBe(4))}},$=[`Standard`,`WithDescription`,`ServerSearch`,`WithError`,`Disabled`,`LongList`,`Narrow`,`InDialog`,`InDialogBehaviour`,`Practice`,`Behaviour`,`Tokens`,`FollowsField`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const { field, popup, options, activeName, open, status } = comboboxOf(
      canvasElement,
      'Gemeente',
    );

    await expect(field).toHaveAccessibleDescription('Typ de eerste letters');
    await expect(field).toHaveAttribute('aria-expanded', 'false');
    await expect(field).toHaveAttribute('aria-autocomplete', 'list');

    await userEvent.type(field, 'ams');
    await waitFor(() => expect(open()).toBe(true));
    await expect(field).toHaveAttribute('aria-expanded', 'true');
    await expect(names(options())).toEqual(['Amstelveen', 'Amsterdam']);
    await expect(options()[0].querySelector('.alef-combobox__match')).toHaveTextContent('Ams');
    await expect(options()[0]).toHaveAccessibleName('Amstelveen');
    await expect(field).not.toHaveAttribute('aria-activedescendant');
    await waitFor(() => expect(status()).toBe('2 gemeenten gevonden'));

    // Even breed als het veld met de knop, en er direct onder of boven.
    const anchor = field.parentElement!.getBoundingClientRect();
    const box = popup.getBoundingClientRect();

    await expect(Math.abs(box.width - anchor.width)).toBeLessThan(1);
    await waitFor(() => expect(gapOf(field, popup)).toBe(4));

    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await expect(activeName()).toBe('Amsterdam');
    await expect(field).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(field).toHaveValue('Amsterdam');
    await expect(field).toHaveAttribute('aria-expanded', 'false');
    await expect(open()).toBe(false);

    // Opnieuw open: alle keuzes, met de gekozen optie actief.
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(options().length).toBe(towns.length));
    await expect(activeName()).toBe('Amsterdam');
    await expect(options()[4]).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Escape}');
    await expect(open()).toBe(false);
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Met omschrijving',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-combobox
        label="Contact"
        [options]="[
          { value: 'phone', label: 'Bellen', description: 'Op werkdagen van 8.00 tot 20.00 uur' },
          { value: 'chat', label: 'Chatten', description: 'Nu niet beschikbaar', disabled: true },
        ]"
        …
      />
    \`),
  },
  render: () => ({
    props: { contacts, resultCount },
    template: \`<alef-combobox label="Hoe wilt u contact?" [options]="contacts" toggleLabel="Toon keuzes" emptyText="Niets gevonden" [resultText]="resultCount" />\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const { field, options, activeName, open } = comboboxOf(canvasElement, 'Hoe wilt u contact?');

    await userEvent.click(canvas.getByRole('button', { name: 'Toon keuzes' }));
    await waitFor(() => expect(open()).toBe(true));
    await expect(field).toHaveFocus();
    await expect(options()[0]).toHaveAccessibleName(
      /^Bellen\\s*Op werkdagen van 8\\.00 tot 20\\.00 uur$/,
    );

    // Een uitgeschakelde optie is te bereiken, maar niet te kiezen.
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}');
    await expect(activeName()).toBe('Chatten');
    await expect(options()[3]).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(open()).toBe(true);
    await expect(field).toHaveValue('');

    // Klikken kiest, en de focus blijft in het veld.
    await userEvent.click(options()[1]);
    await expect(field).toHaveValue('Brief');
    await expect(field).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Toon keuzes' }));
    await waitFor(() => expect(options()[1]).toHaveAttribute('aria-selected', 'true'));
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Zoeken op een server',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-combobox
        label="Gemeente"
        filter="none"
        [options]="options()"
        [loading]="loading()"
        loadingText="Zoeken…"
        (queryChange)="search($event)"
        [(value)]="town"
        emptyText="Geen gemeente gevonden"
        [resultText]="townCount"
      />
    \`),
  },
  render: () => ({
    props: { server: serverSearch(), townCount },
    template: \`
      <alef-combobox label="Gemeente" filter="none" [options]="server.options()" [loading]="server.loading()"
        loadingText="Zoeken…" (queryChange)="server.search($event)" \${townTexts} />
    \`,
  }),
  play: async ({ canvasElement }) => {
    const { field, popup, options, open } = comboboxOf(canvasElement, 'Gemeente');

    await userEvent.type(field, 'ut');
    await waitFor(() => expect(open()).toBe(true));
    await expect(popup).toHaveTextContent('Zoeken…');
    await expect(field).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(names(options())).toEqual(['Utrecht']));
    await expect(field).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(field).toHaveValue('Utrecht');
  },
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Fout',
  args: { error: chooseTown },
  parameters: {
    ...usage(\`
      <alef-combobox
        label="Gemeente"
        [error]="town() === null ? 'Kies een gemeente uit de lijst.' : ''"
        [(value)]="town"
        …
      />
    \`),
  },
  render: (args) => ({
    props: { ...args, towns, townCount },
    template: \`<alef-combobox [label]="label" [hint]="hint" [error]="error" [options]="towns" query="Utreg" \${townTexts} />\`,
  }),
  play: async ({ canvasElement }) => {
    const { field } = comboboxOf(canvasElement, 'Gemeente');

    await expect(field).toHaveValue('Utreg');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(\`Typ de eerste letters \${chooseTown}\`);
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  args: { disabled: true },
  parameters: {
    ...usage(\`
      <alef-combobox label="Gemeente" [options]="towns" value="utrecht" disabled … />
    \`),
  },
  render: (args) => ({
    props: { ...args, towns, townCount },
    template: \`<alef-combobox [label]="label" [hint]="hint" [options]="towns" value="utrecht" [disabled]="disabled" \${townTexts} />\`,
  }),
  play: async ({ canvasElement }) => {
    const { field } = comboboxOf(canvasElement, 'Gemeente');

    await expect(field).toBeDisabled();
    await expect(field).toHaveValue('Utrecht');
    await expect(
      within(canvasElement).getByRole('button', { name: 'Toon gemeenten' }),
    ).toBeDisabled();
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Lange lijst',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-combobox
        label="Aanslag"
        moreText="Typ verder voor meer aanslagen"
        hint="Typ het nummer. De lijst toont er hoogstens 50."
        [options]="assessments"
        …
      />
    \`),
  },
  render: () => ({
    props: { assessments, resultCount },
    template: \`<alef-combobox label="Aanslag" hint="Typ het nummer. De lijst toont er hoogstens 50." [options]="assessments" moreText="Typ verder voor meer aanslagen" toggleLabel="Toon aanslagen" emptyText="Geen aanslag gevonden" [resultText]="resultCount" />\`,
  }),
  play: async ({ canvasElement }) => {
    const { field, popup, options, activeName, status } = comboboxOf(canvasElement, 'Aanslag');
    const list = popup.querySelector('[role="listbox"]') as HTMLElement;

    await userEvent.click(field);
    await waitFor(() => expect(options().length).toBe(50));
    await waitFor(() => expect(status()).toBe('500 resultaten'));
    await expect(within(canvasElement).getByText('Typ verder voor meer aanslagen')).toBeVisible();
    await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);

    // De actieve optie blijft in beeld, ook na rondlopen naar het eind.
    await userEvent.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}');

    const inView = (): boolean => {
      const active = document.getElementById(field.getAttribute('aria-activedescendant')!)!;
      const box = active.getBoundingClientRect();
      const frame = list.getBoundingClientRect();

      return box.top >= frame.top - 1 && box.bottom <= frame.bottom + 1;
    };

    await waitFor(() => expect(activeName()).toBe('Aanslag 048'));
    await waitFor(() => expect(inView()).toBe(true));

    await userEvent.type(field, '499');
    await waitFor(() => expect(names(options())).toEqual(['Aanslag 499']));
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-combobox label="In welke gemeente woont u nu?" … />
    \`),
  },
  render: () => ({
    props: { contacts, resultCount },
    template: demoFrame(
      \`<alef-combobox label="Op welke manier wilt u het liefst contact met ons?" hint="U kunt dit later nog wijzigen in Mijn omgeving." error="Kies een manier uit de lijst." [options]="contacts" toggleLabel="Toon keuzes" emptyText="Niets gevonden" [resultText]="resultCount" />\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const { field, popup, open } = comboboxOf(canvasElement, /contact/);
    const button = within(canvasElement).getByRole('button', { name: 'Toon keuzes' });
    const size = button.getBoundingClientRect();

    await expect(Math.min(size.width, size.height)).toBeGreaterThanOrEqual(24);
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(size.right).toBeLessThanOrEqual(frame.getBoundingClientRect().right);

    await userEvent.click(field);
    await waitFor(() => expect(open()).toBe(true));

    const list = popup.querySelector('[role="listbox"]') as HTMLElement;

    await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
    await userEvent.keyboard('{Escape}');
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'In een Dialog',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button (click)="dialogOpen.set(true)">Gemeente wijzigen</button>
      <alef-dialog heading="Gemeente wijzigen" closeLabel="Sluiten" [(open)]="dialogOpen">
        <alef-combobox label="Nieuwe gemeente" … />
      </alef-dialog>
    \`),
  },
  render: () => ({
    // Niet \`open\`: Storybook zet de props ook op de combobox zelf, en die heeft een lid met die naam.
    props: { dialogOpen: signal(false), towns, townCount },
    template: \`
      <button alef-button appearance="secondary" (click)="dialogOpen.set(true)">Gemeente wijzigen</button>
      <alef-dialog heading="Gemeente wijzigen" closeLabel="Sluiten" [(open)]="dialogOpen">
        <alef-combobox label="Nieuwe gemeente" [options]="towns" \${townTexts} />
      </alef-dialog>
    \`,
  }),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...InDialog,
  name: 'In een Dialog (test)',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Gemeente wijzigen' }));

    const dialog = canvasElement.querySelector('dialog') as HTMLDialogElement;

    await waitFor(() => expect(dialog.open).toBe(true));

    const { field, options, open } = comboboxOf(canvasElement, 'Nieuwe gemeente');

    await userEvent.type(field, 'del');
    await waitFor(() => expect(open()).toBe(true));

    // De lijst ligt boven de dialog en is aan te klikken.
    const box = options()[0].getBoundingClientRect();
    const onTop = document.elementFromPoint(box.left + 5, box.top + 5);

    await expect(options()[0].contains(onTop)).toBe(true);

    // Escape sluit eerst de lijst, dan leegt het het veld; de dialog blijft open.
    await userEvent.keyboard('{Escape}');
    await expect(open()).toBe(false);
    await expect(field).toHaveValue('del');
    await userEvent.keyboard('{Escape}');
    await expect(field).toHaveValue('');
    await expect(dialog.open).toBe(true);

    await userEvent.type(field, 'del');
    await userEvent.click(options()[0]);
    await expect(field).toHaveValue('Delft');
    await expect(dialog.open).toBe(true);
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <form novalidate (submit)="submit($event)">
        <alef-error-summary [errors]="errors()">
          <h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2>
        </alef-error-summary>
        <alef-combobox inputId="town" label="Gemeente" [(value)]="town" [(query)]="query" [error]="error()" … />
        <button alef-button type="submit">Versturen</button>
      </form>

      // error = town() === null ? (query() ? 'Kies een gemeente uit de lijst.' : 'Vul uw gemeente in.') : ''
    \`),
  },
  render: () => ({
    props: { form: practiceForm(), towns, townCount, submitted: fn() },
    template: \`
      <form novalidate style="margin: 0" (submit)="$event.preventDefault(); form.sent.set(true); submitted()">
        \${demoFields(
          \`<alef-error-summary [errors]="form.errors()"><h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2></alef-error-summary>\`,
          \`<alef-combobox inputId="contact-gemeente" label="Gemeente" hint="Typ de eerste letters" [options]="towns" [(value)]="form.town" [(query)]="form.query" [error]="form.error()" \${townTexts} />\`,
          \`<div><button alef-button type="submit">Versturen</button></div>\`,
        )}
      </form>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const { field, open } = comboboxOf(canvasElement, 'Gemeente');

    await userEvent.type(field, 'Utreg');
    // Tab sluit zonder te kiezen; de tekst blijft staan.
    await userEvent.tab();
    await expect(open()).toBe(false);
    await expect(field).toHaveValue('Utreg');
    await userEvent.click(canvas.getByRole('button', { name: 'Versturen' }));
    await userEvent.click(await canvas.findByRole('link', { name: chooseTown }));
    await expect(field).toHaveFocus();
    await expect(field).toHaveAttribute('aria-invalid', 'true');
  },
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Waarde, toetsen en formulier',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => {
    host = behaviourHost();

    return {
      props: { host, townCount },
      template: \`
        <form (submit)="$event.preventDefault(); host.submit()">
          <alef-combobox label="Gemeente" [options]="host.options()" [(value)]="host.town" [(query)]="host.query" \${townTexts} />
          <button alef-button type="submit">Versturen</button>
        </form>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const { field, popup, options, activeName, open, status } = comboboxOf(
      canvasElement,
      'Gemeente',
    );

    // Een waarde van de app, met opties die later komen.
    host.town.set('utrecht');
    host.options.set(towns);
    await waitFor(() => expect(field).toHaveValue('Utrecht'));
    host.town.set(null);
    await waitFor(() => expect(field).toHaveValue(''));

    // Hoofdletters en accenten tellen niet mee.
    await userEvent.type(field, 'SUDWEST');
    await waitFor(() => expect(names(options())).toEqual(['Súdwest-Fryslân']));
    await expect(options()[0].querySelector('.alef-combobox__match')).toHaveTextContent('Súdwest');

    // Niets gevonden.
    await userEvent.clear(field);
    await userEvent.type(field, 'xyz');
    await expect(popup).toHaveTextContent('Geen gemeente gevonden');
    await expect(field).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(status()).toBe('Geen gemeente gevonden'));

    // Home en End zijn van de tekst, en halen de actieve optie weg.
    await userEvent.clear(field);
    await userEvent.type(field, 'den');
    await userEvent.keyboard('{ArrowDown}');
    await expect(activeName()).toBe('Den Haag');
    await userEvent.keyboard('{Home}');
    await expect(field.selectionStart).toBe(0);
    await expect(field).not.toHaveAttribute('aria-activedescendant');

    // Een invoermethode die een teken samenstelt, wordt niet gestoord.
    field.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', isComposing: true, bubbles: true }),
    );
    await expect(open()).toBe(true);

    // Enter met een actieve optie kiest en verstuurt niet.
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(host.town()).toBe('den-haag');
    await expect(host.query()).toBe('Den Haag');
    await expect(host.submit).not.toHaveBeenCalled();
    await userEvent.keyboard('{Enter}');
    await expect(host.submit).toHaveBeenCalledTimes(1);

    // Verder typen maakt de keuze ongedaan.
    await userEvent.type(field, 'x');
    await expect(host.town()).toBeNull();
    await expect(field).toHaveValue('Den Haagx');

    // Escape sluit, en leegt daarna.
    await userEvent.keyboard('{Escape}');
    await expect(open()).toBe(false);
    await expect(field).toHaveValue('Den Haagx');
    await userEvent.keyboard('{Escape}');
    await expect(field).toHaveValue('');

    // Geen ruimte onder het veld: de lijst komt erboven.
    const form = field.closest('form')!;

    form.style.cssText = 'position: fixed; inset-inline: 16px; inset-block-end: 16px';
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(open()).toBe(true));
    await expect(popup.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      field.getBoundingClientRect().top,
    );
    await expect(popup.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);

    // Weggaan sluit de lijst.
    await userEvent.tab();
    await expect(open()).toBe(false);
    form.style.cssText = '';
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(comboboxCss, {
        caption: 'Tokens die de CSS van de combobox gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(comboboxCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(
        getComputedStyle(rootOf(canvasElement)).getPropertyValue(token.name).trim(),
        token.name,
      ).not.toBe('');
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Test: lijst volgt het veld',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    props: { towns, townCount, problem: '' },
    template: \`<alef-combobox label="Gemeente" [options]="towns" [error]="problem" emptyText="Geen gemeente gevonden" [resultText]="townCount" (keydown.f9)="problem = 'Kies een gemeente uit de lijst'" />\`,
  }),
  play: async ({ canvasElement }) => {
    const { field, popup, open } = comboboxOf(canvasElement, 'Gemeente');

    await userEvent.type(field, 'ams');
    await waitFor(() => expect(open()).toBe(true));

    const top = field.getBoundingClientRect().top;

    // De foutmelding komt boven het veld en schuift het omlaag.
    await userEvent.keyboard('{F9}');
    await waitFor(() => expect(field.getBoundingClientRect().top).toBeGreaterThan(top));
    await expect(open()).toBe(true);
    await waitFor(() => expect(gapOf(field, popup)).toBe(4));
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{J as a,Z as c,E as d,init_combobox_stories as f,G as i,z as l,K as n,B as o,W as r,R as s,U as t,H as u};