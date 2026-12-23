import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as u,f as d,p as f}from"./demo-ZXca7VzM.js";import{_ as p,g as m,i as h,r as g,s as _}from"./token-table-Da4cu57c.js";import{n as v,t as y}from"./components-D4I6Wdly.js";import{n as b,r as x,t as S}from"./breadcrumb-j0lk0MA7.js";import{n as C,t as w}from"./breadcrumb-B-2Mu_i5.js";var T=t({Focused:()=>N,LongPath:()=>I,Narrow:()=>R,Practice:()=>F,RightToLeft:()=>L,Standard:()=>M,Tokens:()=>z,WithoutCurrentLink:()=>P,__namedExportsOrder:()=>B,default:()=>j}),E,D,O,k,path,A,j,crumbs,separator,turn,contrastOnPage,M,N,P,F,expectWrapped,I,L,R,z,B;function init_breadcrumb_stories(){return(init_breadcrumb_stories=e((()=>{s(),l(),i(),a(),d(),p(),_(),x(),C(),v(),o(),{expect:E,userEvent:D,within:O}=__STORYBOOK_MODULE_TEST__,k=y.components.find(({name:e})=>e===`breadcrumb`)?.tokenPrefix,path=(e,t,n=`link`)=>`<nav alef-breadcrumb aria-label="${e}"><ol>${t.map((e,r)=>{let i=r===t.length-1;return`<li>${i&&n===`text`?`<span aria-current="page">${e}</span>`:`<a alef-breadcrumb-link href="#kruimel-${r}"${i&&n===`link`?` aria-current="page"`:``}>${e}</a>`}</li>`}).join(``)}</ol></nav>`,A=[`Home`,`Aanslagen`,`Aanslag 2025`],j={title:`Molecules/Breadcrumb`,component:S,decorators:[c({imports:[S,b]})],parameters:{controls:{disable:!0},...f(`
  <nav alef-breadcrumb aria-label="Kruimelpad">
    <ol>
      <li><a alef-breadcrumb-link href="/">Home</a></li>
      <li><a alef-breadcrumb-link href="/aanslagen">Aanslagen</a></li>
      <li><a alef-breadcrumb-link href="/aanslagen/2025" aria-current="page">Aanslag 2025</a></li>
    </ol>
  </nav>
`)},render:()=>({template:path(`Kruimelpad`,A)})},crumbs=e=>Array.from(e.querySelectorAll(`.alef-breadcrumb li > *`)),separator=e=>getComputedStyle(e,`::before`),turn=e=>Math.sign(new DOMMatrixReadOnly(separator(e).transform).b),contrastOnPage=e=>{let t=getComputedStyle(e.ownerDocument.documentElement).backgroundColor;return n(r(getComputedStyle(e).color),r(t))},M={name:`Standaard`,play:async({canvasElement:e})=>{let t=O(e),n=t.getByRole(`navigation`,{name:`Kruimelpad`});await E(n).toHaveClass(`alef-breadcrumb`),await E(t.getAllByRole(`listitem`)).toHaveLength(A.length),await E(getComputedStyle(t.getByRole(`list`)).listStyleType).toBe(`none`);let r=t.getByRole(`link`,{current:`page`}),[i,a]=t.getAllByRole(`listitem`);await E(r).toHaveTextContent(`Aanslag 2025`),await E(getComputedStyle(r).textDecorationLine).toBe(`none`),await E(getComputedStyle(crumbs(e)[0]).textDecorationLine).toBe(`underline`),await E(getComputedStyle(r).color).not.toBe(getComputedStyle(crumbs(e)[0]).color),await E(contrastOnPage(r)).toBeGreaterThanOrEqual(4.5),await E(separator(i).content).toBe(`none`),await E(separator(a).content).toBe(`""`),await E(parseFloat(separator(a).borderRightWidth)).toBeGreaterThan(0),await E(turn(a)).toBe(1);for(let e of t.getAllByRole(`link`)){let t=e.getBoundingClientRect();await E(t.height).toBeGreaterThanOrEqual(24),await E(t.width).toBeGreaterThanOrEqual(24)}}},N={name:`Met focus`,render:()=>({template:path(`Kruimelpad met focus`,A)}),play:async({canvasElement:e})=>{let[t,,n]=crumbs(e);await D.tab(),await E(t).toHaveFocus(),await E(getComputedStyle(t).outlineStyle).not.toBe(`none`),await E(parseFloat(getComputedStyle(t).outlineWidth)).toBeGreaterThan(0),await D.tab(),await D.tab(),await E(n).toHaveFocus();let r=e.ownerDocument.createElement(`span`);r.style.color=`var(--basis-focus-color)`,n.closest(`li`).append(r);let i=getComputedStyle(r).color;r.remove(),await E(getComputedStyle(n).color).toBe(i),await E(getComputedStyle(n).outlineStyle).not.toBe(`none`)}},P={name:`Zonder link voor de huidige pagina`,parameters:{...f(`
      <!-- De huidige pagina als tekst -->
      <nav alef-breadcrumb aria-label="Kruimelpad">
        <ol>
          <li><a alef-breadcrumb-link href="/">Home</a></li>
          <li><span aria-current="page">Aanslagen</span></li>
        </ol>
      </nav>

      <!-- Zonder de huidige pagina -->
      <nav alef-breadcrumb aria-label="Kruimelpad">
        <ol>
          <li><a alef-breadcrumb-link href="/">Home</a></li>
          <li><a alef-breadcrumb-link href="/aanslagen">Aanslagen</a></li>
        </ol>
      </nav>
    `)},render:()=>({template:path(`Pad met de huidige pagina als tekst`,A,`text`)+path(`Pad zonder de huidige pagina`,A.slice(0,-1),`none`)}),play:async({canvasElement:e})=>{let[t,n]=O(e).getAllByRole(`navigation`),r=t.querySelector(`span[aria-current="page"]`),i=O(t).getAllByRole(`link`)[0];await E(O(t).getAllByRole(`link`)).toHaveLength(A.length-1),await E(getComputedStyle(r).color).not.toBe(getComputedStyle(i).color),await E(contrastOnPage(r)).toBeGreaterThanOrEqual(4.5),await E(r.getBoundingClientRect().height).toBe(i.getBoundingClientRect().height),await E(O(n).queryByRole(`link`,{current:`page`})).toBeNull()}},F={name:`In de praktijk`,render:()=>({template:path(`Kruimelpad van het bezwaar`,[`Home`,`Aanslagen`,`Aanslag 2025`,`Bezwaar maken`])+`<h3>Bezwaar maken</h3><p>U maakt bezwaar tegen de aanslag inkomstenbelasting 2025.</p>`}),play:async({canvasElement:e})=>{await E(O(e).getByRole(`link`,{current:`page`})).toHaveTextContent(`Bezwaar maken`)}},expectWrapped=async e=>{let t=e.querySelector(`.alef-demo__frame`),n=O(e).getAllByRole(`listitem`);await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of n){let n=e.firstElementChild.getBoundingClientRect(),r=e.getBoundingClientRect();await E(n.right).toBeLessThanOrEqual(t.getBoundingClientRect().right),await E(Math.abs(n.top-r.top)).toBeLessThanOrEqual(1)}let r=n.map(e=>Math.round(e.getBoundingClientRect().top));await E(new Set(r).size).toBeGreaterThan(1)},I={name:`Lang pad`,render:()=>({template:u(path(`Lang kruimelpad`,[`Home`,`Mijn gegevens`,`Inkomstenbelasting`,`Aanslagen`,`Aanslag 2025`,`Bezwaar tegen de voorlopige aanslag inkomstenbelasting en premie volksverzekeringen`]),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>expectWrapped(e)},L={name:`Rechts naar links`,parameters:{...f(`<nav alef-breadcrumb aria-label="Kruimelpad" dir="rtl">…</nav>`)},render:()=>({template:`<div dir="rtl" lang="ar">${path(`مسار التنقل`,[`الرئيسية`,`التقييمات`,`2025`])}</div>`}),play:async({canvasElement:e})=>{let[t,n,r]=O(e).getAllByRole(`listitem`);await E(t.getBoundingClientRect().left).toBeGreaterThanOrEqual(n.getBoundingClientRect().right-1),await E(n.getBoundingClientRect().left).toBeGreaterThanOrEqual(r.getBoundingClientRect().right-1),await E(parseFloat(separator(n).borderLeftWidth)).toBeGreaterThan(0),await E(turn(n)).toBe(-1)}},R={name:`Smal`,render:()=>({template:u(path(`Smal kruimelpad`,[`Home`,`Voorlopigeaanslaginkomstenbelastingherinneringsbericht`,`Aanslag 2025`]),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>expectWrapped(e)},z={name:`Tokens`,parameters:{...f(`<nav alef-breadcrumb aria-label="Kruimelpad">…</nav>`)},render:()=>m(g(w,{caption:`Tokens die de CSS van het component gebruikt`,tokenPrefix:k,referencedSummary:`Basis-tokens die het component gebruikt`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.rhc-theme`)??e,n=h(w);await E(n.length).toBeGreaterThan(0);for(let e of n)await E(getComputedStyle(t).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},B=[`Standard`,`Focused`,`WithoutCurrentLink`,`Practice`,`LongPath`,`RightToLeft`,`Narrow`,`Tokens`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole('navigation', { name: 'Kruimelpad' });

    await expect(nav).toHaveClass('alef-breadcrumb');
    await expect(canvas.getAllByRole('listitem')).toHaveLength(items.length);
    await expect(getComputedStyle(canvas.getByRole('list')).listStyleType).toBe('none');

    const current = canvas.getByRole('link', { current: 'page' });
    const [first, second] = canvas.getAllByRole('listitem');

    await expect(current).toHaveTextContent('Aanslag 2025');
    // Niet alleen een andere kleur: ook geen streep.
    await expect(getComputedStyle(current).textDecorationLine).toBe('none');
    await expect(getComputedStyle(crumbs(canvasElement)[0]).textDecorationLine).toBe('underline');
    await expect(getComputedStyle(current).color).not.toBe(
      getComputedStyle(crumbs(canvasElement)[0]).color,
    );
    await expect(contrastOnPage(current)).toBeGreaterThanOrEqual(4.5);

    // Geen pijltje voor de eerste kruimel, en geen tekst in de pijltjes.
    await expect(separator(first).content).toBe('none');
    await expect(separator(second).content).toBe('""');
    await expect(parseFloat(separator(second).borderRightWidth)).toBeGreaterThan(0);
    await expect(turn(second)).toBe(1);

    for (const link of canvas.getAllByRole('link')) {
      const box = link.getBoundingClientRect();

      await expect(box.height).toBeGreaterThanOrEqual(24);
      await expect(box.width).toBeGreaterThanOrEqual(24);
    }
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Met focus',
  render: () => ({ template: path('Kruimelpad met focus', items) }),
  play: async ({ canvasElement }) => {
    const [first, , current] = crumbs(canvasElement);

    await userEvent.tab();
    await expect(first).toHaveFocus();
    await expect(getComputedStyle(first).outlineStyle).not.toBe('none');
    await expect(parseFloat(getComputedStyle(first).outlineWidth)).toBeGreaterThan(0);

    // Ook de huidige pagina krijgt de focuskleur.
    await userEvent.tab();
    await userEvent.tab();
    await expect(current).toHaveFocus();
    const probe = canvasElement.ownerDocument.createElement('span');

    probe.style.color = 'var(--basis-focus-color)';
    current.closest('li')!.append(probe);

    const focusColor = getComputedStyle(probe).color;

    probe.remove();
    await expect(getComputedStyle(current).color).toBe(focusColor);
    await expect(getComputedStyle(current).outlineStyle).not.toBe('none');
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Zonder link voor de huidige pagina',
  parameters: {
    ...usage(\`
      <!-- De huidige pagina als tekst -->
      <nav alef-breadcrumb aria-label="Kruimelpad">
        <ol>
          <li><a alef-breadcrumb-link href="/">Home</a></li>
          <li><span aria-current="page">Aanslagen</span></li>
        </ol>
      </nav>

      <!-- Zonder de huidige pagina -->
      <nav alef-breadcrumb aria-label="Kruimelpad">
        <ol>
          <li><a alef-breadcrumb-link href="/">Home</a></li>
          <li><a alef-breadcrumb-link href="/aanslagen">Aanslagen</a></li>
        </ol>
      </nav>
    \`),
  },
  render: () => ({
    template:
      path('Pad met de huidige pagina als tekst', items, 'text') +
      path('Pad zonder de huidige pagina', items.slice(0, -1), 'none'),
  }),
  play: async ({ canvasElement }) => {
    const [text, without] = within(canvasElement).getAllByRole('navigation');
    const current = text.querySelector<HTMLElement>('span[aria-current="page"]')!;
    const link = within(text).getAllByRole('link')[0];

    await expect(within(text).getAllByRole('link')).toHaveLength(items.length - 1);
    await expect(getComputedStyle(current).color).not.toBe(getComputedStyle(link).color);
    await expect(contrastOnPage(current)).toBeGreaterThanOrEqual(4.5);
    // De tekst staat op dezelfde lijn als de links.
    await expect(current.getBoundingClientRect().height).toBe(link.getBoundingClientRect().height);
    await expect(within(without).queryByRole('link', { current: 'page' })).toBeNull();
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  render: () => ({
    template:
      path('Kruimelpad van het bezwaar', ['Home', 'Aanslagen', 'Aanslag 2025', 'Bezwaar maken']) +
      '<h3>Bezwaar maken</h3><p>U maakt bezwaar tegen de aanslag inkomstenbelasting 2025.</p>',
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link', { current: 'page' })).toHaveTextContent(
      'Bezwaar maken',
    );
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Lang pad',
  render: () => ({
    template: demoFrame(
      path('Lang kruimelpad', [
        'Home',
        'Mijn gegevens',
        'Inkomstenbelasting',
        'Aanslagen',
        'Aanslag 2025',
        'Bezwaar tegen de voorlopige aanslag inkomstenbelasting en premie volksverzekeringen',
      ]),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => expectWrapped(canvasElement),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Rechts naar links',
  parameters: {
    ...usage(\`<nav alef-breadcrumb aria-label="Kruimelpad" dir="rtl">…</nav>\`),
  },
  render: () => ({
    template: \`<div dir="rtl" lang="ar">\${path('مسار التنقل', ['الرئيسية', 'التقييمات', '2025'])}</div>\`,
  }),
  play: async ({ canvasElement }) => {
    const [first, second, third] = within(canvasElement).getAllByRole('listitem');

    // De eerste kruimel staat rechts.
    await expect(first.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      second.getBoundingClientRect().right - 1,
    );
    await expect(second.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      third.getBoundingClientRect().right - 1,
    );
    // Het pijltje wijst naar links: de rand aan het einde is links en de draaiing is gespiegeld.
    await expect(parseFloat(separator(second).borderLeftWidth)).toBeGreaterThan(0);
    await expect(turn(second)).toBe(-1);
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  render: () => ({
    template: demoFrame(
      path('Smal kruimelpad', [
        'Home',
        'Voorlopigeaanslaginkomstenbelastingherinneringsbericht',
        'Aanslag 2025',
      ]),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => expectWrapped(canvasElement),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { ...usage(\`<nav alef-breadcrumb aria-label="Kruimelpad">…</nav>\`) },
  render: () =>
    htmlStory(
      componentTokenTable(breadcrumbCss, {
        caption: 'Tokens die de CSS van het component gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het component gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const tokens = componentTokens(breadcrumbCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...z.parameters?.docs?.source}}}})))()}export{L as a,P as c,F as i,T as l,I as n,M as o,R as r,z as s,N as t,init_breadcrumb_stories as u};