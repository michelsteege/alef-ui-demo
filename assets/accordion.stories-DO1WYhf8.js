const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./context-NrdhkHX2.js","./rolldown-runtime-Cn6zMrT5.js"])))=>i.map(i=>d[i]);
import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{n as i,t as a}from"./preload-helper-D09l2NLV.js";import{i as o,t as s}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as c,f as l,p as u}from"./demo-ZXca7VzM.js";import{_ as d,g as f,i as p,r as m,s as h}from"./token-table-Da4cu57c.js";import{n as g,t as _}from"./heading-COH_HhEI.js";import{n as v,t as y}from"./link-CjSPAf7y.js";import{n as b,t as x}from"./paragraph-Bq8iBLg0.js";import{n as S,t as C}from"./stack-DZzzM-NK.js";import{n as w,t as T}from"./accordion-BH68GzL3.js";import{n as E,t as D}from"./accordion-ClkvW9nk.js";import{n as O,t as k}from"./components-D4I6Wdly.js";var A=t({LinksInPanel:()=>U,MotionTest:()=>G,Multiple:()=>V,Narrow:()=>q,OneAtATime:()=>H,Open:()=>z,Practice:()=>W,Standard:()=>R,Tokens:()=>J,WithHeading:()=>B,__namedExportsOrder:()=>Y,default:()=>L}),j,M,N,P,F,realKeyboard,accordion,paragraph,questions,detailsOf,summaryOf,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function init_accordion_stories(){return(init_accordion_stories=e((()=>{r(),s(),l(),d(),h(),g(),v(),b(),S(),w(),E(),O(),i(),n(),{expect:j,userEvent:M,waitFor:N,within:P}=__STORYBOOK_MODULE_TEST__,F=k.components.find(({name:e})=>e===`accordion`)?.tokenPrefix,realKeyboard=async()=>{if(`__vitest_browser__`in globalThis)return(await a(async()=>{let{userEvent:e}=await import(`./context-NrdhkHX2.js`);return{userEvent:e}},__vite__mapDeps([0,1]),import.meta.url)).userEvent},accordion=(e,t,n=``)=>`<details alef-accordion ${n}><summary>${e}</summary>${t}</details>`,paragraph=e=>`<p alef-paragraph>${e}</p>`,questions=(e=``)=>accordion(`Wanneer moet ik aangifte doen?`,paragraph(`Vóór 1 mei. <a alef-link href="#uitstel">Vraag uitstel aan</a> als dat niet lukt.`),e)+accordion(`Welke gegevens heb ik nodig?`,paragraph(`Uw jaaropgaven en de gegevens van uw bank.`),e)+accordion(`Kan ik mijn aangifte nog wijzigen?`,paragraph(`Ja, u verstuurt dan een nieuwe aangifte.`),e),detailsOf=e=>Array.from(e.querySelectorAll(`details[alef-accordion]`)),summaryOf=e=>e.querySelector(`summary`),I=`
  <details alef-accordion>
    <summary>Wanneer moet ik aangifte doen?</summary>
    <p alef-paragraph>Vóór 1 mei.</p>
  </details>
`,L={title:`Molecules/Accordion`,component:T,decorators:[o({imports:[T,_,y,x,C]})],parameters:{...u(I)},render:()=>({template:accordion(`Wanneer moet ik aangifte doen?`,paragraph(`Vóór 1 mei.`))})},R={name:`Standaard`,parameters:{controls:{disable:!0},...u(I)},play:async({canvasElement:e})=>{let[t]=detailsOf(e),n=summaryOf(t),r=t.querySelector(`.alef-accordion__panel`),i=0;t.addEventListener(`toggle`,()=>i++),await j(t.firstElementChild).toBe(n),await j(r).toHaveTextContent(`Vóór 1 mei.`),await j(r).not.toBeVisible(),await j(n.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),await j(n.getBoundingClientRect().width).toBe(t.getBoundingClientRect().width),await j(getComputedStyle(n).listStyleType).toBe(`none`),await j(parseFloat(getComputedStyle(n,`::before`).borderBottomWidth)).toBeGreaterThan(0);let a=getComputedStyle(n,`::before`).transform;await M.click(n),await j(t.open).toBe(!0),await j(r).toBeVisible(),await N(()=>j(i).toBe(1)),await N(()=>j(getComputedStyle(n,`::before`).transform).not.toBe(a)),await M.click(n),await j(t.open).toBe(!1);let o=await realKeyboard();o&&(n.focus(),await o.tab({shift:!0}),await o.tab(),await j(n).toHaveFocus(),await j(getComputedStyle(n).outlineStyle).not.toBe(`none`),await o.keyboard(`{Enter}`),await N(()=>j(t.open).toBe(!0)),await o.keyboard(` `),await N(()=>j(t.open).toBe(!1)))}},z={name:`Vooraf open`,parameters:{controls:{disable:!0},...u(`
      <details alef-accordion open>
        <summary>Wanneer moet ik aangifte doen?</summary>
        <p alef-paragraph>Vóór 1 mei.</p>
      </details>
    `)},render:()=>({template:accordion(`Wanneer moet ik aangifte doen?`,paragraph(`Vóór 1 mei.`),`open`)}),play:async({canvasElement:e})=>{let[t]=detailsOf(e);await j(t.open).toBe(!0),await j(P(t).getByText(`Vóór 1 mei.`)).toBeVisible()}},B={name:`Met kop`,parameters:{controls:{disable:!0},...u(`
      <details alef-accordion>
        <summary><h3 alef-heading appearance="level-4">Uw inkomen</h3></summary>
        <p alef-paragraph>…</p>
      </details>
    `)},render:()=>({template:accordion(`<h3 alef-heading appearance="level-4">Uw inkomen</h3>`,paragraph(`Vul hier uw loon en uitkeringen in.`))}),play:async({canvasElement:e})=>{let[t]=detailsOf(e),n=summaryOf(t),r=n.querySelector(`h3`);await j(getComputedStyle(r).marginTop).toBe(`0px`),await j(getComputedStyle(r).marginBottom).toBe(`0px`),await j(getComputedStyle(r).color).toBe(getComputedStyle(n).color),await M.click(r),await j(t.open).toBe(!0)}},V={name:`Meerdere onder elkaar`,parameters:{controls:{disable:!0},...u(`
      <details alef-accordion>…</details>
      <details alef-accordion>…</details>
    `)},render:()=>({template:`<div>${questions()}</div>`}),play:async({canvasElement:e})=>{let[t,n,r]=detailsOf(e),i=t.getBoundingClientRect().bottom-n.getBoundingClientRect().top;await j(Math.abs(i-parseFloat(getComputedStyle(t).borderBottomWidth))).toBeLessThan(.5),await M.click(summaryOf(t)),await M.click(summaryOf(n)),await j([t.open,n.open,r.open]).toEqual([!0,!0,!1])}},H={name:`Eén tegelijk open`,parameters:{controls:{disable:!0},...u(`
      <details alef-accordion name="vragen">…</details>
      <details alef-accordion name="vragen">…</details>
    `)},render:()=>({template:`<div>${questions(`name="alef-accordion-vragen"`)}</div>`}),play:async({canvasElement:e})=>{let[t,n]=detailsOf(e);await M.click(summaryOf(t)),await j(t.open).toBe(!0),await M.click(summaryOf(n)),await j(n.open).toBe(!0),await j(t.open).toBe(!1)}},U={name:`Links in het paneel`,parameters:{controls:{disable:!0},...u(I)},render:()=>({template:`<div>${questions()}</div>`}),play:async({canvasElement:e})=>{let[t,n]=detailsOf(e),r=t.querySelector(`a`),i=await realKeyboard();await j(r).not.toBeVisible(),i&&(summaryOf(t).focus(),await i.tab(),await j(summaryOf(n)).toHaveFocus()),await M.click(summaryOf(t)),await j(r).toBeVisible(),i&&(summaryOf(t).focus(),await i.tab(),await j(r).toHaveFocus())}},W={name:`In de praktijk`,parameters:{controls:{disable:!0},...u(`
      <alef-stack gap="md">
        <h2 alef-heading>Veelgestelde vragen</h2>
        <div>
          <details alef-accordion>
            <summary><h3 alef-heading appearance="level-4">Wanneer moet ik aangifte doen?</h3></summary>
            <p alef-paragraph>Vóór 1 mei.</p>
          </details>
          <details alef-accordion>…</details>
        </div>
      </alef-stack>
    `)},render:()=>({template:`
      <alef-stack gap="md">
        <h2 alef-heading>Veelgestelde vragen</h2>
        <div>
          ${accordion(`<h3 alef-heading appearance="level-4">Wanneer moet ik aangifte doen?</h3>`,paragraph(`Vóór 1 mei. Lukt dat niet, <a alef-link href="#uitstel">vraag dan uitstel aan</a>.`),`open`)}
          ${accordion(`<h3 alef-heading appearance="level-4">Welke gegevens heb ik nodig?</h3>`,paragraph(`Uw jaaropgaven en de gegevens van uw bank.`))}
          ${accordion(`<h3 alef-heading appearance="level-4">Kan ik mijn aangifte nog wijzigen?</h3>`,paragraph(`Ja, u verstuurt dan een nieuwe aangifte.`))}
        </div>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{await j(detailsOf(e)).toHaveLength(3),await j(P(e).getByRole(`link`,{name:`vraag dan uitstel aan`})).toBeVisible()}},G={name:`Test: beweging`,tags:[`!dev`,`!autodocs`],render:()=>({template:`<div>${questions()}</div>`}),play:async({canvasElement:e})=>{let[t]=detailsOf(e),height=()=>t.getBoundingClientRect().height,n=height();summaryOf(t).click(),await j(height()).toBe(n),await N(()=>j(height()).toBeGreaterThan(n+40)),await N(()=>j(getComputedStyle(t,`::details-content`).overflow).toBe(`visible`));let r=height();summaryOf(t).click(),await j(height()).toBe(r),await N(()=>j(height()).toBe(n))}},K=`inkomstenbelastingvoorlopigeaanslagherinneringsbericht`,q={name:`Smal`,parameters:{controls:{disable:!0},...u(I)},render:()=>({template:c(`<div>${accordion(`<h3 alef-heading appearance="level-4">Voorlopigeaanslaginkomstenbelasting</h3>`,paragraph(`Controleer het kenmerk ${K} voordat u betaalt.`),`open`)}${accordion(`Waar vind ik het ${K}?`,paragraph(`In uw berichtenbox.`))}</div>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await j(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let t of detailsOf(e))await j(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},J={name:`Tokens`,parameters:{controls:{disable:!0},...u(`<details alef-accordion>…</details>`)},render:()=>f(m(D,{caption:`Tokens die de CSS van het component gebruikt`,tokenPrefix:F,referencedSummary:`Basis-tokens die het component gebruikt`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.rhc-theme`)??e,n=p(D);await j(n.length).toBeGreaterThan(0);for(let e of n)await j(getComputedStyle(t).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},Y=[`Standard`,`Open`,`WithHeading`,`Multiple`,`OneAtATime`,`LinksInPanel`,`Practice`,`MotionTest`,`Narrow`,`Tokens`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: { controls: { disable: true }, ...usage(code) },
  play: async ({ canvasElement }) => {
    const [details] = detailsOf(canvasElement);
    const summary = summaryOf(details);
    const panel = details.querySelector('.alef-accordion__panel') as HTMLElement;
    let toggles = 0;

    details.addEventListener('toggle', () => toggles++);

    // De summary is het eerste kind van de details, de inhoud staat in het paneel.
    await expect(details.firstElementChild).toBe(summary);
    await expect(panel).toHaveTextContent('Vóór 1 mei.');
    await expect(panel).not.toBeVisible();
    await expect(summary.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await expect(summary.getBoundingClientRect().width).toBe(details.getBoundingClientRect().width);
    // Geen eigen pijltje van de browser, wel een eigen.
    await expect(getComputedStyle(summary).listStyleType).toBe('none');
    await expect(
      parseFloat(getComputedStyle(summary, '::before').borderBottomWidth),
    ).toBeGreaterThan(0);

    const closed = getComputedStyle(summary, '::before').transform;

    // Muis.
    await userEvent.click(summary);
    await expect(details.open).toBe(true);
    await expect(panel).toBeVisible();
    await waitFor(() => expect(toggles).toBe(1));
    await waitFor(() => expect(getComputedStyle(summary, '::before').transform).not.toBe(closed));
    await userEvent.click(summary);
    await expect(details.open).toBe(false);

    // Toetsenbord. De nagebootste Tab en Enter doen niets met een summary, de testbrowser wel.
    const keyboard = await realKeyboard();

    if (keyboard) {
      // Heen en terug, zodat de focus met het toetsenbord op de summary komt.
      summary.focus();
      await keyboard.tab({ shift: true });
      await keyboard.tab();
      await expect(summary).toHaveFocus();
      await expect(getComputedStyle(summary).outlineStyle).not.toBe('none');
      await keyboard.keyboard('{Enter}');
      await waitFor(() => expect(details.open).toBe(true));
      await keyboard.keyboard(' ');
      await waitFor(() => expect(details.open).toBe(false));
    }
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Vooraf open',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <details alef-accordion open>
        <summary>Wanneer moet ik aangifte doen?</summary>
        <p alef-paragraph>Vóór 1 mei.</p>
      </details>
    \`),
  },
  render: () => ({
    template: accordion('Wanneer moet ik aangifte doen?', paragraph('Vóór 1 mei.'), 'open'),
  }),
  play: async ({ canvasElement }) => {
    const [details] = detailsOf(canvasElement);

    await expect(details.open).toBe(true);
    await expect(within(details).getByText('Vóór 1 mei.')).toBeVisible();
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Met kop',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <details alef-accordion>
        <summary><h3 alef-heading appearance="level-4">Uw inkomen</h3></summary>
        <p alef-paragraph>…</p>
      </details>
    \`),
  },
  render: () => ({
    template: accordion(
      '<h3 alef-heading appearance="level-4">Uw inkomen</h3>',
      paragraph('Vul hier uw loon en uitkeringen in.'),
    ),
  }),
  play: async ({ canvasElement }) => {
    const [details] = detailsOf(canvasElement);
    const summary = summaryOf(details);
    const heading = summary.querySelector('h3')!;

    await expect(getComputedStyle(heading).marginTop).toBe('0px');
    await expect(getComputedStyle(heading).marginBottom).toBe('0px');
    await expect(getComputedStyle(heading).color).toBe(getComputedStyle(summary).color);

    await userEvent.click(heading);
    await expect(details.open).toBe(true);
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Meerdere onder elkaar',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <details alef-accordion>…</details>
      <details alef-accordion>…</details>
    \`),
  },
  render: () => ({ template: \`<div>\${questions()}</div>\` }),
  play: async ({ canvasElement }) => {
    const [first, second, third] = detailsOf(canvasElement);

    // Eén lijn ertussen: de randen liggen op elkaar.
    const overlap = first.getBoundingClientRect().bottom - second.getBoundingClientRect().top;

    await expect(
      Math.abs(overlap - parseFloat(getComputedStyle(first).borderBottomWidth)),
    ).toBeLessThan(0.5);

    // Zonder name kunnen er meer tegelijk open zijn.
    await userEvent.click(summaryOf(first));
    await userEvent.click(summaryOf(second));
    await expect([first.open, second.open, third.open]).toEqual([true, true, false]);
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Eén tegelijk open',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <details alef-accordion name="vragen">…</details>
      <details alef-accordion name="vragen">…</details>
    \`),
  },
  render: () => ({ template: \`<div>\${questions('name="alef-accordion-vragen"')}</div>\` }),
  play: async ({ canvasElement }) => {
    const [first, second] = detailsOf(canvasElement);

    await userEvent.click(summaryOf(first));
    await expect(first.open).toBe(true);
    await userEvent.click(summaryOf(second));
    await expect(second.open).toBe(true);
    await expect(first.open).toBe(false);
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Links in het paneel',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () => ({ template: \`<div>\${questions()}</div>\` }),
  play: async ({ canvasElement }) => {
    const [first, second] = detailsOf(canvasElement);
    const link = first.querySelector('a') as HTMLAnchorElement;
    // De nagebootste Tab slaat een summary over, dus dit test alleen de testbrowser.
    const keyboard = await realKeyboard();

    await expect(link).not.toBeVisible();

    if (keyboard) {
      // Dicht: Tab slaat de link over.
      summaryOf(first).focus();
      await keyboard.tab();
      await expect(summaryOf(second)).toHaveFocus();
    }

    // Open: de link komt direct na de summary.
    await userEvent.click(summaryOf(first));
    await expect(link).toBeVisible();

    if (keyboard) {
      summaryOf(first).focus();
      await keyboard.tab();
      await expect(link).toHaveFocus();
    }
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-stack gap="md">
        <h2 alef-heading>Veelgestelde vragen</h2>
        <div>
          <details alef-accordion>
            <summary><h3 alef-heading appearance="level-4">Wanneer moet ik aangifte doen?</h3></summary>
            <p alef-paragraph>Vóór 1 mei.</p>
          </details>
          <details alef-accordion>…</details>
        </div>
      </alef-stack>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="md">
        <h2 alef-heading>Veelgestelde vragen</h2>
        <div>
          \${accordion(
            '<h3 alef-heading appearance="level-4">Wanneer moet ik aangifte doen?</h3>',
            paragraph(
              'Vóór 1 mei. Lukt dat niet, <a alef-link href="#uitstel">vraag dan uitstel aan</a>.',
            ),
            'open',
          )}
          \${accordion(
            '<h3 alef-heading appearance="level-4">Welke gegevens heb ik nodig?</h3>',
            paragraph('Uw jaaropgaven en de gegevens van uw bank.'),
          )}
          \${accordion(
            '<h3 alef-heading appearance="level-4">Kan ik mijn aangifte nog wijzigen?</h3>',
            paragraph('Ja, u verstuurt dan een nieuwe aangifte.'),
          )}
        </div>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    await expect(detailsOf(canvasElement)).toHaveLength(3);
    await expect(
      within(canvasElement).getByRole('link', { name: 'vraag dan uitstel aan' }),
    ).toBeVisible();
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Test: beweging',
  tags: ['!dev', '!autodocs'],
  render: () => ({ template: \`<div>\${questions()}</div>\` }),
  play: async ({ canvasElement }) => {
    const [details] = detailsOf(canvasElement);
    const height = () => details.getBoundingClientRect().height;
    const closed = height();

    // Direct na de klik is de hoogte nog die van dicht: de hoogte loopt.
    summaryOf(details).click();
    await expect(height()).toBe(closed);
    await waitFor(() => expect(height()).toBeGreaterThan(closed + 40));
    // Open mag er iets buiten het paneel steken.
    await waitFor(() =>
      expect(getComputedStyle(details, '::details-content').overflow).toBe('visible'),
    );

    const open = height();

    summaryOf(details).click();
    await expect(height()).toBe(open);
    await waitFor(() => expect(height()).toBe(closed));
  },
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () => ({
    template: demoFrame(
      \`<div>\${accordion(
        '<h3 alef-heading appearance="level-4">Voorlopigeaanslaginkomstenbelasting</h3>',
        paragraph(\`Controleer het kenmerk \${longWord} voordat u betaalt.\`),
        'open',
      )}\${accordion(\`Waar vind ik het \${longWord}?\`, paragraph('In uw berichtenbox.'))}</div>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const details of detailsOf(canvasElement)) {
      await expect(details.scrollWidth).toBeLessThanOrEqual(details.clientWidth);
    }
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
    ...usage(\`<details alef-accordion>…</details>\`),
  },
  render: () =>
    htmlStory(
      componentTokenTable(accordionCss, {
        caption: 'Tokens die de CSS van het component gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het component gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const tokens = componentTokens(accordionCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...J.parameters?.docs?.source}}}})))()}export{z as a,J as c,init_accordion_stories as d,H as i,B as l,V as n,W as o,q as r,R as s,U as t,A as u};