import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{Et as o,k as s,x as c}from"./angular-platform-BIeuJyZU.js";import{a as l,i as ee,r as te,t as ne}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{a as u,f as d,i as f,p}from"./demo-ZXca7VzM.js";import{_ as re,g as m,i as h,r as ie,s as ae}from"./token-table-Da4cu57c.js";import{n as oe,t as se}from"./heading-COH_HhEI.js";import{n as g,t as _}from"./stack-DZzzM-NK.js";import{n as v,t as y}from"./button-DSy3ZWRm.js";import{n as b,t as x}from"./error-summary-D9CKmrjO.js";import{n as S,t as C}from"./date-input-CWlqB52X.js";import{n as w,t as T}from"./date-input-DQr1I8Qa.js";var ce=t({Birthday:()=>H,Disabled:()=>U,ErrorPerField:()=>V,Narrow:()=>Z,Picker:()=>q,Practice:()=>X,Standard:()=>I,Tokens:()=>Q,TypingAndPaste:()=>G,Unavailable:()=>z,WithAngularForms:()=>Y,WithError:()=>B,WithPicker:()=>L,__namedExportsOrder:()=>$,default:()=>F}),E,D,O,k,A,rootOf,fieldsOf,values,invalid,paste,j,M,N,P,F,I,L,R,isWeekend,z,B,V,H,U,testHost,W,G,K,q,J,Y,practiceForm,X,Z,Q,$;function init_date_input_stories(){return(init_date_input_stories=e((()=>{r(),c(),a(),l(),d(),re(),ae(),v(),b(),oe(),g(),S(),w(),n(),{expect:E,spyOn:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),fieldsOf=(e,t)=>{let n=A(e).getByRole(`group`,{name:t}),field=e=>A(n).getByRole(`textbox`,{name:e});return{group:n,day:field(`Dag`),month:field(`Maand`),year:field(`Jaar`)}},values=({day:e,month:t,year:n})=>[e.value,t.value,n.value],invalid=({day:e,month:t,year:n})=>[e,t,n].map(e=>e.getAttribute(`aria-invalid`)===`true`),paste=(e,t)=>{let n=new DataTransfer;return n.setData(`text/plain`,t),e.dispatchEvent(new ClipboardEvent(`paste`,{clipboardData:n,bubbles:!0,cancelable:!0}))},j=`dayLabel="Dag" monthLabel="Maand" yearLabel="Jaar"`,M=`pickerLabel="Kies een datum"`,N=`Wat is uw geboortedatum?`,P=`Op welke dag wilt u langskomen?`,F={title:`Molecules/Date input`,component:C,decorators:[i({imports:[C,y,x,se,_]})],parameters:{...p(`
      <alef-date-input
        legend="Wat is uw geboortedatum?"
        hint="Bijvoorbeeld 31 3 1980"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        [(value)]="date"
      />
    `)},args:{legend:N,hint:`Bijvoorbeeld 31 3 1980`,error:``,dayLabel:`Dag`,monthLabel:`Maand`,yearLabel:`Jaar`,pickerLabel:``,disabled:!1,required:!1},render:e=>({props:e,template:`
      <alef-date-input
        [legend]="legend"
        [hint]="hint"
        [error]="error"
        [dayLabel]="dayLabel"
        [monthLabel]="monthLabel"
        [yearLabel]="yearLabel"
        [pickerLabel]="pickerLabel"
        [disabled]="disabled"
        [required]="required"
      />
    `})},I={name:`Standaard`,play:async({canvasElement:e})=>{let t=fieldsOf(e,N),{group:n,day:r,month:i,year:a}=t;await E(n.tagName).toBe(`FIELDSET`),await E(n).toHaveAccessibleDescription(`Bijvoorbeeld 31 3 1980`),await E(A(n).queryByRole(`button`)).toBeNull(),await E(invalid(t)).toEqual([!1,!1,!1]);for(let e of[r,i,a])await E(e).toHaveAttribute(`type`,`text`),await E(e).toHaveAttribute(`inputmode`,`numeric`),await E(e).not.toHaveAttribute(`autocomplete`);await O.type(r,`31`),await E(r).toHaveFocus(),await O.tab(),await E(i).toHaveFocus()}},L={name:`Met kalenderknop`,args:{legend:P,hint:``,pickerLabel:`Kies een datum`},parameters:{...p(`
      <alef-date-input
        legend="Op welke dag wilt u langskomen?"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        pickerLabel="Kies een datum"
        min="2026-01-05"
        max="2026-03-31"
        [(value)]="date"
      />
    `)},play:async({canvasElement:e})=>{let{group:t,year:n}=fieldsOf(e,P),r=await A(t).findByRole(`button`,{name:`Kies een datum`}),i=t.querySelector(`input[type="date"]`);await E(i).toHaveAttribute(`aria-hidden`,`true`),await E(i).toHaveAttribute(`tabindex`,`-1`),await E(i).not.toHaveAttribute(`name`),n.focus(),await O.tab(),await E(r).toHaveFocus(),await O.tab(),await E(i).not.toHaveFocus();let a=r.getBoundingClientRect();await E(Math.min(a.width,a.height)).toBeGreaterThanOrEqual(24),await E(Math.abs(a.bottom-n.getBoundingClientRect().bottom)).toBeLessThan(1)}},R=`Uw geboortedatum moet in het verleden liggen.`,isWeekend=e=>[0,6].includes(new Date(`${e}T00:00Z`).getUTCDay()),z={name:`Niet-beschikbare datums`,parameters:{controls:{disable:!0},...p(`
      <alef-date-input
        #date
        legend="Op welke dag wilt u langskomen?"
        hint="Van maandag tot en met vrijdag, tot en met 31 maart 2026."
        min="2026-01-05"
        max="2026-03-31"
        [dateDisabled]="isWeekend"
        [error]="date.state() === 'unavailable' ? 'Kies een werkdag tot en met 31 maart 2026.' : ''"
        …
      />

      // isWeekend = (date: string): boolean =>
      //   [0, 6].includes(new Date(date + 'T00:00Z').getUTCDay());
    `)},render:()=>({props:{isWeekend,value:`2026-03-14`},template:`
      <alef-date-input #date legend="Welke werkdag past u?" hint="Van maandag tot en met vrijdag, tot en met 31 maart 2026."
        ${j} ${M} min="2026-01-05" max="2026-03-31" [dateDisabled]="isWeekend" [(value)]="value"
        [error]="date.state() === 'unavailable' ? 'Kies een werkdag tot en met 31 maart 2026.' : ''" />
    `}),play:async({canvasElement:e})=>{let{day:t,month:n}=fieldsOf(e,`Welke werkdag past u?`),message=()=>A(e).queryByText(/^Kies een werkdag/);await k(()=>E(message()).toBeVisible()),await E(t).toHaveAttribute(`aria-invalid`,`true`),await O.clear(t),await O.type(t,`16`),await k(()=>E(message()).toBeNull()),await O.clear(t),await O.type(t,`13`),await O.clear(n),await O.type(n,`4`),await k(()=>E(message()).toBeVisible()),await O.clear(n),await O.type(n,`3`),await O.clear(t),await O.type(t,`14`),await k(()=>E(message()).toBeVisible())}},B={name:`Met fout`,args:{error:R},parameters:{...p(`
      <alef-date-input
        legend="Wat is uw geboortedatum?"
        error="Uw geboortedatum moet in het verleden liggen."
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        [(value)]="date"
      />
    `)},render:e=>({props:e,template:`<alef-date-input [legend]="legend" [hint]="hint" [error]="error" ${j} value="2090-03-31" />`}),play:async({canvasElement:e})=>{let t=fieldsOf(e,N);await E(values(t)).toEqual([`31`,`3`,`2090`]),await E(t.group).toHaveAccessibleDescription(`Bijvoorbeeld 31 3 1980 ${R}`),await E(invalid(t)).toEqual([!0,!0,!0])}},V={name:`Fout per veld`,parameters:{controls:{disable:!0},...p(`
      <alef-date-input
        #date
        legend="Wat is uw geboortedatum?"
        [error]="date.state() === 'incomplete' ? 'Vul het jaar in met vier cijfers.' : ''"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
      />
    `)},render:()=>({template:`<alef-date-input legend="${N}" error="Vul het jaar in met vier cijfers." ${j} />`}),play:async({canvasElement:e})=>{let t=fieldsOf(e,N);await O.type(t.day,`31`),await O.type(t.month,`3`),await O.type(t.year,`80`),await E(invalid(t)).toEqual([!1,!1,!0]),await E(values(t)).toEqual([`31`,`3`,`80`])}},H={name:`Geboortedatum`,parameters:{controls:{disable:!0},...p(`
      <alef-date-input
        legend="Wat is uw geboortedatum?"
        hint="Bijvoorbeeld 31 3 1980"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        autocomplete="bday"
        [(value)]="date"
      />
    `)},render:()=>({template:`<alef-date-input legend="${N}" hint="Bijvoorbeeld 31 3 1980" ${j} autocomplete="bday" />`}),play:async({canvasElement:e})=>{let{day:t,month:n,year:r}=fieldsOf(e,N);await E(t).toHaveAttribute(`autocomplete`,`bday-day`),await E(n).toHaveAttribute(`autocomplete`,`bday-month`),await E(r).toHaveAttribute(`autocomplete`,`bday-year`)}},U={name:`Uitgeschakeld`,args:{legend:P,hint:``,pickerLabel:`Kies een datum`,disabled:!0},parameters:{...p(`
      <alef-date-input
        legend="Op welke dag wilt u langskomen?"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        pickerLabel="Kies een datum"
        disabled
      />
    `)},play:async({canvasElement:e})=>{let{group:t,day:n,month:r,year:i}=fieldsOf(e,P),a=await A(t).findByRole(`button`,{name:`Kies een datum`});for(let e of[n,r,i,a])await E(e).toBeDisabled()}},testHost=()=>({date:o(``),error:o(``),component:void 0}),W=testHost(),G={name:`Typen en plakken`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>(W=testHost(),{props:{host:W},template:`
        <form>
          <alef-date-input #component legend="${N}" ${j} idPrefix="geboorte" required
            [error]="host.error()" [(value)]="host.date" />
          <button alef-button appearance="secondary" (click)="host.component = component">Koppel</button>
        </form>
      `}),play:async({canvasElement:e})=>{let t=A(e),n=fieldsOf(e,N),{day:r,month:i,year:a}=n;await O.click(t.getByRole(`button`,{name:`Koppel`}));let o=W.component;await E(r).toHaveAttribute(`id`,`geboorte-day`),await E(r).toBeRequired(),await E(o.state()).toBe(`empty`),await O.type(r,`31`),await O.type(i,`4`),await E(o.state()).toBe(`incomplete`),o.focus(),await E(a).toHaveFocus(),await O.type(a,`1980`),await E(o.state()).toBe(`invalid`),await E(W.date()).toBe(``),await O.clear(i),await O.type(i,`3`),await E(W.date()).toBe(`1980-03-31`),await E(o.state()).toBe(`valid`),await O.clear(a),await O.type(a,`80`),await E(W.date()).toBe(``),await E(values(n)).toEqual([`31`,`3`,`80`]),W.date.set(``),await new Promise(e=>setTimeout(e,50)),await E(values(n)).toEqual([`31`,`3`,`80`]),o.clear(),await k(()=>E(values(n)).toEqual([``,``,``])),W.date.set(`2024-02-29`),await k(()=>E(values(n)).toEqual([`29`,`2`,`2024`])),W.date.set(``),await k(()=>E(values(n)).toEqual([``,``,``])),W.date.set(`2023-02-29`),await k(()=>E(W.date()).toBe(``)),await E(values(n)).toEqual([`29`,`2`,`2023`]);for(let e of[`01-05-1990`,`1/5/1990`,`1990-05-01`])o.clear(),await E(paste(r,e),e).toBe(!1),await k(()=>E(W.date(),e).toBe(`1990-05-01`)),await k(()=>E(a).toHaveValue(`1990`));await E(paste(r,`12`)).toBe(!0),await E(paste(i,`01-05-1990`)).toBe(!0),o.clear(),await O.type(r,`1`),await O.type(i,`13`),W.error.set(`Vul een bestaande datum in.`),await k(()=>E(invalid(n)).toEqual([!1,!0,!0])),o.focus(),await E(i).toHaveFocus()}},K=testHost(),q={name:`Kiezer`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},beforeEach:()=>{let e=D(HTMLInputElement.prototype,`showPicker`).mockImplementation(()=>void 0);return()=>e.mockRestore()},render:()=>(K=testHost(),{props:{host:K},template:`
        <form>
          <alef-date-input legend="${P}" ${j} ${M}
            min="2026-01-05" max="2026-03-31" [(value)]="host.date" />
        </form>
      `}),play:async({canvasElement:e})=>{let t=fieldsOf(e,P),n=await A(t.group).findByRole(`button`,{name:`Kies een datum`}),r=t.group.querySelector(`input[type="date"]`),i=HTMLInputElement.prototype.showPicker,choose=e=>{r.value=e,r.dispatchEvent(new Event(`change`,{bubbles:!0}))};K.date.set(`2025-12-01`),await k(()=>E(values(t)).toEqual([`1`,`12`,`2025`])),await O.click(n),await E(i).toHaveBeenCalledTimes(1),await E(r).toHaveValue(`2025-12-01`),await E(r).toHaveAttribute(`min`,`2026-01-05`),await E(r).toHaveAttribute(`max`,`2026-03-31`),await E(r.form).toBeNull(),await E(e.querySelector(`form`).checkValidity()).toBe(!0),choose(`2026-02-09`),await k(()=>E(values(t)).toEqual([`9`,`2`,`2026`])),await E(K.date()).toBe(`2026-02-09`),await E(n).toHaveFocus(),choose(``),await k(()=>E(values(t)).toEqual([``,``,``])),await E(K.date()).toBe(``),i.mockImplementation(()=>{throw new DOMException(`niet toegestaan`,`SecurityError`)});let a=D(r,`click`);await O.click(n),await E(a).toHaveBeenCalledTimes(1),await E(n).toHaveFocus()}},J=new ne(``,{nonNullable:!0,validators:[ee.required]}),Y={name:`Met Angular forms`,decorators:[i({imports:[te]})],parameters:{controls:{disable:!0},...p(`
      <alef-date-input
        #date
        legend="Op welke dag wilt u langskomen?"
        [error]="control.invalid && control.touched ? 'Vul een bestaande datum in.' : ''"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        [value]="control.value"
        (valueChange)="control.setValue($event)"
      />
      <button alef-button appearance="subtle" (click)="control.reset(); date.clear()">Wissen</button>
    `)},render:()=>(J.reset(``),{props:{control:J},template:`
        <alef-stack gap="md">
          <alef-date-input #date legend="${P}" ${j}
            [error]="control.invalid && control.touched ? 'Vul een bestaande datum in.' : ''"
            [value]="control.value" (valueChange)="control.setValue($event)" />
          <div>
            <button alef-button (click)="control.markAsTouched()">Verstuur</button>
            <button alef-button appearance="secondary" (click)="control.setValue('2026-03-01')">Eerste vrije dag</button>
            <button alef-button appearance="subtle" (click)="control.reset(); date.clear()">Wissen</button>
          </div>
        </alef-stack>
      `}),play:async({canvasElement:e})=>{let t=A(e),n=fieldsOf(e,P);await O.click(t.getByRole(`button`,{name:`Verstuur`})),await k(()=>E(invalid(n)).toEqual([!0,!0,!0])),await O.type(n.day,`9`),await O.type(n.month,`2`),await O.type(n.year,`2026`),await E(J.value).toBe(`2026-02-09`),await k(()=>E(invalid(n)).toEqual([!1,!1,!1])),await O.click(t.getByRole(`button`,{name:`Eerste vrije dag`})),await k(()=>E(values(n)).toEqual([`1`,`3`,`2026`])),await O.click(t.getByRole(`button`,{name:`Wissen`})),await k(()=>E(values(n)).toEqual([``,``,``])),await E(J.value).toBe(``)}},practiceForm=()=>{let e=o(``),t=o(``),n=o(!1),r=o(`empty`),i=o(`empty`),a=s(()=>n()?r()===`empty`?`Vul uw geboortedatum in.`:r()===`valid`?e()<`2026-01-01`?``:R:`Vul een bestaande geboortedatum in, met een jaar van 4 cijfers.`:``),c=s(()=>n()&&i()!==`valid`?`Vul de dag in waarop u wilt langskomen.`:``);return{born:e,visit:t,sent:n,bornState:r,visitState:i,bornError:a,visitError:c,errors:s(()=>[{fieldId:`afspraak-geboorte-day`,message:a()},{fieldId:`afspraak-bezoek-day`,message:c()}].filter(e=>e.message))}},X={name:`In de praktijk`,parameters:{controls:{disable:!0},...p(`
      <form novalidate (submit)="submit($event)">
        <alef-error-summary [errors]="errors()">
          <h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2>
        </alef-error-summary>
        <alef-date-input idPrefix="birth" legend="Wat is uw geboortedatum?" [error]="birthError()" … />
        <alef-date-input idPrefix="visit" legend="Op welke dag wilt u langskomen?" pickerLabel="Kies een datum" … />
        <button alef-button type="submit">Afspraak maken</button>
      </form>
    `)},render:()=>({props:{form:practiceForm()},template:`
      <form novalidate style="margin: 0" (submit)="$event.preventDefault(); form.bornState.set(born.state()); form.visitState.set(visit.state()); form.sent.set(true)">
        ${f(`<alef-error-summary [errors]="form.errors()"><h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2></alef-error-summary>`,`<alef-date-input #born idPrefix="afspraak-geboorte" legend="${N}" hint="Bijvoorbeeld 31 3 1980" ${j} autocomplete="bday" [error]="form.bornError()" [(value)]="form.born" />`,`<alef-date-input #visit idPrefix="afspraak-bezoek" legend="${P}" hint="U kunt terecht tot en met 31 maart." ${j} ${M} min="2026-01-05" max="2026-03-31" [error]="form.visitError()" [(value)]="form.visit" />`,`<div><button alef-button type="submit">Afspraak maken</button></div>`)}
      </form>
    `}),play:async({canvasElement:e})=>{let t=A(e),n=fieldsOf(e,N);await O.click(t.getByRole(`button`,{name:`Afspraak maken`})),await O.click(await t.findByRole(`link`,{name:`Vul uw geboortedatum in.`})),await E(n.day).toHaveFocus(),await E(invalid(n)).toEqual([!0,!0,!0])}},Z={name:`Smal`,parameters:{controls:{disable:!0},...p(`
      <alef-date-input
        legend="Op welke dag wilt u langskomen op ons kantoor?"
        pickerLabel="Kies een datum"
        …
      />
    `)},render:()=>({template:u(`<alef-date-input legend="Op welke dag wilt u langskomen op ons kantoor?" hint="U kunt dit later nog wijzigen, ook als u verhinderd bent." error="Vul een bestaande datum in." ${j} ${M} />`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),{group:n,year:r}=fieldsOf(e,/langskomen/),i=await A(n).findByRole(`button`);await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await E(i.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right),t.style.inlineSize=`160px`,await E(r.getBoundingClientRect().top).toBeGreaterThan(0),await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),t.style.inlineSize=`320px`}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>m(ie(T,{caption:`Tokens die de CSS van de date input gebruikt`})),play:async({canvasElement:e})=>{let t=h(T);await E(t.length).toBeGreaterThan(0);for(let n of t)await E(getComputedStyle(rootOf(e)).getPropertyValue(n.name).trim(),n.name).not.toBe(``)}},$=[`Standard`,`WithPicker`,`Unavailable`,`WithError`,`ErrorPerField`,`Birthday`,`Disabled`,`TypingAndPaste`,`Picker`,`WithAngularForms`,`Practice`,`Narrow`,`Tokens`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const fields = fieldsOf(canvasElement, birthday);
    const { group, day, month, year } = fields;

    await expect(group.tagName).toBe('FIELDSET');
    await expect(group).toHaveAccessibleDescription('Bijvoorbeeld 31 3 1980');
    await expect(within(group).queryByRole('button')).toBeNull();
    await expect(invalid(fields)).toEqual([false, false, false]);

    for (const field of [day, month, year]) {
      await expect(field).toHaveAttribute('type', 'text');
      await expect(field).toHaveAttribute('inputmode', 'numeric');
      await expect(field).not.toHaveAttribute('autocomplete');
    }

    // Geen doorspringen: na twee cijfers blijft de focus in het veld.
    await userEvent.type(day, '31');
    await expect(day).toHaveFocus();
    await userEvent.tab();
    await expect(month).toHaveFocus();
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Met kalenderknop',
  args: { legend: appointment, hint: '', pickerLabel: 'Kies een datum' },
  parameters: {
    ...usage(\`
      <alef-date-input
        legend="Op welke dag wilt u langskomen?"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        pickerLabel="Kies een datum"
        min="2026-01-05"
        max="2026-03-31"
        [(value)]="date"
      />
    \`),
  },
  play: async ({ canvasElement }) => {
    const { group, year } = fieldsOf(canvasElement, appointment);
    const button = await within(group).findByRole('button', { name: 'Kies een datum' });
    const native = group.querySelector('input[type="date"]') as HTMLInputElement;

    await expect(native).toHaveAttribute('aria-hidden', 'true');
    await expect(native).toHaveAttribute('tabindex', '-1');
    await expect(native).not.toHaveAttribute('name');

    // Tab gaat van het jaar naar de knop: het verborgen datumveld wordt overgeslagen.
    year.focus();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.tab();
    await expect(native).not.toHaveFocus();

    const box = button.getBoundingClientRect();

    await expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(24);
    await expect(Math.abs(box.bottom - year.getBoundingClientRect().bottom)).toBeLessThan(1);
  },
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Niet-beschikbare datums',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-date-input
        #date
        legend="Op welke dag wilt u langskomen?"
        hint="Van maandag tot en met vrijdag, tot en met 31 maart 2026."
        min="2026-01-05"
        max="2026-03-31"
        [dateDisabled]="isWeekend"
        [error]="date.state() === 'unavailable' ? 'Kies een werkdag tot en met 31 maart 2026.' : ''"
        …
      />

      // isWeekend = (date: string): boolean =>
      //   [0, 6].includes(new Date(date + 'T00:00Z').getUTCDay());
    \`),
  },
  render: () => ({
    props: { isWeekend, value: '2026-03-14' },
    template: \`
      <alef-date-input #date legend="Welke werkdag past u?" hint="Van maandag tot en met vrijdag, tot en met 31 maart 2026."
        \${labels} \${picker} min="2026-01-05" max="2026-03-31" [dateDisabled]="isWeekend" [(value)]="value"
        [error]="date.state() === 'unavailable' ? 'Kies een werkdag tot en met 31 maart 2026.' : ''" />
    \`,
  }),
  play: async ({ canvasElement }) => {
    const { day, month } = fieldsOf(canvasElement, 'Welke werkdag past u?');
    const message = () => within(canvasElement).queryByText(/^Kies een werkdag/);

    // 14 maart 2026 is een zaterdag.
    await waitFor(() => expect(message()).toBeVisible());
    await expect(day).toHaveAttribute('aria-invalid', 'true');

    await userEvent.clear(day);
    await userEvent.type(day, '16');
    await waitFor(() => expect(message()).toBeNull());

    // Maandag 13 april valt na max.
    await userEvent.clear(day);
    await userEvent.type(day, '13');
    await userEvent.clear(month);
    await userEvent.type(month, '4');
    await waitFor(() => expect(message()).toBeVisible());

    // Zo blijft het voorbeeld staan: een zaterdag met de melding.
    await userEvent.clear(month);
    await userEvent.type(month, '3');
    await userEvent.clear(day);
    await userEvent.type(day, '14');
    await waitFor(() => expect(message()).toBeVisible());
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Met fout',
  args: { error: pastError },
  parameters: {
    ...usage(\`
      <alef-date-input
        legend="Wat is uw geboortedatum?"
        error="Uw geboortedatum moet in het verleden liggen."
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        [(value)]="date"
      />
    \`),
  },
  render: (args) => ({
    props: args,
    template: \`<alef-date-input [legend]="legend" [hint]="hint" [error]="error" \${labels} value="2090-03-31" />\`,
  }),
  play: async ({ canvasElement }) => {
    const fields = fieldsOf(canvasElement, birthday);

    await expect(values(fields)).toEqual(['31', '3', '2090']);
    await expect(fields.group).toHaveAccessibleDescription(\`Bijvoorbeeld 31 3 1980 \${pastError}\`);
    // De datum bestaat, maar de app keurt hem af: alle drie de velden.
    await expect(invalid(fields)).toEqual([true, true, true]);
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Fout per veld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-date-input
        #date
        legend="Wat is uw geboortedatum?"
        [error]="date.state() === 'incomplete' ? 'Vul het jaar in met vier cijfers.' : ''"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
      />
    \`),
  },
  render: () => ({
    template: \`<alef-date-input legend="\${birthday}" error="Vul het jaar in met vier cijfers." \${labels} />\`,
  }),
  play: async ({ canvasElement }) => {
    const fields = fieldsOf(canvasElement, birthday);

    await userEvent.type(fields.day, '31');
    await userEvent.type(fields.month, '3');
    await userEvent.type(fields.year, '80');
    await expect(invalid(fields)).toEqual([false, false, true]);
    await expect(values(fields)).toEqual(['31', '3', '80']);
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Geboortedatum',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-date-input
        legend="Wat is uw geboortedatum?"
        hint="Bijvoorbeeld 31 3 1980"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        autocomplete="bday"
        [(value)]="date"
      />
    \`),
  },
  render: () => ({
    template: \`<alef-date-input legend="\${birthday}" hint="Bijvoorbeeld 31 3 1980" \${labels} autocomplete="bday" />\`,
  }),
  play: async ({ canvasElement }) => {
    const { day, month, year } = fieldsOf(canvasElement, birthday);

    await expect(day).toHaveAttribute('autocomplete', 'bday-day');
    await expect(month).toHaveAttribute('autocomplete', 'bday-month');
    await expect(year).toHaveAttribute('autocomplete', 'bday-year');
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  args: { legend: appointment, hint: '', pickerLabel: 'Kies een datum', disabled: true },
  parameters: {
    ...usage(\`
      <alef-date-input
        legend="Op welke dag wilt u langskomen?"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        pickerLabel="Kies een datum"
        disabled
      />
    \`),
  },
  play: async ({ canvasElement }) => {
    const { group, day, month, year } = fieldsOf(canvasElement, appointment);
    const button = await within(group).findByRole('button', { name: 'Kies een datum' });

    for (const element of [day, month, year, button]) await expect(element).toBeDisabled();
  },
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Typen en plakken',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => {
    host = testHost();

    return {
      props: { host },
      template: \`
        <form>
          <alef-date-input #component legend="\${birthday}" \${labels} idPrefix="geboorte" required
            [error]="host.error()" [(value)]="host.date" />
          <button alef-button appearance="secondary" (click)="host.component = component">Koppel</button>
        </form>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const fields = fieldsOf(canvasElement, birthday);
    const { day, month, year } = fields;

    await userEvent.click(canvas.getByRole('button', { name: 'Koppel' }));

    const component = host.component!;

    await expect(day).toHaveAttribute('id', 'geboorte-day');
    await expect(day).toBeRequired();
    await expect(component.state()).toBe('empty');

    await userEvent.type(day, '31');
    await userEvent.type(month, '4');
    await expect(component.state()).toBe('incomplete');
    component.focus();
    await expect(year).toHaveFocus();
    await userEvent.type(year, '1980');
    // 31 april bestaat niet.
    await expect(component.state()).toBe('invalid');
    await expect(host.date()).toBe('');

    await userEvent.clear(month);
    await userEvent.type(month, '3');
    await expect(host.date()).toBe('1980-03-31');
    await expect(component.state()).toBe('valid');

    // Een veld wissen maakt de waarde leeg, wat er getypt is blijft staan.
    await userEvent.clear(year);
    await userEvent.type(year, '80');
    await expect(host.date()).toBe('');
    await expect(values(fields)).toEqual(['31', '3', '80']);

    // De app zet weer '': dat wist niet. clear() wel.
    host.date.set('');
    await new Promise((resolve) => setTimeout(resolve, 50));
    await expect(values(fields)).toEqual(['31', '3', '80']);
    component.clear();
    await waitFor(() => expect(values(fields)).toEqual(['', '', '']));

    // Een waarde van de app vult de velden, '' daarna maakt ze leeg.
    host.date.set('2024-02-29');
    await waitFor(() => expect(values(fields)).toEqual(['29', '2', '2024']));
    host.date.set('');
    await waitFor(() => expect(values(fields)).toEqual(['', '', '']));

    // Een datum die niet bestaat, wordt ook voor de app ''.
    host.date.set('2023-02-29');
    await waitFor(() => expect(host.date()).toBe(''));
    await expect(values(fields)).toEqual(['29', '2', '2023']);

    for (const text of ['01-05-1990', '1/5/1990', '1990-05-01']) {
      component.clear();
      await expect(paste(day, text), text).toBe(false);
      await waitFor(() => expect(host.date(), text).toBe('1990-05-01'));
      await waitFor(() => expect(year).toHaveValue('1990'));
    }

    // Andere tekst plakt de browser zelf.
    await expect(paste(day, '12')).toBe(true);
    await expect(paste(month, '01-05-1990')).toBe(true);

    // Met een fout: de focus gaat naar het eerste veld dat niet klopt.
    component.clear();
    await userEvent.type(day, '1');
    await userEvent.type(month, '13');
    host.error.set('Vul een bestaande datum in.');
    await waitFor(() => expect(invalid(fields)).toEqual([false, true, true]));
    component.focus();
    await expect(month).toHaveFocus();
  },
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Kiezer',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  beforeEach: () => {
    const spy = spyOn(HTMLInputElement.prototype, 'showPicker').mockImplementation(() => undefined);

    return () => spy.mockRestore();
  },
  render: () => {
    pickerHost = testHost();

    return {
      props: { host: pickerHost },
      template: \`
        <form>
          <alef-date-input legend="\${appointment}" \${labels} \${picker}
            min="2026-01-05" max="2026-03-31" [(value)]="host.date" />
        </form>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const fields = fieldsOf(canvasElement, appointment);
    const button = await within(fields.group).findByRole('button', { name: 'Kies een datum' });
    const native = fields.group.querySelector('input[type="date"]') as HTMLInputElement;
    const spy = HTMLInputElement.prototype.showPicker as unknown as ReturnType<typeof spyOn>;
    const choose = (value: string): void => {
      native.value = value;
      native.dispatchEvent(new Event('change', { bubbles: true }));
    };

    pickerHost.date.set('2025-12-01');
    await waitFor(() => expect(values(fields)).toEqual(['1', '12', '2025']));
    await userEvent.click(button);
    await expect(spy).toHaveBeenCalledTimes(1);
    await expect(native).toHaveValue('2025-12-01');
    await expect(native).toHaveAttribute('min', '2026-01-05');
    await expect(native).toHaveAttribute('max', '2026-03-31');
    // Een waarde buiten min en max maakt het formulier niet ongeldig: het veld hoort er niet bij.
    await expect(native.form).toBeNull();
    await expect(canvasElement.querySelector('form')!.checkValidity()).toBe(true);

    choose('2026-02-09');
    await waitFor(() => expect(values(fields)).toEqual(['9', '2', '2026']));
    await expect(pickerHost.date()).toBe('2026-02-09');
    await expect(button).toHaveFocus();

    // Wissen in de kiezer.
    choose('');
    await waitFor(() => expect(values(fields)).toEqual(['', '', '']));
    await expect(pickerHost.date()).toBe('');

    // showPicker() mag niet (frame): de focus blijft op de knop.
    spy.mockImplementation(() => {
      throw new DOMException('niet toegestaan', 'SecurityError');
    });

    const click = spyOn(native, 'click');

    await userEvent.click(button);
    await expect(click).toHaveBeenCalledTimes(1);
    await expect(button).toHaveFocus();
  },
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-date-input
        #date
        legend="Op welke dag wilt u langskomen?"
        [error]="control.invalid && control.touched ? 'Vul een bestaande datum in.' : ''"
        dayLabel="Dag"
        monthLabel="Maand"
        yearLabel="Jaar"
        [value]="control.value"
        (valueChange)="control.setValue($event)"
      />
      <button alef-button appearance="subtle" (click)="control.reset(); date.clear()">Wissen</button>
    \`),
  },
  render: () => {
    required.reset('');

    return {
      props: { control: required },
      template: \`
        <alef-stack gap="md">
          <alef-date-input #date legend="\${appointment}" \${labels}
            [error]="control.invalid && control.touched ? 'Vul een bestaande datum in.' : ''"
            [value]="control.value" (valueChange)="control.setValue($event)" />
          <div>
            <button alef-button (click)="control.markAsTouched()">Verstuur</button>
            <button alef-button appearance="secondary" (click)="control.setValue('2026-03-01')">Eerste vrije dag</button>
            <button alef-button appearance="subtle" (click)="control.reset(); date.clear()">Wissen</button>
          </div>
        </alef-stack>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const fields = fieldsOf(canvasElement, appointment);

    await userEvent.click(canvas.getByRole('button', { name: 'Verstuur' }));
    await waitFor(() => expect(invalid(fields)).toEqual([true, true, true]));

    await userEvent.type(fields.day, '9');
    await userEvent.type(fields.month, '2');
    await userEvent.type(fields.year, '2026');
    await expect(required.value).toBe('2026-02-09');
    await waitFor(() => expect(invalid(fields)).toEqual([false, false, false]));

    // Een waarde van de app komt in de velden.
    await userEvent.click(canvas.getByRole('button', { name: 'Eerste vrije dag' }));
    await waitFor(() => expect(values(fields)).toEqual(['1', '3', '2026']));

    await userEvent.click(canvas.getByRole('button', { name: 'Wissen' }));
    await waitFor(() => expect(values(fields)).toEqual(['', '', '']));
    await expect(required.value).toBe('');
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <form novalidate (submit)="submit($event)">
        <alef-error-summary [errors]="errors()">
          <h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2>
        </alef-error-summary>
        <alef-date-input idPrefix="birth" legend="Wat is uw geboortedatum?" [error]="birthError()" … />
        <alef-date-input idPrefix="visit" legend="Op welke dag wilt u langskomen?" pickerLabel="Kies een datum" … />
        <button alef-button type="submit">Afspraak maken</button>
      </form>
    \`),
  },
  render: () => ({
    props: { form: practiceForm() },
    template: \`
      <form novalidate style="margin: 0" (submit)="$event.preventDefault(); form.bornState.set(born.state()); form.visitState.set(visit.state()); form.sent.set(true)">
        \${demoFields(
          \`<alef-error-summary [errors]="form.errors()"><h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2></alef-error-summary>\`,
          \`<alef-date-input #born idPrefix="afspraak-geboorte" legend="\${birthday}" hint="Bijvoorbeeld 31 3 1980" \${labels} autocomplete="bday" [error]="form.bornError()" [(value)]="form.born" />\`,
          \`<alef-date-input #visit idPrefix="afspraak-bezoek" legend="\${appointment}" hint="U kunt terecht tot en met 31 maart." \${labels} \${picker} min="2026-01-05" max="2026-03-31" [error]="form.visitError()" [(value)]="form.visit" />\`,
          \`<div><button alef-button type="submit">Afspraak maken</button></div>\`,
        )}
      </form>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const born = fieldsOf(canvasElement, birthday);

    await userEvent.click(canvas.getByRole('button', { name: 'Afspraak maken' }));
    await userEvent.click(await canvas.findByRole('link', { name: 'Vul uw geboortedatum in.' }));
    await expect(born.day).toHaveFocus();
    await expect(invalid(born)).toEqual([true, true, true]);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-date-input
        legend="Op welke dag wilt u langskomen op ons kantoor?"
        pickerLabel="Kies een datum"
        …
      />
    \`),
  },
  render: () => ({
    template: demoFrame(
      \`<alef-date-input legend="Op welke dag wilt u langskomen op ons kantoor?" hint="U kunt dit later nog wijzigen, ook als u verhinderd bent." error="Vul een bestaande datum in." \${labels} \${picker} />\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const { group, year } = fieldsOf(canvasElement, /langskomen/);
    const button = await within(group).findByRole('button');

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(
      frame.getBoundingClientRect().right,
    );

    // Nog smaller: de velden lopen door, er valt niets buiten het kader.
    frame.style.inlineSize = '160px';
    await expect(year.getBoundingClientRect().top).toBeGreaterThan(0);
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    frame.style.inlineSize = '320px';
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(dateInputCss, {
        caption: 'Tokens die de CSS van de date input gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(dateInputCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(
        getComputedStyle(rootOf(canvasElement)).getPropertyValue(token.name).trim(),
        token.name,
      ).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{X as a,z as c,L as d,ce as f,Z as i,Y as l,U as n,I as o,init_date_input_stories as p,V as r,Q as s,H as t,B as u};