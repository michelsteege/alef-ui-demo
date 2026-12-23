import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./link-CjSPAf7y.js";import{n as h,t as g}from"./paragraph-Bq8iBLg0.js";import{n as _,t as v}from"./stack-DZzzM-NK.js";import{n as y,t as b}from"./form-label-BshPkDXZ.js";import{n as x,t as S}from"./textbox-B7CdPVMS.js";import{n as C,t as w}from"./unordered-list-DuTQc6Y-.js";import{n as T,t as E}from"./highlight-DGx93YXE.js";import{i as D,n as O}from"./matches-B_Y6kZwN.js";import{n as k,t as A}from"./term-D7fEfIno.js";import{n as j,t as M}from"./highlight-Du1prSmS.js";var N=t({InOthers:()=>V,Narrow:()=>W,PartOfWord:()=>B,Practice:()=>U,PracticeTest:()=>K,Standard:()=>z,Tokens:()=>G,__namedExportsOrder:()=>q,default:()=>R}),P,F,I,L,marks,R,z,B,V,H,practice,U,W,G,K,q;function init_highlight_stories(){return(init_highlight_stories=e((()=>{r(),a(),s(),l(),f(),y(),p(),h(),_(),k(),x(),C(),T(),j(),O(),n(),{expect:P,userEvent:F,waitFor:I,within:L}=__STORYBOOK_MODULE_TEST__,marks=e=>Array.from(e.querySelectorAll(`mark`),e=>e.textContent),R={title:`Atoms/Highlight`,component:E,decorators:[i({imports:[b,E,m,g,v,A,S,w]})],parameters:{...c(`<alef-highlight [text]="rule.text" [query]="query()" />`)},argTypes:{text:{description:`De hele tekst.`},query:{description:`De zoekterm. Leeg betekent geen markering.`}},args:{text:`De boete is hoger dan de vorige boete.`,query:`boete`},render:e=>({props:e,template:`<p alef-paragraph><alef-highlight [text]="text" [query]="query" /></p>`})},z={name:`Standaard`,play:async({canvasElement:e})=>{await P(marks(e)).toEqual([`boete`,`boete`]),await P(e.querySelector(`alef-highlight`).textContent).toBe(`De boete is hoger dan de vorige boete.`)}},B={name:`Deel van een woord`,args:{text:`Uitleenperiode in het café`,query:`LEEN`},play:async({canvasElement:e})=>{await P(marks(e)).toEqual([`leen`]),await P(e.querySelector(`alef-highlight`).textContent).toBe(`Uitleenperiode in het café`)}},V={name:`In een link of term`,parameters:{controls:{disable:!0},...c(`<a alef-link href="/lezer"><span alef-term kind="Persoon" color="1"><alef-highlight text="lezer" [query]="query()" /></span></a>`)},render:()=>({template:`<p alef-paragraph>De <a alef-link href="#lezer"><span alef-term kind="Persoon" color="1"><alef-highlight text="jeugdlezer" query="lezer" /></span></a> betaalt geen boete.</p>`}),play:async({canvasElement:e})=>{await P(L(e).getByRole(`link`,{name:`jeugdlezer`})).toBeVisible()}},H=[`Een lezer betaalt een boete als de inleverdatum voorbij is.`,`De boete is hooguit tien euro.`,`Een lezer mag een boek twee keer verlengen.`],practice=()=>({render:()=>({props:{view:{query:`boete`},found:e=>H.filter(t=>!e.trim()||D(t,e).some(({match:e})=>e))},template:`<alef-stack>
      <alef-stack gap="xs">
        <label alef-form-label for="zoek-regels">Zoek in de regels</label>
        <input alef-textbox type="search" id="zoek-regels" [value]="view.query" (input)="view.query = $any($event.target).value" />
      </alef-stack>
      <p alef-paragraph role="status">{{ found(view.query).length }} regels gevonden</p>
      <ul alef-unordered-list>
        @for (rule of found(view.query); track rule) {
          <li><alef-highlight [text]="rule" [query]="view.query" /></li>
        }
      </ul>
    </alef-stack>`})}),U={...practice(),name:`In de praktijk`,parameters:{controls:{disable:!0},...c(`
      <input alef-textbox type="search" id="zoek" [value]="query()" (input)="query.set($any($event.target).value)" />
      <p alef-paragraph role="status">{{ found().length }} regels gevonden</p>
      @for (rule of found(); track rule.id) {
        <li><alef-highlight [text]="rule.text" [query]="query()" /></li>
      }
    `)}},W={name:`Smal`,parameters:{controls:{disable:!0}},render:()=>({template:o(`<p alef-paragraph><alef-highlight text="De uitleenovereenkomstverlengingsaanvraagdatumcontrole gaat vooraf." query="overeenkomstverlengingsaanvraagdatum" /></p>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await P(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},G={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>u(d(M,{caption:`Tokens die de CSS van Highlight gebruikt`}))},K={...practice(),name:`Test: zoeken`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=L(e),n=t.getByRole(`searchbox`,{name:`Zoek in de regels`});await P(marks(e)).toEqual([`boete`,`boete`]),await F.clear(n),await I(()=>P(marks(e)).toEqual([])),await F.type(n,`LEZER`),await I(()=>P(marks(e)).toEqual([`lezer`,`lezer`])),await P(t.getByRole(`status`)).toHaveTextContent(`2 regels gevonden`)}},q=[`Standard`,`PartOfWord`,`InOthers`,`Practice`,`Narrow`,`Tokens`,`PracticeTest`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    await expect(marks(canvasElement)).toEqual(['boete', 'boete']);
    // De tekst zelf verandert niet, ook geen spaties.
    await expect(canvasElement.querySelector('alef-highlight')!.textContent).toBe(
      'De boete is hoger dan de vorige boete.',
    );
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Deel van een woord',
  args: { text: 'Uitleenperiode in het café', query: 'LEEN' },
  play: async ({ canvasElement }) => {
    await expect(marks(canvasElement)).toEqual(['leen']);
    await expect(canvasElement.querySelector('alef-highlight')!.textContent).toBe(
      'Uitleenperiode in het café',
    );
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'In een link of term',
  parameters: {
    controls: { disable: true },
    ...usage(
      \`<a alef-link href="/lezer"><span alef-term kind="Persoon" color="1"><alef-highlight text="lezer" [query]="query()" /></span></a>\`,
    ),
  },
  render: () => ({
    template: \`<p alef-paragraph>De <a alef-link href="#lezer"><span alef-term kind="Persoon" color="1"><alef-highlight text="jeugdlezer" query="lezer" /></span></a> betaalt geen boete.</p>\`,
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'jeugdlezer' })).toBeVisible();
  },
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...practice(),
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <input alef-textbox type="search" id="zoek" [value]="query()" (input)="query.set($any($event.target).value)" />
      <p alef-paragraph role="status">{{ found().length }} regels gevonden</p>
      @for (rule of found(); track rule.id) {
        <li><alef-highlight [text]="rule.text" [query]="query()" /></li>
      }
    \`),
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true } },
  render: () => ({
    template: demoFrame(
      \`<p alef-paragraph><alef-highlight text="De uitleenovereenkomstverlengingsaanvraagdatumcontrole gaat vooraf." query="overeenkomstverlengingsaanvraagdatum" /></p>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(highlightCss, { caption: 'Tokens die de CSS van Highlight gebruikt' }),
    ),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...practice(),
  name: 'Test: zoeken',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('searchbox', { name: 'Zoek in de regels' });

    await expect(marks(canvasElement)).toEqual(['boete', 'boete']);
    await userEvent.clear(field);
    await waitFor(() => expect(marks(canvasElement)).toEqual([]));
    await userEvent.type(field, 'LEZER');
    await waitFor(() => expect(marks(canvasElement)).toEqual(['lezer', 'lezer']));
    await expect(canvas.getByRole('status')).toHaveTextContent('2 regels gevonden');
  },
}`,...K.parameters?.docs?.source}}}})))()}export{z as a,init_highlight_stories as c,U as i,W as n,G as o,B as r,N as s,V as t};