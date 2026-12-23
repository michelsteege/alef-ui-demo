import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,i as d,r as f,s as p}from"./token-table-Da4cu57c.js";import{n as m,t as h}from"./heading-COH_HhEI.js";import{n as g,t as _}from"./link-CjSPAf7y.js";import{n as v,t as y}from"./paragraph-Bq8iBLg0.js";import{n as b,t as x}from"./stack-DZzzM-NK.js";import{n as S,t as C}from"./components-D4I6Wdly.js";import{n as w,t as T}from"./button-DSy3ZWRm.js";import{o as E,r as D,t as O}from"./card-Wfql_8dY.js";import{i as k,n as A,r as j,t as M}from"./data-summary-DkPl64me.js";import{n as N,t as P}from"./data-summary-o-5JeXi-.js";var F=t({Compact:()=>K,InCard:()=>q,MultipleValues:()=>W,Narrow:()=>X,Nested:()=>Z,Practice:()=>J,Stacked:()=>G,Standard:()=>H,Tokens:()=>Q,WithActions:()=>U,__namedExportsOrder:()=>$,default:()=>V}),I,L,R,rootOf,box,all,z,item,list,B,expectColumns,expectStacked,expectTargets,wide,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_data_summary_stories(){return(init_data_summary_stories=e((()=>{r(),a(),s(),l(),p(),w(),E(),m(),g(),v(),b(),k(),N(),S(),n(),{expect:I,within:L}=__STORYBOOK_MODULE_TEST__,R=C.components.find(({name:e})=>e===`data-summary`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),box=e=>e.getBoundingClientRect(),all=(e,t)=>Array.from(e.querySelectorAll(t)),z=[{label:`Naam`,values:[`A. Voorbeeld`],change:`naam`},{label:`Rekeningnummer`,values:[`NL00 TEST 0123 4567 89`],change:`rekeningnummer`},{label:`Klantnummer`,values:[`TEST-000000`]}],item=({label:e,values:t,change:n})=>`<div alef-data-summary-item>
    <dt>${e}</dt>
    ${t.map(e=>`<dd>${e}</dd>`).join(``)}
    ${n?`<dd alef-data-summary-action><a alef-link href="#wijzig" aria-label="Wijzig ${n}">Wijzig</a></dd>`:``}
  </div>`,list=(e,t=``)=>`<dl alef-data-summary ${t}>${e.map(item).join(``)}</dl>`,B=z.map(({label:e,values:t})=>({label:e,values:t})),expectColumns=async e=>{let t=all(e,`:scope > div`),n=t[0],left=e=>Math.round(box(e).left);for(let e of t){let t=e.querySelector(`:scope > dt`),r=e.querySelector(`:scope > dd`),i=e.querySelector(`:scope > .alef-data-summary__action`);await I(left(r)).toBe(left(n.querySelector(`:scope > dd`))),await I(Math.round(box(r).top)).toBe(Math.round(box(t).top)),await I(box(t).right).toBeLessThanOrEqual(box(r).left+1),i&&(await I(left(i)).toBe(left(n.querySelector(`:scope > .alef-data-summary__action`))),await I(box(r).right).toBeLessThanOrEqual(box(i).left+1))}},expectStacked=async e=>{for(let t of all(e,`:scope > div`)){let e=all(t,`:scope > *`);for(let[t,n]of e.slice(1).entries())await I(box(n).top).toBeGreaterThanOrEqual(box(e[t]).bottom-1),await I(Math.round(box(n).left)).toBe(Math.round(box(e[0]).left))}},expectTargets=async e=>{for(let t of all(e,`.alef-data-summary__action > a`))await I(box(t).height).toBeGreaterThanOrEqual(24),await I(box(t).width).toBeGreaterThanOrEqual(24)},wide=e=>`<div style="inline-size: 48rem">${e}</div>`,V={title:`Molecules/Data summary`,component:M,decorators:[i({imports:[T,O,D,M,A,j,h,_,y,x]})],parameters:{...c(`
      <dl alef-data-summary>
        <div alef-data-summary-item>
          <dt>Naam</dt>
          <dd>A. Voorbeeld</dd>
        </div>
        <div alef-data-summary-item>
          <dt>Klantnummer</dt>
          <dd>TEST-000000</dd>
        </div>
      </dl>
    `)},argTypes:{layout:{description:"`auto` zet label, waarde en actie naast elkaar als er ruimte is. `stacked` zet ze altijd onder elkaar.",control:`inline-radio`,options:[`auto`,`stacked`]},density:{description:"`compact` heeft geen lijnen, weinig ruimte en een smalle kolom met labels.",control:`inline-radio`,options:[`default`,`compact`]}},args:{layout:`auto`,density:`default`},render:e=>({props:e,template:list(B,`[layout]="layout" [density]="density"`)})},H={name:`Standaard`,render:e=>({props:e,template:wide(list(B,`[layout]="layout"`))}),play:async({canvasElement:e})=>{let t=e.querySelector(`dl`);await expectColumns(t),await I(getComputedStyle(t).gridTemplateColumns.split(` `)).toHaveLength(2),await I(Math.round(box(t.querySelector(`dd`)).right)).toBe(Math.round(box(t).right)),await I(getComputedStyle(t).marginTop).toBe(`0px`);for(let e of all(t,`:scope > div`))await I(getComputedStyle(e).borderBottomStyle).toBe(`solid`),await I(getComputedStyle(e).borderBottomWidth).not.toBe(`0px`);for(let e of all(t,`dt, dd`))await I(getComputedStyle(e).marginInlineStart).toBe(`0px`)}},U={name:`Met acties`,parameters:{controls:{disable:!0},...c(`
      <dl alef-data-summary>
        <div alef-data-summary-item>
          <dt>Rekeningnummer</dt>
          <dd>NL00 TEST 0123 4567 89</dd>
          <dd alef-data-summary-action>
            <a alef-link href="/wijzig" aria-label="Wijzig rekeningnummer">Wijzig</a>
          </dd>
        </div>
        <div alef-data-summary-item>
          <dt>Klantnummer</dt>
          <dd>TEST-000000</dd>
        </div>
      </dl>
    `)},render:()=>({template:wide(list(z))}),play:async({canvasElement:e})=>{let t=e.querySelector(`dl`),n=L(e);await expectColumns(t),await expectTargets(e),await I(n.getByRole(`link`,{name:`Wijzig naam`})).toBeVisible(),await I(n.getByRole(`link`,{name:`Wijzig rekeningnummer`})).toBeVisible();let r=all(t,`dd:not(.alef-data-summary__action)`);await I(Math.round(box(r[2]).right)).toBe(Math.round(box(r[0]).right))}},W={name:`Meer waarden`,parameters:{controls:{disable:!0},...c(`
      <dl alef-data-summary>
        <div alef-data-summary-item>
          <dt>Adres</dt>
          <dd>Voorbeeldstraat 1</dd>
          <dd>0000 AA Voorbeeldstad</dd>
          <dd alef-data-summary-action>
            <a alef-link href="/wijzig" aria-label="Wijzig adres">Wijzig</a>
          </dd>
        </div>
      </dl>
    `)},render:()=>({template:wide(list([{label:`Adres`,values:[`Voorbeeldstraat 1`,`0000 AA Voorbeeldstad`,`Nederland`],change:`adres`},{label:`Adres waarop u in het afgelopen jaar ook post van ons wilde ontvangen`,values:[`Voorbeeldweg 2`,`0000 BB Voorbeelddorp`],change:`postadres`}]))}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-data-summary__item`),n=all(t,`dd:not(.alef-data-summary__action)`);for(let[e,t]of n.slice(1).entries())await I(Math.round(box(t).left)).toBe(Math.round(box(n[0]).left)),await I(Math.round(box(t).top)).toBe(Math.round(box(n[e]).bottom));await I(Math.round(box(t.querySelector(`.alef-data-summary__action`)).top)).toBe(Math.round(box(t.querySelector(`dt`)).top))}},G={name:`Onder elkaar`,parameters:{controls:{disable:!0},...c(`
      <dl alef-data-summary layout="stacked">
        <div alef-data-summary-item>
          <dt>Naam</dt>
          <dd>A. Voorbeeld</dd>
        </div>
      </dl>
    `)},render:()=>({template:wide(list(z,`layout="stacked"`))}),play:async({canvasElement:e})=>{await expectStacked(e.querySelector(`dl`)),await expectTargets(e)}},K={name:`Compact`,parameters:{controls:{disable:!0},...c(`
      <dl alef-data-summary density="compact">
        <div alef-data-summary-item>
          <dt>Versie</dt>
          <dd>1.0.0</dd>
        </div>
      </dl>
    `)},render:()=>({template:wide(list(z,`density="compact"`))}),play:async({canvasElement:e})=>{let t=e.querySelector(`dl`),labels=()=>box(t.querySelector(`dd`)).left-box(t).left;await expectColumns(t),await expectTargets(e);let[n,r]=[t.offsetHeight,labels()];t.classList.remove(`alef-data-summary--compact`),await I(t.offsetHeight).toBeGreaterThan(n*1.2),await I(labels()).toBeGreaterThan(r),t.classList.add(`alef-data-summary--compact`)}},q={name:`In een Card`,parameters:{controls:{disable:!0},...c(`
      <section alef-card>
        <header alef-card-header><h2 alef-heading appearance="level-4">Contact</h2></header>
        <dl alef-data-summary>…</dl>
      </section>
    `)},render:()=>({template:wide(`<section alef-card>
      <header alef-card-header><h2 alef-heading appearance="level-4">Contact</h2></header>
      ${list([{label:`E-mailadres`,values:[`naam@example.org`],change:`e-mailadres`},{label:`Telefoonnummer`,values:[`000 - 000 00 00`],change:`telefoonnummer`}])}
    </section>`)}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-card`),n=t.querySelector(`dl`);await expectColumns(n),await I(box(n).right).toBeLessThanOrEqual(box(t).right)}},J={name:`In de praktijk`,parameters:{controls:{disable:!0},...c(`
      <h2 alef-heading>Controleer uw gegevens</h2>
      <dl alef-data-summary>
        <div alef-data-summary-item>
          <dt>Rekeningnummer</dt>
          <dd>NL00 TEST 0123 4567 89</dd>
          <dd alef-data-summary-action>
            <a alef-link href="/wijzig" aria-label="Wijzig rekeningnummer">Wijzig</a>
          </dd>
        </div>
      </dl>
      <button alef-button type="button">Versturen</button>
    `)},render:()=>({template:wide(`<alef-stack gap="lg">
      <h2 alef-heading>Controleer uw gegevens</h2>
      <p alef-paragraph>Klopt er iets niet? Wijzig het voordat u de aangifte verstuurt.</p>
      ${list([...z,{label:`Correspondentieadres`,values:[`Voorbeeldstraat 1`,`0000 AA Voorbeeldstad`],change:`correspondentieadres`}])}
      <div><button alef-button type="button">Versturen</button></div>
    </alef-stack>`)}),play:async({canvasElement:e})=>{let t=L(e);await I(t.getByRole(`heading`,{level:2,name:`Controleer uw gegevens`})).toBeVisible(),await I(t.getByRole(`button`,{name:`Versturen`})).toBeVisible(),await expectColumns(e.querySelector(`dl`))}},Y=`inkomstenbelastingvoorlopigeaanslagherinneringsbericht`,X={name:`Smal`,parameters:{controls:{disable:!0},...c(`
      <dl alef-data-summary>
        <div alef-data-summary-item>
          <dt>Kenmerk</dt>
          <dd>…</dd>
        </div>
      </dl>
    `)},render:()=>({template:o(list([{label:`Voorlopigeaanslaginkomstenbelasting`,values:[Y],change:`kenmerk`},{label:`Website`,values:[`https://www.example.org/${Y}`]},{label:`Rekeningnummer`,values:[`NL00 TEST 0123 4567 89`],change:`rekeningnummer`}]),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.querySelector(`dl`);await I(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await I(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth);for(let e of all(n,`dt, dd, a`))await I(box(e).right).toBeLessThanOrEqual(box(n).right+.5);await expectStacked(n),await expectTargets(e)}},Z={name:`Genest`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>({template:wide(`<dl alef-data-summary>
      <div alef-data-summary-item>
        <dt>Partner</dt>
        <dd>${list(z,`layout="stacked"`)}</dd>
      </div>
    </dl>
    <dl alef-data-summary layout="stacked">
      <div alef-data-summary-item>
        <dt>Partner</dt>
        <dd>${list(z)}</dd>
      </div>
    </dl>`)}),play:async({canvasElement:e})=>{let[t,n]=all(e,`dl`).filter(e=>!e.parentElement.closest(`dl`));await expectColumns(t),await expectStacked(t.querySelector(`dl`)),await expectStacked(n),await expectColumns(n.querySelector(`dl`))}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>u(f(P,{caption:`Tokens die de CSS van de data summary gebruikt`,tokenPrefix:R,referencedSummary:`Basis-tokens die de data summary gebruikt`})),play:async({canvasElement:e})=>{let t=d(P);await I(t.length).toBeGreaterThan(0);for(let n of t)await I(getComputedStyle(rootOf(e)).getPropertyValue(n.name).trim(),n.name).not.toBe(``)}},$=[`Standard`,`WithActions`,`MultipleValues`,`Stacked`,`Compact`,`InCard`,`Practice`,`Narrow`,`Nested`,`Tokens`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  render: (args) => ({
    props: args,
    template: wide(list(withoutActions, '[layout]="layout"')),
  }),
  play: async ({ canvasElement }) => {
    const summary = canvasElement.querySelector('dl')!;

    await expectColumns(summary);
    // Zonder acties geen lege kolom: de waarde loopt door tot het eind van de rij.
    await expect(getComputedStyle(summary).gridTemplateColumns.split(' ')).toHaveLength(2);
    await expect(Math.round(box(summary.querySelector('dd')!).right)).toBe(
      Math.round(box(summary).right),
    );
    await expect(getComputedStyle(summary).marginTop).toBe('0px');

    for (const row of all(summary, ':scope > div')) {
      await expect(getComputedStyle(row).borderBottomStyle).toBe('solid');
      await expect(getComputedStyle(row).borderBottomWidth).not.toBe('0px');
    }
    for (const part of all(summary, 'dt, dd')) {
      await expect(getComputedStyle(part).marginInlineStart).toBe('0px');
    }
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Met acties',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <dl alef-data-summary>
        <div alef-data-summary-item>
          <dt>Rekeningnummer</dt>
          <dd>NL00 TEST 0123 4567 89</dd>
          <dd alef-data-summary-action>
            <a alef-link href="/wijzig" aria-label="Wijzig rekeningnummer">Wijzig</a>
          </dd>
        </div>
        <div alef-data-summary-item>
          <dt>Klantnummer</dt>
          <dd>TEST-000000</dd>
        </div>
      </dl>
    \`),
  },
  render: () => ({ template: wide(list(rows)) }),
  play: async ({ canvasElement }) => {
    const summary = canvasElement.querySelector('dl')!;
    const canvas = within(canvasElement);

    await expectColumns(summary);
    await expectTargets(canvasElement);
    await expect(canvas.getByRole('link', { name: 'Wijzig naam' })).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Wijzig rekeningnummer' })).toBeVisible();

    // De rij zonder actie houdt de kolom vrij.
    const values = all(summary, 'dd:not(.alef-data-summary__action)');

    await expect(Math.round(box(values[2]).right)).toBe(Math.round(box(values[0]).right));
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Meer waarden',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <dl alef-data-summary>
        <div alef-data-summary-item>
          <dt>Adres</dt>
          <dd>Voorbeeldstraat 1</dd>
          <dd>0000 AA Voorbeeldstad</dd>
          <dd alef-data-summary-action>
            <a alef-link href="/wijzig" aria-label="Wijzig adres">Wijzig</a>
          </dd>
        </div>
      </dl>
    \`),
  },
  render: () => ({
    template: wide(
      list([
        {
          label: 'Adres',
          values: ['Voorbeeldstraat 1', '0000 AA Voorbeeldstad', 'Nederland'],
          change: 'adres',
        },
        {
          label: 'Adres waarop u in het afgelopen jaar ook post van ons wilde ontvangen',
          values: ['Voorbeeldweg 2', '0000 BB Voorbeelddorp'],
          change: 'postadres',
        },
      ]),
    ),
  }),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('.alef-data-summary__item')!;
    const values = all(row, 'dd:not(.alef-data-summary__action)');

    // De waarden staan direct onder elkaar in dezelfde kolom.
    for (const [index, value] of values.slice(1).entries()) {
      await expect(Math.round(box(value).left)).toBe(Math.round(box(values[0]).left));
      await expect(Math.round(box(value).top)).toBe(Math.round(box(values[index]).bottom));
    }
    await expect(Math.round(box(row.querySelector('.alef-data-summary__action')!).top)).toBe(
      Math.round(box(row.querySelector('dt')!).top),
    );
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Onder elkaar',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <dl alef-data-summary layout="stacked">
        <div alef-data-summary-item>
          <dt>Naam</dt>
          <dd>A. Voorbeeld</dd>
        </div>
      </dl>
    \`),
  },
  render: () => ({ template: wide(list(rows, 'layout="stacked"')) }),
  play: async ({ canvasElement }) => {
    await expectStacked(canvasElement.querySelector('dl')!);
    await expectTargets(canvasElement);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Compact',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <dl alef-data-summary density="compact">
        <div alef-data-summary-item>
          <dt>Versie</dt>
          <dd>1.0.0</dd>
        </div>
      </dl>
    \`),
  },
  render: () => ({ template: wide(list(rows, 'density="compact"')) }),
  play: async ({ canvasElement }) => {
    const summary = canvasElement.querySelector('dl')!;
    const labels = (): number => box(summary.querySelector('dd')!).left - box(summary).left;

    await expectColumns(summary);
    await expectTargets(canvasElement);

    const [height, column] = [summary.offsetHeight, labels()];

    // Met de standaard ruimte is dezelfde lijst hoger, met een bredere kolom labels.
    summary.classList.remove('alef-data-summary--compact');
    await expect(summary.offsetHeight).toBeGreaterThan(height * 1.2);
    await expect(labels()).toBeGreaterThan(column);
    summary.classList.add('alef-data-summary--compact');
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'In een Card',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <section alef-card>
        <header alef-card-header><h2 alef-heading appearance="level-4">Contact</h2></header>
        <dl alef-data-summary>…</dl>
      </section>
    \`),
  },
  render: () => ({
    template: wide(\`<section alef-card>
      <header alef-card-header><h2 alef-heading appearance="level-4">Contact</h2></header>
      \${list([
        { label: 'E-mailadres', values: ['naam@example.org'], change: 'e-mailadres' },
        { label: 'Telefoonnummer', values: ['000 - 000 00 00'], change: 'telefoonnummer' },
      ])}
    </section>\`),
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.alef-card')!;
    const summary = card.querySelector('dl')!;

    await expectColumns(summary);
    await expect(box(summary).right).toBeLessThanOrEqual(box(card).right);
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <h2 alef-heading>Controleer uw gegevens</h2>
      <dl alef-data-summary>
        <div alef-data-summary-item>
          <dt>Rekeningnummer</dt>
          <dd>NL00 TEST 0123 4567 89</dd>
          <dd alef-data-summary-action>
            <a alef-link href="/wijzig" aria-label="Wijzig rekeningnummer">Wijzig</a>
          </dd>
        </div>
      </dl>
      <button alef-button type="button">Versturen</button>
    \`),
  },
  render: () => ({
    template: wide(\`<alef-stack gap="lg">
      <h2 alef-heading>Controleer uw gegevens</h2>
      <p alef-paragraph>Klopt er iets niet? Wijzig het voordat u de aangifte verstuurt.</p>
      \${list([
        ...rows,
        {
          label: 'Correspondentieadres',
          values: ['Voorbeeldstraat 1', '0000 AA Voorbeeldstad'],
          change: 'correspondentieadres',
        },
      ])}
      <div><button alef-button type="button">Versturen</button></div>
    </alef-stack>\`),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('heading', { level: 2, name: 'Controleer uw gegevens' }),
    ).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Versturen' })).toBeVisible();
    await expectColumns(canvasElement.querySelector('dl')!);
  },
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <dl alef-data-summary>
        <div alef-data-summary-item>
          <dt>Kenmerk</dt>
          <dd>…</dd>
        </div>
      </dl>
    \`),
  },
  render: () => ({
    template: demoFrame(
      list([
        { label: 'Voorlopigeaanslaginkomstenbelasting', values: [longWord], change: 'kenmerk' },
        { label: 'Website', values: [\`https://www.example.org/\${longWord}\`] },
        { label: 'Rekeningnummer', values: ['NL00 TEST 0123 4567 89'], change: 'rekeningnummer' },
      ]),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const summary = frame.querySelector('dl')!;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(summary.scrollWidth).toBeLessThanOrEqual(summary.clientWidth);
    for (const part of all(summary, 'dt, dd, a')) {
      await expect(box(part).right).toBeLessThanOrEqual(box(summary).right + 0.5);
    }
    await expectStacked(summary);
    await expectTargets(canvasElement);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Genest',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => ({
    template: wide(\`<dl alef-data-summary>
      <div alef-data-summary-item>
        <dt>Partner</dt>
        <dd>\${list(rows, 'layout="stacked"')}</dd>
      </div>
    </dl>
    <dl alef-data-summary layout="stacked">
      <div alef-data-summary-item>
        <dt>Partner</dt>
        <dd>\${list(rows)}</dd>
      </div>
    </dl>\`),
  }),
  play: async ({ canvasElement }) => {
    const [auto, stacked] = all(canvasElement, 'dl').filter(
      (summary) => !summary.parentElement!.closest('dl'),
    );

    // Elke lijst houdt zijn eigen indeling, ook binnen een andere.
    await expectColumns(auto);
    await expectStacked(auto.querySelector('dl')!);
    await expectStacked(stacked);
    await expectColumns(stacked.querySelector('dl')!);
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(dataSummaryCss, {
        caption: 'Tokens die de CSS van de data summary gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de data summary gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(dataSummaryCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(
        getComputedStyle(rootOf(canvasElement)).getPropertyValue(token.name).trim(),
        token.name,
      ).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{J as a,Q as c,init_data_summary_stories as d,X as i,U as l,q as n,G as o,W as r,H as s,K as t,F as u};