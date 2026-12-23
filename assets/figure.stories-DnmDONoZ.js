import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{F as o,I as s,P as c,Qt as l,Y as u,rn as d,x as f}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as ee,f as te,p}from"./demo-ZXca7VzM.js";import{_ as ne,g as m,i as h,r as g,s as _}from"./token-table-Da4cu57c.js";import{n as v,t as y}from"./heading-COH_HhEI.js";import{n as b,t as x}from"./paragraph-Bq8iBLg0.js";import{n as S,t as C}from"./stack-DZzzM-NK.js";import{n as w,t as T}from"./components-D4I6Wdly.js";import{n as re,o as ie,r as E,t as D}from"./table-CXHKwuXC.js";import{n as O,t as k}from"./image-D6hdmPZ-.js";import{n as A,t as j}from"./figure-aCKPCX8D.js";var M;function init_figure(){return(init_figure=e((()=>{M=`.alef-figure{row-gap:var(--todo-figure-row-gap);grid-template-columns:minmax(0,1fr);min-inline-size:0;margin:0;display:grid}.alef-figure>.alef-figure__caption{overflow-wrap:anywhere;color:var(--utrecht-figure-caption-color);font-family:var(--basis-text-font-family-default);font-size:var(--utrecht-figure-caption-font-size);line-height:var(--utrecht-figure-caption-line-height)}`})))()}var N,P;function init_figure$1(){return(init_figure$1=e((()=>{d(),init_figure(),f(),N=class Figure{},N=l([o({selector:`figure[alef-figure]`,standalone:!0,changeDetection:c.OnPush,encapsulation:u.None,template:`<ng-content />`,host:{class:`alef-figure`},styles:[M]})],N),P=class FigureCaption{},P=l([s({selector:`figcaption[alef-figure-caption]`,standalone:!0,host:{class:`alef-figure__caption`}})],P)})))()}var F=t({LongCaption:()=>J,Narrow:()=>Z,Practice:()=>X,Standard:()=>q,Tokens:()=>Q,WithTable:()=>Y,__namedExportsOrder:()=>$,default:()=>K}),I,L,R,z,B,V,H,U,figure,W,G,rootOf,tokenValue,figureWith,K,q,J,Y,X,Z,Q,$;function init_figure_stories(){return(init_figure_stories=e((()=>{r(),a(),te(),ne(),_(),v(),O(),b(),S(),ie(),init_figure$1(),A(),w(),n(),{expect:I,within:L}=__STORYBOOK_MODULE_TEST__,R=T.components.find(({name:e})=>e===`figure`)?.tokenPrefix,z=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="#cde4f4"/><rect x="200" y="120" width="400" height="270" fill="#ffffff" stroke="#154273" stroke-width="6"/><path d="M240 170h60v50h-60zM370 170h60v50h-60zM500 170h60v50h-60zM240 260h60v50h-60zM500 260h60v50h-60zM370 290h60v100h-60z" fill="#8fbce0"/><rect y="390" width="800" height="60" fill="#4f8a5b"/></svg>`)}`,B=`Getekend kantoorgebouw van drie verdiepingen met de ingang in het midden`,V=`De ingang van het kantoor zit aan de voorkant. Tekening: eigen werk.`,H=`Zo ziet het kantoor eruit als u vanaf het station komt lopen. De ingang zit aan de voorkant, in het midden van het gebouw. Meld u eerst bij de balie en neem uw uitnodiging mee. Kijk voor de openingstijden op https://www.example.org/contact/kantoren/openingstijdenenbereikbaarheid.`,U=`<img alef-image src="${z}" alt="${B}" width="800" height="450" />`,figure=(e,t=U)=>`<figure alef-figure>${t}<figcaption alef-figure-caption>${e}</figcaption></figure>`,W=`Uw aanslagen per jaar`,G=`<alef-table-container label="Tabel met uw aanslagen per jaar">
  <table alef-table>
    <caption>${W}</caption>
    <thead><tr><th scope="col">Jaar</th><th scope="col">Soort belasting</th><th scope="col" alef-table-cell align="end">Bedrag</th></tr></thead>
    <tbody>
      <tr><th scope="row">2025</th><td>Inkomstenbelasting</td><td alef-table-cell align="end">€ 1.240</td></tr>
      <tr><th scope="row">2024</th><td>Inkomstenbelasting</td><td alef-table-cell align="end">€ 1.180</td></tr>
    </tbody>
  </table>
</alef-table-container>`,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),figureWith=(e,t)=>L(e).getByText(t,{selector:`figure > figcaption`}).parentElement,K={title:`Molecules/Figure`,component:N,decorators:[i({imports:[N,P,k,y,x,C,D,re,E]})],parameters:{...p(`
      <figure alef-figure>
        <img alef-image src="/kantoor.jpg" alt="Kantoorgebouw met de ingang in het midden" width="800" height="450" />
        <figcaption alef-figure-caption>De ingang zit aan de voorkant. Foto: naam van de maker.</figcaption>
      </figure>
    `)},render:()=>({template:figure(V)})},q={name:`Standaard`,parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=L(e),n=figureWith(e,V),r=t.getByRole(`img`,{name:B}),i=n.querySelector(`figcaption`);await I(getComputedStyle(n).marginTop).toBe(`0px`),await I(getComputedStyle(n).marginLeft).toBe(`0px`),await I(i.getBoundingClientRect().top-r.getBoundingClientRect().bottom).toBeCloseTo(parseFloat(getComputedStyle(n).rowGap),0),await I(parseFloat(getComputedStyle(n).rowGap)).toBeGreaterThan(0)}},J={name:`Lang bijschrift`,parameters:{controls:{disable:!0},...p(`
      <figure alef-figure>
        <img alef-image src="/kantoor.jpg" alt="…" width="800" height="450" />
        <figcaption alef-figure-caption>Zo ziet het kantoor eruit als u vanaf het station komt lopen. …</figcaption>
      </figure>
    `)},render:()=>({template:figure(H)}),play:async({canvasElement:e})=>{let t=e.querySelector(`figure`);await I(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},Y={name:`Met een tabel`,parameters:{controls:{disable:!0},...p(`
      <figure alef-figure>
        <alef-table-container label="Tabel met uw aanslagen per jaar">
          <table alef-table>
            <caption>Uw aanslagen per jaar</caption>
            …
          </table>
        </alef-table-container>
        <figcaption alef-figure-caption>Bedragen in hele euro's, stand van 1 januari.</figcaption>
      </figure>
    `)},render:()=>({template:figure(`Bedragen in hele euro's, stand van 1 januari.`,G)}),play:async({canvasElement:e})=>{let t=L(e);await I(t.getByRole(`table`,{name:W})).toBeVisible(),await I(figureWith(e,`Bedragen in hele euro's, stand van 1 januari.`)).toBeVisible()}},X={name:`In de praktijk`,parameters:{controls:{disable:!0},...p(`
      <h2 alef-heading>Langskomen</h2>
      <p alef-paragraph>Maak eerst een afspraak. Neem uw uitnodiging en een identiteitsbewijs mee.</p>
      <figure alef-figure>
        <img alef-image src="/kantoor.jpg" alt="Kantoorgebouw met de ingang in het midden" width="800" height="450" rounded />
        <figcaption alef-figure-caption>De ingang zit aan de voorkant.</figcaption>
      </figure>
    `)},render:()=>({template:`<alef-stack gap="md">
      <h2 alef-heading>Langskomen</h2>
      <p alef-paragraph>Maak eerst een afspraak. Neem uw uitnodiging en een identiteitsbewijs mee.</p>
      ${figure(V,`<img alef-image src="${z}" alt="${B}" width="800" height="450" rounded />`)}
    </alef-stack>`}),play:async({canvasElement:e})=>{let t=L(e);await I(t.getByRole(`heading`,{level:2,name:`Langskomen`})).toBeVisible(),await I(figureWith(e,V)).toBeVisible()}},Z={name:`Smal`,parameters:{controls:{disable:!0},...p(`
      <figure alef-figure>…</figure>
    `)},render:()=>({template:ee(`<alef-stack gap="lg">${figure(H)}${figure(`Bedragen in hele euro's.`,G.replace(`per jaar">`,`per jaar, smal">`))}</alef-stack>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await I(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of Array.from(t.querySelectorAll(`figure`)))await I(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth);for(let e of Array.from(t.querySelectorAll(`img, figcaption`)))await I(e.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>m(g(j,{caption:`Tokens die de CSS van de figure gebruikt`,tokenPrefix:R,referencedSummary:`Basis-tokens die de figure gebruikt`})),play:async({canvasElement:e})=>{let t=h(j);await I(t.length).toBeGreaterThan(0);for(let n of t)await I(tokenValue(e,n.name),n.name).not.toBe(``)}},$=[`Standard`,`LongCaption`,`WithTable`,`Practice`,`Narrow`,`Tokens`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const found = figureWith(canvasElement, caption);
    const picture = canvas.getByRole('img', { name: alt });
    const text = found.querySelector('figcaption') as HTMLElement;

    // De browser geeft de figure geen marge meer.
    await expect(getComputedStyle(found).marginTop).toBe('0px');
    await expect(getComputedStyle(found).marginLeft).toBe('0px');
    // Tussen beeld en bijschrift staat de ruimte uit het thema.
    await expect(
      text.getBoundingClientRect().top - picture.getBoundingClientRect().bottom,
    ).toBeCloseTo(parseFloat(getComputedStyle(found).rowGap), 0);
    await expect(parseFloat(getComputedStyle(found).rowGap)).toBeGreaterThan(0);
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Lang bijschrift',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <figure alef-figure>
        <img alef-image src="/kantoor.jpg" alt="…" width="800" height="450" />
        <figcaption alef-figure-caption>Zo ziet het kantoor eruit als u vanaf het station komt lopen. …</figcaption>
      </figure>
    \`),
  },
  render: () => ({ template: figure(longCaption) }),
  play: async ({ canvasElement }) => {
    const found = canvasElement.querySelector('figure') as HTMLElement;

    await expect(found.scrollWidth).toBeLessThanOrEqual(found.clientWidth);
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Met een tabel',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <figure alef-figure>
        <alef-table-container label="Tabel met uw aanslagen per jaar">
          <table alef-table>
            <caption>Uw aanslagen per jaar</caption>
            …
          </table>
        </alef-table-container>
        <figcaption alef-figure-caption>Bedragen in hele euro's, stand van 1 januari.</figcaption>
      </figure>
    \`),
  },
  render: () => ({
    template: figure("Bedragen in hele euro's, stand van 1 januari.", table),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('table', { name: tableCaption })).toBeVisible();
    await expect(
      figureWith(canvasElement, "Bedragen in hele euro's, stand van 1 januari."),
    ).toBeVisible();
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <h2 alef-heading>Langskomen</h2>
      <p alef-paragraph>Maak eerst een afspraak. Neem uw uitnodiging en een identiteitsbewijs mee.</p>
      <figure alef-figure>
        <img alef-image src="/kantoor.jpg" alt="Kantoorgebouw met de ingang in het midden" width="800" height="450" rounded />
        <figcaption alef-figure-caption>De ingang zit aan de voorkant.</figcaption>
      </figure>
    \`),
  },
  render: () => ({
    template: \`<alef-stack gap="md">
      <h2 alef-heading>Langskomen</h2>
      <p alef-paragraph>Maak eerst een afspraak. Neem uw uitnodiging en een identiteitsbewijs mee.</p>
      \${figure(caption, \`<img alef-image src="\${building}" alt="\${alt}" width="800" height="450" rounded />\`)}
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('heading', { level: 2, name: 'Langskomen' })).toBeVisible();
    await expect(figureWith(canvasElement, caption)).toBeVisible();
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <figure alef-figure>…</figure>
    \`),
  },
  render: () => ({
    template: demoFrame(
      \`<alef-stack gap="lg">\${figure(longCaption)}\${figure(
        "Bedragen in hele euro's.",
        table.replace('per jaar">', 'per jaar, smal">'),
      )}</alef-stack>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const found of Array.from(frame.querySelectorAll('figure'))) {
      await expect(found.scrollWidth).toBeLessThanOrEqual(found.clientWidth);
    }

    for (const child of Array.from(frame.querySelectorAll('img, figcaption'))) {
      await expect(child.getBoundingClientRect().right).toBeLessThanOrEqual(
        frame.getBoundingClientRect().right,
      );
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(figureCss, {
        caption: 'Tokens die de CSS van de figure gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de figure gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(figureCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{Q as a,init_figure_stories as c,q as i,Z as n,Y as o,X as r,F as s,J as t};