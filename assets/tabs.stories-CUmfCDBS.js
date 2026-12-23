import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as ee,g as te,i as l,r as u,s as d}from"./token-table-Da4cu57c.js";import{n as f,t as p}from"./link-CjSPAf7y.js";import{n as ne,t as m}from"./paragraph-Bq8iBLg0.js";import{n as re,t as ie}from"./stack-DZzzM-NK.js";import{n as ae,t as oe}from"./icon-Y-P_DgLd.js";import{n as h,t as g}from"./form-label-BshPkDXZ.js";import{n as _,t as se}from"./textbox-B7CdPVMS.js";import{n as ce,t as le}from"./number-badge-BvPSFrz7.js";import{a as v,i as y,n as b,r as x,t as S}from"./tabs-Dup5yRzh.js";import{n as C,t as w}from"./tabs-hK2HcIvh.js";var T=t({ChangingTest:()=>K,Disabled:()=>I,DisabledTest:()=>L,IconAndBadge:()=>z,Lazy:()=>V,LazyTest:()=>H,Manual:()=>P,ManualTest:()=>F,MotionTest:()=>X,Narrow:()=>Z,Nested:()=>W,NestedTest:()=>G,Practice:()=>J,PracticeTest:()=>Y,Standard:()=>M,StandardTest:()=>N,Tokens:()=>Q,__namedExportsOrder:()=>$,default:()=>j}),E,D,O,k,paragraph,tab,basicTabs,A,tabsOf,panelsOf,selectedOf,settled,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_tabs_stories(){return(init_tabs_stories=e((()=>{r(),a(),s(),ee(),d(),h(),ae(),f(),ce(),ne(),re(),_(),v(),w(),n(),{expect:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,paragraph=e=>`<p alef-paragraph>${e}</p>`,tab=(e,t,n,r=``)=>`<alef-tab value="${e}" label="${t}" ${r}>${n}</alef-tab>`,basicTabs=(e=``)=>tab(`adres`,`Adres`,paragraph(`Voorbeeldstraat 1, 1234 AB Utrecht.`))+tab(`rekening`,`Rekening`,paragraph(`Uw teruggaaf gaat naar uw betaalrekening.`),e)+tab(`contact`,`Contact`,paragraph(`Wij sturen u bericht per post.`)),A=`
  <alef-tabs label="Uw gegevens" [(selected)]="tab">
    <alef-tab value="adres" label="Adres">…</alef-tab>
    <alef-tab value="rekening" label="Rekening">…</alef-tab>
    <alef-tab value="contact" label="Contact">…</alef-tab>
  </alef-tabs>
`,tabsOf=e=>Array.from(e.querySelectorAll(`[role="tab"]`)),panelsOf=e=>Array.from(e.querySelectorAll(`[role="tabpanel"]`)),selectedOf=e=>tabsOf(e).filter(e=>e.getAttribute(`aria-selected`)===`true`).map(e=>e.textContent.trim()),settled=e=>Promise.all(e.getAnimations({subtree:!0}).map(e=>e.finished)),j={title:`Molecules/Tabs`,component:y,decorators:[i({imports:[y,x,b,S,g,oe,p,le,m,ie,se]})],parameters:{...c(A)},args:{label:`Uw gegevens`,selected:void 0,activation:`auto`},argTypes:{label:{description:`De toegankelijke naam van de lijst met tabbladen.`},selected:{description:"De `value` van het gekozen tabblad. Gebruik `[(selected)]`. Leeg, onbekend of uitgeschakeld: het eerste bruikbare tabblad is te zien.",control:`inline-radio`,options:[`adres`,`rekening`,`contact`]},activation:{description:"`auto`: een pijltjestoets kiest meteen. `manual`: een pijl verplaatst alleen de focus, Enter of spatie kiest.",control:`inline-radio`,options:[`auto`,`manual`]}},render:e=>({props:e,template:`
      <alef-tabs [label]="label" [(selected)]="selected" [activation]="activation">${basicTabs()}</alef-tabs>
    `})},M={name:`Standaard`},N={name:`Test: standaard`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`tablist`,{name:`Uw gegevens`}),[r,i,a]=tabsOf(e),o=panelsOf(e),expectSelected=async(t,n)=>{await O(()=>E(t).toHaveAttribute(`aria-selected`,`true`)),await E(t).toHaveFocus(),await E(tabsOf(e).map(e=>e.tabIndex)).toEqual([0,1,2].map(e=>e===n?0:-1)),await E(o.map(e=>e.hidden)).toEqual([0,1,2].map(e=>e!==n))};await E(n).toBeVisible(),await E(selectedOf(e)).toEqual([`Adres`]),await E(t.getByRole(`tabpanel`,{name:`Adres`})).toBe(o[0]),await E(r.getAttribute(`aria-controls`)).toBe(o[0].id),await E(o[2]).toHaveTextContent(`per post`);for(let e of[r,i,a])await E(e.type).toBe(`button`),await E(e.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),await E(e.getBoundingClientRect().width).toBeGreaterThanOrEqual(44);let widths=()=>[r,i,a].map(e=>e.offsetWidth),s=widths();await D.click(i),await expectSelected(i,1),await E(widths()).toEqual(s),await E(parseFloat(getComputedStyle(i,`::before`).borderBottomWidth)).toBeGreaterThan(0),await E(getComputedStyle(r,`::before`).content).toBe(`none`),await E(getComputedStyle(i).fontWeight).not.toBe(getComputedStyle(r).fontWeight),await D.keyboard(`{ArrowRight}`),await expectSelected(a,2),await D.keyboard(`{ArrowRight}`),await expectSelected(r,0),await D.keyboard(`{ArrowLeft}`),await expectSelected(a,2),await D.keyboard(`{Home}`),await expectSelected(r,0),await E(getComputedStyle(r).outlineStyle).not.toBe(`none`),await D.keyboard(`{End}`),await expectSelected(a,2),await D.tab(),await E(o[2]).toHaveFocus(),await D.tab({shift:!0}),await E(a).toHaveFocus(),await settled(e)}},P={name:`Handmatig kiezen`,args:{activation:`manual`},parameters:{...c(`
      <alef-tabs label="Uw gegevens" activation="manual">
        <alef-tab value="adres" label="Adres">…</alef-tab>
        <alef-tab value="rekening" label="Rekening">…</alef-tab>
      </alef-tabs>
    `)}},F={...P,name:`Test: handmatig`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let[t,n,r]=tabsOf(e);await D.tab(),await E(t).toHaveFocus(),await D.keyboard(`{ArrowRight}`),await E(n).toHaveFocus(),await E(selectedOf(e)).toEqual([`Adres`]),await O(()=>E(n.tabIndex).toBe(0)),await D.keyboard(`{Enter}`),await O(()=>E(selectedOf(e)).toEqual([`Rekening`])),await D.keyboard(`{End}`),await E(r).toHaveFocus(),await D.keyboard(` `),await O(()=>E(selectedOf(e)).toEqual([`Contact`])),await D.keyboard(`{Home}`),await E(t).toHaveFocus(),await D.keyboard(`{ArrowLeft}`),await E(r).toHaveFocus(),await D.keyboard(`{ArrowLeft}`),await D.tab(),await O(()=>E(r.tabIndex).toBe(0)),await E(n.tabIndex).toBe(-1),await settled(e)}},I={name:`Uitgeschakeld`,args:{selected:`rekening`},parameters:{...c(`
      <alef-tabs label="Uw gegevens">
        <alef-tab value="adres" label="Adres">…</alef-tab>
        <alef-tab value="rekening" label="Rekening" disabled>…</alef-tab>
        <alef-tab value="contact" label="Contact">…</alef-tab>
      </alef-tabs>
    `)},render:e=>({props:e,template:`<alef-tabs [label]="label" [(selected)]="selected">${basicTabs(`disabled`)}</alef-tabs>`})},L={...I,name:`Test: uitgeschakeld`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let[t,n,r]=tabsOf(e);await E(n).toBeDisabled(),await E(selectedOf(e)).toEqual([`Adres`]),await D.tab(),await E(t).toHaveFocus(),await D.keyboard(`{ArrowRight}`),await E(r).toHaveFocus(),await D.keyboard(`{ArrowRight}`),await E(t).toHaveFocus(),await D.keyboard(`{ArrowLeft}`),await E(r).toHaveFocus(),await settled(e)}},R=`
  <alef-tabs label="Uw berichten">
    <alef-tab value="inbox" label="Berichten">
      <ng-template alef-tab-label>
        <alef-number-badge [value]="3" label="3 ongelezen" />
      </ng-template>
      ${paragraph(`U hebt drie ongelezen berichten.`)}
    </alef-tab>
    <alef-tab value="menu" label="Overzicht">
      <ng-template alef-tab-label><alef-icon name="menu" size="sm" /></ng-template>
      ${paragraph(`Al uw aanslagen op een rij.`)}
    </alef-tab>
  </alef-tabs>
`,z={name:`Met icoon en badge`,parameters:{controls:{disable:!0},...c(`
      <alef-tabs label="Uw berichten">
        <alef-tab value="inbox" label="Berichten">
          <ng-template alef-tab-label>
            <alef-number-badge [value]="3" label="3 ongelezen" />
          </ng-template>
          …
        </alef-tab>
        <alef-tab value="menu" label="Overzicht">
          <ng-template alef-tab-label><alef-icon name="menu" size="sm" /></ng-template>
          …
        </alef-tab>
      </alef-tabs>
    `)},render:()=>({template:R}),play:async({canvasElement:e})=>{let t=k(e);await E(t.getByRole(`tab`,{name:/^Berichten\s*3 ongelezen$/})).toBeVisible(),await E(t.getByRole(`tab`,{name:`Overzicht`})).toBeVisible()}},B=`
  <alef-tabs label="Uw aangifte">
    <alef-tab value="samenvatting" label="Samenvatting">
      ${paragraph(`Uw aangifte is ontvangen.`)}
    </alef-tab>
    <alef-tab value="historie" label="Historie">
      <ng-template alef-tab-content>
        <label alef-form-label for="lazy-zoek">Zoek in de historie</label>
        <input alef-textbox id="lazy-zoek" />
      </ng-template>
    </alef-tab>
  </alef-tabs>
`,V={name:`Pas laden bij openen`,parameters:{controls:{disable:!0},...c(`
      <alef-tabs label="Uw aangifte">
        <alef-tab value="samenvatting" label="Samenvatting">…</alef-tab>
        <alef-tab value="historie" label="Historie">
          <ng-template alef-tab-content>
            <app-history />
          </ng-template>
        </alef-tab>
      </alef-tabs>
    `)},render:()=>({template:B})},H={...V,name:`Test: pas laden`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let[t,n]=tabsOf(e);await E(e.querySelector(`input`)).toBeNull(),await D.click(n),await O(()=>E(e.querySelector(`input`)).not.toBeNull());let r=e.querySelector(`input`);await D.type(r,`2025`),await D.click(t),await D.click(n),await E(e.querySelector(`input`)).toBe(r),await E(r).toHaveValue(`2025`),await settled(e)}},U=`
  <div dir="rtl">
    <alef-tabs label="Contact">
      <alef-tab value="vragen" label="Vragen">
        <alef-tabs label="Onderwerp">
          <alef-tab value="toeslag" label="Toeslagen">${paragraph(`Vragen over uw toeslag.`)}</alef-tab>
          <alef-tab value="aanslag" label="Aanslagen">${paragraph(`Vragen over uw aanslag.`)}</alef-tab>
        </alef-tabs>
      </alef-tab>
      <alef-tab value="bezoek" label="Bezoek">${paragraph(`Maak eerst een afspraak.`)}</alef-tab>
    </alef-tabs>
  </div>
`,W={name:`Genest, van rechts naar links`,parameters:{controls:{disable:!0},...c(`
      <alef-tabs label="Contact">
        <alef-tab value="vragen" label="Vragen">
          <alef-tabs label="Onderwerp">…</alef-tabs>
        </alef-tab>
        <alef-tab value="bezoek" label="Bezoek">…</alef-tab>
      </alef-tabs>
    `)},render:()=>({template:U})},G={...W,name:`Test: genest en rtl`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=k(e),n=t.getByRole(`tab`,{name:`Vragen`}),r=t.getByRole(`tab`,{name:`Bezoek`}),i=t.getByRole(`tab`,{name:`Toeslagen`}),a=t.getByRole(`tab`,{name:`Aanslagen`}),o=Array.from(e.querySelectorAll(`[id]`),e=>e.id);await E(new Set(o).size).toBe(o.length),await E(n.getBoundingClientRect().left).toBeGreaterThan(r.getBoundingClientRect().left),await D.click(i),await D.keyboard(`{ArrowLeft}`),await O(()=>E(a).toHaveAttribute(`aria-selected`,`true`)),await E(n).toHaveAttribute(`aria-selected`,`true`);let[s]=panelsOf(e);await E(s).not.toHaveAttribute(`tabindex`),await D.click(n),await D.keyboard(`{ArrowLeft}`),await O(()=>E(r).toHaveAttribute(`aria-selected`,`true`)),await D.keyboard(`{ArrowRight}`),await O(()=>E(n).toHaveAttribute(`aria-selected`,`true`)),await settled(e)}},K={name:`Test: wisselende tabbladen`,tags:[`!dev`,`!autodocs`],render:()=>({props:{gone:{},off:!1,tab:`b`},template:`
      <alef-tabs
        label="Jaren"
        [(selected)]="tab"
        (keydown.delete)="gone[tab] = true"
        (keydown.insert)="off = true"
      >
        @if (!gone['a']) { <alef-tab value="a" label="2023">${paragraph(`A`)}</alef-tab> }
        @if (!gone['b']) { <alef-tab value="b" label="2024">${paragraph(`B`)}</alef-tab> }
        @if (!gone['c']) {
          <alef-tab value="c" label="2025" [disabled]="off">${paragraph(`C`)}</alef-tab>
        }
      </alef-tabs>
      <p alef-paragraph>Gekozen: {{ tab }}</p>
    `}),play:async({canvasElement:e})=>{let t=k(e),tabNamed=e=>t.getByRole(`tab`,{name:e});await D.tab(),await E(tabNamed(`2024`)).toHaveFocus(),await D.keyboard(`{Delete}`),await O(()=>E(tabsOf(e)).toHaveLength(2)),await O(()=>E(tabNamed(`2025`)).toHaveFocus()),await E(selectedOf(e)).toEqual([`2025`]),await E(tabNamed(`2025`).tabIndex).toBe(0),await E(t.getByText(`Gekozen: b`)).toBeVisible(),await D.keyboard(`{Insert}`),await O(()=>E(tabNamed(`2023`)).toHaveFocus()),await E(selectedOf(e)).toEqual([`2023`]),await settled(e)}},q=`
  <alef-tabs label="Uw gegevens">
    <alef-tab value="contact" label="Contactgegevens">
      <alef-stack gap="xs">
        <label alef-form-label for="tabs-email">E-mailadres</label>
        <input alef-textbox id="tabs-email" type="email" autocomplete="email" />
      </alef-stack>
    </alef-tab>
    <alef-tab value="aanslagen" label="Aanslagen">
      <alef-stack gap="sm">
        ${paragraph(`Inkomstenbelasting 2025: u krijgt € 312 terug.`)}
        <p alef-paragraph><a alef-link href="#aanslag">Bekijk de aanslag</a></p>
      </alef-stack>
    </alef-tab>
    <alef-tab value="rekening" label="Rekeningnummer">
      ${paragraph(`Uw teruggaaf gaat naar NL00 BANK 0123 4567 89.`)}
    </alef-tab>
  </alef-tabs>
`,J={name:`In de praktijk`,parameters:{controls:{disable:!0},...c(`
      <alef-tabs label="Uw gegevens">
        <alef-tab value="contact" label="Contactgegevens">
          <alef-stack gap="xs">
            <label alef-form-label for="email">E-mailadres</label>
            <input alef-textbox id="email" type="email" autocomplete="email" />
          </alef-stack>
        </alef-tab>
        <alef-tab value="aanslagen" label="Aanslagen">…</alef-tab>
      </alef-tabs>
    `)},render:()=>({template:q})},Y={...J,name:`Test: in de praktijk`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let[t,n]=tabsOf(e),r=k(e).getByRole(`textbox`,{name:`E-mailadres`});await D.type(r,`naam@voorbeeld.nl`),await D.click(n),await E(r).not.toBeVisible(),await D.click(t),await E(r).toBeVisible(),await E(r).toHaveValue(`naam@voorbeeld.nl`),await settled(e)}},X={name:`Test: beweging`,tags:[`!dev`,`!autodocs`],render:()=>({props:{tab:`adres`,gone:!1},template:`
      <alef-tabs label="Uw gegevens" [(selected)]="tab">
        ${tab(`adres`,`Adres`,paragraph(`Uw adres.`))}
        ${tab(`rekening`,`Rekening`,paragraph(`Uw rekening.`))}
        @if (!gone) { ${tab(`contact`,`Contact`,paragraph(`Uw contact.`))} }
      </alef-tabs>
      <button type="button" data-app (click)="tab = 'contact'">Kies contact</button>
      <button type="button" data-gone (click)="gone = true">Haal contact weg</button>
    `}),play:async({canvasElement:e})=>{let[t,n]=tabsOf(e),r=e.querySelector(`alef-tabs`),running=()=>r.getAnimations({subtree:!0}),finished=()=>Promise.all(running().map(e=>e.finished)),click=t=>e.querySelector(t).click();await E(running()).toHaveLength(0),await D.click(n),await O(()=>E(running()).toHaveLength(2)),await D.click(t),await O(()=>E(t).toHaveAttribute(`aria-selected`,`true`)),await E(running().length).toBeLessThanOrEqual(2),await finished(),click(`[data-app]`),await O(()=>E(running()).toHaveLength(2)),await finished(),await O(()=>E(r).not.toHaveClass(`alef-tabs--moving`)),click(`[data-gone]`),await O(()=>E(selectedOf(e)).toEqual([`Rekening`])),await E(running()).toHaveLength(0);let i=window.matchMedia;window.matchMedia=e=>e.includes(`reduce`)?{matches:!0}:i.call(window,e);try{await D.click(t),await O(()=>E(t).toHaveAttribute(`aria-selected`,`true`)),await E(running()).toHaveLength(0)}finally{window.matchMedia=i}}},Z={name:`Smal`,parameters:{controls:{disable:!0},...c(A)},render:()=>({template:o(`<alef-tabs label="Uw belastingzaken">
        ${tab(`a`,`Contactgegevens`,paragraph(`Uw adres en e-mailadres.`))}
        ${tab(`b`,`Voorlopige aanslagen`,paragraph(`Uw voorschotten.`))}
        ${tab(`c`,`Rekeningnummer`,paragraph(`Uw rekening.`))}
        ${tab(`d`,`Inkomstenbelastingvoorlopigeaanslagherinneringsberichten`,paragraph(`Uw herinneringen.`))}
      </alef-tabs>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=tabsOf(e),r=t.getBoundingClientRect().right;await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of n)await E(e.getBoundingClientRect().right).toBeLessThanOrEqual(r),await E(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth);await E(n[3].offsetTop).toBeGreaterThan(n[0].offsetTop)}},Q={name:`Tokens`,parameters:{controls:{disable:!0},...c(A)},render:()=>te(u(C,{caption:`Tokens die de CSS van het component gebruikt`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.rhc-theme`)??e,n=l(C);await E(n.length).toBeGreaterThan(0);for(let e of n)await E(getComputedStyle(t).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},$=[`Standard`,`StandardTest`,`Manual`,`ManualTest`,`Disabled`,`DisabledTest`,`IconAndBadge`,`Lazy`,`LazyTest`,`Nested`,`NestedTest`,`ChangingTest`,`Practice`,`PracticeTest`,`MotionTest`,`Narrow`,`Tokens`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ name: 'Standaard' }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Test: standaard',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('tablist', { name: 'Uw gegevens' });
    const [adres, rekening, contact] = tabsOf(canvasElement);
    const panels = panelsOf(canvasElement);
    const expectSelected = async (button: HTMLElement, index: number) => {
      await waitFor(() => expect(button).toHaveAttribute('aria-selected', 'true'));
      await expect(button).toHaveFocus();
      await expect(tabsOf(canvasElement).map((item) => item.tabIndex)).toEqual(
        [0, 1, 2].map((other) => (other === index ? 0 : -1)),
      );
      await expect(panels.map((panel) => panel.hidden)).toEqual(
        [0, 1, 2].map((other) => other !== index),
      );
    };

    await expect(list).toBeVisible();
    await expect(selectedOf(canvasElement)).toEqual(['Adres']);
    await expect(canvas.getByRole('tabpanel', { name: 'Adres' })).toBe(panels[0]);
    await expect(adres.getAttribute('aria-controls')).toBe(panels[0].id);
    // Alle inhoud staat in de pagina, ook van de verborgen tabbladen.
    await expect(panels[2]).toHaveTextContent('per post');

    for (const button of [adres, rekening, contact]) {
      await expect(button.type).toBe('button');
      await expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      await expect(button.getBoundingClientRect().width).toBeGreaterThanOrEqual(44);
    }

    // Kiezen verschuift niets.
    const widths = () => [adres, rekening, contact].map((item) => item.offsetWidth);
    const before = widths();

    await userEvent.click(rekening);
    await expectSelected(rekening, 1);
    await expect(widths()).toEqual(before);
    // Alleen het gekozen tabblad heeft de lijn.
    await expect(
      parseFloat(getComputedStyle(rekening, '::before').borderBottomWidth),
    ).toBeGreaterThan(0);
    await expect(getComputedStyle(adres, '::before').content).toBe('none');
    await expect(getComputedStyle(rekening).fontWeight).not.toBe(
      getComputedStyle(adres).fontWeight,
    );

    await userEvent.keyboard('{ArrowRight}');
    await expectSelected(contact, 2);
    await userEvent.keyboard('{ArrowRight}');
    await expectSelected(adres, 0);
    await userEvent.keyboard('{ArrowLeft}');
    await expectSelected(contact, 2);
    await userEvent.keyboard('{Home}');
    await expectSelected(adres, 0);
    await expect(getComputedStyle(adres).outlineStyle).not.toBe('none');
    await userEvent.keyboard('{End}');
    await expectSelected(contact, 2);

    // Tekst zonder iets bedienbaars: Tab gaat naar het paneel, Shift+Tab terug.
    await userEvent.tab();
    await expect(panels[2]).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(contact).toHaveFocus();

    await settled(canvasElement);
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Handmatig kiezen',
  args: { activation: 'manual' },
  parameters: {
    ...usage(\`
      <alef-tabs label="Uw gegevens" activation="manual">
        <alef-tab value="adres" label="Adres">…</alef-tab>
        <alef-tab value="rekening" label="Rekening">…</alef-tab>
      </alef-tabs>
    \`),
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...Manual,
  name: 'Test: handmatig',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const [adres, rekening, contact] = tabsOf(canvasElement);

    await userEvent.tab();
    await expect(adres).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(rekening).toHaveFocus();
    await expect(selectedOf(canvasElement)).toEqual(['Adres']);
    await waitFor(() => expect(rekening.tabIndex).toBe(0));

    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(selectedOf(canvasElement)).toEqual(['Rekening']));
    await userEvent.keyboard('{End}');
    await expect(contact).toHaveFocus();
    await userEvent.keyboard(' ');
    await waitFor(() => expect(selectedOf(canvasElement)).toEqual(['Contact']));
    await userEvent.keyboard('{Home}');
    await expect(adres).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(contact).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');

    // Uit de lijst: de tabstop is weer het gekozen tabblad.
    await userEvent.tab();
    await waitFor(() => expect(contact.tabIndex).toBe(0));
    await expect(rekening.tabIndex).toBe(-1);

    await settled(canvasElement);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  // Een uitgeschakelde waarde: het eerste bruikbare tabblad is te zien.
  args: { selected: 'rekening' },
  parameters: {
    ...usage(\`
      <alef-tabs label="Uw gegevens">
        <alef-tab value="adres" label="Adres">…</alef-tab>
        <alef-tab value="rekening" label="Rekening" disabled>…</alef-tab>
        <alef-tab value="contact" label="Contact">…</alef-tab>
      </alef-tabs>
    \`),
  },
  render: (args) => ({
    props: args,
    template: \`<alef-tabs [label]="label" [(selected)]="selected">\${basicTabs('disabled')}</alef-tabs>\`,
  }),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...Disabled,
  name: 'Test: uitgeschakeld',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const [adres, rekening, contact] = tabsOf(canvasElement);

    await expect(rekening).toBeDisabled();
    await expect(selectedOf(canvasElement)).toEqual(['Adres']);

    await userEvent.tab();
    await expect(adres).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(contact).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(adres).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(contact).toHaveFocus();

    await settled(canvasElement);
  },
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Met icoon en badge',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-tabs label="Uw berichten">
        <alef-tab value="inbox" label="Berichten">
          <ng-template alef-tab-label>
            <alef-number-badge [value]="3" label="3 ongelezen" />
          </ng-template>
          …
        </alef-tab>
        <alef-tab value="menu" label="Overzicht">
          <ng-template alef-tab-label><alef-icon name="menu" size="sm" /></ng-template>
          …
        </alef-tab>
      </alef-tabs>
    \`),
  },
  render: () => ({ template: iconTabs }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // De tekst van de badge hoort bij de naam van het tabblad.
    await expect(canvas.getByRole('tab', { name: /^Berichten\\s*3 ongelezen$/ })).toBeVisible();
    await expect(canvas.getByRole('tab', { name: 'Overzicht' })).toBeVisible();
  },
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Pas laden bij openen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-tabs label="Uw aangifte">
        <alef-tab value="samenvatting" label="Samenvatting">…</alef-tab>
        <alef-tab value="historie" label="Historie">
          <ng-template alef-tab-content>
            <app-history />
          </ng-template>
        </alef-tab>
      </alef-tabs>
    \`),
  },
  render: () => ({ template: lazyTabs }),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...Lazy,
  name: 'Test: pas laden',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const [first, second] = tabsOf(canvasElement);

    await expect(canvasElement.querySelector('input')).toBeNull();
    await userEvent.click(second);
    await waitFor(() => expect(canvasElement.querySelector('input')).not.toBeNull());

    const input = canvasElement.querySelector('input')!;

    await userEvent.type(input, '2025');
    await userEvent.click(first);
    await userEvent.click(second);
    // Hetzelfde veld, met de ingevulde waarde.
    await expect(canvasElement.querySelector('input')).toBe(input);
    await expect(input).toHaveValue('2025');

    await settled(canvasElement);
  },
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Genest, van rechts naar links',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-tabs label="Contact">
        <alef-tab value="vragen" label="Vragen">
          <alef-tabs label="Onderwerp">…</alef-tabs>
        </alef-tab>
        <alef-tab value="bezoek" label="Bezoek">…</alef-tab>
      </alef-tabs>
    \`),
  },
  render: () => ({ template: nestedTabs }),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...Nested,
  name: 'Test: genest en rtl',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const questions = canvas.getByRole('tab', { name: 'Vragen' });
    const visit = canvas.getByRole('tab', { name: 'Bezoek' });
    const benefits = canvas.getByRole('tab', { name: 'Toeslagen' });
    const assessments = canvas.getByRole('tab', { name: 'Aanslagen' });
    const ids = Array.from(canvasElement.querySelectorAll('[id]'), (element) => element.id);

    await expect(new Set(ids).size).toBe(ids.length);
    await expect(questions.getBoundingClientRect().left).toBeGreaterThan(
      visit.getBoundingClientRect().left,
    );

    // De binnenste lijst kiest alleen binnen zichzelf.
    await userEvent.click(benefits);
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(assessments).toHaveAttribute('aria-selected', 'true'));
    await expect(questions).toHaveAttribute('aria-selected', 'true');

    // Een paneel dat met iets bedienbaars begint, is zelf geen tabstop.
    const [outer] = panelsOf(canvasElement);

    await expect(outer).not.toHaveAttribute('tabindex');

    // Van rechts naar links gaat de linkerpijl vooruit.
    await userEvent.click(questions);
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(visit).toHaveAttribute('aria-selected', 'true'));
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(questions).toHaveAttribute('aria-selected', 'true'));

    await settled(canvasElement);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Test: wisselende tabbladen',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    props: { gone: {} as Record<string, boolean>, off: false, tab: 'b' },
    template: \`
      <alef-tabs
        label="Jaren"
        [(selected)]="tab"
        (keydown.delete)="gone[tab] = true"
        (keydown.insert)="off = true"
      >
        @if (!gone['a']) { <alef-tab value="a" label="2023">\${paragraph('A')}</alef-tab> }
        @if (!gone['b']) { <alef-tab value="b" label="2024">\${paragraph('B')}</alef-tab> }
        @if (!gone['c']) {
          <alef-tab value="c" label="2025" [disabled]="off">\${paragraph('C')}</alef-tab>
        }
      </alef-tabs>
      <p alef-paragraph>Gekozen: {{ tab }}</p>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabNamed = (name: string) => canvas.getByRole('tab', { name });

    await userEvent.tab();
    await expect(tabNamed('2024')).toHaveFocus();

    // Het gekozen tabblad met focus verdwijnt: het volgende neemt het over.
    await userEvent.keyboard('{Delete}');
    await waitFor(() => expect(tabsOf(canvasElement)).toHaveLength(2));
    await waitFor(() => expect(tabNamed('2025')).toHaveFocus());
    await expect(selectedOf(canvasElement)).toEqual(['2025']);
    await expect(tabNamed('2025').tabIndex).toBe(0);
    // De waarde van de app blijft staan.
    await expect(canvas.getByText('Gekozen: b')).toBeVisible();

    // Het wordt uitgeschakeld: het vorige neemt het over.
    await userEvent.keyboard('{Insert}');
    await waitFor(() => expect(tabNamed('2023')).toHaveFocus());
    await expect(selectedOf(canvasElement)).toEqual(['2023']);

    await settled(canvasElement);
  },
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-tabs label="Uw gegevens">
        <alef-tab value="contact" label="Contactgegevens">
          <alef-stack gap="xs">
            <label alef-form-label for="email">E-mailadres</label>
            <input alef-textbox id="email" type="email" autocomplete="email" />
          </alef-stack>
        </alef-tab>
        <alef-tab value="aanslagen" label="Aanslagen">…</alef-tab>
      </alef-tabs>
    \`),
  },
  render: () => ({ template: practice }),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  ...Practice,
  name: 'Test: in de praktijk',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const [contact, assessments] = tabsOf(canvasElement);
    const field = within(canvasElement).getByRole('textbox', { name: 'E-mailadres' });

    await userEvent.type(field, 'naam@voorbeeld.nl');
    await userEvent.click(assessments);
    await expect(field).not.toBeVisible();
    await userEvent.click(contact);
    await expect(field).toBeVisible();
    await expect(field).toHaveValue('naam@voorbeeld.nl');

    await settled(canvasElement);
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Test: beweging',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    props: { tab: 'adres', gone: false },
    template: \`
      <alef-tabs label="Uw gegevens" [(selected)]="tab">
        \${tab('adres', 'Adres', paragraph('Uw adres.'))}
        \${tab('rekening', 'Rekening', paragraph('Uw rekening.'))}
        @if (!gone) { \${tab('contact', 'Contact', paragraph('Uw contact.'))} }
      </alef-tabs>
      <button type="button" data-app (click)="tab = 'contact'">Kies contact</button>
      <button type="button" data-gone (click)="gone = true">Haal contact weg</button>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const [adres, rekening] = tabsOf(canvasElement);
    const tabs = canvasElement.querySelector<HTMLElement>('alef-tabs')!;
    const running = () => tabs.getAnimations({ subtree: true });
    const finished = () => Promise.all(running().map((animation) => animation.finished));
    const click = (selector: string) =>
      canvasElement.querySelector<HTMLButtonElement>(selector)!.click();

    // Niet bij het eerste tonen.
    await expect(running()).toHaveLength(0);

    // De lijn en het paneel.
    await userEvent.click(rekening);
    await waitFor(() => expect(running()).toHaveLength(2));
    // Snel terug: er stapelt niets.
    await userEvent.click(adres);
    await waitFor(() => expect(adres).toHaveAttribute('aria-selected', 'true'));
    await expect(running().length).toBeLessThanOrEqual(2);
    await finished();

    // Ook als de app de keuze zet.
    click('[data-app]');
    await waitFor(() => expect(running()).toHaveLength(2));
    await finished();
    await waitFor(() => expect(tabs).not.toHaveClass('alef-tabs--moving'));

    // Niet als het gekozen tabblad verdwijnt.
    click('[data-gone]');
    await waitFor(() => expect(selectedOf(canvasElement)).toEqual(['Rekening']));
    await expect(running()).toHaveLength(0);

    // Niet bij verminderde beweging, hier nagebootst voor het script.
    const original = window.matchMedia;

    window.matchMedia = (query) =>
      query.includes('reduce')
        ? ({ matches: true } as MediaQueryList)
        : original.call(window, query);

    try {
      await userEvent.click(adres);
      await waitFor(() => expect(adres).toHaveAttribute('aria-selected', 'true'));
      await expect(running()).toHaveLength(0);
    } finally {
      window.matchMedia = original;
    }
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () => ({
    template: demoFrame(
      \`<alef-tabs label="Uw belastingzaken">
        \${tab('a', 'Contactgegevens', paragraph('Uw adres en e-mailadres.'))}
        \${tab('b', 'Voorlopige aanslagen', paragraph('Uw voorschotten.'))}
        \${tab('c', 'Rekeningnummer', paragraph('Uw rekening.'))}
        \${tab('d', 'Inkomstenbelastingvoorlopigeaanslagherinneringsberichten', paragraph('Uw herinneringen.'))}
      </alef-tabs>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const buttons = tabsOf(canvasElement);
    const right = frame.getBoundingClientRect().right;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const button of buttons) {
      await expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(right);
      await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth);
    }

    // De tabbladen lopen door op een volgende regel.
    await expect(buttons[3].offsetTop).toBeGreaterThan(buttons[0].offsetTop);
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () =>
    htmlStory(
      componentTokenTable(tabsCss, { caption: 'Tokens die de CSS van het component gebruikt' }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const tokens = componentTokens(tabsCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{Z as a,M as c,T as d,P as i,Q as l,z as n,W as o,V as r,J as s,I as t,init_tabs_stories as u};