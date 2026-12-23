import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,i as c,p as l}from"./demo-ZXca7VzM.js";import{_ as u,g as d,i as f,r as p,s as m}from"./token-table-Da4cu57c.js";import{n as h,t as g}from"./paragraph-Bq8iBLg0.js";import{n as _,t as v}from"./stack-DZzzM-NK.js";import{n as y,t as b}from"./components-D4I6Wdly.js";import{n as x,o as S,r as C,t as w}from"./table-CXHKwuXC.js";import{n as T,t as E}from"./pagination-BgcHkOFl.js";import{n as D,t as O}from"./pagination-CT78Lkyl.js";var k=t({Align:()=>B,Events:()=>G,FewPages:()=>V,KeyboardFocus:()=>U,ManyPages:()=>H,Narrow:()=>Y,Practice:()=>J,Standard:()=>R,Tokens:()=>X,WithLinks:()=>z,__namedExportsOrder:()=>Z,default:()=>L}),A,j,M,N,P,rootOf,tokenValue,F,pagination,rowOf,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function init_pagination_stories(){return(init_pagination_stories=e((()=>{r(),a(),s(),u(),m(),h(),_(),S(),T(),O(),y(),n(),{expect:A,userEvent:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,P=b.components.find(({name:e})=>e===`pagination`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),F=`pageLabel="Pagina" previousLabel="Vorige" nextLabel="Volgende"`,pagination=(e,t,n)=>`<alef-pagination label="${e}" [page]="${t}" [pageCount]="${n}" ${F} />`,rowOf=e=>Array.from(e.querySelectorAll(`li`)).map(e=>e.textContent.trim()).join(` `),I=`
  <alef-pagination
    label="Pagina's met aanslagen"
    [(page)]="page"
    [pageCount]="20"
    pageLabel="Pagina"
    previousLabel="Vorige"
    nextLabel="Volgende"
  />
`,L={title:`Molecules/Pagination`,component:E,decorators:[i({imports:[E,g,v,w,x,C]})],parameters:{...l(I)},argTypes:{page:{control:{type:`number`,min:1}},pageCount:{control:{type:`number`,min:0}},label:{control:`text`},pageLabel:{control:`text`},previousLabel:{control:`text`},nextLabel:{control:`text`},align:{control:`inline-radio`,options:[`start`,`center`,`end`]},href:{control:!1}},args:{align:`start`,label:`Pagina's met aanslagen`,page:1,pageCount:20,pageLabel:`Pagina`,previousLabel:`Vorige`,nextLabel:`Volgende`},render:e=>({props:{...e},template:`
      <alef-pagination [align]="align" [label]="label" [(page)]="page" [pageCount]="pageCount"
        [pageLabel]="pageLabel" [previousLabel]="previousLabel" [nextLabel]="nextLabel" />
    `})},R={name:`Standaard`,play:async({canvasElement:e})=>{let t=N(e),n=t.getByRole(`navigation`,{name:`Pagina's met aanslagen`}),r=t.getByRole(`button`,{name:`Pagina 1`});await A(rowOf(n)).toBe(`Vorige 1 2 3 4 5 … 20 Volgende`),await A(r).toHaveAttribute(`aria-current`,`page`),await A(t.getByRole(`button`,{name:`Vorige`})).toBeDisabled(),await A(n.querySelector(`.alef-pagination__gap`)).toHaveAttribute(`aria-hidden`,`true`);let i=t.getByRole(`button`,{name:`Pagina 2`});await A(Number(getComputedStyle(r).fontWeight)).toBeGreaterThan(Number(getComputedStyle(i).fontWeight)),await A(getComputedStyle(r).borderBottomColor).not.toBe(getComputedStyle(i).borderBottomColor);for(let e of t.getAllByRole(`button`)){let t=e.getBoundingClientRect();await A(t.width).toBeGreaterThanOrEqual(24),await A(t.height).toBeGreaterThanOrEqual(24)}}},z={name:`Met links`,parameters:{controls:{disable:!0},...l(`
      <alef-pagination
        label="Pagina's met berichten"
        [page]="page"
        [pageCount]="12"
        pageLabel="Pagina"
        previousLabel="Vorige"
        nextLabel="Volgende"
        [href]="urlOf"
        (pageSelect)="open($event)"
      />

      // urlOf = (page: number): string => '/berichten?pagina=' + page;
      //
      // open({ page, event }: AlefPageSelect): void {
      //   event.preventDefault();
      //   this.router.navigate(['/berichten'], { queryParams: { pagina: page } });
      // }
    `)},render:()=>({props:{page:3,urlOf:e=>`#berichten-${e}`},template:`
      <alef-pagination label="Pagina's met berichten" [page]="page" [pageCount]="12" ${F}
        [href]="urlOf" (pageSelect)="$event.event.preventDefault(); page = $event.page" />
    `}),play:async({canvasElement:e})=>{let t=N(e);await A(t.queryByRole(`button`)).toBeNull(),await A(t.getByRole(`link`,{name:`Pagina 4`})).toHaveAttribute(`href`,`#berichten-4`),await A(t.getByRole(`link`,{name:`Vorige`})).toHaveAttribute(`href`,`#berichten-2`)}},B={name:`Plaats in de breedte`,parameters:{controls:{disable:!0},...l(`<alef-pagination align="center" label="Pagina's met aanslagen" … />`)},render:()=>({template:[`start`,`center`,`end`].map(e=>`<alef-pagination align="${e}" label="Voorbeeld ${e}" [page]="3" [pageCount]="5" ${F} />`).join(``)}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`ul`)).map(e=>{let t=e.getBoundingClientRect();return{before:e.firstElementChild.getBoundingClientRect().left-t.left,after:t.right-e.lastElementChild.getBoundingClientRect().right}});for(let t of e.querySelectorAll(`[align]`))await A(getComputedStyle(t).textAlign).toBe(`start`);let[n,r,i]=t;await A(n.before).toBeCloseTo(0,0),await A(Math.abs(r.before-r.after)).toBeLessThan(1),await A(i.after).toBeCloseTo(0,0)}},V={name:`Weinig pagina's`,parameters:{controls:{disable:!0},...l(`
      <alef-pagination label="Pagina's met brieven" [(page)]="page" [pageCount]="3"
        pageLabel="Pagina" previousLabel="Vorige" nextLabel="Volgende" />
    `)},render:()=>({template:c(pagination(`Twee pagina's`,1,2),pagination(`Vijf pagina's`,3,5),pagination(`Zeven pagina's`,7,7),pagination(`Eén pagina`,1,1))}),play:async({canvasElement:e})=>{let[t,n,r,i]=Array.from(e.querySelectorAll(`alef-pagination`));await A(rowOf(t)).toBe(`Vorige 1 2 Volgende`),await A(rowOf(n)).toBe(`Vorige 1 2 3 4 5 Volgende`),await A(rowOf(r)).toBe(`Vorige 1 2 3 4 5 6 7 Volgende`),await A(getComputedStyle(i).display).toBe(`none`),await A(i.querySelector(`nav`)).toBeNull()}},H={name:`Veel pagina's`,parameters:{controls:{disable:!0},...l(`
      <alef-pagination label="Pagina's met gegevens" [(page)]="page" [pageCount]="1000"
        pageLabel="Pagina" previousLabel="Vorige" nextLabel="Volgende" />
    `)},render:()=>({template:c(pagination(`Gegevens, begin`,1,1e3),pagination(`Gegevens, midden`,500,1e3),pagination(`Gegevens, eind`,1e3,1e3))}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`alef-pagination`));await A(t.map(rowOf)).toEqual([`Vorige 1 2 3 4 5 … 1000 Volgende`,`Vorige 1 … 499 500 501 … 1000 Volgende`,`Vorige 1 … 996 997 998 999 1000 Volgende`]);let n=t.flatMap(e=>Array.from(e.querySelectorAll(`.alef-pagination__link--page, .alef-pagination__gap`)).map(e=>Math.round(e.getBoundingClientRect().width)));await A(new Set(n).size).toBe(1);let r=t.map(e=>Math.round(e.querySelector(`li:last-child`).getBoundingClientRect().right));await A(new Set(r).size).toBe(1)}},U={name:`Toetsenbord en focus`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},args:{label:`Pagina's om te testen`,pageCount:20},play:async({canvasElement:e})=>{let t=N(e),n=t.getByRole(`navigation`),button=e=>t.getByRole(`button`,{name:e}),press=async e=>{button(e).focus(),await j.keyboard(`{Enter}`)};await j.tab(),await A(button(`Pagina 1`)).toHaveFocus(),await A(getComputedStyle(button(`Pagina 1`)).outlineStyle).not.toBe(`none`);for(let e of[5,6,7,6,1,20,17,16,1,4,5])await press(`Pagina ${e}`),await M(()=>A(button(`Pagina ${e}`)).toHaveAttribute(`aria-current`,`page`)),await A(button(`Pagina ${e}`)).toHaveFocus();await press(`Volgende`),await M(()=>A(button(`Pagina 6`)).toHaveAttribute(`aria-current`,`page`)),await A(button(`Volgende`)).toHaveFocus(),await press(`Pagina 20`),await press(`Vorige`),await press(`Volgende`),await M(()=>A(button(`Pagina 20`)).toHaveFocus()),await A(button(`Volgende`)).toBeDisabled(),await press(`Pagina 1`),await press(`Volgende`),await press(`Vorige`),await M(()=>A(button(`Pagina 1`)).toHaveFocus());let r=rowOf(n);await j.keyboard(`{Enter}`),await A(rowOf(n)).toBe(r),await A(button(`Pagina 1`)).toHaveFocus(),button(`Pagina 20`).focus(),await j.tab(),await A(button(`Volgende`)).toHaveFocus()}},W=[],G={name:`Meldingen`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>({props:{buttons:2,links:2,urlOf:e=>`#meldingen-${e}`,record:({page:e},t)=>W.push({page:e,before:t})},template:`<alef-pagination label="Met knoppen" [(page)]="buttons" [pageCount]="5" ${F}
        (pageSelect)="record($event, buttons)" /><alef-pagination label="Met links" [(page)]="links" [pageCount]="5" ${F}
        [href]="urlOf" (pageSelect)="record($event, links)" />`+pagination(`Buiten bereik`,99,3)}),play:async({canvasElement:e})=>{let[t,n,r]=Array.from(e.querySelectorAll(`alef-pagination`)),current=e=>e.querySelector(`[aria-current="page"]`).textContent.trim(),i=!1,stop=e=>{i=e.defaultPrevented,e.preventDefault()},click=(e,t={})=>{N(n).getByRole(`link`,{name:e}).dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,...t}))};W.length=0,await A(current(r)).toBe(`3`),await j.click(N(t).getByRole(`button`,{name:`Pagina 4`})),await j.click(N(t).getByRole(`button`,{name:`Pagina 4`})),await M(()=>A(current(t)).toBe(`4`)),await A(W).toEqual([{page:4,before:2}]),e.addEventListener(`click`,stop),W.length=0,click(`Pagina 3`),await A(i).toBe(!1),await A(W).toEqual([{page:3,before:2}]),await A(current(n)).toBe(`2`);for(let e of[`ctrlKey`,`metaKey`,`shiftKey`,`altKey`])click(`Pagina 3`,{[e]:!0});await A(W).toHaveLength(1),click(`Pagina 2`),await A(i).toBe(!0),await A(W).toHaveLength(1),e.removeEventListener(`click`,stop)}},K=3,q=Array.from({length:24},(e,t)=>({year:2025-Math.floor(t/3),kind:[`Inkomstenbelasting`,`Zorgverzekeringswet`,`Motorrijtuigenbelasting`][t%3],amount:`€ ${(96+t*137%900).toLocaleString(`nl-NL`)},00`})),J={name:`In de praktijk`,parameters:{controls:{disable:!0},...l(`
      <alef-stack gap="md">
        <alef-table-container label="Uw aanslagen">
          <table alef-table>…de rijen van deze pagina…</table>
        </alef-table-container>
        <p alef-paragraph role="status">Aanslagen {{ first }} tot en met {{ last }} van 24</p>
        <alef-pagination
          label="Pagina's met uw aanslagen"
          [(page)]="page"
          [pageCount]="8"
          pageLabel="Pagina"
          previousLabel="Vorige"
          nextLabel="Volgende"
        />
      </alef-stack>
    `)},render:()=>({props:{page:1,rows:e=>q.slice((e-1)*K,e*K)},template:`
      <alef-stack gap="md">
        <alef-table-container label="Uw aanslagen">
          <table alef-table>
            <caption>Uw aanslagen</caption>
            <thead>
              <tr>
                <th scope="col">Jaar</th>
                <th scope="col">Soort belasting</th>
                <th scope="col" alef-table-cell align="end">Bedrag</th>
              </tr>
            </thead>
            <tbody>
              @for (row of rows(page); track row.year + row.kind) {
                <tr>
                  <th scope="row">{{ row.year }}</th>
                  <td>{{ row.kind }}</td>
                  <td alef-table-cell align="end">{{ row.amount }}</td>
                </tr>
              }
            </tbody>
          </table>
        </alef-table-container>
        <p alef-paragraph role="status">Aanslagen {{ (page - 1) * ${K} + 1 }} tot en met {{ page * ${K} }} van ${q.length}</p>
        <alef-pagination label="Pagina's met uw aanslagen" [(page)]="page" [pageCount]="${q.length/K}" ${F} />
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=N(e),firstYear=()=>t.getAllByRole(`rowheader`)[0].textContent.trim();await A(firstYear()).toBe(`2025`),await j.click(t.getByRole(`button`,{name:`Volgende`})),await M(()=>A(firstYear()).toBe(`2024`)),await A(t.getByRole(`status`)).toHaveTextContent(`Aanslagen 4 tot en met 6 van 24`),await j.click(t.getByRole(`button`,{name:`Vorige`})),await M(()=>A(firstYear()).toBe(`2025`))}},Y={name:`Smal`,parameters:{controls:{disable:!0},...l(I)},render:()=>({template:[pagination(`Aanslagen op een smal scherm`,100,200),pagination(`Gegevens op een smal scherm`,500,1e3)].map(e=>o(e,{inlineSize:`320px`,caption:`320 px`})).join(``)}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`.alef-demo__frame`));for(let e of t){await A(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth);for(let t of e.querySelectorAll(`li`))await A(t.getBoundingClientRect().right).toBeLessThanOrEqual(e.getBoundingClientRect().right)}let n=Array.from(t[0].querySelectorAll(`li`)).map(e=>Math.round(e.getBoundingClientRect().top));await A(n.at(-1)).toBe(n[0]),await A(new Set(n.slice(1,-1)).size).toBe(1),await A(n[1]).toBeGreaterThan(n[0])}},X={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>d(p(D,{caption:`Tokens die de CSS van de paginering gebruikt`,tokenPrefix:P,referencedSummary:`Basis-tokens die de paginering gebruikt`})),play:async({canvasElement:e})=>{let t=f(D);await A(t.length).toBeGreaterThan(0);for(let n of t)await A(tokenValue(e,n.name),n.name).not.toBe(``)}},Z=[`Standard`,`WithLinks`,`Align`,`FewPages`,`ManyPages`,`KeyboardFocus`,`Events`,`Practice`,`Narrow`,`Tokens`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole('navigation', { name: "Pagina's met aanslagen" });
    const current = canvas.getByRole('button', { name: 'Pagina 1' });

    await expect(rowOf(nav)).toBe('Vorige 1 2 3 4 5 … 20 Volgende');
    await expect(current).toHaveAttribute('aria-current', 'page');
    // Op de eerste pagina staat Vorige er, maar uit.
    await expect(canvas.getByRole('button', { name: 'Vorige' })).toBeDisabled();
    // Het gat is niet klikbaar en wordt niet voorgelezen.
    await expect(nav.querySelector('.alef-pagination__gap')).toHaveAttribute('aria-hidden', 'true');

    // Vet en een lijn eronder: niet alleen kleur.
    const other = canvas.getByRole('button', { name: 'Pagina 2' });

    await expect(Number(getComputedStyle(current).fontWeight)).toBeGreaterThan(
      Number(getComputedStyle(other).fontWeight),
    );
    await expect(getComputedStyle(current).borderBottomColor).not.toBe(
      getComputedStyle(other).borderBottomColor,
    );

    for (const button of canvas.getAllByRole('button')) {
      const box = button.getBoundingClientRect();

      await expect(box.width).toBeGreaterThanOrEqual(24);
      await expect(box.height).toBeGreaterThanOrEqual(24);
    }
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Met links',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-pagination
        label="Pagina's met berichten"
        [page]="page"
        [pageCount]="12"
        pageLabel="Pagina"
        previousLabel="Vorige"
        nextLabel="Volgende"
        [href]="urlOf"
        (pageSelect)="open($event)"
      />

      // urlOf = (page: number): string => '/berichten?pagina=' + page;
      //
      // open({ page, event }: AlefPageSelect): void {
      //   event.preventDefault();
      //   this.router.navigate(['/berichten'], { queryParams: { pagina: page } });
      // }
    \`),
  },
  render: () => ({
    props: {
      page: 3,
      urlOf: (page: number): string => \`#berichten-\${page}\`,
    },
    template: \`
      <alef-pagination label="Pagina's met berichten" [page]="page" [pageCount]="12" \${texts}
        [href]="urlOf" (pageSelect)="$event.event.preventDefault(); page = $event.page" />
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole('button')).toBeNull();
    await expect(canvas.getByRole('link', { name: 'Pagina 4' })).toHaveAttribute(
      'href',
      '#berichten-4',
    );
    await expect(canvas.getByRole('link', { name: 'Vorige' })).toHaveAttribute(
      'href',
      '#berichten-2',
    );
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Plaats in de breedte',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-pagination align="center" label="Pagina's met aanslagen" … />\`),
  },
  render: () => ({
    template: (['start', 'center', 'end'] as const)
      .map(
        (align) =>
          \`<alef-pagination align="\${align}" label="Voorbeeld \${align}" [page]="3" [pageCount]="5" \${texts} />\`,
      )
      .join(''),
  }),
  play: async ({ canvasElement }) => {
    const spaces = Array.from(canvasElement.querySelectorAll('ul')).map((list) => {
      const box = list.getBoundingClientRect();

      return {
        before: list.firstElementChild!.getBoundingClientRect().left - box.left,
        after: box.right - list.lastElementChild!.getBoundingClientRect().right,
      };
    });
    // \`align\` is ook een oud HTML-attribuut: de browser mag de tekst niet mee uitlijnen.
    for (const element of canvasElement.querySelectorAll('[align]')) {
      await expect(getComputedStyle(element).textAlign).toBe('start');
    }

    const [start, center, end] = spaces;

    await expect(start.before).toBeCloseTo(0, 0);
    await expect(Math.abs(center.before - center.after)).toBeLessThan(1);
    await expect(end.after).toBeCloseTo(0, 0);
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "Weinig pagina's",
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-pagination label="Pagina's met brieven" [(page)]="page" [pageCount]="3"
        pageLabel="Pagina" previousLabel="Vorige" nextLabel="Volgende" />
    \`),
  },
  render: () => ({
    template: demoFields(
      pagination("Twee pagina's", 1, 2),
      pagination("Vijf pagina's", 3, 5),
      pagination("Zeven pagina's", 7, 7),
      pagination('Eén pagina', 1, 1),
    ),
  }),
  play: async ({ canvasElement }) => {
    const [two, five, seven, one] = Array.from(
      canvasElement.querySelectorAll<HTMLElement>('alef-pagination'),
    );

    await expect(rowOf(two)).toBe('Vorige 1 2 Volgende');
    await expect(rowOf(five)).toBe('Vorige 1 2 3 4 5 Volgende');
    await expect(rowOf(seven)).toBe('Vorige 1 2 3 4 5 6 7 Volgende');
    // Bij één pagina is er niets te zien.
    await expect(getComputedStyle(one).display).toBe('none');
    await expect(one.querySelector('nav')).toBeNull();
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "Veel pagina's",
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-pagination label="Pagina's met gegevens" [(page)]="page" [pageCount]="1000"
        pageLabel="Pagina" previousLabel="Vorige" nextLabel="Volgende" />
    \`),
  },
  render: () => ({
    template: demoFields(
      pagination('Gegevens, begin', 1, 1000),
      pagination('Gegevens, midden', 500, 1000),
      pagination('Gegevens, eind', 1000, 1000),
    ),
  }),
  play: async ({ canvasElement }) => {
    const rows = Array.from(canvasElement.querySelectorAll<HTMLElement>('alef-pagination'));

    await expect(rows.map(rowOf)).toEqual([
      'Vorige 1 2 3 4 5 … 1000 Volgende',
      'Vorige 1 … 499 500 501 … 1000 Volgende',
      'Vorige 1 … 996 997 998 999 1000 Volgende',
    ]);

    // Elk nummer en elk gat is even breed, en de rij ook.
    const widths = rows.flatMap((row) =>
      Array.from(row.querySelectorAll('.alef-pagination__link--page, .alef-pagination__gap')).map(
        (element) => Math.round(element.getBoundingClientRect().width),
      ),
    );

    await expect(new Set(widths).size).toBe(1);

    const ends = rows.map((row) =>
      Math.round(row.querySelector('li:last-child')!.getBoundingClientRect().right),
    );

    await expect(new Set(ends).size).toBe(1);
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Toetsenbord en focus',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  args: { label: "Pagina's om te testen", pageCount: 20 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole('navigation');
    const button = (name: string): HTMLElement => canvas.getByRole('button', { name });
    const press = async (name: string): Promise<void> => {
      button(name).focus();
      await userEvent.keyboard('{Enter}');
    };

    await userEvent.tab();
    await expect(button('Pagina 1')).toHaveFocus();
    await expect(getComputedStyle(button('Pagina 1')).outlineStyle).not.toBe('none');

    // De focus blijft op de gekozen pagina, ook als de nummers verschuiven.
    for (const page of [5, 6, 7, 6, 1, 20, 17, 16, 1, 4, 5]) {
      await press(\`Pagina \${page}\`);
      await waitFor(() => expect(button(\`Pagina \${page}\`)).toHaveAttribute('aria-current', 'page'));
      await expect(button(\`Pagina \${page}\`)).toHaveFocus();
    }

    // Volgende houdt de focus zolang hij aan staat.
    await press('Volgende');
    await waitFor(() => expect(button('Pagina 6')).toHaveAttribute('aria-current', 'page'));
    await expect(button('Volgende')).toHaveFocus();

    // Gaat Volgende of Vorige uit, dan gaat de focus naar de huidige pagina.
    await press('Pagina 20');
    await press('Vorige');
    await press('Volgende');
    await waitFor(() => expect(button('Pagina 20')).toHaveFocus());
    await expect(button('Volgende')).toBeDisabled();

    await press('Pagina 1');
    await press('Volgende');
    await press('Vorige');
    await waitFor(() => expect(button('Pagina 1')).toHaveFocus());

    // Een klik op de huidige pagina doet niets.
    const before = rowOf(nav);

    await userEvent.keyboard('{Enter}');
    await expect(rowOf(nav)).toBe(before);
    await expect(button('Pagina 1')).toHaveFocus();

    // Na de laatste pagina volgt Volgende, zonder tabstop op het gat.
    button('Pagina 20').focus();
    await userEvent.tab();
    await expect(button('Volgende')).toHaveFocus();
  },
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Meldingen',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => ({
    props: {
      buttons: 2,
      links: 2,
      urlOf: (page: number): string => \`#meldingen-\${page}\`,
      record: ({ page }: AlefPageSelect, before: number) => selected.push({ page, before }),
    },
    template:
      \`<alef-pagination label="Met knoppen" [(page)]="buttons" [pageCount]="5" \${texts}
        (pageSelect)="record($event, buttons)" />\` +
      \`<alef-pagination label="Met links" [(page)]="links" [pageCount]="5" \${texts}
        [href]="urlOf" (pageSelect)="record($event, links)" />\` +
      pagination('Buiten bereik', 99, 3),
  }),
  play: async ({ canvasElement }) => {
    const [buttons, links, outside] = Array.from(
      canvasElement.querySelectorAll<HTMLElement>('alef-pagination'),
    );
    const current = (row: HTMLElement): string =>
      row.querySelector('[aria-current="page"]')!.textContent!.trim();
    // Na het component: de testpagina mag niet echt navigeren.
    let prevented = false;
    const stop = (event: Event): void => {
      prevented = event.defaultPrevented;
      event.preventDefault();
    };
    const click = (name: string, keys: MouseEventInit = {}): void => {
      within(links)
        .getByRole('link', { name })
        .dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...keys }));
    };

    selected.length = 0;
    await expect(current(outside)).toBe('3');

    // pageSelect komt vóór page verandert.
    await userEvent.click(within(buttons).getByRole('button', { name: 'Pagina 4' }));
    await userEvent.click(within(buttons).getByRole('button', { name: 'Pagina 4' }));
    await waitFor(() => expect(current(buttons)).toBe('4'));
    await expect(selected).toEqual([{ page: 4, before: 2 }]);

    canvasElement.addEventListener('click', stop);
    selected.length = 0;

    // Een gewone klik meldt de pagina. Het component zet page niet zelf.
    click('Pagina 3');
    await expect(prevented).toBe(false);
    await expect(selected).toEqual([{ page: 3, before: 2 }]);
    await expect(current(links)).toBe('2');

    for (const key of ['ctrlKey', 'metaKey', 'shiftKey', 'altKey']) {
      click('Pagina 3', { [key]: true });
    }

    await expect(selected).toHaveLength(1);

    // De huidige pagina wordt niet opnieuw geladen.
    click('Pagina 2');
    await expect(prevented).toBe(true);
    await expect(selected).toHaveLength(1);

    canvasElement.removeEventListener('click', stop);
  },
}`,...G.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-stack gap="md">
        <alef-table-container label="Uw aanslagen">
          <table alef-table>…de rijen van deze pagina…</table>
        </alef-table-container>
        <p alef-paragraph role="status">Aanslagen {{ first }} tot en met {{ last }} van 24</p>
        <alef-pagination
          label="Pagina's met uw aanslagen"
          [(page)]="page"
          [pageCount]="8"
          pageLabel="Pagina"
          previousLabel="Vorige"
          nextLabel="Volgende"
        />
      </alef-stack>
    \`),
  },
  render: () => ({
    props: {
      page: 1,
      rows: (page: number) => assessments.slice((page - 1) * pageSize, page * pageSize),
    },
    template: \`
      <alef-stack gap="md">
        <alef-table-container label="Uw aanslagen">
          <table alef-table>
            <caption>Uw aanslagen</caption>
            <thead>
              <tr>
                <th scope="col">Jaar</th>
                <th scope="col">Soort belasting</th>
                <th scope="col" alef-table-cell align="end">Bedrag</th>
              </tr>
            </thead>
            <tbody>
              @for (row of rows(page); track row.year + row.kind) {
                <tr>
                  <th scope="row">{{ row.year }}</th>
                  <td>{{ row.kind }}</td>
                  <td alef-table-cell align="end">{{ row.amount }}</td>
                </tr>
              }
            </tbody>
          </table>
        </alef-table-container>
        <p alef-paragraph role="status">Aanslagen {{ (page - 1) * \${pageSize} + 1 }} tot en met {{ page * \${pageSize} }} van \${assessments.length}</p>
        <alef-pagination label="Pagina's met uw aanslagen" [(page)]="page" [pageCount]="\${assessments.length / pageSize}" \${texts} />
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const firstYear = (): string => canvas.getAllByRole('rowheader')[0].textContent!.trim();

    await expect(firstYear()).toBe('2025');
    await userEvent.click(canvas.getByRole('button', { name: 'Volgende' }));
    await waitFor(() => expect(firstYear()).toBe('2024'));
    await expect(canvas.getByRole('status')).toHaveTextContent('Aanslagen 4 tot en met 6 van 24');
    await userEvent.click(canvas.getByRole('button', { name: 'Vorige' }));
    await waitFor(() => expect(firstYear()).toBe('2025'));
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(usageHtml),
  },
  render: () => ({
    template: [
      pagination('Aanslagen op een smal scherm', 100, 200),
      pagination('Gegevens op een smal scherm', 500, 1000),
    ]
      .map((content) => demoFrame(content, { inlineSize: '320px', caption: '320 px' }))
      .join(''),
  }),
  play: async ({ canvasElement }) => {
    const frames = Array.from(canvasElement.querySelectorAll<HTMLElement>('.alef-demo__frame'));

    for (const frame of frames) {
      await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

      for (const item of frame.querySelectorAll('li')) {
        await expect(item.getBoundingClientRect().right).toBeLessThanOrEqual(
          frame.getBoundingClientRect().right,
        );
      }
    }

    // Vorige en Volgende op de eerste regel, de nummers samen op de tweede.
    const items = Array.from(frames[0].querySelectorAll('li'));
    const tops = items.map((item) => Math.round(item.getBoundingClientRect().top));

    await expect(tops.at(-1)).toBe(tops[0]);
    await expect(new Set(tops.slice(1, -1)).size).toBe(1);
    await expect(tops[1]).toBeGreaterThan(tops[0]);
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(paginationCss, {
        caption: 'Tokens die de CSS van de paginering gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de paginering gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(paginationCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...X.parameters?.docs?.source}}}})))()}export{J as a,z as c,Y as i,init_pagination_stories as l,V as n,R as o,H as r,X as s,B as t,k as u};