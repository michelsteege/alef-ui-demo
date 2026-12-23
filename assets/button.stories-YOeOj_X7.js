import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a,s as o}from"./iframe-D7y_odCd.js";import{n as s,t as c}from"./runtime-CkPBUXtT.js";import{i as l,t as u}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as d,f,p}from"./demo-ZXca7VzM.js";import{_ as m,g as h,i as g,r as _,s as v}from"./token-table-Da4cu57c.js";import{n as y,t as ee}from"./paragraph-Bq8iBLg0.js";import{n as te,t as ne}from"./components-D4I6Wdly.js";import{n as re,t as b}from"./button-DSy3ZWRm.js";import{n as x,o as S,r as C,t as w}from"./card-Wfql_8dY.js";import{n as T,t as E}from"./icon-Y-P_DgLd.js";import{n as ie,t as D}from"./button-C_hzTCti.js";var O=t({Block:()=>G,Disabled:()=>B,Expanded:()=>J,IconOnly:()=>H,NameCheck:()=>W,Narrow:()=>Z,Practice:()=>Y,Pressed:()=>K,PressedContrast:()=>q,Primary:()=>L,Secondary:()=>R,Subtle:()=>z,Tokens:()=>Q,WithIcon:()=>V,__namedExportsOrder:()=>$,default:()=>I}),k,A,j,M,N,P,F,rootOf,row,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_button_stories(){return(init_button_stories=e((()=>{c(),u(),i(),a(),f(),m(),v(),S(),T(),y(),re(),ie(),te(),s(),{expect:k,fn:A,spyOn:j,userEvent:M,within:N}=__STORYBOOK_MODULE_TEST__,P=ne.components.find(({name:e})=>e===`button`)?.tokenPrefix,F=[`primary`,`secondary`,`subtle`],rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),row=e=>`<div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--basis-space-inline-md)">${e}</div>`,I={title:`Atoms/Button`,component:b,decorators:[l({imports:[b,E]})],parameters:{...p(`<button alef-button appearance="primary">Doorgaan</button>`)},argTypes:{appearance:{description:`Visuele nadruk. Primary voor de hoofdactie, secondary voor een alternatief, subtle voor een actie met weinig nadruk.`,control:`select`,options:[`primary`,`secondary`,`subtle`]},disabled:{description:`Zet de native disabled-toestand. Een uitgeschakelde knop is niet met het toetsenbord te bereiken en activeert niet.`,control:`boolean`},iconOnly:{description:"Een vierkante knop met alleen een icoon. Geef de knop een `aria-label`: dat is de naam.",control:!1},block:{description:`Maakt de knop zo breed als het vlak waar hij in staat.`,control:`boolean`}},args:{appearance:`primary`,block:!1,disabled:!1},render:e=>({props:e,template:`<button alef-button [appearance]="appearance" [block]="block" [disabled]="disabled">Doorgaan</button>`})},L={name:`Primair`,parameters:p(`<button alef-button appearance="primary">Doorgaan</button>`),play:async({canvasElement:e})=>{let t=N(e).getByRole(`button`,{name:`Doorgaan`});await k(t).toHaveAccessibleName(`Doorgaan`),await k(t).toBeEnabled(),await k(e.ownerDocument.documentElement.lang).toBe(`nl`),t.focus();let n=getComputedStyle(t);await k(n.outlineStyle).not.toBe(`none`),await k(Number.parseFloat(n.outlineWidth)).toBeGreaterThan(0),await k(n.outlineColor).not.toBe(n.backgroundColor)}},R={name:`Secundair`,parameters:{controls:{disable:!0},...p(`<button alef-button appearance="secondary">Doorgaan</button>`)},args:{appearance:`secondary`}},z={name:`Subtiel`,parameters:{controls:{disable:!0},...p(`<button alef-button appearance="subtle">Annuleren</button>`)},args:{appearance:`subtle`}},B={name:`Uitgeschakeld`,parameters:{controls:{disable:!0},...p(`<button alef-button [disabled]="true">Doorgaan</button>`)},args:{disabled:!0},play:async({canvasElement:e})=>{let t=N(e).getByRole(`button`,{name:`Doorgaan`});await k(t).toBeDisabled()}},V={name:`Met icoon`,parameters:{controls:{disable:!0},...p(`
      <button alef-button appearance="secondary">
        <alef-icon name="menu" />
        Menu
      </button>
    `)},render:()=>({template:row(`
      <button alef-button><alef-icon name="menu" />Menu</button>
      <button alef-button appearance="secondary"><alef-icon name="close" />Sluiten</button>
      <button alef-button appearance="subtle">Meer<alef-icon name="chevron-down" /></button>
      <button alef-button appearance="secondary">Zonder icoon</button>
    `)}),play:async({canvasElement:e})=>{let t=N(e),n=t.getByRole(`button`,{name:`Menu`}),r=n.querySelector(`alef-icon`).getBoundingClientRect(),i=n.getBoundingClientRect(),a=t.getByRole(`button`,{name:`Zonder icoon`});await k(r.top+r.height/2).toBeCloseTo(i.top+i.height/2,0),await k(parseFloat(getComputedStyle(n).columnGap)).toBeGreaterThan(0),await k(i.height).toBeCloseTo(a.getBoundingClientRect().height,0),await k(getComputedStyle(a).display).not.toContain(`flex`);let o=n.parentElement;o.style.display=`block`,await k(n.getBoundingClientRect().top).toBeCloseTo(a.getBoundingClientRect().top,0),o.style.display=`flex`}},H={name:`Alleen icoon`,parameters:{controls:{disable:!0},...p(`
      <button alef-button iconOnly aria-label="Sluiten">
        <alef-icon name="close" />
      </button>
    `)},render:()=>({template:row(F.map(e=>`<button alef-button iconOnly appearance="${e}" aria-label="Sluiten (${e})"><alef-icon name="close" /></button>`).join(``))}),play:async({canvasElement:e})=>{let t=parseFloat(getComputedStyle(rootOf(e)).getPropertyValue(`--basis-pointer-target-min-block-size`));for(let n of F){let r=N(e).getByRole(`button`,{name:`Sluiten (${n})`}).getBoundingClientRect();await k(r.width).toBeCloseTo(r.height,0),await k(r.width).toBeGreaterThanOrEqual(t)}}},U=A(),W={name:`Naamcontrole`,parameters:{controls:{disable:!0},...p(`<button alef-button iconOnly aria-label="Sluiten">…</button>`)},beforeEach:()=>{U=A();let e=j(console,`error`).mockImplementation(U);return()=>e.mockRestore()},render:()=>({template:`
      <div hidden><button alef-button iconOnly><alef-icon name="close" /></button></div>
      ${row(`
        <button alef-button iconOnly aria-label="Sluiten"><alef-icon name="close" /></button>
        <span id="alef-button-name-check" style="color: var(--basis-color-default-color-document)">Menu</span>
        <button alef-button iconOnly aria-labelledby="alef-button-name-check"><alef-icon name="menu" /></button>
        <button alef-button iconOnly><alef-icon name="chevron-down" label="Uitklappen" /></button>
      `)}
    `}),play:async()=>{await k(U).toHaveBeenCalledTimes(1),await k(U).toHaveBeenCalledWith(k.stringContaining(`geen naam`))}},G={name:`Volle breedte`,parameters:{controls:{disable:!0},...p(`
      <article alef-card>
        <header alef-card-header>…</header>
        <p alef-paragraph>…</p>
        <footer alef-card-footer>
          <button alef-button block>Betaal de aanslag</button>
          <button alef-button appearance="secondary" block>Bekijk de details</button>
        </footer>
      </article>
    `)},decorators:[l({imports:[w,x,C,E,ee]})],render:()=>({template:`
      <article alef-card style="max-inline-size: 20rem">
        <header alef-card-header><strong>Aanslag 2025</strong></header>
        <p alef-paragraph>U betaalt 120 euro.</p>
        <footer alef-card-footer>
          <button alef-button block>Betaal de aanslag</button>
          <button alef-button appearance="secondary" block><alef-icon name="chevron-down" /> Bekijk de details</button>
        </footer>
      </article>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`footer`).getBoundingClientRect(),n=N(e).getAllByRole(`button`).map(e=>e.getBoundingClientRect());for(let e of n)await k(Math.abs(e.width-t.width)).toBeLessThan(1);await k(n[1].top).toBeGreaterThanOrEqual(n[0].bottom),await k(n[0].height).toBeCloseTo(n[1].height,0)}},K={name:`Aan en uit`,parameters:{controls:{disable:!0},...p(`
      <button
        alef-button
        appearance="secondary"
        [attr.aria-pressed]="showAmounts"
        (click)="showAmounts = !showAmounts"
      >
        Toon bedragen
      </button>
    `)},render:()=>({props:{on:{primary:!1,secondary:!1,subtle:!1}},template:row(F.map(e=>`<button alef-button appearance="${e}" [attr.aria-pressed]="on.${e}" (click)="on.${e} = !on.${e}">Vastzetten (${e})</button>`).join(``))}),play:async({canvasElement:e})=>{for(let t of F){let n=N(e).getByRole(`button`,{name:`Vastzetten (${t})`}),r=document.createElement(`span`);r.style.color=`var(--nl-button-${t}-pressed-color)`,r.style.backgroundColor=`var(--nl-button-${t}-pressed-background-color)`,n.after(r);let i=getComputedStyle(n).backgroundColor;await k(n).toHaveAttribute(`aria-pressed`,`false`),await M.click(n),await k(n).toHaveAttribute(`aria-pressed`,`true`),n.blur();let a=getComputedStyle(n);await k(a.color).toBe(getComputedStyle(r).color),await k(a.backgroundColor).toBe(getComputedStyle(r).backgroundColor),await k(a.backgroundColor).not.toBe(i),await M.click(n),await k(n).toHaveAttribute(`aria-pressed`,`false`),n.blur(),await k(getComputedStyle(n).backgroundColor).toBe(i),r.remove()}}},q={name:`Contrast van aan`,parameters:{controls:{disable:!0},...p(`<button alef-button [attr.aria-pressed]="true">Toon bedragen</button>`)},render:()=>({template:[`light`,`dark`].map(e=>`<div class="rhc-theme--${e}" data-scheme="${e}" style="background-color: var(--basis-color-default-bg-document); padding: var(--basis-space-block-md)">${row(F.map(e=>`<button alef-button appearance="${e}" aria-pressed="true">Aan (${e})</button>`).join(``))}</div>`).join(``)}),play:async({canvasElement:e})=>{for(let t of[`light`,`dark`]){let i=e.querySelector(`[data-scheme="${t}"]`),a=i.appendChild(document.createElement(`span`)),s=r(getComputedStyle(i).backgroundColor),resolve=e=>{a.style.color=`var(${e})`;let t=getComputedStyle(a).color;return o(t)?.alpha===0?s:r(t)};for(let e of F)for(let r of[``,`-hover`,`-active`]){let i=`--nl-button-${e}-pressed${r}`,a=n(resolve(`${i}-color`),resolve(`${i}-background-color`));await k(a,`${i} (${t})`).toBeGreaterThanOrEqual(4.5)}await k(n(resolve(`--nl-button-primary-pressed-border-color`),s),`rand (${t})`).toBeGreaterThanOrEqual(3),a.remove()}}},J={name:`Open en dicht`,parameters:{controls:{disable:!0},...p(`
      <button
        alef-button
        appearance="secondary"
        aria-controls="toelichting"
        [attr.aria-expanded]="open"
        (click)="open = !open"
      >
        Toelichting
        <alef-icon [name]="open ? 'chevron-up' : 'chevron-down'" />
      </button>
      <div id="toelichting" [hidden]="!open">…</div>
    `)},render:()=>({props:{open:!1},template:`
      <button alef-button appearance="secondary" aria-controls="alef-button-explanation" [attr.aria-expanded]="open" (click)="open = !open">
        Toelichting<alef-icon [name]="open ? 'chevron-up' : 'chevron-down'" />
      </button>
      <div id="alef-button-explanation" [hidden]="!open" style="color: var(--basis-color-default-color-document); font-family: var(--basis-text-font-family-default)">
        <p>Uw voorlopige aanslag is een schatting. Na uw aangifte volgt de definitieve aanslag.</p>
      </div>
    `}),play:async({canvasElement:e})=>{let t=N(e).getByRole(`button`,{name:`Toelichting`}),n=e.querySelector(`#alef-button-explanation`),chevron=()=>t.querySelector(`path`).getAttribute(`d`),r=chevron();await k(t).toHaveAttribute(`aria-expanded`,`false`),await k(t).toHaveAttribute(`aria-controls`,n.id),await k(t).not.toHaveAttribute(`aria-pressed`),await k(n).not.toBeVisible(),await M.click(t),await k(t).toHaveAttribute(`aria-expanded`,`true`),await k(n).toBeVisible(),await k(chevron()).not.toBe(r),await M.click(t),await k(n).not.toBeVisible(),await k(chevron()).toBe(r)}},Y={name:`In de praktijk`,parameters:{controls:{disable:!0},...p(`
      <form>
        <button alef-button type="submit">Verstuur</button>
        <button alef-button appearance="subtle">Annuleren</button>
      </form>
    `)},render:()=>({template:`
      <form style="display: flex; flex-wrap: wrap; gap: var(--basis-space-inline-md)" (submit)="$event.preventDefault()">
        <button alef-button type="submit">Verstuur</button>
        <button alef-button appearance="subtle">Annuleren</button>
      </form>
    `}),play:async({canvasElement:e})=>{let t=N(e),n=t.getByRole(`button`,{name:`Verstuur`}),r=t.getByRole(`button`,{name:`Annuleren`});await k(n.type).toBe(`submit`),await k(r.type).toBe(`button`)}},X=`Bevestig dat u de gegevens van uw aangifte inkomstenbelasting hebt gecontroleerd en wilt versturen`,Z={name:`Lang label`,parameters:{controls:{disable:!0},...p(`<button alef-button>${X}</button>`)},render:()=>({template:d(`<button alef-button>${X}</button>`,{inlineSize:`320px`,caption:`Vlak van 320 px`})}),play:async({canvasElement:e})=>{let t=N(e).getByRole(`button`),n=t.closest(`.alef-demo__frame`),r=t.getBoundingClientRect(),i=getComputedStyle(t),a=e.querySelector(`.rhc-theme`)??e,o=Number.parseFloat(getComputedStyle(a).getPropertyValue(`--basis-pointer-target-min-block-size`));await k(r.width).toBeLessThanOrEqual(n.clientWidth),await k(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await k(r.height).toBeGreaterThan(Number.parseFloat(i.lineHeight)*1.5),await k(r.height).toBeGreaterThanOrEqual(o),await k(r.width).toBeGreaterThanOrEqual(o)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>h(_(D,{caption:`Tokens die de CSS van de knop gebruikt`,tokenPrefix:P,referencedSummary:`Basis-tokens die de knop gebruikt`})),play:async({canvasElement:e})=>{let t=e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),n=g(D);await k(t).toBeTruthy(),await k(n.length).toBeGreaterThan(0);for(let e of n){let n=getComputedStyle(t).getPropertyValue(e.name).trim();await k(n,e.name).not.toBe(``)}}},$=[`Primary`,`Secondary`,`Subtle`,`Disabled`,`WithIcon`,`IconOnly`,`NameCheck`,`Block`,`Pressed`,`PressedContrast`,`Expanded`,`Practice`,`Narrow`,`Tokens`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Primair',
  parameters: usage(\`<button alef-button appearance="primary">Doorgaan</button>\`),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Doorgaan' });

    await expect(button).toHaveAccessibleName('Doorgaan');
    await expect(button).toBeEnabled();
    await expect(canvasElement.ownerDocument.documentElement.lang).toBe('nl');

    button.focus();
    const styles = getComputedStyle(button);
    await expect(styles.outlineStyle).not.toBe('none');
    await expect(Number.parseFloat(styles.outlineWidth)).toBeGreaterThan(0);
    await expect(styles.outlineColor).not.toBe(styles.backgroundColor);
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Secundair',
  parameters: {
    controls: { disable: true },
    ...usage(\`<button alef-button appearance="secondary">Doorgaan</button>\`),
  },
  args: {
    appearance: 'secondary',
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Subtiel',
  parameters: {
    controls: { disable: true },
    ...usage(\`<button alef-button appearance="subtle">Annuleren</button>\`),
  },
  args: {
    appearance: 'subtle',
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  parameters: {
    controls: { disable: true },
    ...usage(\`<button alef-button [disabled]="true">Doorgaan</button>\`),
  },
  args: {
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Doorgaan' });

    await expect(button).toBeDisabled();
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Met icoon',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button appearance="secondary">
        <alef-icon name="menu" />
        Menu
      </button>
    \`),
  },
  render: () => ({
    template: row(\`
      <button alef-button><alef-icon name="menu" />Menu</button>
      <button alef-button appearance="secondary"><alef-icon name="close" />Sluiten</button>
      <button alef-button appearance="subtle">Meer<alef-icon name="chevron-down" /></button>
      <button alef-button appearance="secondary">Zonder icoon</button>
    \`),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Menu' });
    const icon = button.querySelector('alef-icon')!.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    const plain = canvas.getByRole('button', { name: 'Zonder icoon' });

    // Het icoon staat in het midden van de knop, met de ruimte uit het token tot de tekst.
    await expect(icon.top + icon.height / 2).toBeCloseTo(box.top + box.height / 2, 0);
    await expect(parseFloat(getComputedStyle(button).columnGap)).toBeGreaterThan(0);
    await expect(box.height).toBeCloseTo(plain.getBoundingClientRect().height, 0);
    // Een knop zonder icoon is niet flex: tekst met een <strong> erin houdt zijn spatie.
    await expect(getComputedStyle(plain).display).not.toContain('flex');

    // Ook op een gewone regel, zonder flex eromheen, staan de knoppen op dezelfde hoogte.
    const line = button.parentElement!;

    line.style.display = 'block';
    await expect(button.getBoundingClientRect().top).toBeCloseTo(
      plain.getBoundingClientRect().top,
      0,
    );
    line.style.display = 'flex';
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Alleen icoon',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button iconOnly aria-label="Sluiten">
        <alef-icon name="close" />
      </button>
    \`),
  },
  render: () => ({
    template: row(
      appearances
        .map(
          (appearance) =>
            \`<button alef-button iconOnly appearance="\${appearance}" aria-label="Sluiten (\${appearance})"><alef-icon name="close" /></button>\`,
        )
        .join(''),
    ),
  }),
  play: async ({ canvasElement }) => {
    const minimum = parseFloat(
      getComputedStyle(rootOf(canvasElement)).getPropertyValue(
        '--basis-pointer-target-min-block-size',
      ),
    );

    for (const appearance of appearances) {
      const button = within(canvasElement).getByRole('button', {
        name: \`Sluiten (\${appearance})\`,
      });
      const box = button.getBoundingClientRect();

      await expect(box.width).toBeCloseTo(box.height, 0);
      await expect(box.width).toBeGreaterThanOrEqual(minimum);
    }
  },
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Naamcontrole',
  parameters: {
    controls: { disable: true },
    ...usage(\`<button alef-button iconOnly aria-label="Sluiten">…</button>\`),
  },
  beforeEach: () => {
    errors = fn();
    const spy = spyOn(console, 'error').mockImplementation(errors);

    return () => spy.mockRestore();
  },
  // De knop zonder naam is verborgen: hij is fout en alleen voor de test.
  render: () => ({
    template: \`
      <div hidden><button alef-button iconOnly><alef-icon name="close" /></button></div>
      \${row(\`
        <button alef-button iconOnly aria-label="Sluiten"><alef-icon name="close" /></button>
        <span id="alef-button-name-check" style="color: var(--basis-color-default-color-document)">Menu</span>
        <button alef-button iconOnly aria-labelledby="alef-button-name-check"><alef-icon name="menu" /></button>
        <button alef-button iconOnly><alef-icon name="chevron-down" label="Uitklappen" /></button>
      \`)}
    \`,
  }),
  play: async () => {
    await expect(errors).toHaveBeenCalledTimes(1);
    await expect(errors).toHaveBeenCalledWith(expect.stringContaining('geen naam'));
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Volle breedte',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <article alef-card>
        <header alef-card-header>…</header>
        <p alef-paragraph>…</p>
        <footer alef-card-footer>
          <button alef-button block>Betaal de aanslag</button>
          <button alef-button appearance="secondary" block>Bekijk de details</button>
        </footer>
      </article>
    \`),
  },
  decorators: [moduleMetadata({ imports: [Card, CardFooter, CardHeader, Icon, Paragraph] })],
  render: () => ({
    template: \`
      <article alef-card style="max-inline-size: 20rem">
        <header alef-card-header><strong>Aanslag 2025</strong></header>
        <p alef-paragraph>U betaalt 120 euro.</p>
        <footer alef-card-footer>
          <button alef-button block>Betaal de aanslag</button>
          <button alef-button appearance="secondary" block><alef-icon name="chevron-down" /> Bekijk de details</button>
        </footer>
      </article>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector('footer')!.getBoundingClientRect();
    const buttons = within(canvasElement).getAllByRole('button');
    const boxes = buttons.map((button) => button.getBoundingClientRect());

    // Beide vullen de footer en staan onder elkaar, met en zonder icoon.
    for (const box of boxes) await expect(Math.abs(box.width - footer.width)).toBeLessThan(1);

    await expect(boxes[1].top).toBeGreaterThanOrEqual(boxes[0].bottom);
    await expect(boxes[0].height).toBeCloseTo(boxes[1].height, 0);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Aan en uit',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button
        alef-button
        appearance="secondary"
        [attr.aria-pressed]="showAmounts"
        (click)="showAmounts = !showAmounts"
      >
        Toon bedragen
      </button>
    \`),
  },
  render: () => ({
    props: { on: { primary: false, secondary: false, subtle: false } },
    template: row(
      appearances
        .map(
          (appearance) =>
            \`<button alef-button appearance="\${appearance}" [attr.aria-pressed]="on.\${appearance}" (click)="on.\${appearance} = !on.\${appearance}">Vastzetten (\${appearance})</button>\`,
        )
        .join(''),
    ),
  }),
  play: async ({ canvasElement }) => {
    for (const appearance of appearances) {
      const button = within(canvasElement).getByRole('button', {
        name: \`Vastzetten (\${appearance})\`,
      });
      const expected = document.createElement('span');

      expected.style.color = \`var(--nl-button-\${appearance}-pressed-color)\`;
      expected.style.backgroundColor = \`var(--nl-button-\${appearance}-pressed-background-color)\`;
      button.after(expected);

      const off = getComputedStyle(button).backgroundColor;

      await expect(button).toHaveAttribute('aria-pressed', 'false');
      await userEvent.click(button);
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      // Zonder focus, anders geldt de focuskleur.
      button.blur();

      const styles = getComputedStyle(button);

      await expect(styles.color).toBe(getComputedStyle(expected).color);
      await expect(styles.backgroundColor).toBe(getComputedStyle(expected).backgroundColor);
      // Aan en uit verschillen in vulling, niet alleen in kleurtoon.
      await expect(styles.backgroundColor).not.toBe(off);

      await userEvent.click(button);
      await expect(button).toHaveAttribute('aria-pressed', 'false');
      button.blur();
      await expect(getComputedStyle(button).backgroundColor).toBe(off);
      expected.remove();
    }
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Contrast van aan',
  parameters: {
    controls: { disable: true },
    ...usage(\`<button alef-button [attr.aria-pressed]="true">Toon bedragen</button>\`),
  },
  render: () => ({
    template: ['light', 'dark']
      .map(
        (scheme) =>
          \`<div class="rhc-theme--\${scheme}" data-scheme="\${scheme}" style="background-color: var(--basis-color-default-bg-document); padding: var(--basis-space-block-md)">\${row(
            appearances
              .map(
                (appearance) =>
                  \`<button alef-button appearance="\${appearance}" aria-pressed="true">Aan (\${appearance})</button>\`,
              )
              .join(''),
          )}</div>\`,
      )
      .join(''),
  }),
  play: async ({ canvasElement }) => {
    for (const scheme of ['light', 'dark']) {
      const surface = canvasElement.querySelector<HTMLElement>(\`[data-scheme="\${scheme}"]\`)!;
      const probe = surface.appendChild(document.createElement('span'));
      const documentColor = cssColorToRgb(getComputedStyle(surface).backgroundColor)!;
      // Een doorzichtig token laat de achtergrond van de pagina zien.
      const resolve = (token: string): Rgb => {
        probe.style.color = \`var(\${token})\`;
        const css = getComputedStyle(probe).color;

        return parseCssColor(css)?.alpha === 0 ? documentColor : cssColorToRgb(css)!;
      };

      for (const appearance of appearances) {
        for (const state of ['', '-hover', '-active']) {
          const prefix = \`--nl-button-\${appearance}-pressed\${state}\`;
          const ratio = contrastRatio(
            resolve(\`\${prefix}-color\`),
            resolve(\`\${prefix}-background-color\`),
          );

          await expect(ratio, \`\${prefix} (\${scheme})\`).toBeGreaterThanOrEqual(4.5);
        }
      }

      // Primary aan is doorzichtig: de rand laat de knop zien en haalt 3:1 (WCAG 1.4.11).
      await expect(
        contrastRatio(resolve('--nl-button-primary-pressed-border-color'), documentColor),
        \`rand (\${scheme})\`,
      ).toBeGreaterThanOrEqual(3);
      probe.remove();
    }
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Open en dicht',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button
        alef-button
        appearance="secondary"
        aria-controls="toelichting"
        [attr.aria-expanded]="open"
        (click)="open = !open"
      >
        Toelichting
        <alef-icon [name]="open ? 'chevron-up' : 'chevron-down'" />
      </button>
      <div id="toelichting" [hidden]="!open">…</div>
    \`),
  },
  render: () => ({
    props: { open: false },
    template: \`
      <button alef-button appearance="secondary" aria-controls="alef-button-explanation" [attr.aria-expanded]="open" (click)="open = !open">
        Toelichting<alef-icon [name]="open ? 'chevron-up' : 'chevron-down'" />
      </button>
      <div id="alef-button-explanation" [hidden]="!open" style="color: var(--basis-color-default-color-document); font-family: var(--basis-text-font-family-default)">
        <p>Uw voorlopige aanslag is een schatting. Na uw aangifte volgt de definitieve aanslag.</p>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Toelichting' });
    const block = canvasElement.querySelector('#alef-button-explanation') as HTMLElement;
    const chevron = () => button.querySelector('path')!.getAttribute('d');
    const closed = chevron();

    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveAttribute('aria-controls', block.id);
    await expect(button).not.toHaveAttribute('aria-pressed');
    await expect(block).not.toBeVisible();

    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(block).toBeVisible();
    await expect(chevron()).not.toBe(closed);

    await userEvent.click(button);
    await expect(block).not.toBeVisible();
    await expect(chevron()).toBe(closed);
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <form>
        <button alef-button type="submit">Verstuur</button>
        <button alef-button appearance="subtle">Annuleren</button>
      </form>
    \`),
  },
  render: () => ({
    template: \`
      <form style="display: flex; flex-wrap: wrap; gap: var(--basis-space-inline-md)" (submit)="$event.preventDefault()">
        <button alef-button type="submit">Verstuur</button>
        <button alef-button appearance="subtle">Annuleren</button>
      </form>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const submit = canvas.getByRole('button', { name: 'Verstuur' }) as HTMLButtonElement;
    const cancel = canvas.getByRole('button', { name: 'Annuleren' }) as HTMLButtonElement;

    // Een knop die \`type="submit"\` zet, houdt dat type. Zonder \`type\` blijft het \`button\`.
    await expect(submit.type).toBe('submit');
    await expect(cancel.type).toBe('button');
  },
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Lang label',
  parameters: {
    controls: { disable: true },
    ...usage(\`<button alef-button>\${longLabel}</button>\`),
  },
  render: () => ({
    template: demoFrame(\`<button alef-button>\${longLabel}</button>\`, {
      inlineSize: '320px',
      caption: 'Vlak van 320 px',
    }),
  }),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button') as HTMLButtonElement;
    const frame = button.closest('.alef-demo__frame') as HTMLElement;
    const box = button.getBoundingClientRect();
    const styles = getComputedStyle(button);
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const minimum = Number.parseFloat(
      getComputedStyle(root).getPropertyValue('--basis-pointer-target-min-block-size'),
    );

    // Het label wikkelt: de knop is hoger dan een regel en wordt niet breder dan het vlak.
    await expect(box.width).toBeLessThanOrEqual(frame.clientWidth);
    await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth);
    await expect(box.height).toBeGreaterThan(Number.parseFloat(styles.lineHeight) * 1.5);
    await expect(box.height).toBeGreaterThanOrEqual(minimum);
    await expect(box.width).toBeGreaterThanOrEqual(minimum);
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(buttonCss, {
        caption: 'Tokens die de CSS van de knop gebruikt',
        tokenPrefix: buttonTokenPrefix,
        referencedSummary: 'Basis-tokens die de knop gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.classList.contains('rhc-theme')
      ? canvasElement
      : canvasElement.querySelector('.rhc-theme');
    const tokens = componentTokens(buttonCss);

    await expect(root).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      const value = getComputedStyle(root as HTMLElement)
        .getPropertyValue(token.name)
        .trim();

      await expect(value, token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{Z as a,q as c,z as d,Q as f,init_button_stories as h,H as i,L as l,O as m,B as n,Y as o,V as p,J as r,K as s,G as t,R as u};