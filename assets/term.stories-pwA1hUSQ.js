import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./link-CjSPAf7y.js";import{n as h,t as g}from"./paragraph-Bq8iBLg0.js";import{n as _,t as v}from"./stack-DZzzM-NK.js";import{n as y,t as b}from"./form-label-BshPkDXZ.js";import{n as x,t as S}from"./row-CCly525W.js";import{n as C,t as w}from"./switch-BIxiNSRB.js";import{n as T,t as E}from"./term-D7fEfIno.js";import{n as D,t as O}from"./term-C7oqGvI2.js";var k=t({AsLink:()=>B,Colors:()=>L,Narrow:()=>U,Practice:()=>H,PracticeTest:()=>G,Standard:()=>I,Tokens:()=>W,Unknown:()=>z,WithKind:()=>R,__namedExportsOrder:()=>K,default:()=>F}),A,j,M,N,P,terms,colorOf,F,I,L,R,z,B,V,H,U,W,G,K;function init_term_stories(){return(init_term_stories=e((()=>{r(),a(),s(),l(),f(),p(),h(),x(),_(),C(),y(),T(),O(),n(),{expect:A,userEvent:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,P=[1,2,3,4,5,6],terms=e=>Array.from(e.querySelectorAll(`.alef-term`)),colorOf=e=>getComputedStyle(e).color,F={title:`Atoms/Term`,component:E,decorators:[i({imports:[b,m,g,S,v,w,E]})],parameters:{...c(`<span alef-term kind="Persoon" color="1">lezer</span>`)},argTypes:{color:{description:`De kleur van de soort. Zonder kleur is de term neutraal.`,control:`select`,options:[void 0,...P]},kind:{description:`De naam van de soort, van de app.`},showKind:{description:`Toont de soort naast de term. Zonder kleur staat hij er altijd.`,control:`boolean`}},args:{color:1,kind:`Persoon`,showKind:!1},render:e=>({props:e,template:`<span alef-term [color]="color" [kind]="kind" [showKind]="showKind">lezer</span>`})},I={name:`Standaard`,play:async({canvasElement:e})=>{let[t]=terms(e);await A(t).toHaveTextContent(/^lezer$/),await A(t.tabIndex).toBe(-1)}},L={name:`Kleuren`,parameters:{controls:{disable:!0},...c(`
      <span alef-term kind="Persoon" color="1">lezer</span>
      <span alef-term kind="Gegeven" color="2">inleverdatum</span>
    `)},render:()=>({template:`<alef-row gap="md">${P.map(e=>`<span alef-term kind="Soort" color="${e}">kleur ${e}</span>`).join(``)}</alef-row>`}),play:async({canvasElement:e})=>{await A(new Set(terms(e).map(colorOf)).size).toBe(6)}},R={name:`Met soort`,parameters:{controls:{disable:!0},...c(`<span alef-term kind="Persoon" color="1" showKind>lezer</span>`)},render:()=>({template:`<alef-row gap="md">
      <span alef-term kind="Persoon" color="1" showKind>lezer</span>
      <span alef-term kind="Gegeven" color="2" showKind>inleverdatum</span>
    </alef-row>`}),play:async({canvasElement:e})=>{await A(terms(e)[0]).toHaveTextContent(/^lezer Persoon$/)}},z={name:`Onbekende soort`,parameters:{controls:{disable:!0},...c(`
      // In de component-class. Een soort die hier niet in staat, geeft undefined.
      protected readonly colors: Partial<Record<string, AlefTermColor>> = { Persoon: 1, Gegeven: 2 };

      // In de template:
      <span alef-term [kind]="item.kind" [color]="colors[item.kind]">{{ item.name }}</span>
    `)},render:()=>({props:{colors:{Persoon:1}},template:`<alef-row gap="md">
      <span alef-term kind="Persoon" [color]="colors['Persoon']">lezer</span>
      <span alef-term kind="Eenheid" [color]="colors['Eenheid']">week</span>
      <span alef-term kind="Eenheid" [color]="99">dag</span>
      <span alef-term>zonder soort</span>
    </alef-row>`}),play:async({canvasElement:e})=>{let[t,n,r,i]=terms(e);await A(t).toHaveTextContent(/^lezer$/),await A(n).toHaveTextContent(/^week Eenheid$/),await A(r).toHaveTextContent(/^dag Eenheid$/),await A(i).toHaveTextContent(/^zonder soort$/),await A(colorOf(n)).toBe(colorOf(i)),await A(colorOf(t)).not.toBe(colorOf(i))}},B={name:`Als link`,parameters:{controls:{disable:!0},...c(`<a alef-link href="/begrippen/lezer"><span alef-term kind="Persoon" color="1">lezer</span></a>`)},render:()=>({template:`<p alef-paragraph>De <a alef-link href="#lezer"><span alef-term kind="Persoon" color="1">lezer</span></a> brengt het boek op tijd terug.</p>`}),play:async({canvasElement:e})=>{let t=N(e).getByRole(`link`,{name:`lezer`}),[n]=terms(e);await A(colorOf(n)).not.toBe(colorOf(t)),await j.tab(),await A(t).toHaveFocus(),await M(()=>A(colorOf(n)).toBe(colorOf(t))),t.blur()}},V=`Een <span alef-term kind="Persoon" color="1" [showKind]="view.kinds">lezer</span> betaalt een <span alef-term kind="Bedrag" color="3" [showKind]="view.kinds">boete</span> als de <span alef-term kind="Gegeven" color="2" [showKind]="view.kinds">inleverdatum</span> voorbij is.`,H={name:`In de praktijk`,parameters:{controls:{disable:!0},...c(`
      <input alef-switch type="checkbox" id="soorten" [checked]="kinds()" (change)="kinds.set(!kinds())" />
      <label alef-form-label for="soorten">Toon soorten</label>

      <p alef-paragraph>
        Een <span alef-term kind="Persoon" color="1" [showKind]="kinds()">lezer</span> betaalt een
        <span alef-term kind="Bedrag" color="3" [showKind]="kinds()">boete</span>.
      </p>
    `)},render:()=>({props:{view:{kinds:!1}},template:`<alef-stack>
      <alef-row gap="sm">
        <input alef-switch type="checkbox" id="term-soorten" [checked]="view.kinds" (change)="view.kinds = !view.kinds" />
        <label alef-form-label for="term-soorten">Toon soorten</label>
      </alef-row>
      <p alef-paragraph>${V}</p>
    </alef-stack>`})},U={name:`Smal`,parameters:{controls:{disable:!0},...c(`<span alef-term kind="Gegeven" color="2" showKind>inleverdatum volgens de uitleenovereenkomst</span>`)},render:()=>({template:o(`<p alef-paragraph>De <span alef-term kind="Gegeven met een heel lange naam voor deze soort" color="2" showKind>uitleenovereenkomstverlengingsaanvraagdatumcontrole</span> is bekend.</p>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await A(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},W={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>u(d(D,{caption:`Tokens die de CSS van Term gebruikt`}))},G={...H,name:`Test: soorten tonen`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=e.querySelector(`p`);await A(t).toHaveTextContent(`Een lezer betaalt een boete als`),await j.click(N(e).getByRole(`switch`,{name:`Toon soorten`})),await M(()=>A(t).toHaveTextContent(`Een lezer Persoon betaalt een boete Bedrag als de inleverdatum Gegeven voorbij is.`))}},K=[`Standard`,`Colors`,`WithKind`,`Unknown`,`AsLink`,`Practice`,`Narrow`,`Tokens`,`PracticeTest`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const [term] = terms(canvasElement);

    await expect(term).toHaveTextContent(/^lezer$/);
    // Een term is geen tabstop.
    await expect(term.tabIndex).toBe(-1);
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Kleuren',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <span alef-term kind="Persoon" color="1">lezer</span>
      <span alef-term kind="Gegeven" color="2">inleverdatum</span>
    \`),
  },
  render: () => ({
    template: \`<alef-row gap="md">\${colors
      .map((color) => \`<span alef-term kind="Soort" color="\${color}">kleur \${color}</span>\`)
      .join('')}</alef-row>\`,
  }),
  play: async ({ canvasElement }) => {
    await expect(new Set(terms(canvasElement).map(colorOf)).size).toBe(6);
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Met soort',
  parameters: {
    controls: { disable: true },
    ...usage(\`<span alef-term kind="Persoon" color="1" showKind>lezer</span>\`),
  },
  render: () => ({
    template: \`<alef-row gap="md">
      <span alef-term kind="Persoon" color="1" showKind>lezer</span>
      <span alef-term kind="Gegeven" color="2" showKind>inleverdatum</span>
    </alef-row>\`,
  }),
  play: async ({ canvasElement }) => {
    await expect(terms(canvasElement)[0]).toHaveTextContent(/^lezer Persoon$/);
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Onbekende soort',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      // In de component-class. Een soort die hier niet in staat, geeft undefined.
      protected readonly colors: Partial<Record<string, AlefTermColor>> = { Persoon: 1, Gegeven: 2 };

      // In de template:
      <span alef-term [kind]="item.kind" [color]="colors[item.kind]">{{ item.name }}</span>
    \`),
  },
  render: () => ({
    props: { colors: { Persoon: 1 } as Record<string, number> },
    template: \`<alef-row gap="md">
      <span alef-term kind="Persoon" [color]="colors['Persoon']">lezer</span>
      <span alef-term kind="Eenheid" [color]="colors['Eenheid']">week</span>
      <span alef-term kind="Eenheid" [color]="99">dag</span>
      <span alef-term>zonder soort</span>
    </alef-row>\`,
  }),
  play: async ({ canvasElement }) => {
    const [known, unknown, wrong, bare] = terms(canvasElement);

    await expect(known).toHaveTextContent(/^lezer$/);
    await expect(unknown).toHaveTextContent(/^week Eenheid$/);
    await expect(wrong).toHaveTextContent(/^dag Eenheid$/);
    await expect(bare).toHaveTextContent(/^zonder soort$/);
    await expect(colorOf(unknown)).toBe(colorOf(bare));
    await expect(colorOf(known)).not.toBe(colorOf(bare));
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Als link',
  parameters: {
    controls: { disable: true },
    ...usage(
      \`<a alef-link href="/begrippen/lezer"><span alef-term kind="Persoon" color="1">lezer</span></a>\`,
    ),
  },
  render: () => ({
    template: \`<p alef-paragraph>De <a alef-link href="#lezer"><span alef-term kind="Persoon" color="1">lezer</span></a> brengt het boek op tijd terug.</p>\`,
  }),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'lezer' });
    const [term] = terms(canvasElement);

    await expect(colorOf(term)).not.toBe(colorOf(link));
    await userEvent.tab();
    await expect(link).toHaveFocus();
    // Op de focusachtergrond geldt de focuskleur.
    await waitFor(() => expect(colorOf(term)).toBe(colorOf(link)));
    link.blur();
  },
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input alef-switch type="checkbox" id="soorten" [checked]="kinds()" (change)="kinds.set(!kinds())" />
      <label alef-form-label for="soorten">Toon soorten</label>

      <p alef-paragraph>
        Een <span alef-term kind="Persoon" color="1" [showKind]="kinds()">lezer</span> betaalt een
        <span alef-term kind="Bedrag" color="3" [showKind]="kinds()">boete</span>.
      </p>
    \`),
  },
  render: () => ({
    props: { view: { kinds: false } },
    template: \`<alef-stack>
      <alef-row gap="sm">
        <input alef-switch type="checkbox" id="term-soorten" [checked]="view.kinds" (change)="view.kinds = !view.kinds" />
        <label alef-form-label for="term-soorten">Toon soorten</label>
      </alef-row>
      <p alef-paragraph>\${sentence}</p>
    </alef-stack>\`,
  }),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(
      \`<span alef-term kind="Gegeven" color="2" showKind>inleverdatum volgens de uitleenovereenkomst</span>\`,
    ),
  },
  render: () => ({
    template: demoFrame(
      \`<p alef-paragraph>De <span alef-term kind="Gegeven met een heel lange naam voor deze soort" color="2" showKind>uitleenovereenkomstverlengingsaanvraagdatumcontrole</span> is bekend.</p>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(componentTokenTable(termCss, { caption: 'Tokens die de CSS van Term gebruikt' })),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...Practice,
  name: 'Test: soorten tonen',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const text = canvasElement.querySelector('p')!;

    await expect(text).toHaveTextContent('Een lezer betaalt een boete als');
    await userEvent.click(within(canvasElement).getByRole('switch', { name: 'Toon soorten' }));
    await waitFor(() =>
      expect(text).toHaveTextContent(
        'Een lezer Persoon betaalt een boete Bedrag als de inleverdatum Gegeven voorbij is.',
      ),
    );
  },
}`,...G.parameters?.docs?.source}}}})))()}export{I as a,R as c,H as i,init_term_stories as l,L as n,W as o,U as r,z as s,B as t,k as u};