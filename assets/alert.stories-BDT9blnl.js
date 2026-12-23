import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as u,f as d,i as f,p}from"./demo-ZXca7VzM.js";import{_ as m,g as h,i as g,r as _,s as v}from"./token-table-Da4cu57c.js";import{n as y,t as b}from"./heading-COH_HhEI.js";import{n as x,t as S}from"./link-CjSPAf7y.js";import{n as C,t as w}from"./paragraph-Bq8iBLg0.js";import{n as T,t as E}from"./stack-DZzzM-NK.js";import{n as D,t as O}from"./components-D4I6Wdly.js";import{n as k,t as A}from"./button-DSy3ZWRm.js";import{n as j,t as M}from"./alert-NSPPcStF.js";import{n as N,t as P}from"./alert-D6elVTpi.js";var F=t({AfterAction:()=>q,Contrast:()=>J,Narrow:()=>Z,Practice:()=>Y,Standard:()=>W,TextOnly:()=>K,Tokens:()=>Q,Variants:()=>G,__namedExportsOrder:()=>$,default:()=>U}),I,L,R,z,B,rootOf,tokenValue,colorOf,V,H,alert,U,W,G,K,q,J,Y,X,Z,Q,$;function init_alert_stories(){return(init_alert_stories=e((()=>{s(),l(),i(),a(),d(),m(),v(),k(),y(),x(),C(),T(),j(),N(),D(),o(),{expect:I,userEvent:L,waitFor:R,within:z}=__STORYBOOK_MODULE_TEST__,B=O.components.find(({name:e})=>e===`alert`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),colorOf=(e,t)=>r(getComputedStyle(e)[t]),V=[`informative`,`positive`,`warning`,`negative`],H={informative:{heading:`Informatie over uw aangifte`,text:`U kunt uw aangifte doen vanaf 1 maart.`,link:`Lees meer over de aangifte`},positive:{heading:`Uw aangifte is ontvangen`,text:`U hoeft nu niets te doen.`,link:`Bekijk uw aangifte`},warning:{heading:`Let op: vul uw gegevens aan`,text:`Wij missen uw rekeningnummer.`,link:`Vul uw rekeningnummer in`},negative:{heading:`Fout: versturen is niet gelukt`,text:`Uw aangifte is niet verstuurd. Probeer het opnieuw.`,link:`Lees wat u kunt doen`}},alert=e=>{let{heading:t,text:n,link:r}=H[e];return`<alef-alert status="${e}">
    <h2 alef-heading appearance="level-4">${t}</h2>
    <p alef-paragraph>${n}</p>
    <a alef-link href="#meer">${r}</a>
  </alef-alert>`},U={title:`Molecules/Alert`,component:M,decorators:[c({imports:[M,A,b,S,w,E]})],parameters:{...p(`
      <alef-alert status="informative">
        <h2 alef-heading appearance="level-4">Informatie over uw aangifte</h2>
        <p alef-paragraph>U kunt uw aangifte doen vanaf 1 maart.</p>
        <a alef-link href="/aangifte">Lees meer over de aangifte</a>
      </alef-alert>
    `)},argTypes:{status:{description:`De soort melding. De tekst in de melding maakt de soort ook duidelijk: icoon en kleur worden niet voorgelezen.`,control:`select`,options:V}},args:{status:`informative`},render:e=>({props:e,template:`
      <alef-alert [status]="status">
        <h2 alef-heading appearance="level-4">${H.informative.heading}</h2>
        <p alef-paragraph>${H.informative.text}</p>
        <a alef-link href="#meer">${H.informative.link}</a>
      </alef-alert>
    `})},W={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`alef-alert`),n=t.querySelector(`svg`);await I(t).not.toHaveAttribute(`role`),await I(t).not.toHaveAttribute(`aria-live`),await I(n).toHaveAttribute(`aria-hidden`,`true`),await I(n).toHaveAttribute(`focusable`,`false`);let r=t.querySelector(`.alef-alert__content`);await I(n.getBoundingClientRect().right).toBeLessThan(r.getBoundingClientRect().left);for(let e of Array.from(r.children))await I(getComputedStyle(e).marginTop).toBe(`0px`),await I(getComputedStyle(e).marginBottom).toBe(`0px`)}},G={name:`Varianten`,parameters:{controls:{disable:!0},...p(`
      <alef-alert status="informative">…</alef-alert>
      <alef-alert status="positive">…</alef-alert>
      <alef-alert status="warning">…</alef-alert>
      <alef-alert status="negative">…</alef-alert>
    `)},render:()=>({template:f(...V.map(alert))}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`alef-alert`)),n=t.map(e=>getComputedStyle(e).backgroundColor),r=t.map(e=>e.querySelector(`svg`).innerHTML);await I(t).toHaveLength(4),await I(new Set(n).size).toBe(4),await I(new Set(r).size).toBe(4)}},K={name:`Alleen tekst`,parameters:{controls:{disable:!0},...p(`
      <alef-alert>
        <p alef-paragraph>Deze pagina is van 22.00 tot 23.00 uur niet bereikbaar.</p>
      </alef-alert>
    `)},render:()=>({template:`
      <alef-alert>
        <p alef-paragraph>Deze pagina is van 22.00 tot 23.00 uur niet bereikbaar.</p>
      </alef-alert>
    `}),play:async({canvasElement:e})=>{await I(z(e).queryByRole(`heading`)).toBeNull(),await I(e.querySelector(`alef-alert svg`)).toBeVisible()}},q={name:`Verschijnt na een actie`,parameters:{controls:{disable:!0},...p(`
      <button alef-button type="button" (click)="save()">Opslaan</button>
      @if (saved) {
        <alef-alert status="positive" role="status">
          <p alef-paragraph>Uw gegevens zijn opgeslagen.</p>
        </alef-alert>
      }
    `)},render:()=>({props:{saved:!1},template:`
      <alef-stack gap="md">
        <div><button alef-button type="button" (click)="saved = true">Opslaan</button></div>
        @if (saved) {
          <alef-alert status="positive" role="status">
            <p alef-paragraph>Uw gegevens zijn opgeslagen.</p>
          </alef-alert>
        }
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=z(e);await I(t.queryByRole(`status`)).toBeNull(),await L.click(t.getByRole(`button`,{name:`Opslaan`})),await R(()=>I(t.getByRole(`status`)).toHaveTextContent(`Uw gegevens zijn opgeslagen.`)),await I(t.getByRole(`status`).tagName).toBe(`ALEF-ALERT`)}},J={name:`Contrast`,parameters:{controls:{disable:!0},...p(`<alef-alert status="warning">…</alef-alert>`)},render:()=>({template:[`light`,`dark`].map(e=>`<div class="rhc-theme--${e}" data-scheme="${e}">${f(...V.map(alert))}</div>`).join(``)}),play:async({canvasElement:e})=>{for(let t of[`light`,`dark`])for(let r of V){let i=e.querySelector(`[data-scheme="${t}"] .alef-alert--${r}`),a=colorOf(i,`backgroundColor`);for(let e of[`h2`,`p`,`a`]){let o=n(colorOf(i.querySelector(e),`color`),a);await I(o,`${e} in ${r} (${t})`).toBeGreaterThanOrEqual(4.5)}let o=n(colorOf(i.querySelector(`svg`),`color`),a);await I(o,`icoon in ${r} (${t})`).toBeGreaterThanOrEqual(3)}}},Y={name:`In de praktijk`,parameters:{controls:{disable:!0},...p(`
      <h1 alef-heading>Uw gegevens</h1>
      <alef-alert status="warning">
        <h2 alef-heading appearance="level-4">Controleer uw rekeningnummer</h2>
        <p alef-paragraph>
          Wij betalen uw teruggaaf op het rekeningnummer dat bij ons bekend is. Klopt het niet,
          geef dan het juiste nummer door vóór 1 april.
        </p>
        <a alef-link href="/rekeningnummer">Rekeningnummer wijzigen</a>
      </alef-alert>
      <p alef-paragraph>Hieronder ziet u de gegevens die wij van u hebben.</p>
    `)},render:()=>({template:`
      <alef-stack gap="lg">
        <h1 alef-heading>Uw gegevens</h1>
        <alef-alert status="warning">
          <h2 alef-heading appearance="level-4">Controleer uw rekeningnummer</h2>
          <p alef-paragraph>Wij betalen uw teruggaaf op het rekeningnummer dat bij ons bekend is. Klopt het niet, geef dan het juiste nummer door vóór 1 april.</p>
          <a alef-link href="#rekeningnummer">Rekeningnummer wijzigen</a>
        </alef-alert>
        <p alef-paragraph>Hieronder ziet u de gegevens die wij van u hebben.</p>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=z(e);await I(t.getByRole(`heading`,{level:2,name:`Controleer uw rekeningnummer`})).toBeVisible(),await I(t.getByRole(`link`,{name:`Rekeningnummer wijzigen`})).toBeVisible()}},X=`inkomstenbelastingvoorlopigeaanslagherinneringsbericht`,Z={name:`Smal`,parameters:{controls:{disable:!0},...p(`
      <alef-alert status="warning">
        <h2 alef-heading appearance="level-4">Voorlopigeaanslaginkomstenbelasting</h2>
        <p alef-paragraph>…</p>
        <a alef-link href="/aanslag">Bekijk uw voorlopige aanslag</a>
      </alef-alert>
    `)},render:()=>({template:u(`<alef-alert status="warning">
        <h2 alef-heading appearance="level-4">Voorlopigeaanslaginkomstenbelasting</h2>
        <p alef-paragraph>Controleer het kenmerk ${X} voordat u betaalt.</p>
        <a alef-link href="#aanslag">https://www.example.org/${X}</a>
      </alef-alert>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.querySelector(`alef-alert`);await I(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await I(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth);for(let e of Array.from(n.querySelectorAll(`h2, p, a`)))await I(e.getBoundingClientRect().right).toBeLessThanOrEqual(n.getBoundingClientRect().right)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>h(_(P,{caption:`Tokens die de CSS van de alert gebruikt`,tokenPrefix:B,referencedSummary:`Basis-tokens die de alert gebruikt`})),play:async({canvasElement:e})=>{let t=g(P);await I(rootOf(e)).toBeTruthy(),await I(t.length).toBeGreaterThan(0);for(let n of t)await I(tokenValue(e,n.name),n.name).not.toBe(``)}},$=[`Standard`,`Variants`,`TextOnly`,`AfterAction`,`Contrast`,`Practice`,`Narrow`,`Tokens`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector('alef-alert') as HTMLElement;
    const icon = host.querySelector('svg')!;

    // Zonder keuze van de app geen rol en geen live region.
    await expect(host).not.toHaveAttribute('role');
    await expect(host).not.toHaveAttribute('aria-live');
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
    await expect(icon).toHaveAttribute('focusable', 'false');

    // Het icoon staat links van de inhoud.
    const content = host.querySelector('.alef-alert__content') as HTMLElement;

    await expect(icon.getBoundingClientRect().right).toBeLessThan(
      content.getBoundingClientRect().left,
    );

    // De row gap is de enige ruimte tussen de onderdelen.
    for (const child of Array.from(content.children)) {
      await expect(getComputedStyle(child).marginTop).toBe('0px');
      await expect(getComputedStyle(child).marginBottom).toBe('0px');
    }
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Varianten',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-alert status="informative">…</alef-alert>
      <alef-alert status="positive">…</alef-alert>
      <alef-alert status="warning">…</alef-alert>
      <alef-alert status="negative">…</alef-alert>
    \`),
  },
  render: () => ({ template: demoFields(...statuses.map(alert)) }),
  play: async ({ canvasElement }) => {
    const alerts = Array.from(canvasElement.querySelectorAll('alef-alert'));
    const backgrounds = alerts.map((element) => getComputedStyle(element).backgroundColor);
    const shapes = alerts.map((element) => element.querySelector('svg')!.innerHTML);

    await expect(alerts).toHaveLength(4);
    await expect(new Set(backgrounds).size).toBe(4);
    // Vier verschillende vormen, zodat de soorten ook zonder kleur te onderscheiden zijn.
    await expect(new Set(shapes).size).toBe(4);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Alleen tekst',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-alert>
        <p alef-paragraph>Deze pagina is van 22.00 tot 23.00 uur niet bereikbaar.</p>
      </alef-alert>
    \`),
  },
  render: () => ({
    template: \`
      <alef-alert>
        <p alef-paragraph>Deze pagina is van 22.00 tot 23.00 uur niet bereikbaar.</p>
      </alef-alert>
    \`,
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('heading')).toBeNull();
    await expect(canvasElement.querySelector('alef-alert svg')).toBeVisible();
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Verschijnt na een actie',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button type="button" (click)="save()">Opslaan</button>
      @if (saved) {
        <alef-alert status="positive" role="status">
          <p alef-paragraph>Uw gegevens zijn opgeslagen.</p>
        </alef-alert>
      }
    \`),
  },
  render: () => ({
    props: { saved: false },
    template: \`
      <alef-stack gap="md">
        <div><button alef-button type="button" (click)="saved = true">Opslaan</button></div>
        @if (saved) {
          <alef-alert status="positive" role="status">
            <p alef-paragraph>Uw gegevens zijn opgeslagen.</p>
          </alef-alert>
        }
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole('status')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Opslaan' }));

    await waitFor(() =>
      expect(canvas.getByRole('status')).toHaveTextContent('Uw gegevens zijn opgeslagen.'),
    );
    await expect(canvas.getByRole('status').tagName).toBe('ALEF-ALERT');
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Contrast',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-alert status="warning">…</alef-alert>\`),
  },
  render: () => ({
    template: ['light', 'dark']
      .map(
        (scheme) =>
          \`<div class="rhc-theme--\${scheme}" data-scheme="\${scheme}">\${demoFields(...statuses.map(alert))}</div>\`,
      )
      .join(''),
  }),
  play: async ({ canvasElement }) => {
    for (const scheme of ['light', 'dark']) {
      for (const status of statuses) {
        const host = canvasElement.querySelector(
          \`[data-scheme="\${scheme}"] .alef-alert--\${status}\`,
        ) as HTMLElement;
        const background = colorOf(host, 'backgroundColor');

        // WCAG 1.4.3: kop, alinea en link halen 4,5:1.
        for (const selector of ['h2', 'p', 'a']) {
          const ratio = contrastRatio(colorOf(host.querySelector(selector)!, 'color'), background);

          await expect(ratio, \`\${selector} in \${status} (\${scheme})\`).toBeGreaterThanOrEqual(4.5);
        }

        // WCAG 1.4.11: het icoon haalt 3:1.
        const ratio = contrastRatio(colorOf(host.querySelector('svg')!, 'color'), background);

        await expect(ratio, \`icoon in \${status} (\${scheme})\`).toBeGreaterThanOrEqual(3);
      }
    }
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <h1 alef-heading>Uw gegevens</h1>
      <alef-alert status="warning">
        <h2 alef-heading appearance="level-4">Controleer uw rekeningnummer</h2>
        <p alef-paragraph>
          Wij betalen uw teruggaaf op het rekeningnummer dat bij ons bekend is. Klopt het niet,
          geef dan het juiste nummer door vóór 1 april.
        </p>
        <a alef-link href="/rekeningnummer">Rekeningnummer wijzigen</a>
      </alef-alert>
      <p alef-paragraph>Hieronder ziet u de gegevens die wij van u hebben.</p>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="lg">
        <h1 alef-heading>Uw gegevens</h1>
        <alef-alert status="warning">
          <h2 alef-heading appearance="level-4">Controleer uw rekeningnummer</h2>
          <p alef-paragraph>Wij betalen uw teruggaaf op het rekeningnummer dat bij ons bekend is. Klopt het niet, geef dan het juiste nummer door vóór 1 april.</p>
          <a alef-link href="#rekeningnummer">Rekeningnummer wijzigen</a>
        </alef-alert>
        <p alef-paragraph>Hieronder ziet u de gegevens die wij van u hebben.</p>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('heading', { level: 2, name: 'Controleer uw rekeningnummer' }),
    ).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Rekeningnummer wijzigen' })).toBeVisible();
  },
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-alert status="warning">
        <h2 alef-heading appearance="level-4">Voorlopigeaanslaginkomstenbelasting</h2>
        <p alef-paragraph>…</p>
        <a alef-link href="/aanslag">Bekijk uw voorlopige aanslag</a>
      </alef-alert>
    \`),
  },
  render: () => ({
    template: demoFrame(
      \`<alef-alert status="warning">
        <h2 alef-heading appearance="level-4">Voorlopigeaanslaginkomstenbelasting</h2>
        <p alef-paragraph>Controleer het kenmerk \${longWord} voordat u betaalt.</p>
        <a alef-link href="#aanslag">https://www.example.org/\${longWord}</a>
      </alef-alert>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const host = frame.querySelector('alef-alert') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth);

    for (const child of Array.from(host.querySelectorAll('h2, p, a'))) {
      await expect(child.getBoundingClientRect().right).toBeLessThanOrEqual(
        host.getBoundingClientRect().right,
      );
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(alertCss, {
        caption: 'Tokens die de CSS van de alert gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de alert gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(alertCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{W as a,G as c,Y as i,F as l,J as n,K as o,Z as r,Q as s,q as t,init_alert_stories as u};