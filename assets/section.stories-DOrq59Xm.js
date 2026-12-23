import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./heading-COH_HhEI.js";import{n as h,t as g}from"./paragraph-Bq8iBLg0.js";import{n as _,t as v}from"./code-CcAL_E-f.js";import{i as y,r as b,t as x}from"./data-summary-DkPl64me.js";import{n as S,t as C}from"./section-BIZN5NGv.js";import{n as w,t as T}from"./section-CBya0VJY.js";var E=t({Collapsible:()=>P,CollapsibleTest:()=>R,Narrow:()=>I,Nested:()=>N,Practice:()=>F,Standard:()=>M,Tokens:()=>L,__namedExportsOrder:()=>z,default:()=>j}),D,O,k,A,left,j,M,N,collapsible,P,F,deep,I,L,R,z;function init_section_stories(){return(init_section_stories=e((()=>{r(),a(),s(),l(),f(),_(),y(),p(),h(),S(),T(),n(),{expect:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,left=e=>e.getBoundingClientRect().left,j={title:`Molecules/Section`,component:C,decorators:[i({imports:[v,x,b,m,g,C]})],parameters:{controls:{disable:!0}}},M={name:`Standaard`,parameters:{...c(`
      <section alef-section>
        <h2 alef-heading appearance="level-4">Uitleen</h2>
        <p alef-paragraph>Een lezer leent een boek voor drie weken.</p>
      </section>
    `)},render:()=>({template:`<section alef-section>
      <h2 alef-heading appearance="level-4">Uitleen</h2>
      <p alef-paragraph>Een lezer leent een boek voor drie weken.</p>
    </section>`}),play:async({canvasElement:e})=>{await D(left(e.querySelector(`p`))).toBeGreaterThan(left(e.querySelector(`h2`)))}},N={name:`Genest`,parameters:{...c(`
      <section alef-section>
        <h2 alef-heading appearance="level-4">Berichten</h2>
        <section alef-section>
          <h3 alef-heading appearance="level-5">Aanvraag</h3>
          <p alef-paragraph>De lezer vraagt een boek aan.</p>
        </section>
      </section>
    `)},render:()=>({template:`<section alef-section>
      <h2 alef-heading appearance="level-4">Berichten</h2>
      <section alef-section>
        <h3 alef-heading appearance="level-5">Aanvraag</h3>
        <p alef-paragraph>De lezer vraagt een boek aan.</p>
      </section>
      <section alef-section>
        <h3 alef-heading appearance="level-5">Bevestiging</h3>
        <p alef-paragraph>De bibliotheek legt het boek klaar.</p>
      </section>
    </section>`}),play:async({canvasElement:e})=>{let[t,n]=[e.querySelector(`h2`),e.querySelector(`h3`)];await D(left(n)).toBeGreaterThan(left(t)),await D(left(e.querySelector(`p`))).toBeGreaterThan(left(n))}},collapsible=e=>`<details alef-section${e}>
  <summary><h2 alef-heading appearance="level-4">Techniek</h2></summary>
  <p alef-paragraph>De dienst heet <code alef-code>uitleen</code>.</p>
</details>`,P={name:`Inklapbaar`,parameters:{...c(`
      <details alef-section open>
        <summary><h2 alef-heading appearance="level-4">Techniek</h2></summary>
        <p alef-paragraph>De dienst heet <code alef-code>uitleen</code>.</p>
      </details>
    `)},render:()=>({template:collapsible(` open`)})},F={name:`In de praktijk`,parameters:{...c(`
      <details alef-section open>
        <summary><h2 alef-heading appearance="level-4">Berichten</h2></summary>
        <section alef-section>
          <h3 alef-heading appearance="level-5">Aanvraag</h3>
          <dl alef-data-summary density="compact">…</dl>
        </section>
      </details>
    `)},render:()=>({template:`<details alef-section open>
      <summary><h2 alef-heading appearance="level-4">Berichten</h2></summary>
      <section alef-section>
        <h3 alef-heading appearance="level-5">Aanvraag</h3>
        <dl alef-data-summary density="compact">
          <div alef-data-summary-item><dt>Naam</dt><dd><code alef-code>uitleenAanvraag</code></dd></div>
          <div alef-data-summary-item><dt>Versie</dt><dd><code alef-code>1.0.0</code></dd></div>
        </dl>
      </section>
    </details>`})},deep=e=>`<section alef-section><h${e} alef-heading appearance="level-5">Niveau ${e-1}</h${e}>${e<5?deep(e+1):`<dl alef-data-summary density="compact"><div alef-data-summary-item><dt>Adres</dt><dd><code alef-code>https://voorbeeld.nl/schema/uitleen/versie-1</code></dd></div></dl>`}</section>`,I={name:`Smal`,parameters:{...c(`<section alef-section>…</section>`)},render:()=>({template:o(deep(2),{inlineSize:`320px`,caption:`320 px, vier niveaus`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await D(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await D(t.querySelector(`dl`).clientWidth).toBeGreaterThan(160)}},L={name:`Tokens`,render:()=>u(d(w,{caption:`Tokens die de CSS van de sectie gebruikt`}))},R={name:`Test: inklappen`,tags:[`!dev`,`!autodocs`],render:()=>({template:collapsible(``)}),play:async({canvasElement:e})=>{let t=e.querySelector(`details`),n=A(e).getByText(/De dienst heet/);await D(n).not.toBeVisible(),await O.tab(),await D(t.querySelector(`summary`)).toHaveFocus(),await O.click(t.querySelector(`summary`)),await k(()=>D(n).toBeVisible()),await D(t.open).toBe(!0)}},z=[`Standard`,`Nested`,`Collapsible`,`Practice`,`Narrow`,`Tokens`,`CollapsibleTest`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: {
    ...usage(\`
      <section alef-section>
        <h2 alef-heading appearance="level-4">Uitleen</h2>
        <p alef-paragraph>Een lezer leent een boek voor drie weken.</p>
      </section>
    \`),
  },
  render: () => ({
    template: \`<section alef-section>
      <h2 alef-heading appearance="level-4">Uitleen</h2>
      <p alef-paragraph>Een lezer leent een boek voor drie weken.</p>
    </section>\`,
  }),
  play: async ({ canvasElement }) => {
    await expect(left(canvasElement.querySelector('p')!)).toBeGreaterThan(
      left(canvasElement.querySelector('h2')!),
    );
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Genest',
  parameters: {
    ...usage(\`
      <section alef-section>
        <h2 alef-heading appearance="level-4">Berichten</h2>
        <section alef-section>
          <h3 alef-heading appearance="level-5">Aanvraag</h3>
          <p alef-paragraph>De lezer vraagt een boek aan.</p>
        </section>
      </section>
    \`),
  },
  render: () => ({
    template: \`<section alef-section>
      <h2 alef-heading appearance="level-4">Berichten</h2>
      <section alef-section>
        <h3 alef-heading appearance="level-5">Aanvraag</h3>
        <p alef-paragraph>De lezer vraagt een boek aan.</p>
      </section>
      <section alef-section>
        <h3 alef-heading appearance="level-5">Bevestiging</h3>
        <p alef-paragraph>De bibliotheek legt het boek klaar.</p>
      </section>
    </section>\`,
  }),
  play: async ({ canvasElement }) => {
    const [outer, inner] = [canvasElement.querySelector('h2')!, canvasElement.querySelector('h3')!];

    await expect(left(inner)).toBeGreaterThan(left(outer));
    await expect(left(canvasElement.querySelector('p')!)).toBeGreaterThan(left(inner));
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Inklapbaar',
  parameters: {
    ...usage(\`
      <details alef-section open>
        <summary><h2 alef-heading appearance="level-4">Techniek</h2></summary>
        <p alef-paragraph>De dienst heet <code alef-code>uitleen</code>.</p>
      </details>
    \`),
  },
  render: () => ({ template: collapsible(' open') }),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    ...usage(\`
      <details alef-section open>
        <summary><h2 alef-heading appearance="level-4">Berichten</h2></summary>
        <section alef-section>
          <h3 alef-heading appearance="level-5">Aanvraag</h3>
          <dl alef-data-summary density="compact">…</dl>
        </section>
      </details>
    \`),
  },
  render: () => ({
    template: \`<details alef-section open>
      <summary><h2 alef-heading appearance="level-4">Berichten</h2></summary>
      <section alef-section>
        <h3 alef-heading appearance="level-5">Aanvraag</h3>
        <dl alef-data-summary density="compact">
          <div alef-data-summary-item><dt>Naam</dt><dd><code alef-code>uitleenAanvraag</code></dd></div>
          <div alef-data-summary-item><dt>Versie</dt><dd><code alef-code>1.0.0</code></dd></div>
        </dl>
      </section>
    </details>\`,
  }),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { ...usage(\`<section alef-section>…</section>\`) },
  render: () => ({
    template: demoFrame(deep(2), { inlineSize: '320px', caption: '320 px, vier niveaus' }),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(frame.querySelector('dl')!.clientWidth).toBeGreaterThan(160);
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  render: () =>
    htmlStory(
      componentTokenTable(sectionCss, { caption: 'Tokens die de CSS van de sectie gebruikt' }),
    ),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Test: inklappen',
  tags: ['!dev', '!autodocs'],
  render: () => ({ template: collapsible('') }),
  play: async ({ canvasElement }) => {
    const details = canvasElement.querySelector('details')!;
    const text = within(canvasElement).getByText(/De dienst heet/);

    await expect(text).not.toBeVisible();
    await userEvent.tab();
    await expect(details.querySelector('summary')).toHaveFocus();
    // Een nagebootste toets opent een summary niet, een klik wel.
    await userEvent.click(details.querySelector('summary')!);
    await waitFor(() => expect(text).toBeVisible());
    await expect(details.open).toBe(true);
  },
}`,...R.parameters?.docs?.source}}}})))()}export{M as a,E as c,F as i,I as n,L as o,N as r,init_section_stories as s,P as t};