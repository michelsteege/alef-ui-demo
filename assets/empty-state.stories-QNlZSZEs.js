import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,i as c,p as l}from"./demo-ZXca7VzM.js";import{_ as u,g as d,i as f,r as p,s as m}from"./token-table-Da4cu57c.js";import{n as h,t as g}from"./heading-COH_HhEI.js";import{n as _,t as v}from"./link-CjSPAf7y.js";import{n as y,t as b}from"./paragraph-Bq8iBLg0.js";import{n as x,t as S}from"./stack-DZzzM-NK.js";import{n as C,t as w}from"./button-DSy3ZWRm.js";import{o as T,r as E,t as D}from"./card-Wfql_8dY.js";import{i as O,n as k,r as A,t as j}from"./empty-state-lqDXuwv9.js";import{n as M,t as N}from"./empty-state-DsBT-vWC.js";var P=t({InCard:()=>G,Narrow:()=>q,NoAccess:()=>W,NothingFound:()=>U,NothingYet:()=>H,Practice:()=>K,Standard:()=>V,Tokens:()=>J,__namedExportsOrder:()=>Y,default:()=>B}),F,I,L,icon,state,nothingYet,R,z,B,V,H,U,W,G,K,q,J,Y;function init_empty_state_stories(){return(init_empty_state_stories=e((()=>{r(),a(),s(),u(),m(),C(),T(),h(),_(),y(),x(),O(),M(),n(),{expect:F,within:I}=__STORYBOOK_MODULE_TEST__,L={box:`<path d="M4 7h16v12H4zM4 12h5l1.5 2.5h3L15 12h5" />`,search:`<circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" />`,lock:`<path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" />`},icon=e=>`<span alef-empty-state-icon><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" focusable="false">${L[e]}</svg></span>`,state=(e,t,n,r=``,i=2)=>`<alef-empty-state>
    ${icon(e)}
    <h${i} alef-heading appearance="level-4">${t}</h${i}>
    <p alef-paragraph>${n}</p>
    ${r?`<div alef-empty-state-actions>${r}</div>`:``}
  </alef-empty-state>`,nothingYet=(e=2)=>state(`box`,`U hebt nog geen berichten`,`Nieuwe berichten over uw belastingzaken verschijnen hier.`,`<a alef-link href="#meldingen">Meldingen per e-mail instellen</a>`,e),R=state(`search`,`Geen aanslagen gevonden`,`Er is geen aanslag die past bij uw zoekopdracht. Controleer het jaar of wis de filters.`,`<button alef-button type="button">Filters wissen</button>`),z=state(`lock`,`U hebt geen toegang tot dit dossier`,`Vraag de eigenaar van het dossier om u te machtigen.`,`<button alef-button type="button">Toegang aanvragen</button><a alef-link href="#overzicht">Terug naar het overzicht</a>`),B={title:`Molecules/Empty state`,component:j,decorators:[i({imports:[j,A,k,w,D,E,g,v,b,S]})],parameters:{controls:{disable:!0},...l(`
  <alef-empty-state>
    <span alef-empty-state-icon><svg>…</svg></span>
    <h2 alef-heading appearance="level-4">U hebt nog geen berichten</h2>
    <p alef-paragraph>Nieuwe berichten over uw belastingzaken verschijnen hier.</p>
    <div alef-empty-state-actions>
      <a alef-link href="/meldingen">Meldingen per e-mail instellen</a>
    </div>
  </alef-empty-state>
`)},render:()=>({template:nothingYet()})},V={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`alef-empty-state`),n=t.querySelector(`.alef-empty-state__icon`),r=I(t).getByRole(`heading`,{level:2});await F(t).not.toHaveAttribute(`role`),await F(t).not.toHaveAttribute(`aria-live`),await F(n).toHaveAttribute(`aria-hidden`,`true`),await F(n.getBoundingClientRect().bottom).toBeLessThanOrEqual(r.getBoundingClientRect().top),await F(getComputedStyle(r).marginTop).toBe(`0px`)}},H={name:`Nog niets`,parameters:{...l(`
      <alef-empty-state>
        <h2 alef-heading appearance="level-4">U hebt nog geen berichten</h2>
        <p alef-paragraph>Nieuwe berichten over uw belastingzaken verschijnen hier.</p>
      </alef-empty-state>
    `)},play:async({canvasElement:e})=>{await F(I(e).getByRole(`heading`,{name:`U hebt nog geen berichten`})).toBeVisible()}},U={name:`Niets gevonden`,parameters:{...l(`
      <alef-empty-state>
        <h2 alef-heading appearance="level-4">Geen aanslagen gevonden</h2>
        <p alef-paragraph>Er is geen aanslag die past bij uw zoekopdracht.</p>
        <div alef-empty-state-actions>
          <button alef-button type="button" (click)="clear()">Filters wissen</button>
        </div>
      </alef-empty-state>
    `)},render:()=>({template:R}),play:async({canvasElement:e})=>{await F(I(e).getByRole(`button`,{name:`Filters wissen`})).toBeVisible()}},W={name:`Geen toegang`,parameters:{...l(`
      <alef-empty-state>
        <h2 alef-heading appearance="level-4">U hebt geen toegang tot dit dossier</h2>
        <p alef-paragraph>Vraag de eigenaar van het dossier om u te machtigen.</p>
        <div alef-empty-state-actions>
          <button alef-button type="button">Toegang aanvragen</button>
          <a alef-link href="/overzicht">Terug naar het overzicht</a>
        </div>
      </alef-empty-state>
    `)},render:()=>({template:z}),play:async({canvasElement:e})=>{let t=I(e);await F(t.getByRole(`button`,{name:`Toegang aanvragen`})).toBeVisible(),await F(t.getByRole(`link`,{name:`Terug naar het overzicht`})).toBeVisible()}},G={name:`In een Card`,parameters:{...l(`
      <section alef-card aria-labelledby="berichten">
        <div alef-card-header><h2 alef-heading appearance="level-4" id="berichten">Berichten</h2></div>
        <alef-empty-state>
          <h3 alef-heading appearance="level-5">U hebt nog geen berichten</h3>
          <p alef-paragraph>Nieuwe berichten verschijnen hier.</p>
        </alef-empty-state>
      </section>
    `)},render:()=>({template:o(`<div alef-card>
        <div alef-card-header><h2 alef-heading appearance="level-4">Berichten</h2></div>
        ${nothingYet(3)}
      </div>`,{inlineSize:`24rem`,caption:`In een Card: compact`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`alef-empty-state`),n=e.querySelector(`.alef-card`);await F(t.getBoundingClientRect().width).toBeGreaterThan(200),await F(t.getBoundingClientRect().right).toBeLessThanOrEqual(n.getBoundingClientRect().right)}},K={name:`In de praktijk`,parameters:{...l(`
      <h1 alef-heading>Uw aanslagen</h1>
      <p alef-paragraph role="status">0 resultaten voor 2019</p>
      <alef-empty-state>…</alef-empty-state>
    `)},render:()=>({template:`
      <alef-stack gap="md">
        <h1 alef-heading>Uw aanslagen</h1>
        <p alef-paragraph role="status">0 resultaten voor 2019</p>
        ${R}
      </alef-stack>
    `}),play:async({canvasElement:e})=>{await F(I(e).getByRole(`status`)).toHaveTextContent(`0 resultaten`)}},q={name:`Smal`,parameters:{...l(`<alef-empty-state>…</alef-empty-state>`)},render:()=>({template:o(c(z,state(`search`,`Voorlopigeaanslaginkomstenbelasting niet gevonden`,`Er is niets met kenmerk inkomstenbelastingvoorlopigeaanslagherinneringsbericht.`)),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.querySelector(`.alef-empty-state__body`);await F(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of Array.from(t.querySelectorAll(`h2, p, button, a`)))await F(e.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right);let r=e.ownerDocument.createElement(`div`);r.style.paddingTop=`var(--basis-space-block-lg)`,t.append(r),await F(getComputedStyle(n).paddingTop).toBe(getComputedStyle(r).paddingTop),r.remove()}},J={name:`Tokens`,render:()=>d(p(N,{caption:`Tokens die de CSS van de empty state gebruikt`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.rhc-theme`)??e,n=f(N);await F(n.length).toBeGreaterThan(0);for(let e of n)await F(getComputedStyle(t).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},Y=[`Standard`,`NothingYet`,`NothingFound`,`NoAccess`,`InCard`,`Practice`,`Narrow`,`Tokens`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector('alef-empty-state') as HTMLElement;
    const drawing = host.querySelector('.alef-empty-state__icon') as HTMLElement;
    const heading = within(host).getByRole('heading', { level: 2 });

    await expect(host).not.toHaveAttribute('role');
    await expect(host).not.toHaveAttribute('aria-live');
    await expect(drawing).toHaveAttribute('aria-hidden', 'true');
    await expect(drawing.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      heading.getBoundingClientRect().top,
    );
    await expect(getComputedStyle(heading).marginTop).toBe('0px');
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Nog niets',
  parameters: {
    ...usage(\`
      <alef-empty-state>
        <h2 alef-heading appearance="level-4">U hebt nog geen berichten</h2>
        <p alef-paragraph>Nieuwe berichten over uw belastingzaken verschijnen hier.</p>
      </alef-empty-state>
    \`),
  },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('heading', { name: 'U hebt nog geen berichten' }),
    ).toBeVisible();
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Niets gevonden',
  parameters: {
    ...usage(\`
      <alef-empty-state>
        <h2 alef-heading appearance="level-4">Geen aanslagen gevonden</h2>
        <p alef-paragraph>Er is geen aanslag die past bij uw zoekopdracht.</p>
        <div alef-empty-state-actions>
          <button alef-button type="button" (click)="clear()">Filters wissen</button>
        </div>
      </alef-empty-state>
    \`),
  },
  render: () => ({ template: nothingFound }),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: 'Filters wissen' }),
    ).toBeVisible();
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Geen toegang',
  parameters: {
    ...usage(\`
      <alef-empty-state>
        <h2 alef-heading appearance="level-4">U hebt geen toegang tot dit dossier</h2>
        <p alef-paragraph>Vraag de eigenaar van het dossier om u te machtigen.</p>
        <div alef-empty-state-actions>
          <button alef-button type="button">Toegang aanvragen</button>
          <a alef-link href="/overzicht">Terug naar het overzicht</a>
        </div>
      </alef-empty-state>
    \`),
  },
  render: () => ({ template: noAccess }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('button', { name: 'Toegang aanvragen' })).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Terug naar het overzicht' })).toBeVisible();
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'In een Card',
  parameters: {
    ...usage(\`
      <section alef-card aria-labelledby="berichten">
        <div alef-card-header><h2 alef-heading appearance="level-4" id="berichten">Berichten</h2></div>
        <alef-empty-state>
          <h3 alef-heading appearance="level-5">U hebt nog geen berichten</h3>
          <p alef-paragraph>Nieuwe berichten verschijnen hier.</p>
        </alef-empty-state>
      </section>
    \`),
  },
  render: () => ({
    template: demoFrame(
      \`<div alef-card>
        <div alef-card-header><h2 alef-heading appearance="level-4">Berichten</h2></div>
        \${nothingYet(3)}
      </div>\`,
      { inlineSize: '24rem', caption: 'In een Card: compact' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector('alef-empty-state') as HTMLElement;
    const card = canvasElement.querySelector('.alef-card') as HTMLElement;

    await expect(host.getBoundingClientRect().width).toBeGreaterThan(200);
    await expect(host.getBoundingClientRect().right).toBeLessThanOrEqual(
      card.getBoundingClientRect().right,
    );
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    ...usage(\`
      <h1 alef-heading>Uw aanslagen</h1>
      <p alef-paragraph role="status">0 resultaten voor 2019</p>
      <alef-empty-state>…</alef-empty-state>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="md">
        <h1 alef-heading>Uw aanslagen</h1>
        <p alef-paragraph role="status">0 resultaten voor 2019</p>
        \${nothingFound}
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('status')).toHaveTextContent('0 resultaten');
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { ...usage(\`<alef-empty-state>…</alef-empty-state>\`) },
  render: () => ({
    template: demoFrame(
      demoFields(
        noAccess,
        state(
          'search',
          'Voorlopigeaanslaginkomstenbelasting niet gevonden',
          'Er is niets met kenmerk inkomstenbelastingvoorlopigeaanslagherinneringsbericht.',
        ),
      ),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const body = frame.querySelector('.alef-empty-state__body') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const child of Array.from(frame.querySelectorAll('h2, p, button, a'))) {
      await expect(child.getBoundingClientRect().right).toBeLessThanOrEqual(
        frame.getBoundingClientRect().right,
      );
    }

    // Compact in een smal vlak: minder ruimte dan in een breed vlak.
    const probe = canvasElement.ownerDocument.createElement('div');

    probe.style.paddingTop = 'var(--basis-space-block-lg)';
    frame.append(probe);
    await expect(getComputedStyle(body).paddingTop).toBe(getComputedStyle(probe).paddingTop);
    probe.remove();
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  render: () =>
    htmlStory(
      componentTokenTable(emptyStateCss, {
        caption: 'Tokens die de CSS van de empty state gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const tokens = componentTokens(emptyStateCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...J.parameters?.docs?.source}}}})))()}export{H as a,J as c,U as i,P as l,q as n,K as o,W as r,V as s,G as t,init_empty_state_stories as u};