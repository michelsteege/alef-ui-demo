import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as ee,g as l,i as u,r as d,s as te}from"./token-table-Da4cu57c.js";import{n as ne,t as re}from"./heading-COH_HhEI.js";import{n as ie,t as ae}from"./paragraph-Bq8iBLg0.js";import{n as f,t as oe}from"./stack-DZzzM-NK.js";import{n as se,t as ce}from"./components-D4I6Wdly.js";import{n as le,t as p}from"./button-DSy3ZWRm.js";import{n as ue,o as m,r as de,t as et}from"./card-Wfql_8dY.js";import{n as tt,o as h,r as g,s as _}from"./menu-CBogzXKj.js";import{n as nt,t as rt}from"./icon-Y-P_DgLd.js";import{n as v,t as y}from"./button-group-CIaU7d9J.js";import{n as b,t as x}from"./button-group-DM_g3nSH.js";var S=t({Attached:()=>L,DevMessageTest:()=>Z,EdgeCasesTest:()=>Y,Icons:()=>V,InCard:()=>G,Narrow:()=>J,Practice:()=>q,SplitButton:()=>U,Standard:()=>I,Toggle:()=>R,Tokens:()=>Q,__namedExportsOrder:()=>$,default:()=>F}),C,w,T,E,D,O,buttonsIn,box,corners,k,A,j,M,expectAttached,N,P,attachedGroup,F,I,L,viewButton,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_button_group_stories(){return(init_button_group_stories=e((()=>{r(),a(),s(),ee(),te(),le(),m(),ne(),_(),nt(),ie(),f(),v(),b(),se(),n(),{expect:C,spyOn:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O=ce.components.find(({name:e})=>e===`button-group`)?.tokenPrefix,buttonsIn=e=>Array.from(e.querySelectorAll(`:scope > button:not([hidden])`)),box=e=>e.getBoundingClientRect(),corners=e=>{let t=getComputedStyle(e);return[t.borderStartStartRadius,t.borderStartEndRadius,t.borderEndEndRadius,t.borderEndStartRadius].map(e=>parseFloat(e)>0)},k=[!0,!0,!0,!0],A=[!0,!1,!1,!0],j=[!1,!1,!1,!1],M=[!1,!0,!0,!1],expectAttached=async e=>{let t=buttonsIn(e),n=parseFloat(getComputedStyle(t[0]).borderTopWidth);for(let[e,r]of t.entries()){let i=e===0?A:e===t.length-1?M:j;await C(corners(r)).toEqual(t.length===1?k:i),await C(box(r).height).toBeCloseTo(box(t[0]).height,1),e>0&&await C(box(r).left).toBeCloseTo(box(t[e-1]).right-n,1)}await C(box(t[0]).left).toBeCloseTo(box(e).left,1)},N=`
  <div alef-button-group>
    <button alef-button type="submit">Versturen</button>
    <button alef-button appearance="secondary">Annuleren</button>
  </div>
`,P=`
  <div alef-button-group attached role="group" aria-label="Aanslag">
    <button alef-button appearance="secondary">Bekijken</button>
    <button alef-button appearance="secondary">Downloaden</button>
    <button alef-button appearance="secondary">Printen</button>
  </div>
`,attachedGroup=(e=`Aanslag`)=>`
  <div alef-button-group attached role="group" aria-label="${e}">
    <button alef-button appearance="secondary">Bekijken</button>
    <button alef-button appearance="secondary">Downloaden</button>
    <button alef-button appearance="secondary">Printen</button>
  </div>
`,F={title:`Molecules/Button group`,component:y,decorators:[i({imports:[p,y,et,ue,de,re,rt,tt,g,h,ae,oe]})],parameters:{...c(N)},args:{attached:!1},argTypes:{attached:{control:`boolean`,description:`De knoppen aan elkaar, zonder tussenruimte.`}},render:e=>({props:e,template:`
      <div alef-button-group [attached]="attached">
        <button alef-button type="submit">Versturen</button>
        <button alef-button appearance="secondary">Annuleren</button>
      </div>
    `})},I={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-button-group`),[n,r]=buttonsIn(t),i=getComputedStyle(t);await C(box(r).left-box(n).right).toBeCloseTo(parseFloat(i.columnGap),1),await C(parseFloat(i.columnGap)).toBeGreaterThan(0),await C(i.marginTop).toBe(`0px`),await C(corners(n)).toEqual(k),await C(corners(r)).toEqual(k),n.focus(),await T.tab(),await C(r).toHaveFocus()}},L={name:`Aan elkaar`,parameters:{controls:{disable:!0},...c(P)},render:()=>({template:`
      <alef-stack gap="md">
        ${attachedGroup()}
        <div alef-button-group attached role="group" aria-label="Opslaan als">
          <button alef-button>Concept</button>
          <button alef-button>Definitief</button>
        </div>
        <div alef-button-group attached>
          <button alef-button appearance="secondary">Alleen deze</button>
        </div>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`.alef-button-group`));for(let e of t)await expectAttached(e);let[n,r]=buttonsIn(t[1]);await C(getComputedStyle(r).borderInlineStartColor).not.toBe(getComputedStyle(n).borderInlineStartColor),await C(getComputedStyle(r).borderInlineStartColor).not.toBe(getComputedStyle(r).backgroundColor),await C(getComputedStyle(r).borderInlineEndColor).toBe(getComputedStyle(n).borderInlineEndColor)}},viewButton=(e,t)=>`
  <button
    alef-button
    appearance="secondary"
    [attr.aria-pressed]="state.view === '${e}'"
    (click)="state.view = '${e}'"
  >
    ${t}
  </button>`,R={name:`Aan en uit`,parameters:{controls:{disable:!0},...c(`
      <div alef-button-group attached role="group" aria-label="Weergave">
        <button alef-button appearance="secondary" [attr.aria-pressed]="view() === 'list'" (click)="view.set('list')">
          Lijst
        </button>
        <button alef-button appearance="secondary" [attr.aria-pressed]="view() === 'cards'" (click)="view.set('cards')">
          Kaarten
        </button>
      </div>
    `)},render:()=>({props:{state:{view:`Lijst`}},template:`
      <alef-stack gap="md">
        <div alef-button-group attached role="group" aria-label="Weergave">
          ${viewButton(`Lijst`,`Lijst`)}
          ${viewButton(`Kaarten`,`Kaarten`)}
          ${viewButton(`Tabel`,`Tabel`)}
        </div>
        <p alef-paragraph role="status">Weergave: {{ state.view }}</p>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=D(e),n=t.getByRole(`group`,{name:`Weergave`}),r=t.getByRole(`button`,{name:`Lijst`}),i=t.getByRole(`button`,{name:`Kaarten`});await expectAttached(n),await C(r).toHaveAttribute(`aria-pressed`,`true`),await T.click(i),await E(()=>C(i).toHaveAttribute(`aria-pressed`,`true`)),await C(r).toHaveAttribute(`aria-pressed`,`false`),await C(t.getByRole(`status`)).toHaveTextContent(`Weergave: Kaarten`),await T.tab(),await C(getComputedStyle(i).zIndex).toBe(`2`),await C(t.getByRole(`button`,{name:`Tabel`})).toHaveFocus(),await C(getComputedStyle(t.getByRole(`button`,{name:`Tabel`})).zIndex).toBe(`3`)}},z=`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4h12M2 8h12M2 12h12" /></svg>`,B=`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" /></svg>`,V={name:`Met iconen`,parameters:{controls:{disable:!0},...c(`
      <div alef-button-group attached role="group" aria-label="Weergave">
        <button alef-button appearance="secondary" iconOnly aria-label="Lijst" aria-pressed="true">
          <svg aria-hidden="true">…</svg>
        </button>
        <button alef-button appearance="secondary" iconOnly aria-label="Kaarten" aria-pressed="false">
          <svg aria-hidden="true">…</svg>
        </button>
      </div>
    `)},render:()=>({template:`
      <alef-stack gap="md">
        <div alef-button-group attached role="group" aria-label="Weergave met tekst">
          <button alef-button appearance="secondary" aria-pressed="true">${z} Lijst</button>
          <button alef-button appearance="secondary" aria-pressed="false">${B} Kaarten</button>
          <button alef-button appearance="secondary" aria-pressed="false">Tabel</button>
        </div>
        <div alef-button-group attached role="group" aria-label="Weergave met iconen">
          <button alef-button appearance="secondary" iconOnly aria-label="Lijst" aria-pressed="true">${z}</button>
          <button alef-button appearance="secondary" iconOnly aria-label="Kaarten" aria-pressed="false">${B}</button>
        </div>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{for(let t of Array.from(e.querySelectorAll(`.alef-button-group`)))await expectAttached(t)}},H=`
  <div alef-button-group attached role="group" aria-label="Opslaan">
    <button alef-button>Opslaan</button>
    <button alef-button iconOnly aria-label="Meer manieren van opslaan" [alef-menu-trigger]="meer">
      <alef-icon name="chevron-down" />
    </button>
    <alef-menu #meer label="Meer manieren van opslaan">
      <button alef-menu-item>Opslaan en sluiten</button>
      <button alef-menu-item>Opslaan als concept</button>
    </alef-menu>
  </div>
`,U={name:`Splitknop met Menu`,parameters:{controls:{disable:!0},...c(H)},render:()=>({template:H}),play:async({canvasElement:e})=>{let t=D(e),n=t.getByRole(`group`,{name:`Opslaan`}),r=t.getByRole(`button`,{name:`Meer manieren van opslaan`}),i=n.querySelector(`alef-menu`);await expectAttached(n),await T.click(r),await E(()=>C(getComputedStyle(i).display).not.toBe(`none`)),await expectAttached(n),await T.keyboard(`{Escape}`),await E(()=>C(getComputedStyle(i).display).toBe(`none`)),await C(r).toHaveFocus()}},W=`
  <article alef-card>
    <header alef-card-header>
      <h3 alef-heading appearance="level-4">Voorlopige aanslag 2026</h3>
    </header>
    <p alef-paragraph>U betaalt € 120 per maand.</p>
    <footer alef-card-footer>
      <div alef-button-group>
        <button alef-button>Wijzigen</button>
        <button alef-button appearance="secondary">Bekijken</button>
      </div>
    </footer>
  </article>
`,G={name:`In een Card`,parameters:{controls:{disable:!0},...c(W)},render:()=>({template:W}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-card`);for(let e of Array.from(t.querySelectorAll(`button`)))await C(box(e).right).toBeLessThanOrEqual(box(t).right)}},K=`
  <alef-stack gap="lg">
    <p alef-paragraph>Controleer uw contactgegevens. Daarna kunt u ze versturen.</p>
    <div alef-button-group>
      <button alef-button type="button">Gegevens versturen</button>
      <button alef-button appearance="secondary">Later verder</button>
      <button alef-button appearance="subtle">Annuleren</button>
    </div>
  </alef-stack>
`,q={name:`In de praktijk`,parameters:{controls:{disable:!0},...c(`
      <div alef-button-group>
        <button alef-button type="submit">Gegevens versturen</button>
        <button alef-button appearance="secondary">Later verder</button>
        <button alef-button appearance="subtle">Annuleren</button>
      </div>
    `)},render:()=>({template:K})},J={name:`Smal`,parameters:{controls:{disable:!0},...c(P)},render:()=>({template:o(`<alef-stack gap="lg">
        <div alef-button-group>
          <button alef-button>Gegevens versturen</button>
          <button alef-button appearance="secondary">Later verder gaan</button>
          <button alef-button appearance="subtle">Annuleren</button>
        </div>
        <div alef-button-group attached role="group" aria-label="Periode">
          <button alef-button appearance="secondary">Deze maand</button>
          <button alef-button appearance="secondary">Dit kwartaal</button>
          <button alef-button appearance="secondary">Dit jaar</button>
          <button alef-button appearance="secondary">Vorig jaar</button>
          <button alef-button appearance="secondary">Alles</button>
        </div>
        <div alef-button-group>
          <button alef-button block>Over de hele regel</button>
          <button alef-button appearance="secondary">Voorlopigeaanslaginkomstenbelastingbekijken</button>
        </div>
      </alef-stack>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=Array.from(t.querySelectorAll(`.alef-button-group`));await C(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of n){await C(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth);for(let t of buttonsIn(e))await C(box(t).left).toBeGreaterThanOrEqual(box(e).left-.5),await C(box(t).right).toBeLessThanOrEqual(box(e).right+.5)}let r=buttonsIn(n[1]),i=parseFloat(getComputedStyle(r[0]).borderTopWidth),a=r.find(e=>box(e).top>box(r[0]).top);await C(a).toBeDefined(),await C(box(a).top).toBeCloseTo(box(r[0]).bottom-i,1),await C(box(a).left).toBeCloseTo(box(n[1]).left,1);let[o]=buttonsIn(n[2]);await C(box(o).width).toBeCloseTo(box(n[2]).width,1)}},Y={name:`Test: verborgen knop, rechts naar links en nesten`,tags:[`!dev`,`!autodocs`],render:()=>({template:`
      <div alef-button-group attached data-test="hidden">
        <button alef-button appearance="secondary" hidden><alef-icon name="close" /> Weg</button>
        <button alef-button appearance="secondary">Een</button>
        <button alef-button appearance="secondary">Twee</button>
        <button alef-button appearance="secondary" hidden>Ook weg</button>
      </div>
      <div dir="rtl">
        <div alef-button-group attached data-test="rtl">
          <button alef-button appearance="secondary">Een</button>
          <button alef-button appearance="secondary">Twee</button>
        </div>
        <div alef-button-group attached data-test="rtl-primary">
          <button alef-button>Een</button>
          <button alef-button>Twee</button>
        </div>
      </div>
      <div alef-button-group attached data-test="outer">
        <div alef-button-group>
          <button alef-button appearance="secondary">Binnen</button>
          <button alef-button appearance="secondary">Ook binnen</button>
        </div>
      </div>
    `}),play:async({canvasElement:e})=>{let group=t=>e.querySelector(`[data-test="${t}"]`);await expectAttached(group(`hidden`)),await C(getComputedStyle(group(`hidden`).querySelector(`button[hidden]`)).display).toBe(`none`);let[t,n]=buttonsIn(group(`rtl`)),r=parseFloat(getComputedStyle(t).borderTopWidth);await C(box(n).right).toBeCloseTo(box(t).left+r,1),await C(box(t).right).toBeCloseTo(box(group(`rtl`)).right,1),await C(parseFloat(getComputedStyle(t).borderTopRightRadius)).toBeGreaterThan(0),await C(getComputedStyle(t).borderTopLeftRadius).toBe(`0px`);let[,i]=buttonsIn(group(`rtl-primary`)),a=getComputedStyle(i);await C(a.borderRightColor).not.toBe(a.borderLeftColor),await C(a.borderRightColor).not.toBe(a.backgroundColor);for(let e of Array.from(group(`outer`).querySelectorAll(`button`)))await C(corners(e)).toEqual(k)}},X=`alef-button-group:`,Z={name:`Test: melding zonder naam`,tags:[`!dev`,`!autodocs`],beforeEach:()=>{let e=w(console,`error`);return()=>e.mockRestore()},render:()=>({template:`
      <div alef-button-group attached>
        <button alef-button appearance="secondary" aria-pressed="true">Zonder groep</button>
      </div>
      <div alef-button-group attached role="group">
        <button alef-button appearance="secondary" [attr.aria-pressed]="false">Zonder naam</button>
      </div>
      <div alef-button-group attached role="group" aria-label="Met naam">
        <button alef-button appearance="secondary" aria-pressed="false">Goed</button>
      </div>
      <div alef-button-group>
        <button alef-button appearance="secondary" aria-pressed="false">Los</button>
      </div>
    `}),play:async()=>{let messages=()=>console.error.mock.calls.filter(([e])=>String(e).startsWith(X));await E(()=>C(messages()).toHaveLength(2))}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>l(d(x,{caption:`Tokens van de Button group`,tokenPrefix:O})),play:async({canvasElement:e})=>{let t=e.closest(`.rhc-theme`)??e.querySelector(`.rhc-theme`);for(let{name:e}of u(x))await C(getComputedStyle(t).getPropertyValue(e).trim(),e).not.toBe(``)}},$=[`Standard`,`Attached`,`Toggle`,`Icons`,`SplitButton`,`InCard`,`Practice`,`Narrow`,`EdgeCasesTest`,`DevMessageTest`,`Tokens`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('.alef-button-group')!;
    const [first, second] = buttonsIn(group);
    const style = getComputedStyle(group);

    await expect(box(second).left - box(first).right).toBeCloseTo(parseFloat(style.columnGap), 1);
    await expect(parseFloat(style.columnGap)).toBeGreaterThan(0);
    await expect(style.marginTop).toBe('0px');
    await expect(corners(first)).toEqual(ALL);
    await expect(corners(second)).toEqual(ALL);

    // Elke knop houdt zijn eigen Tab-stop.
    first.focus();
    await userEvent.tab();
    await expect(second).toHaveFocus();
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Aan elkaar',
  parameters: { controls: { disable: true }, ...usage(attachedCode) },
  render: () => ({
    template: \`
      <alef-stack gap="md">
        \${attachedGroup()}
        <div alef-button-group attached role="group" aria-label="Opslaan als">
          <button alef-button>Concept</button>
          <button alef-button>Definitief</button>
        </div>
        <div alef-button-group attached>
          <button alef-button appearance="secondary">Alleen deze</button>
        </div>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const groups = Array.from(canvasElement.querySelectorAll('.alef-button-group'));

    for (const group of groups) await expectAttached(group);

    // Twee primaire knoppen: de rand aan de beginkant van de tweede is de scheidingslijn.
    const [first, second] = buttonsIn(groups[1]);

    await expect(getComputedStyle(second).borderInlineStartColor).not.toBe(
      getComputedStyle(first).borderInlineStartColor,
    );
    await expect(getComputedStyle(second).borderInlineStartColor).not.toBe(
      getComputedStyle(second).backgroundColor,
    );
    // Alleen aan de beginkant: de buitenrand van de laatste knop blijft heel.
    await expect(getComputedStyle(second).borderInlineEndColor).toBe(
      getComputedStyle(first).borderInlineEndColor,
    );
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Aan en uit',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <div alef-button-group attached role="group" aria-label="Weergave">
        <button alef-button appearance="secondary" [attr.aria-pressed]="view() === 'list'" (click)="view.set('list')">
          Lijst
        </button>
        <button alef-button appearance="secondary" [attr.aria-pressed]="view() === 'cards'" (click)="view.set('cards')">
          Kaarten
        </button>
      </div>
    \`),
  },
  render: () => ({
    props: { state: { view: 'Lijst' } },
    template: \`
      <alef-stack gap="md">
        <div alef-button-group attached role="group" aria-label="Weergave">
          \${viewButton('Lijst', 'Lijst')}
          \${viewButton('Kaarten', 'Kaarten')}
          \${viewButton('Tabel', 'Tabel')}
        </div>
        <p alef-paragraph role="status">Weergave: {{ state.view }}</p>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Weergave' });
    const list = canvas.getByRole('button', { name: 'Lijst' });
    const cards = canvas.getByRole('button', { name: 'Kaarten' });

    await expectAttached(group);
    await expect(list).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(cards);
    await waitFor(() => expect(cards).toHaveAttribute('aria-pressed', 'true'));
    await expect(list).toHaveAttribute('aria-pressed', 'false');
    await expect(canvas.getByRole('status')).toHaveTextContent('Weergave: Kaarten');

    // De knop die aan is ligt boven zijn buren, de knop met focus daar weer boven.
    await userEvent.tab();
    await expect(getComputedStyle(cards).zIndex).toBe('2');
    await expect(canvas.getByRole('button', { name: 'Tabel' })).toHaveFocus();
    await expect(getComputedStyle(canvas.getByRole('button', { name: 'Tabel' })).zIndex).toBe('3');
  },
}`,...R.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Met iconen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <div alef-button-group attached role="group" aria-label="Weergave">
        <button alef-button appearance="secondary" iconOnly aria-label="Lijst" aria-pressed="true">
          <svg aria-hidden="true">…</svg>
        </button>
        <button alef-button appearance="secondary" iconOnly aria-label="Kaarten" aria-pressed="false">
          <svg aria-hidden="true">…</svg>
        </button>
      </div>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="md">
        <div alef-button-group attached role="group" aria-label="Weergave met tekst">
          <button alef-button appearance="secondary" aria-pressed="true">\${listIcon} Lijst</button>
          <button alef-button appearance="secondary" aria-pressed="false">\${gridIcon} Kaarten</button>
          <button alef-button appearance="secondary" aria-pressed="false">Tabel</button>
        </div>
        <div alef-button-group attached role="group" aria-label="Weergave met iconen">
          <button alef-button appearance="secondary" iconOnly aria-label="Lijst" aria-pressed="true">\${listIcon}</button>
          <button alef-button appearance="secondary" iconOnly aria-label="Kaarten" aria-pressed="false">\${gridIcon}</button>
        </div>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    for (const group of Array.from(canvasElement.querySelectorAll('.alef-button-group'))) {
      await expectAttached(group);
    }
  },
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Splitknop met Menu',
  parameters: { controls: { disable: true }, ...usage(splitMenu) },
  render: () => ({ template: splitMenu }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Opslaan' });
    const trigger = canvas.getByRole('button', { name: 'Meer manieren van opslaan' });
    const menu = group.querySelector('alef-menu')!;

    // Het menu na de knoppen verandert de hoeken niet, dicht en open.
    await expectAttached(group);
    await userEvent.click(trigger);
    await waitFor(() => expect(getComputedStyle(menu).display).not.toBe('none'));
    await expectAttached(group);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(getComputedStyle(menu).display).toBe('none'));
    await expect(trigger).toHaveFocus();
  },
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'In een Card',
  parameters: { controls: { disable: true }, ...usage(assessment) },
  render: () => ({ template: assessment }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.alef-card')!;

    for (const button of Array.from(card.querySelectorAll('button'))) {
      await expect(box(button).right).toBeLessThanOrEqual(box(card).right);
    }
  },
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <div alef-button-group>
        <button alef-button type="submit">Gegevens versturen</button>
        <button alef-button appearance="secondary">Later verder</button>
        <button alef-button appearance="subtle">Annuleren</button>
      </div>
    \`),
  },
  render: () => ({ template: contact }),
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true }, ...usage(attachedCode) },
  render: () => ({
    template: demoFrame(
      \`<alef-stack gap="lg">
        <div alef-button-group>
          <button alef-button>Gegevens versturen</button>
          <button alef-button appearance="secondary">Later verder gaan</button>
          <button alef-button appearance="subtle">Annuleren</button>
        </div>
        <div alef-button-group attached role="group" aria-label="Periode">
          <button alef-button appearance="secondary">Deze maand</button>
          <button alef-button appearance="secondary">Dit kwartaal</button>
          <button alef-button appearance="secondary">Dit jaar</button>
          <button alef-button appearance="secondary">Vorig jaar</button>
          <button alef-button appearance="secondary">Alles</button>
        </div>
        <div alef-button-group>
          <button alef-button block>Over de hele regel</button>
          <button alef-button appearance="secondary">Voorlopigeaanslaginkomstenbelastingbekijken</button>
        </div>
      </alef-stack>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const groups = Array.from(frame.querySelectorAll<HTMLElement>('.alef-button-group'));

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const group of groups) {
      await expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth);

      for (const button of buttonsIn(group)) {
        await expect(box(button).left).toBeGreaterThanOrEqual(box(group).left - 0.5);
        await expect(box(button).right).toBeLessThanOrEqual(box(group).right + 0.5);
      }
    }

    // Aan elkaar loopt door op een volgende regel, met één lijn tussen de regels.
    const buttons = buttonsIn(groups[1]);
    const line = parseFloat(getComputedStyle(buttons[0]).borderTopWidth);
    const second = buttons.find((button) => box(button).top > box(buttons[0]).top)!;

    await expect(second).toBeDefined();
    await expect(box(second).top).toBeCloseTo(box(buttons[0]).bottom - line, 1);
    await expect(box(second).left).toBeCloseTo(box(groups[1]).left, 1);

    // Een brede knop vult de regel.
    const [wide] = buttonsIn(groups[2]);

    await expect(box(wide).width).toBeCloseTo(box(groups[2]).width, 1);
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Test: verborgen knop, rechts naar links en nesten',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    template: \`
      <div alef-button-group attached data-test="hidden">
        <button alef-button appearance="secondary" hidden><alef-icon name="close" /> Weg</button>
        <button alef-button appearance="secondary">Een</button>
        <button alef-button appearance="secondary">Twee</button>
        <button alef-button appearance="secondary" hidden>Ook weg</button>
      </div>
      <div dir="rtl">
        <div alef-button-group attached data-test="rtl">
          <button alef-button appearance="secondary">Een</button>
          <button alef-button appearance="secondary">Twee</button>
        </div>
        <div alef-button-group attached data-test="rtl-primary">
          <button alef-button>Een</button>
          <button alef-button>Twee</button>
        </div>
      </div>
      <div alef-button-group attached data-test="outer">
        <div alef-button-group>
          <button alef-button appearance="secondary">Binnen</button>
          <button alef-button appearance="secondary">Ook binnen</button>
        </div>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const group = (name: string) => canvasElement.querySelector(\`[data-test="\${name}"]\`)!;

    await expectAttached(group('hidden'));
    await expect(getComputedStyle(group('hidden').querySelector('button[hidden]')!).display).toBe(
      'none',
    );

    const [first, second] = buttonsIn(group('rtl'));
    const line = parseFloat(getComputedStyle(first).borderTopWidth);

    await expect(box(second).right).toBeCloseTo(box(first).left + line, 1);
    await expect(box(first).right).toBeCloseTo(box(group('rtl')).right, 1);
    await expect(parseFloat(getComputedStyle(first).borderTopRightRadius)).toBeGreaterThan(0);
    await expect(getComputedStyle(first).borderTopLeftRadius).toBe('0px');

    // Rechts naar links staat de scheidingslijn van primaire knoppen aan de rechterkant.
    const [, primary] = buttonsIn(group('rtl-primary'));
    const style = getComputedStyle(primary);

    await expect(style.borderRightColor).not.toBe(style.borderLeftColor);
    await expect(style.borderRightColor).not.toBe(style.backgroundColor);

    // De buitenste groep raakt de knoppen van de binnenste niet.
    for (const button of Array.from(group('outer').querySelectorAll('button'))) {
      await expect(corners(button)).toEqual(ALL);
    }
  },
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Test: melding zonder naam',
  tags: ['!dev', '!autodocs'],
  beforeEach: () => {
    const spy = spyOn(console, 'error');

    return () => spy.mockRestore();
  },
  render: () => ({
    template: \`
      <div alef-button-group attached>
        <button alef-button appearance="secondary" aria-pressed="true">Zonder groep</button>
      </div>
      <div alef-button-group attached role="group">
        <button alef-button appearance="secondary" [attr.aria-pressed]="false">Zonder naam</button>
      </div>
      <div alef-button-group attached role="group" aria-label="Met naam">
        <button alef-button appearance="secondary" aria-pressed="false">Goed</button>
      </div>
      <div alef-button-group>
        <button alef-button appearance="secondary" aria-pressed="false">Los</button>
      </div>
    \`,
  }),
  play: async () => {
    const messages = () =>
      (console.error as unknown as { mock: { calls: unknown[][] } }).mock.calls.filter(([text]) =>
        String(text).startsWith(unnamed),
      );

    await waitFor(() => expect(messages()).toHaveLength(2));
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(groupCss, { caption: 'Tokens van de Button group', tokenPrefix }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.closest('.rhc-theme') ?? canvasElement.querySelector('.rhc-theme')!;

    for (const { name } of componentTokens(groupCss)) {
      await expect(getComputedStyle(root).getPropertyValue(name).trim(), name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{q as a,R as c,init_button_group_stories as d,J as i,Q as l,V as n,U as o,G as r,I as s,L as t,S as u};