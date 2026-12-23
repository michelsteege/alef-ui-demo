import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{B as o,Et as s,F as c,P as l,Qt as u,S as d,Tt as f,rn as ee,x as te}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{f as p,p as m}from"./demo-ZXca7VzM.js";import{_ as ne,g as re,i as h,r as g,s as _}from"./token-table-Da4cu57c.js";import{n as ie,t as ae}from"./heading-COH_HhEI.js";import{n as oe,t as v}from"./paragraph-Bq8iBLg0.js";import{n as y,t as b}from"./stack-DZzzM-NK.js";import{n as x,t as S}from"./button-DSy3ZWRm.js";import{n as C,t as w}from"./dialog-A1cOCBKK.js";import{n as T,t as E}from"./form-label-BshPkDXZ.js";import{n as se,t as ce}from"./row-CCly525W.js";import{n as le,t as ue}from"./switch-BIxiNSRB.js";import{n as D,r as de,t as O}from"./toast-Bu57Zwah.js";import{n as k,t as et}from"./toast-rVz0SOad.js";var A=t({Action:()=>G,InDialog:()=>J,Keyboard:()=>Z,Narrow:()=>q,Practice:()=>Y,Several:()=>K,Standard:()=>H,Timing:()=>X,Tokens:()=>Q,Variants:()=>W,__namedExportsOrder:()=>$,default:()=>V}),j,M,N,P,F,I,L,R,z,B,root,items,texts,live,press,settled,closeButton,pause,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_toast_stories(){return(init_toast_stories=e((()=>{r(),ee(),te(),a(),p(),ne(),_(),x(),C(),T(),ie(),oe(),se(),y(),le(),de(),et(),n(),{expect:j,userEvent:M,waitFor:N,within:P}=__STORYBOOK_MODULE_TEST__,F=class ToastDemo{label=d(`Meldingen`);closeLabel=d(`Sluiten`);buttons=d.required();toasts=f(D);press(e){e.toast&&this.toasts.show(e.toast),e.run?.(this.toasts)}static propDecorators={label:[{type:o,args:[{isSignal:!0,alias:`label`,required:!1}]}],closeLabel:[{type:o,args:[{isSignal:!0,alias:`closeLabel`,required:!1}]}],buttons:[{type:o,args:[{isSignal:!0,alias:`buttons`,required:!0}]}]}},F=u([c({selector:`alef-toast-demo`,standalone:!0,imports:[S,ce,O],providers:[D],changeDetection:l.OnPush,template:`
    <alef-row gap="sm">
      @for (button of buttons(); track button.label) {
        <button alef-button appearance="secondary" (click)="press(button)">
          {{ button.label }}
        </button>
      }
    </alef-row>
    <alef-toast-region [label]="label()" [closeLabel]="closeLabel()" />
  `})],F),I=class ToastDialogDemo{open=s(!1);toasts=f(D);save(){this.toasts.show({text:`Uw e-mailadres is opgeslagen.`,status:`positive`})}},I=u([c({selector:`alef-toast-dialog-demo`,standalone:!0,imports:[S,w,v,O],providers:[D],changeDetection:l.OnPush,template:`
    <button alef-button (click)="open.set(true)">Contactgegevens wijzigen</button>
    <alef-dialog [(open)]="open" heading="Contactgegevens" closeLabel="Venster sluiten">
      <p alef-paragraph>Wij gebruiken uw e-mailadres voor berichten over uw aanslag.</p>
      <button alef-button alef-dialog-actions (click)="save()">Opslaan</button>
    </alef-dialog>
    <alef-toast-region label="Meldingen bij het venster" closeLabel="Sluiten" />
  `})],I),L=class ToastPracticeDemo{toasts=f(D);save(e){let t=e.target.checked;this.toasts.show({text:t?`U krijgt nu een e-mail bij een nieuw bericht.`:`U krijgt geen e-mail meer.`,status:`positive`})}},L=u([c({selector:`alef-toast-practice-demo`,standalone:!0,imports:[E,ae,b,ue,O],providers:[D],changeDetection:l.OnPush,template:`
    <alef-stack gap="md">
      <h2 alef-heading appearance="level-3">Berichten</h2>
      <div style="display: flex; align-items: center">
        <input type="checkbox" alef-switch id="toast-email" (change)="save($event)" />
        <label alef-form-label type="checkbox" for="toast-email"
          >E-mail bij een nieuw bericht</label
        >
      </div>
    </alef-stack>
    <alef-toast-region label="Meldingen over uw instellingen" closeLabel="Sluiten" />
  `})],L),R={text:`Uw keuze is opgeslagen.`,status:`positive`},z={text:`Het bericht is verwijderd.`,action:{label:`Zet terug`,run:()=>void 0}},B={text:`Uw wijziging van het rekeningnummer voor de teruggave is ontvangen en wordt binnen vijf werkdagen verwerkt. Kenmerk: 1234567890123456789012345678901234567890.`,status:`warning`},root=e=>e.ownerDocument,items=e=>Array.from(root(e).querySelectorAll(`.alef-toast__item:not(.alef-toast__item--leave)`)),texts=e=>items(e).map(e=>e.querySelector(`.alef-toast__text`).textContent.trim()),live=e=>e.querySelector(`[role="status"]`),press=(e,t)=>M.click(P(e).getByRole(`button`,{name:t})),settled=async(e,t)=>{await N(()=>j(items(e)).toHaveLength(t),{timeout:5e3}),await N(()=>j(root(e).querySelector(`.alef-toast__item--leave`)).toBeNull(),{timeout:5e3}),await Promise.all(items(e).flatMap(e=>e.getAnimations().map(e=>e.finished)))},closeButton=e=>e.querySelector(`.alef-toast__close`),pause=e=>new Promise(t=>setTimeout(t,e)),V={title:`Organisms/Toast`,component:O,decorators:[i({imports:[F,I,L,O]})],parameters:{...m(`
      <!-- Eén keer, onder in de app. In TypeScript: toasts.show({ text: 'Uw keuze is opgeslagen.' }) -->
      <alef-toast-region label="Meldingen" closeLabel="Sluiten" />
    `)},args:{label:`Meldingen`,closeLabel:`Sluiten`},argTypes:{label:{description:`De naam van het gebied.`},closeLabel:{description:`De naam van de sluitknoppen.`}}},H={name:`Standaard`,render:e=>({props:{...e,buttons:[{label:`Opslaan`,toast:R}]},template:`<alef-toast-demo [label]="label" [closeLabel]="closeLabel" [buttons]="buttons" />`}),play:async({canvasElement:e})=>{let t=P(e),n=t.getByRole(`region`,{name:`Meldingen`}),r=live(e);await j(n).toContainElement(r),await j(r).toHaveAttribute(`aria-live`,`polite`),await j(r.textContent.trim()).toBe(``);let i=t.getByRole(`button`,{name:`Opslaan`});await M.click(i),await settled(e,1),await N(()=>j(r).toHaveTextContent(`Uw keuze is opgeslagen.`)),await j(r.querySelector(`button`)).toBeNull(),await j(r.textContent.trim()).toBe(`Uw keuze is opgeslagen.`),await j(i).toHaveFocus();let a=closeButton(items(e)[0]);await j(a).toHaveAccessibleName(`Sluiten`),await j(a).toHaveAccessibleDescription(`Uw keuze is opgeslagen.`),await j(a.getBoundingClientRect().height).toBeGreaterThanOrEqual(24),await M.click(a),await settled(e,0)}},U=[{label:`Informatie`,toast:{text:`Er staat een nieuw bericht voor u klaar.`}},{label:`Gelukt`,toast:R},{label:`Let op`,toast:{text:`Let op: uw gegevens zijn nog niet verzonden.`,status:`warning`}}],W={name:`Soorten`,parameters:{controls:{disable:!0},...m(`
      this.toasts.show({ text: 'Er staat een nieuw bericht voor u klaar.' });
      this.toasts.show({ text: 'Uw keuze is opgeslagen.', status: 'positive' });
      this.toasts.show({ text: 'Let op: uw gegevens zijn nog niet verzonden.', status: 'warning' });
    `)},render:()=>({props:{buttons:U},template:`<alef-toast-demo label="Meldingen per soort" [buttons]="buttons" />`}),play:async({canvasElement:e})=>{for(let{label:t}of U)await press(e,t);await settled(e,3)}},G={name:`Met actie`,parameters:{controls:{disable:!0},...m(`
      this.toasts.show({
        text: 'Het bericht is verwijderd.',
        action: { label: 'Zet terug', run: () => this.restore() },
      });
    `)},render:()=>({props:{buttons:[{label:`Verwijder bericht`,run:e=>e.show({text:`Het bericht is verwijderd.`,duration:100,action:{label:`Zet terug`,run:()=>e.show({text:`Het bericht is teruggezet.`,status:`positive`})}})}]},template:`<alef-toast-demo label="Meldingen met een actie" [buttons]="buttons" />`}),play:async({canvasElement:e})=>{await press(e,`Verwijder bericht`),await settled(e,1),await pause(400),await j(items(e)).toHaveLength(1),await M.click(P(items(e)[0]).getByRole(`button`,{name:`Zet terug`})),await N(()=>j(texts(e)).toEqual([`Het bericht is teruggezet.`]))}},K={name:`Meer tegelijk`,parameters:{controls:{disable:!0},...m(`
      this.toasts.show({ text: 'Aanslag 2024 is opgeslagen.' });
      this.toasts.clear();
    `)},render:()=>({props:{buttons:[{label:`Vier meldingen`,run:e=>[2022,2023,2024,2025].forEach(t=>e.show({text:`Aanslag ${t} is opgeslagen.`,duration:6e4}))},{label:`Twee keer dezelfde`,run:e=>[e.show(R),e.show(R)]},{label:`Alles wissen`,run:e=>e.clear()}]},template:`<alef-toast-demo label="Meer meldingen" [buttons]="buttons" />`}),play:async({canvasElement:e})=>{await press(e,`Vier meldingen`),await settled(e,3),await j(texts(e)).toEqual([`Aanslag 2024 is opgeslagen.`,`Aanslag 2023 is opgeslagen.`,`Aanslag 2022 is opgeslagen.`]),await M.click(closeButton(items(e)[2])),await settled(e,3),await j(texts(e)[0]).toBe(`Aanslag 2025 is opgeslagen.`),await press(e,`Alles wissen`),await settled(e,0),await press(e,`Twee keer dezelfde`),await settled(e,1)}},q={name:`Lang en smal`,parameters:{controls:{disable:!0},...m(`
      this.toasts.show({
        text: 'Uw wijziging van het rekeningnummer voor de teruggave is ontvangen …',
        status: 'warning',
      });
    `)},render:()=>({props:{buttons:[{label:`Lange melding`,toast:B},{label:`Lange actie`,toast:{text:`Het bericht is verwijderd.`,action:{label:`Zet het verwijderde bericht terug`,run:()=>void 0}}}]},template:`<alef-toast-demo label="Lange meldingen" [buttons]="buttons" />`}),play:async({canvasElement:e})=>{await press(e,`Lange melding`),await press(e,`Lange actie`),await settled(e,2);let t=e.querySelector(`.alef-toast__list`);t.style.inset=`auto auto 0 0`,t.style.inlineSize=`320px`;let n=t.getBoundingClientRect();for(let e of t.querySelectorAll(`.alef-toast__item *`)){let t=e.getBoundingClientRect();await j(t.right).toBeLessThanOrEqual(n.right+.5),await j(t.left).toBeGreaterThanOrEqual(n.left-.5)}await j(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),t.removeAttribute(`style`)}},J={name:`In een Dialog`,parameters:{controls:{disable:!0},...m(`
      <!-- De region staat onder in de app. Hij verhuist zelf naar een open modale dialog. -->
      <alef-dialog [(open)]="open" heading="Contactgegevens" closeLabel="Venster sluiten">
        <button alef-button alef-dialog-actions (click)="save()">Opslaan</button>
      </alef-dialog>
      <alef-toast-region label="Meldingen" closeLabel="Sluiten" />
    `)},render:()=>({template:`<alef-toast-dialog-demo />`}),play:async({canvasElement:e})=>{let t=e.querySelector(`alef-toast-region`);await press(e,`Contactgegevens wijzigen`);let n=e.querySelector(`dialog`);await N(()=>j(n.querySelector(`[role="status"]`)).not.toBeNull()),await Promise.all(n.getAnimations().map(e=>e.finished)),await press(e,`Opslaan`),await settled(e,1),await N(()=>j(n.querySelector(`[role="status"]`)).toHaveTextContent(`Uw e-mailadres is opgeslagen.`));let r=closeButton(items(e)[0]),i=r.getBoundingClientRect(),a=root(e).elementFromPoint(i.left+i.width/2,i.top+i.height/2);await j(r.contains(a)).toBe(!0),r.focus(),await j(r).toHaveFocus(),await M.keyboard(`{Escape}`),await settled(e,0),await j(n.open).toBe(!0),await press(e,`Opslaan`),await settled(e,1),await press(e,`Venster sluiten`),await N(()=>j(t.querySelector(`.alef-toast__item`)).not.toBeNull()),await j(n.querySelector(`.alef-toast`)).toBeNull()}},Y={name:`In de praktijk`,parameters:{controls:{disable:!0},...m(`
      <input type="checkbox" alef-switch id="email" (change)="save($event)" />
      <label alef-form-label type="checkbox" for="email">E-mail bij een nieuw bericht</label>

      <alef-toast-region label="Meldingen" closeLabel="Sluiten" />
    `)},render:()=>({template:`<alef-toast-practice-demo />`}),play:async({canvasElement:e})=>{let t=P(e).getByRole(`switch`,{name:`E-mail bij een nieuw bericht`});await M.click(t),await settled(e,1),await j(t).toHaveFocus(),await j(texts(e)).toEqual([`U krijgt nu een e-mail bij een nieuw bericht.`])}},X={name:`Test: tijd`,tags:[`!dev`,`!autodocs`],render:()=>({props:{buttons:[{label:`Kort`,toast:{text:`Kort.`,duration:200}},{label:`Wacht`,toast:{text:`Wacht.`,duration:1500}}]},template:`<alef-toast-demo label="Test van de tijd" [buttons]="buttons" />`}),play:async({canvasElement:e})=>{let t=root(e);await press(e,`Kort`),await N(()=>j(items(e)).toHaveLength(1)),await settled(e,0),await press(e,`Wacht`),await settled(e,1),await M.hover(items(e)[0]),await pause(1800),await j(items(e)).toHaveLength(1),await M.unhover(items(e)[0]),await settled(e,0),await press(e,`Wacht`),await settled(e,1),closeButton(items(e)[0]).focus(),await pause(1800),await j(items(e)).toHaveLength(1),closeButton(items(e)[0]).blur(),await settled(e,0),await press(e,`Wacht`),await settled(e,1),Object.defineProperty(t,"hidden",{configurable:!0,value:!0});try{t.dispatchEvent(new Event(`visibilitychange`)),await pause(1800),await j(items(e)).toHaveLength(1)}finally{delete t.hidden,t.dispatchEvent(new Event(`visibilitychange`))}await settled(e,0)}},Z={name:`Test: toetsenbord`,tags:[`!dev`,`!autodocs`],render:()=>({props:{buttons:[{label:`Drie meldingen`,run:e=>[`Een.`,`Twee.`,`Drie.`].forEach(t=>e.show({text:t,duration:6e4}))},{label:`Met actie`,toast:z}]},template:`<alef-toast-demo label="Test van het toetsenbord" [buttons]="buttons" />`}),play:async({canvasElement:e})=>{let t=P(e).getByRole(`button`,{name:`Drie meldingen`});t.focus(),await M.keyboard(`{Enter}`),await settled(e,3),await j(t).toHaveFocus(),closeButton(items(e)[1]).focus(),await M.keyboard(`{Enter}`),await N(()=>j(closeButton(items(e)[1])).toHaveFocus()),await settled(e,2),await j(texts(e)).toEqual([`Drie.`,`Een.`]),await M.keyboard(`{Escape}`),await settled(e,1),await j(closeButton(items(e)[0])).toHaveFocus(),await M.keyboard(`{Escape}`),await settled(e,0),await j(t).toHaveFocus();let n=P(e).getByRole(`button`,{name:`Met actie`});n.focus(),await M.keyboard(`{Enter}`),await settled(e,1),P(items(e)[0]).getByRole(`button`,{name:`Zet terug`}).focus(),await M.keyboard(`{Enter}`),await settled(e,0),await j(n).toHaveFocus()}},Q={name:`Tokens`,parameters:{controls:{disable:!0},...m(`<alef-toast-region label="Meldingen" closeLabel="Sluiten" />`)},render:()=>re(g(k,{caption:`Tokens van de toast`})),play:async({canvasElement:e})=>{let t=e.classList.contains(`rhc-theme`)?e:e.closest(`.rhc-theme`)??e.querySelector(`.rhc-theme`);await j(h(k).length).toBeGreaterThan(0);for(let{name:e}of h(k))await j(getComputedStyle(t).getPropertyValue(e).trim(),e).not.toBe(``)}},$=[`Standard`,`Variants`,`Action`,`Several`,`Narrow`,`InDialog`,`Practice`,`Timing`,`Keyboard`,`Tokens`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  render: (args) => ({
    props: { ...args, buttons: [{ label: 'Opslaan', toast: saved }] },
    template: \`<alef-toast-demo [label]="label" [closeLabel]="closeLabel" [buttons]="buttons" />\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = canvas.getByRole('region', { name: 'Meldingen' });
    const status = live(canvasElement);

    // De live region staat er al, leeg, voor de eerste melding.
    await expect(region).toContainElement(status);
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await expect(status.textContent!.trim()).toBe('');

    const button = canvas.getByRole('button', { name: 'Opslaan' });

    await userEvent.click(button);
    await settled(canvasElement, 1);
    await waitFor(() => expect(status).toHaveTextContent('Uw keuze is opgeslagen.'));
    // Alleen de tekst, niet de knoppen, en geen focus verplaatst.
    await expect(status.querySelector('button')).toBeNull();
    await expect(status.textContent!.trim()).toBe('Uw keuze is opgeslagen.');
    await expect(button).toHaveFocus();

    const close = closeButton(items(canvasElement)[0]);

    await expect(close).toHaveAccessibleName('Sluiten');
    await expect(close).toHaveAccessibleDescription('Uw keuze is opgeslagen.');
    await expect(close.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);

    await userEvent.click(close);
    await settled(canvasElement, 0);
  },
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Soorten',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      this.toasts.show({ text: 'Er staat een nieuw bericht voor u klaar.' });
      this.toasts.show({ text: 'Uw keuze is opgeslagen.', status: 'positive' });
      this.toasts.show({ text: 'Let op: uw gegevens zijn nog niet verzonden.', status: 'warning' });
    \`),
  },
  render: () => ({
    props: { buttons: variants },
    template: \`<alef-toast-demo label="Meldingen per soort" [buttons]="buttons" />\`,
  }),
  play: async ({ canvasElement }) => {
    for (const { label } of variants) await press(canvasElement, label);

    await settled(canvasElement, 3);
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Met actie',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      this.toasts.show({
        text: 'Het bericht is verwijderd.',
        action: { label: 'Zet terug', run: () => this.restore() },
      });
    \`),
  },
  render: () => ({
    props: {
      buttons: [
        {
          label: 'Verwijder bericht',
          run: (toasts: Toasts) =>
            toasts.show({
              text: 'Het bericht is verwijderd.',
              duration: 100,
              action: {
                label: 'Zet terug',
                run: () => toasts.show({ text: 'Het bericht is teruggezet.', status: 'positive' }),
              },
            }),
        },
      ],
    },
    template: \`<alef-toast-demo label="Meldingen met een actie" [buttons]="buttons" />\`,
  }),
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Verwijder bericht');
    await settled(canvasElement, 1);
    // Met een actie verdwijnt de melding niet, ook niet na de opgegeven tijd.
    await pause(400);
    await expect(items(canvasElement)).toHaveLength(1);

    await userEvent.click(
      within(items(canvasElement)[0]).getByRole('button', { name: 'Zet terug' }),
    );
    await waitFor(() => expect(texts(canvasElement)).toEqual(['Het bericht is teruggezet.']));
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Meer tegelijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      this.toasts.show({ text: 'Aanslag 2024 is opgeslagen.' });
      this.toasts.clear();
    \`),
  },
  render: () => ({
    props: {
      buttons: [
        {
          label: 'Vier meldingen',
          run: (toasts: Toasts) =>
            [2022, 2023, 2024, 2025].forEach((year) =>
              toasts.show({ text: \`Aanslag \${year} is opgeslagen.\`, duration: 60000 }),
            ),
        },
        {
          label: 'Twee keer dezelfde',
          run: (toasts: Toasts) => [toasts.show(saved), toasts.show(saved)],
        },
        { label: 'Alles wissen', run: (toasts: Toasts) => toasts.clear() },
      ],
    },
    template: \`<alef-toast-demo label="Meer meldingen" [buttons]="buttons" />\`,
  }),
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Vier meldingen');
    await settled(canvasElement, 3);
    // De nieuwste staat boven, de vierde wacht.
    await expect(texts(canvasElement)).toEqual([
      'Aanslag 2024 is opgeslagen.',
      'Aanslag 2023 is opgeslagen.',
      'Aanslag 2022 is opgeslagen.',
    ]);

    await userEvent.click(closeButton(items(canvasElement)[2]));
    await settled(canvasElement, 3);
    await expect(texts(canvasElement)[0]).toBe('Aanslag 2025 is opgeslagen.');

    await press(canvasElement, 'Alles wissen');
    await settled(canvasElement, 0);
    await press(canvasElement, 'Twee keer dezelfde');
    await settled(canvasElement, 1);
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Lang en smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      this.toasts.show({
        text: 'Uw wijziging van het rekeningnummer voor de teruggave is ontvangen …',
        status: 'warning',
      });
    \`),
  },
  render: () => ({
    props: {
      buttons: [
        { label: 'Lange melding', toast: long },
        {
          label: 'Lange actie',
          toast: {
            text: 'Het bericht is verwijderd.',
            action: { label: 'Zet het verwijderde bericht terug', run: () => undefined },
          },
        },
      ],
    },
    template: \`<alef-toast-demo label="Lange meldingen" [buttons]="buttons" />\`,
  }),
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Lange melding');
    await press(canvasElement, 'Lange actie');
    await settled(canvasElement, 2);

    // De lijst hangt aan het venster; maak hem hier 320 px breed om smal te meten.
    const list = canvasElement.querySelector<HTMLElement>('.alef-toast__list')!;

    list.style.inset = 'auto auto 0 0';
    list.style.inlineSize = '320px';

    const frame = list.getBoundingClientRect();

    for (const element of list.querySelectorAll<HTMLElement>('.alef-toast__item *')) {
      const box = element.getBoundingClientRect();

      await expect(box.right).toBeLessThanOrEqual(frame.right + 0.5);
      await expect(box.left).toBeGreaterThanOrEqual(frame.left - 0.5);
    }

    await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
    list.removeAttribute('style');
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'In een Dialog',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <!-- De region staat onder in de app. Hij verhuist zelf naar een open modale dialog. -->
      <alef-dialog [(open)]="open" heading="Contactgegevens" closeLabel="Venster sluiten">
        <button alef-button alef-dialog-actions (click)="save()">Opslaan</button>
      </alef-dialog>
      <alef-toast-region label="Meldingen" closeLabel="Sluiten" />
    \`),
  },
  render: () => ({ template: \`<alef-toast-dialog-demo />\` }),
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector('alef-toast-region')!;

    await press(canvasElement, 'Contactgegevens wijzigen');

    const dialog = canvasElement.querySelector('dialog')!;

    // De lege live region staat al in het venster voor de eerste melding.
    await waitFor(() => expect(dialog.querySelector('[role="status"]')).not.toBeNull());
    await Promise.all(dialog.getAnimations().map((animation) => animation.finished));
    await press(canvasElement, 'Opslaan');
    await settled(canvasElement, 1);
    await waitFor(() =>
      expect(dialog.querySelector('[role="status"]')).toHaveTextContent(
        'Uw e-mailadres is opgeslagen.',
      ),
    );

    const close = closeButton(items(canvasElement)[0]);
    const box = close.getBoundingClientRect();
    const hit = root(canvasElement).elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2,
    );

    // Boven de achtergrond van het venster en te bedienen.
    await expect(close.contains(hit)).toBe(true);
    close.focus();
    await expect(close).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await settled(canvasElement, 0);
    await expect(dialog.open).toBe(true);

    await press(canvasElement, 'Opslaan');
    await settled(canvasElement, 1);
    await press(canvasElement, 'Venster sluiten');
    await waitFor(() => expect(host.querySelector('.alef-toast__item')).not.toBeNull());
    await expect(dialog.querySelector('.alef-toast')).toBeNull();
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input type="checkbox" alef-switch id="email" (change)="save($event)" />
      <label alef-form-label type="checkbox" for="email">E-mail bij een nieuw bericht</label>

      <alef-toast-region label="Meldingen" closeLabel="Sluiten" />
    \`),
  },
  render: () => ({ template: \`<alef-toast-practice-demo />\` }),
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('switch', {
      name: 'E-mail bij een nieuw bericht',
    });

    await userEvent.click(toggle);
    await settled(canvasElement, 1);
    await expect(toggle).toHaveFocus();
    await expect(texts(canvasElement)).toEqual(['U krijgt nu een e-mail bij een nieuw bericht.']);
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Test: tijd',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    props: {
      buttons: [
        { label: 'Kort', toast: { text: 'Kort.', duration: 200 } },
        { label: 'Wacht', toast: { text: 'Wacht.', duration: 1500 } },
      ],
    },
    template: \`<alef-toast-demo label="Test van de tijd" [buttons]="buttons" />\`,
  }),
  play: async ({ canvasElement }) => {
    const document = root(canvasElement);

    await press(canvasElement, 'Kort');
    await waitFor(() => expect(items(canvasElement)).toHaveLength(1));
    await settled(canvasElement, 0);

    // Aanwijzer erop: de tijd staat stil, daarna loopt de rest door.
    await press(canvasElement, 'Wacht');
    await settled(canvasElement, 1);
    await userEvent.hover(items(canvasElement)[0]);
    await pause(1800);
    await expect(items(canvasElement)).toHaveLength(1);
    await userEvent.unhover(items(canvasElement)[0]);
    await settled(canvasElement, 0);

    // Focus erin.
    await press(canvasElement, 'Wacht');
    await settled(canvasElement, 1);
    closeButton(items(canvasElement)[0]).focus();
    await pause(1800);
    await expect(items(canvasElement)).toHaveLength(1);
    closeButton(items(canvasElement)[0]).blur();
    await settled(canvasElement, 0);

    // Tabblad niet zichtbaar.
    await press(canvasElement, 'Wacht');
    await settled(canvasElement, 1);
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });

    try {
      document.dispatchEvent(new Event('visibilitychange'));
      await pause(1800);
      await expect(items(canvasElement)).toHaveLength(1);
    } finally {
      delete (document as { hidden?: boolean }).hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    }

    await settled(canvasElement, 0);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Test: toetsenbord',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    props: {
      buttons: [
        {
          label: 'Drie meldingen',
          run: (toasts: Toasts) =>
            ['Een.', 'Twee.', 'Drie.'].forEach((text) => toasts.show({ text, duration: 60000 })),
        },
        { label: 'Met actie', toast: removed },
      ],
    },
    template: \`<alef-toast-demo label="Test van het toetsenbord" [buttons]="buttons" />\`,
  }),
  play: async ({ canvasElement }) => {
    const origin = within(canvasElement).getByRole('button', { name: 'Drie meldingen' });

    origin.focus();
    await userEvent.keyboard('{Enter}');
    await settled(canvasElement, 3);
    await expect(origin).toHaveFocus();

    // Sluiten met het toetsenbord: naar de volgende melding.
    closeButton(items(canvasElement)[1]).focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(closeButton(items(canvasElement)[1])).toHaveFocus());
    await settled(canvasElement, 2);
    await expect(texts(canvasElement)).toEqual(['Drie.', 'Een.']);

    // De onderste: er is geen volgende, dus de vorige.
    await userEvent.keyboard('{Escape}');
    await settled(canvasElement, 1);
    await expect(closeButton(items(canvasElement)[0])).toHaveFocus();

    // De laatste: terug naar waar de focus vandaan kwam.
    await userEvent.keyboard('{Escape}');
    await settled(canvasElement, 0);
    await expect(origin).toHaveFocus();

    // Een actie met het toetsenbord doet hetzelfde.
    const second = within(canvasElement).getByRole('button', { name: 'Met actie' });

    second.focus();
    await userEvent.keyboard('{Enter}');
    await settled(canvasElement, 1);
    within(items(canvasElement)[0]).getByRole('button', { name: 'Zet terug' }).focus();
    await userEvent.keyboard('{Enter}');
    await settled(canvasElement, 0);
    await expect(second).toHaveFocus();
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-toast-region label="Meldingen" closeLabel="Sluiten" />\`),
  },
  render: () => htmlStory(componentTokenTable(toastCss, { caption: 'Tokens van de toast' })),
  play: async ({ canvasElement }) => {
    const themed = (
      canvasElement.classList.contains('rhc-theme')
        ? canvasElement
        : (canvasElement.closest('.rhc-theme') ?? canvasElement.querySelector('.rhc-theme'))
    ) as HTMLElement;

    await expect(componentTokens(toastCss).length).toBeGreaterThan(0);

    for (const { name } of componentTokens(toastCss)) {
      await expect(getComputedStyle(themed).getPropertyValue(name).trim(), name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{K as a,W as c,Y as i,init_toast_stories as l,J as n,H as o,q as r,Q as s,G as t,A as u};