import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,i as d,r as f,s as p}from"./token-table-Da4cu57c.js";import{n as m,t as h}from"./heading-COH_HhEI.js";import{n as g,t as _}from"./link-CjSPAf7y.js";import{n as ee,t as v}from"./paragraph-Bq8iBLg0.js";import{n as y,t as b}from"./stack-DZzzM-NK.js";import{n as x,t as S}from"./components-D4I6Wdly.js";import{n as C,t as w}from"./container-CLfOvpxE.js";import{a as te,i as T,n as E,r as D,t as O}from"./navigation-bar-BPqu69y9.js";import{n as k,t as A}from"./shell-Coo8pv7d.js";import{n as j,t as M}from"./skip-link-PtKwpj3N.js";import{n as N,t as P}from"./page-footer-CxAXKVjK.js";import{n as F,t as I}from"./page-footer-n5kr7tBF.js";var L=t({Narrow:()=>Z,Practice:()=>X,Standard:()=>q,Tokens:()=>Q,WithoutBottom:()=>J,WithoutColumns:()=>Y,__namedExportsOrder:()=>$,default:()=>K}),R,z,B,V,H,navigation,linkList,column,U,W,footer,G,K,part,q,J,Y,X,Z,Q,$;function init_page_footer_stories(){return(init_page_footer_stories=e((()=>{r(),a(),s(),l(),p(),C(),m(),g(),D(),te(),ee(),k(),j(),y(),N(),I(),x(),n(),{expect:R,userEvent:z,within:B}=__STORYBOOK_MODULE_TEST__,V=S.components.find(({name:e})=>e===`page-footer`)?.tokenPrefix,H=`<a alef-page-header-logo href="#start">
    <svg role="img" aria-label="Voorbeelddienst, naar de startpagina" viewBox="0 0 196 48" width="196" height="48">
      <rect width="48" height="48" fill="currentColor" />
      <text x="60" y="31" font-size="22" fill="currentColor">Voorbeeld</text>
    </svg>
  </a>`,navigation=e=>`<nav alef-navigation-bar aria-label="${e}">
    <ul>
      <li><a alef-navigation-link href="#start" aria-current="page">Start</a></li>
      <li><a alef-navigation-link href="#aangifte">Aangifte</a></li>
      <li><a alef-navigation-link href="#toeslagen">Toeslagen</a></li>
    </ul>
    <ul>
      <li><a alef-navigation-link href="#inloggen">Inloggen</a></li>
    </ul>
  </nav>`,linkList=e=>`<ul alef-page-footer-links role="list">${e.map(e=>`<li><a alef-link href="#meer">${e}</a></li>`).join(``)}</ul>`,column=(e,t)=>`<section alef-page-footer-column>
    <h2 alef-heading appearance="level-4">${e}</h2>
    ${linkList(t)}
  </section>`,U=column(`Contact`,[`Bel ons`,`Stel uw vraag online`,`Maak een afspraak`])+column(`Over ons`,[`Organisatie`,`Werken bij ons`,`Nieuws`])+column(`Direct regelen`,[`Aangifte doen`,`Toeslag aanvragen`,`Uitstel van betaling`]),W=`<div alef-page-footer-bottom>${linkList([`Privacy`,`Cookies`,`Toegankelijkheid`])}</div>`,footer=e=>`<section><footer alef-page-footer>${e}</footer></section>`,G=`
  <footer alef-page-footer>
    <section alef-page-footer-column>
      <h2 alef-heading appearance="level-4">Contact</h2>
      <ul alef-page-footer-links role="list">
        <li><a alef-link href="/bellen">Bel ons</a></li>
      </ul>
    </section>
    <div alef-page-footer-bottom>
      <ul alef-page-footer-links role="list">
        <li><a alef-link href="/privacy">Privacy</a></li>
        <li><a alef-link href="/toegankelijkheid">Toegankelijkheid</a></li>
      </ul>
    </div>
  </footer>
`,K={title:`Organisms/Page footer`,component:P,decorators:[i({imports:[P,h,_]})],parameters:{...c(G)},render:()=>({template:footer(U+W)})},part=(e,t)=>e.querySelector(t),q={name:`Standaard`,parameters:{controls:{disable:!0},...c(G)},play:async({canvasElement:e})=>{let t=part(e,`[alef-page-footer-bottom]`);await R(e.querySelectorAll(`[alef-page-footer-column]`)).toHaveLength(3),await R(parseFloat(getComputedStyle(t).borderTopWidth)).toBeGreaterThan(0);for(let t of B(e).getAllByRole(`list`))await R(getComputedStyle(t).listStyleType).toBe(`none`);for(let t of B(e).getAllByRole(`link`))await R(t.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);await z.tab();let n=B(e).getAllByRole(`link`)[0];await R(n).toHaveFocus(),await R(getComputedStyle(n).outlineStyle).not.toBe(`none`)}},J={name:`Zonder onderste regel`,parameters:{controls:{disable:!0},...c(`
      <footer alef-page-footer>
        <section alef-page-footer-column>...</section>
      </footer>
    `)},render:()=>({template:footer(U)}),play:async({canvasElement:e})=>{let t=part(e,`.alef-page-footer__inner`),n=part(e,`.alef-page-footer__columns`);await R(Math.abs(t.getBoundingClientRect().bottom-n.getBoundingClientRect().bottom-parseFloat(getComputedStyle(t).paddingBottom))).toBeLessThanOrEqual(1)}},Y={name:`Zonder kolommen`,parameters:{controls:{disable:!0},...c(`
      <footer alef-page-footer>
        <div alef-page-footer-bottom>...</div>
      </footer>
    `)},render:()=>({template:footer(W)}),play:async({canvasElement:e})=>{let t=part(e,`[alef-page-footer-bottom]`);await R(getComputedStyle(part(e,`.alef-page-footer__columns`)).display).toBe(`none`),await R(parseFloat(getComputedStyle(t).borderTopWidth)).toBe(0),await R(parseFloat(getComputedStyle(t).paddingTop)).toBe(0)}},X={name:`In de praktijk`,parameters:{controls:{disable:!0},...c(`
      <alef-shell>
        <a alef-skip-link href="#inhoud">Naar de inhoud</a>
        <header alef-page-header alef-shell-header>...</header>
        <main alef-shell-main id="inhoud" tabindex="-1">
          <alef-container>...</alef-container>
        </main>
        <footer alef-page-footer alef-shell-footer>...</footer>
      </alef-shell>
    `)},decorators:[i({imports:[A,M,T,O,E,w,b,v]})],render:()=>({template:`
      <alef-shell>
        <a alef-skip-link href="#inhoud-voet" (click)="$event.preventDefault(); inhoud.focus()">Naar de inhoud</a>
        <header alef-page-header alef-shell-header>${H}${navigation(`Menu boven de pagina`)}</header>
        <div #inhoud alef-shell-main id="inhoud-voet" tabindex="-1">
          <alef-container>
            <alef-stack>
              <h1 alef-heading>Aangifte inkomstenbelasting</h1>
              <p alef-paragraph>Vul de gegevens in en controleer ze voordat u verstuurt. U kunt uw aangifte doen vanaf 1 maart.</p>
              <p alef-paragraph><a alef-link href="#meer">Lees meer over de aangifte</a></p>
            </alef-stack>
          </alef-container>
        </div>
        <footer alef-page-footer alef-shell-footer>${U}${W}</footer>
      </alef-shell>
    `}),play:async({canvasElement:e})=>{let t=B(e),n=e.querySelector(`.alef-shell`),r=t.getByRole(`contentinfo`),i=t.getByRole(`heading`,{level:1}),a=t.getByRole(`heading`,{name:`Contact`});await R(n.lastElementChild).toBe(r),await R(r.getBoundingClientRect().width).toBe(n.getBoundingClientRect().width),await R(Math.abs(a.getBoundingClientRect().left-i.getBoundingClientRect().left)).toBeLessThanOrEqual(1)}},Z={name:`Smal`,parameters:{controls:{disable:!0},...c(G)},render:()=>({template:o(footer(column(`Voorlopigeaanslaginkomstenbelasting`,[`Voorlopigeaanslaginkomstenbelastingherinneringsbericht`,`Bel ons`])+column(`Contact`,[`Stel uw vraag online`])+W),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=Array.from(t.querySelectorAll(`[alef-page-footer-column]`));await R(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of Array.from(t.querySelectorAll(`h2, a`)))await R(e.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right);await R(n[1].getBoundingClientRect().top).toBeGreaterThan(n[0].getBoundingClientRect().bottom)}},Q={name:`Tokens`,parameters:{controls:{disable:!0},...c(`<footer alef-page-footer>…</footer>`)},render:()=>u(f(F,{caption:`Tokens die de CSS van het component gebruikt`,tokenPrefix:V,referencedSummary:`Basis-tokens die het component gebruikt`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.rhc-theme`)??e,n=d(F);await R(n.length).toBeGreaterThan(0);for(let e of n)await R(getComputedStyle(t).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},$=[`Standard`,`WithoutBottom`,`WithoutColumns`,`Practice`,`Narrow`,`Tokens`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: { controls: { disable: true }, ...usage(code) },
  play: async ({ canvasElement }) => {
    const bottomLine = part(canvasElement, '[alef-page-footer-bottom]');

    await expect(canvasElement.querySelectorAll('[alef-page-footer-column]')).toHaveLength(3);
    await expect(parseFloat(getComputedStyle(bottomLine).borderTopWidth)).toBeGreaterThan(0);

    for (const list of within(canvasElement).getAllByRole('list')) {
      await expect(getComputedStyle(list).listStyleType).toBe('none');
    }

    for (const link of within(canvasElement).getAllByRole('link')) {
      await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    }

    await userEvent.tab();

    const first = within(canvasElement).getAllByRole('link')[0];

    await expect(first).toHaveFocus();
    await expect(getComputedStyle(first).outlineStyle).not.toBe('none');
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Zonder onderste regel',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <footer alef-page-footer>
        <section alef-page-footer-column>...</section>
      </footer>
    \`),
  },
  render: () => ({ template: footer(columns) }),
  play: async ({ canvasElement }) => {
    const inner = part(canvasElement, '.alef-page-footer__inner');
    const grid = part(canvasElement, '.alef-page-footer__columns');

    // Onder de kolommen staat alleen de binnenruimte.
    await expect(
      Math.abs(
        inner.getBoundingClientRect().bottom -
          grid.getBoundingClientRect().bottom -
          parseFloat(getComputedStyle(inner).paddingBottom),
      ),
    ).toBeLessThanOrEqual(1);
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Zonder kolommen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <footer alef-page-footer>
        <div alef-page-footer-bottom>...</div>
      </footer>
    \`),
  },
  render: () => ({ template: footer(bottom) }),
  play: async ({ canvasElement }) => {
    const bottomLine = part(canvasElement, '[alef-page-footer-bottom]');

    await expect(getComputedStyle(part(canvasElement, '.alef-page-footer__columns')).display).toBe(
      'none',
    );
    await expect(parseFloat(getComputedStyle(bottomLine).borderTopWidth)).toBe(0);
    await expect(parseFloat(getComputedStyle(bottomLine).paddingTop)).toBe(0);
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-shell>
        <a alef-skip-link href="#inhoud">Naar de inhoud</a>
        <header alef-page-header alef-shell-header>...</header>
        <main alef-shell-main id="inhoud" tabindex="-1">
          <alef-container>...</alef-container>
        </main>
        <footer alef-page-footer alef-shell-footer>...</footer>
      </alef-shell>
    \`),
  },
  decorators: [
    moduleMetadata({
      imports: [
        Shell,
        SkipLink,
        PageHeader,
        NavigationBar,
        NavigationLink,
        Container,
        Stack,
        Paragraph,
      ],
    }),
  ],
  // De klik navigeert niet: dat zou de URL van Storybook veranderen.
  render: () => ({
    template: \`
      <alef-shell>
        <a alef-skip-link href="#inhoud-voet" (click)="$event.preventDefault(); inhoud.focus()">Naar de inhoud</a>
        <header alef-page-header alef-shell-header>\${logo}\${navigation('Menu boven de pagina')}</header>
        <div #inhoud alef-shell-main id="inhoud-voet" tabindex="-1">
          <alef-container>
            <alef-stack>
              <h1 alef-heading>Aangifte inkomstenbelasting</h1>
              <p alef-paragraph>Vul de gegevens in en controleer ze voordat u verstuurt. U kunt uw aangifte doen vanaf 1 maart.</p>
              <p alef-paragraph><a alef-link href="#meer">Lees meer over de aangifte</a></p>
            </alef-stack>
          </alef-container>
        </div>
        <footer alef-page-footer alef-shell-footer>\${columns}\${bottom}</footer>
      </alef-shell>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const shell = canvasElement.querySelector('.alef-shell') as HTMLElement;
    const contentinfo = canvas.getByRole('contentinfo');
    const heading = canvas.getByRole('heading', { level: 1 });
    const columnTitle = canvas.getByRole('heading', { name: 'Contact' });

    await expect(shell.lastElementChild).toBe(contentinfo);
    await expect(contentinfo.getBoundingClientRect().width).toBe(
      shell.getBoundingClientRect().width,
    );
    // Footer en Container lijnen uit.
    await expect(
      Math.abs(columnTitle.getBoundingClientRect().left - heading.getBoundingClientRect().left),
    ).toBeLessThanOrEqual(1);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () => ({
    template: demoFrame(
      footer(
        column('Voorlopigeaanslaginkomstenbelasting', [
          'Voorlopigeaanslaginkomstenbelastingherinneringsbericht',
          'Bel ons',
        ]) +
          column('Contact', ['Stel uw vraag online']) +
          bottom,
      ),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const sections = Array.from(frame.querySelectorAll('[alef-page-footer-column]'));

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const element of Array.from(frame.querySelectorAll('h2, a'))) {
      await expect(element.getBoundingClientRect().right).toBeLessThanOrEqual(
        frame.getBoundingClientRect().right,
      );
    }

    await expect(sections[1].getBoundingClientRect().top).toBeGreaterThan(
      sections[0].getBoundingClientRect().bottom,
    );
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
    ...usage(\`<footer alef-page-footer>…</footer>\`),
  },
  render: () =>
    htmlStory(
      componentTokenTable(pageFooterCss, {
        caption: 'Tokens die de CSS van het component gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het component gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const tokens = componentTokens(pageFooterCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{J as a,L as c,Q as i,X as n,Y as o,q as r,init_page_footer_stories as s,Z as t};