import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./heading-COH_HhEI.js";import{n as h,t as g}from"./paragraph-Bq8iBLg0.js";import{n as _,t as v}from"./stack-DZzzM-NK.js";import{n as y,t as b}from"./table-of-contents-CHQxwSnL.js";import{n as x,t as S}from"./table-of-contents-C5LPbkAX.js";var C=t({ClosedTest:()=>P,Narrow:()=>j,SpyTest:()=>N,Standard:()=>A,Tokens:()=>M,__namedExportsOrder:()=>F,default:()=>k}),w,T,E,D,itemsFor,O,part,page,k,A,j,M,N,P,F;function init_table_of_contents_stories(){return(init_table_of_contents_stories=e((()=>{r(),a(),s(),l(),f(),p(),h(),_(),y(),S(),n(),{expect:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,itemsFor=e=>[{id:`${e}-lenen`,label:`Lenen`},{id:`${e}-terug`,label:`Terugbrengen`,children:[{id:`${e}-verlengen`,label:`Verlengen`},{id:`${e}-boete`,label:`Boete`}]},{id:`${e}-contact`,label:`Contact`}],O=`Een lezer leent een boek voor drie weken en brengt het daarna terug. `.repeat(8),part=({id:e,label:t,children:n},r=2)=>`<h${r} alef-heading appearance="level-${r+2}" id="${e}">${t}</h${r}>
  <p alef-paragraph>${t.startsWith(`Contact`)?`Bel de balie.`:O}</p>${(n??[]).map(e=>part(e,r+1)).join(``)}`,page=e=>`
  <div data-area tabindex="0" role="group" aria-label="Voorbeeldpagina" style="block-size: 24rem; overflow: auto">
    <div style="display: grid; grid-template-columns: 14rem minmax(0, 1fr); gap: 2rem">
      <alef-table-of-contents label="Op deze pagina" [items]="items" sticky />
      <alef-stack>${itemsFor(e).map(e=>part(e)).join(``)}</alef-stack>
    </div>
  </div>`,k={title:`Molecules/Table of contents`,component:b,decorators:[i({imports:[m,g,v,b]})],parameters:{...c(`
      // In de component-class:
      protected readonly parts: AlefContentsItem[] = [
        { id: 'lenen', label: 'Lenen' },
        { id: 'terug', label: 'Terugbrengen', children: [{ id: 'boete', label: 'Boete' }] },
      ];

      // In de template:
      <alef-table-of-contents label="Op deze pagina" [items]="parts" sticky />
      <h2 alef-heading id="lenen">Lenen</h2>
    `)},argTypes:{label:{description:`De zichtbare titel, en de naam van de navigatie.`},items:{description:"De onderdelen, met het `id` van elke kop."},sticky:{description:`Houdt de lijst in beeld.`,control:`boolean`}}},A={name:`Standaard`,parameters:{controls:{disable:!0}},render:()=>({props:{items:itemsFor(`toc`)},template:page(`toc`)})},j={name:`Smal`,parameters:{controls:{disable:!0}},render:()=>({props:{items:[...itemsFor(`smal`),{id:`smal-lang`,label:`Uitleenovereenkomstverlengingsaanvraagformulier`}]},template:o(`<alef-table-of-contents label="Op deze pagina" [items]="items" />`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},M={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>u(d(x,{caption:`Tokens die de CSS van de inhoudsopgave gebruikt`}))},N={name:`Test: meelopen en scrollen`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>({props:{items:itemsFor(`test`)},template:page(`test`)}),play:async({canvasElement:e})=>{let t=D(e),n=e.querySelector(`[data-area]`),r=e.querySelector(`alef-table-of-contents`),current=()=>Array.from(r.querySelectorAll(`[aria-current]`),e=>e.textContent?.trim()),top=e=>e.getBoundingClientRect().top-n.getBoundingClientRect().top;t.getByRole(`navigation`,{name:`Op deze pagina`}),await E(()=>w(current()).toEqual([`Lenen`])),n.scrollTop+=top(e.querySelector(`#test-verlengen`)),await E(()=>w(current()).toEqual([`Verlengen`])),await w(Math.abs(top(r))).toBeLessThan(2);let i=e.querySelector(`#test-terug`);t.getByRole(`link`,{name:`Terugbrengen`}).click(),matchMedia(`(prefers-reduced-motion: reduce)`).matches||await w(Math.abs(top(i))).toBeGreaterThan(20),await w(location.hash).toBe(`#test-terug`),await E(()=>w(Math.abs(top(i))).toBeLessThan(2),{timeout:3e3}),await w(current()).toEqual([`Terugbrengen`]),await T.click(t.getByRole(`link`,{name:`Contact`})),await E(()=>w(current()).toEqual([`Contact`])),await E(()=>w(n.scrollTop+n.clientHeight).toBeGreaterThanOrEqual(n.scrollHeight-2),{timeout:3e3}),await T.keyboard(`{Shift}`),n.scrollTop=0,await E(()=>w(current()).toEqual([`Lenen`])),n.scrollTop=n.scrollHeight,await E(()=>w(current()).toEqual([`Contact`]))}},P={name:`Test: in een dichte sectie`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>({props:{items:[{id:`dicht-kop`,label:`Techniek`},{id:`er-niet`,label:`Weg`}]},template:`<alef-table-of-contents label="Op deze pagina" [items]="items" />
      <details><summary>Meer</summary><h2 alef-heading id="dicht-kop">Techniek</h2></details>`}),play:async({canvasElement:e})=>{let t=D(e);await w(e.querySelector(`[aria-current]`)).toBeNull(),await T.click(t.getByRole(`link`,{name:`Techniek`})),await E(()=>w(t.getByRole(`heading`,{name:`Techniek`})).toBeVisible())}},F=[`Standard`,`Narrow`,`Tokens`,`SpyTest`,`ClosedTest`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: { controls: { disable: true } },
  render: () => ({ props: { items: itemsFor('toc') }, template: page('toc') }),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true } },
  render: () => ({
    props: {
      items: [
        ...itemsFor('smal'),
        { id: 'smal-lang', label: 'Uitleenovereenkomstverlengingsaanvraagformulier' },
      ],
    },
    template: demoFrame(\`<alef-table-of-contents label="Op deze pagina" [items]="items" />\`, {
      inlineSize: '320px',
      caption: '320 px',
    }),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(contentsCss, {
        caption: 'Tokens die de CSS van de inhoudsopgave gebruikt',
      }),
    ),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Test: meelopen en scrollen',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => ({ props: { items: itemsFor('test') }, template: page('test') }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const area = canvasElement.querySelector<HTMLElement>('[data-area]')!;
    const contents = canvasElement.querySelector('alef-table-of-contents')!;
    const current = (): (string | undefined)[] =>
      Array.from(contents.querySelectorAll('[aria-current]'), (link) => link.textContent?.trim());
    const top = (element: Element): number =>
      element.getBoundingClientRect().top - area.getBoundingClientRect().top;

    canvas.getByRole('navigation', { name: 'Op deze pagina' });
    await waitFor(() => expect(current()).toEqual(['Lenen']));

    // Schuiven: de markering loopt mee en de lijst blijft staan.
    area.scrollTop += top(canvasElement.querySelector('#test-verlengen')!);
    await waitFor(() => expect(current()).toEqual(['Verlengen']));
    await expect(Math.abs(top(contents))).toBeLessThan(2);

    // Een link scrolt naar het onderdeel, en springt alleen als de bezoeker minder beweging wil.
    const terug = canvasElement.querySelector('#test-terug')!;

    canvas.getByRole('link', { name: 'Terugbrengen' }).click();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      await expect(Math.abs(top(terug))).toBeGreaterThan(20);
    }
    await expect(location.hash).toBe('#test-terug');
    await waitFor(() => expect(Math.abs(top(terug))).toBeLessThan(2), { timeout: 3000 });
    await expect(current()).toEqual(['Terugbrengen']);

    // Het laatste onderdeel is te kort voor de bovenkant, maar is wel gemarkeerd.
    await userEvent.click(canvas.getByRole('link', { name: 'Contact' }));
    await waitFor(() => expect(current()).toEqual(['Contact']));
    await waitFor(
      () =>
        expect(area.scrollTop + area.clientHeight).toBeGreaterThanOrEqual(area.scrollHeight - 2),
      { timeout: 3000 },
    );
    await userEvent.keyboard('{Shift}');
    area.scrollTop = 0;
    await waitFor(() => expect(current()).toEqual(['Lenen']));
    area.scrollTop = area.scrollHeight;
    await waitFor(() => expect(current()).toEqual(['Contact']));
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Test: in een dichte sectie',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => ({
    props: {
      items: [
        { id: 'dicht-kop', label: 'Techniek' },
        { id: 'er-niet', label: 'Weg' },
      ],
    },
    template: \`<alef-table-of-contents label="Op deze pagina" [items]="items" />
      <details><summary>Meer</summary><h2 alef-heading id="dicht-kop">Techniek</h2></details>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvasElement.querySelector('[aria-current]')).toBeNull();
    await userEvent.click(canvas.getByRole('link', { name: 'Techniek' }));
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Techniek' })).toBeVisible());
  },
}`,...P.parameters?.docs?.source}}}})))()}export{C as a,init_table_of_contents_stories as i,A as n,M as r,j as t};