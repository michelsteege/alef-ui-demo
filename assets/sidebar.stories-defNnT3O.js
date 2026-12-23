import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./paragraph-Bq8iBLg0.js";import{n as h,t as g}from"./sidebar-EVV4QgEC.js";import{n as _,t as v}from"./sidebar-Bt342v8M.js";var y=t({Collapsed:()=>A,Narrow:()=>k,OneColumn:()=>O,Standard:()=>D,Tokens:()=>j,__namedExportsOrder:()=>M,default:()=>E}),b,x,S,C,column,w,T,page,E,D,O,k,labelled,A,j,M;function init_sidebar_stories(){return(init_sidebar_stories=e((()=>{r(),a(),s(),l(),f(),p(),h(),v(),n(),{expect:b,userEvent:x,waitFor:S,within:C}=__STORYBOOK_MODULE_TEST__,column=e=>`<div class="alef-demo__item">${e}</div>`,w=`Een lezer leent een boek voor drie weken en brengt het daarna terug. `.repeat(40),T=`<div alef-sidebar-start>${column(`Links`)}</div>
  <div alef-sidebar-end>${column(`Rechts`)}</div>`,page=(e,t)=>o(`<div data-area tabindex="0" role="group" aria-label="Voorbeeldpagina, ${e}" style="block-size: 20rem; overflow: auto">
      <alef-sidebar sticky>${t}<p alef-paragraph>${w}</p></alef-sidebar>
    </div>`,{inlineSize:e,caption:e}),E={title:`Layout/Sidebar`,component:g,decorators:[i({imports:[m,g]})],parameters:{...c(`
      <alef-sidebar sticky>
        <nav alef-sidebar-start aria-label="Onderdelen">…</nav>
        <article>…</article>
        <alef-table-of-contents alef-sidebar-end label="Op deze pagina" [items]="parts" />
      </alef-sidebar>
    `)},argTypes:{sticky:{description:`Houdt de kolommen in beeld als de pagina scrolt.`,control:`boolean`},startLabel:{description:`De tekst van de knop voor de linkerkolom op een smal scherm.`,control:`text`},endLabel:{description:`De tekst van de knop voor de rechterkolom op een smal scherm.`,control:`text`}}},D={name:`Standaard`,parameters:{controls:{disable:!0}},render:()=>({template:page(`76rem`,T)}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-area]`),[n,r,i]=[`start`,`end`,`main`].map(t=>e.querySelector(`.alef-sidebar__${t}`)),box=e=>e.getBoundingClientRect();await S(()=>b(box(n).right).toBeLessThan(box(i).left)),await b(box(i).right).toBeLessThan(box(r).left),t.scrollTop=200,await S(()=>b(box(i).top).toBeLessThan(box(t).top)),await b(box(n).top).toBeGreaterThanOrEqual(box(t).top),await b(box(r).top).toBeGreaterThanOrEqual(box(t).top)}},O={name:`Eén kolom`,parameters:{controls:{disable:!0}},render:()=>({template:page(`56rem`,`<div alef-sidebar-start>${column(`Links`)}</div>`)+page(`56rem`,`<div alef-sidebar-end>${column(`Rechts`)}</div>`)}),play:async({canvasElement:e})=>{let[t,n]=Array.from(e.querySelectorAll(`.alef-sidebar`)),box=(e,t)=>e.querySelector(`.alef-sidebar__${t}`).getBoundingClientRect();await S(()=>b(box(t,`start`).right).toBeLessThan(box(t,`main`).left)),await b(box(n,`main`).right).toBeLessThan(box(n,`end`).left)}},k={name:`Smal`,parameters:{controls:{disable:!0}},render:()=>({template:page(`320px`,T)}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-area]`),n=e.querySelector(`.alef-sidebar__end`).getBoundingClientRect().bottom,r=e.querySelector(`.alef-sidebar__main`).getBoundingClientRect();await b(r.top).toBeGreaterThan(n),await b(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},labelled=e=>o(`<alef-sidebar startLabel="Onderdelen" endLabel="Op deze pagina">${T}<p alef-paragraph>${w.slice(0,280)}</p></alef-sidebar>`,{inlineSize:e,caption:e}),A={name:`Ingeklapt`,parameters:{controls:{disable:!0},...c(`
      <alef-sidebar sticky startLabel="Onderdelen" endLabel="Op deze pagina">
        <nav alef-sidebar-start aria-label="Onderdelen">…</nav>
        <alef-table-of-contents alef-sidebar-end label="Op deze pagina" [items]="parts" />
        <article>…</article>
      </alef-sidebar>
    `)},render:()=>({template:[`320px`,`56rem`,`76rem`].map(labelled).join(``)}),play:async({canvasElement:e})=>{let[t,n,r]=Array.from(e.querySelectorAll(`.alef-sidebar`)),names=e=>C(e).queryAllByRole(`button`).map(e=>e.textContent.trim());await S(()=>b(names(r)).toEqual([])),await b(names(n)).toEqual([`Op deze pagina`]),await b(names(t)).toEqual([`Onderdelen`,`Op deze pagina`]),await b(C(r).getByText(`Links`)).toBeVisible(),await b(C(n).getByText(`Links`)).toBeVisible(),await b(C(n).getByText(`Rechts`)).not.toBeVisible(),await b(C(t).getByText(`Links`)).not.toBeVisible();let i=C(t).getByRole(`button`,{name:`Onderdelen`});await x.click(i),await b(i).toHaveAttribute(`aria-expanded`,`true`),await b(C(t).getByText(`Links`)).toBeVisible(),await x.click(i),await b(C(t).getByText(`Links`)).not.toBeVisible()}},j={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>u(d(_,{caption:`Tokens die de CSS van Sidebar gebruikt`}))},M=[`Standard`,`OneColumn`,`Narrow`,`Collapsed`,`Tokens`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: { controls: { disable: true } },
  render: () => ({ template: page('76rem', both) }),
  play: async ({ canvasElement }) => {
    const area = canvasElement.querySelector<HTMLElement>('[data-area]')!;
    const [start, end, main] = ['start', 'end', 'main'].map((part) =>
      canvasElement.querySelector(\`.alef-sidebar__\${part}\`)!,
    );
    const box = (element: Element): DOMRect => element.getBoundingClientRect();

    await waitFor(() => expect(box(start).right).toBeLessThan(box(main).left));
    await expect(box(main).right).toBeLessThan(box(end).left);

    // De inhoud scrolt, de kolommen blijven staan.
    area.scrollTop = 200;
    await waitFor(() => expect(box(main).top).toBeLessThan(box(area).top));
    await expect(box(start).top).toBeGreaterThanOrEqual(box(area).top);
    await expect(box(end).top).toBeGreaterThanOrEqual(box(area).top);
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Eén kolom',
  parameters: { controls: { disable: true } },
  render: () => ({
    template:
      page('56rem', \`<div alef-sidebar-start>\${column('Links')}</div>\`) +
      page('56rem', \`<div alef-sidebar-end>\${column('Rechts')}</div>\`),
  }),
  play: async ({ canvasElement }) => {
    const [left, right] = Array.from(canvasElement.querySelectorAll('.alef-sidebar'));
    const box = (host: Element, part: string): DOMRect =>
      host.querySelector(\`.alef-sidebar__\${part}\`)!.getBoundingClientRect();

    await waitFor(() => expect(box(left, 'start').right).toBeLessThan(box(left, 'main').left));
    await expect(box(right, 'main').right).toBeLessThan(box(right, 'end').left);
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true } },
  render: () => ({ template: page('320px', both) }),
  play: async ({ canvasElement }) => {
    const area = canvasElement.querySelector<HTMLElement>('[data-area]')!;
    const bottom = canvasElement
      .querySelector('.alef-sidebar__end')!
      .getBoundingClientRect().bottom;
    const main = canvasElement.querySelector('.alef-sidebar__main')!.getBoundingClientRect();

    await expect(main.top).toBeGreaterThan(bottom);
    await expect(area.scrollWidth).toBeLessThanOrEqual(area.clientWidth);
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Ingeklapt',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-sidebar sticky startLabel="Onderdelen" endLabel="Op deze pagina">
        <nav alef-sidebar-start aria-label="Onderdelen">…</nav>
        <alef-table-of-contents alef-sidebar-end label="Op deze pagina" [items]="parts" />
        <article>…</article>
      </alef-sidebar>
    \`),
  },
  render: () => ({ template: ['320px', '56rem', '76rem'].map(labelled).join('') }),
  play: async ({ canvasElement }) => {
    const [narrow, middle, wide] = Array.from(
      canvasElement.querySelectorAll<HTMLElement>('.alef-sidebar'),
    );
    const names = (host: HTMLElement): string[] =>
      within(host)
        .queryAllByRole('button')
        .map((button) => button.textContent!.trim());

    await waitFor(() => expect(names(wide)).toEqual([]));
    await expect(names(middle)).toEqual(['Op deze pagina']);
    await expect(names(narrow)).toEqual(['Onderdelen', 'Op deze pagina']);
    await expect(within(wide).getByText('Links')).toBeVisible();
    await expect(within(middle).getByText('Links')).toBeVisible();
    await expect(within(middle).getByText('Rechts')).not.toBeVisible();
    await expect(within(narrow).getByText('Links')).not.toBeVisible();

    const button = within(narrow).getByRole('button', { name: 'Onderdelen' });

    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(within(narrow).getByText('Links')).toBeVisible();
    await userEvent.click(button);
    await expect(within(narrow).getByText('Links')).not.toBeVisible();
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(componentTokenTable(css, { caption: 'Tokens die de CSS van Sidebar gebruikt' })),
}`,...j.parameters?.docs?.source}}}})))()}export{j as a,D as i,k as n,init_sidebar_stories as o,O as r,y as s,A as t};