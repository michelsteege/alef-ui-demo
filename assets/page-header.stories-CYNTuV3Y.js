import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,i as d,r as f,s as p}from"./token-table-Da4cu57c.js";import{n as m,t as h}from"./heading-COH_HhEI.js";import{n as g,t as _}from"./paragraph-Bq8iBLg0.js";import{n as v,t as y}from"./stack-DZzzM-NK.js";import{n as b,t as x}from"./components-D4I6Wdly.js";import{n as S,t as C}from"./container-CLfOvpxE.js";import{a as w,i as T,n as E,r as D,t as O}from"./navigation-bar-BPqu69y9.js";import{n as k,t as A}from"./shell-Coo8pv7d.js";import{n as j,t as M}from"./skip-link-PtKwpj3N.js";import{n as N,t as P}from"./page-header-D7S_TNoP.js";var F=t({LogoCenter:()=>G,LogoOnly:()=>K,Narrow:()=>Z,Practice:()=>q,Standard:()=>W,Sticky:()=>Y,StickyTest:()=>X,Tokens:()=>Q,__namedExportsOrder:()=>$,default:()=>U}),I,L,R,z,B,V,navigation,header,H,U,lineWidth,W,G,K,q,J,scrollPage,Y,X,Z,Q,$;function init_page_header_stories(){return(init_page_header_stories=e((()=>{r(),a(),s(),l(),p(),S(),m(),D(),g(),k(),j(),v(),w(),P(),b(),n(),{expect:I,userEvent:L,waitFor:R,within:z}=__STORYBOOK_MODULE_TEST__,B=x.components.find(({name:e})=>e===`page-header`)?.tokenPrefix,V=`<a alef-page-header-logo href="#start">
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
  </nav>`,header=(e,t=``)=>`<section><header alef-page-header ${t}>${V}${navigation(e)}</header></section>`,H=`
  <header alef-page-header>
    <a alef-page-header-logo href="/">
      <img src="logo.svg" alt="Naam van de dienst, naar de startpagina" />
    </a>
    <nav alef-navigation-bar aria-label="Hoofdmenu">...</nav>
  </header>
`,U={title:`Organisms/Page header`,component:T,decorators:[i({imports:[T,O,E]})],argTypes:{logoAlign:{description:`De plek van het logo: aan het begin of in het midden.`,control:`inline-radio`,options:[`start`,`center`]},sticky:{description:`Of de header in beeld blijft als de pagina scrolt.`,control:`inline-radio`,options:[`none`,`always`,`scroll-up`]}},args:{logoAlign:`start`,sticky:`none`},parameters:{...c(H)},render:e=>({props:e,template:header(`Hoofdmenu`,`[logoAlign]="logoAlign" [sticky]="sticky"`)})},lineWidth=e=>parseFloat(getComputedStyle(e).borderBottomWidth),W={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`header`),n=z(t).getByRole(`link`,{name:`Voorbeelddienst, naar de startpagina`}),r=z(t).getByRole(`navigation`);await I(lineWidth(t)).toBeGreaterThan(0),await I(lineWidth(r)).toBe(0);let i=n.getBoundingClientRect(),a=r.getBoundingClientRect();t.clientWidth>1e3&&(await I(a.left).toBeGreaterThan(i.right),await I(a.top).toBeLessThan(i.bottom)),await L.tab(),await I(n).toHaveFocus(),await I(getComputedStyle(n).outlineStyle).not.toBe(`none`)}},G={name:`Logo in het midden`,parameters:{controls:{disable:!0},...c(`<header alef-page-header logoAlign="center">...</header>`)},render:()=>({template:header(`Menu bij een logo in het midden`,`logoAlign="center"`)}),play:async({canvasElement:e})=>{let t=e.querySelector(`header`),n=t.querySelector(`[alef-page-header-logo]`),r=t.getBoundingClientRect(),i=n.getBoundingClientRect();await I(Math.abs(i.left-r.left-(r.right-i.right))).toBeLessThanOrEqual(1)}},K={name:`Alleen logo`,parameters:{controls:{disable:!0},...c(`
      <header alef-page-header>
        <a alef-page-header-logo href="/"><img src="logo.svg" alt="..." /></a>
      </header>
    `)},render:()=>({template:`<section><header alef-page-header>${V}</header></section>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`header`),n=t.querySelector(`[alef-page-header-logo]`),r=n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.getBoundingClientRect().bottom-lineWidth(t)-n.getBoundingClientRect().bottom;await I(lineWidth(t)).toBeGreaterThan(0),await I(Math.abs(r-i)).toBeLessThanOrEqual(1)}},q={name:`In de praktijk`,parameters:{controls:{disable:!0},...c(`
      <alef-shell>
        <a alef-skip-link href="#inhoud">Naar de inhoud</a>
        <header alef-page-header alef-shell-header>...</header>
        <main alef-shell-main id="inhoud" tabindex="-1">
          <alef-container>...</alef-container>
        </main>
      </alef-shell>
    `)},decorators:[i({imports:[A,M,C,y,h,_]})],render:()=>({template:`
      <alef-shell>
        <a alef-skip-link href="#inhoud-kop" (click)="$event.preventDefault(); inhoud.focus()">Naar de inhoud</a>
        <header alef-page-header alef-shell-header>${V}${navigation(`Menu in de shell`)}</header>
        <div #inhoud alef-shell-main id="inhoud-kop" tabindex="-1">
          <alef-container>
            <alef-stack>
              <h1 alef-heading>Aangifte inkomstenbelasting</h1>
              <p alef-paragraph>Vul de gegevens in en controleer ze voordat u verstuurt.</p>
            </alef-stack>
          </alef-container>
        </div>
      </alef-shell>
    `}),play:async({canvasElement:e})=>{let t=z(e),n=e.querySelector(`.alef-shell`),r=t.getByRole(`banner`),i=t.getByRole(`heading`,{level:1}),a=e.querySelector(`[alef-page-header-logo]`);await I(n.children[1]).toBe(r),await I(r.getBoundingClientRect().width).toBe(n.getBoundingClientRect().width),await I(Math.abs(a.getBoundingClientRect().left-i.getBoundingClientRect().left)).toBeLessThanOrEqual(1)}},J=`Een lezer leent een boek voor drie weken en brengt het daarna terug. `.repeat(30),scrollPage=(e,t=`24rem`)=>`
  <section class="rhc-theme">
    <div data-area tabindex="0" role="group" aria-label="Voorbeeldpagina, ${e}, ${t}" style="block-size: ${t}; overflow: auto">
      <header alef-page-header sticky="${e}">${V}${navigation(`Menu, ${e}, ${t}`)}</header>
      <alef-container><p alef-paragraph>${J}</p><h2 alef-heading>Boete</h2><p alef-paragraph>${J}</p></alef-container>
    </div>
  </section>`,Y={name:`In beeld blijven`,parameters:{controls:{disable:!0},...c(`<header alef-page-header alef-shell-header sticky="scroll-up">...</header>`)},decorators:[i({imports:[C,h,_]})],render:()=>({template:scrollPage(`scroll-up`)})},X={name:`Test: in beeld blijven`,tags:[`!dev`,`!autodocs`],decorators:[i({imports:[C,h,_]})],render:()=>({template:scrollPage(`scroll-up`)+scrollPage(`always`)+scrollPage(`always`,`8rem`)}),play:async({canvasElement:e})=>{let[t,n,r]=Array.from(e.querySelectorAll(`[data-area]`),e=>{let t=e.querySelector(`header`),n=e.closest(`.rhc-theme`),edge=()=>e.getBoundingClientRect().top;return{area:e,host:t,scroll:t=>e.scrollTo({top:t,behavior:`instant`}),offset:()=>parseFloat(n.style.getPropertyValue(`--alef-sticky-offset`)),inView:()=>R(()=>I(Math.abs(t.getBoundingClientRect().top-edge())).toBeLessThan(1)),away:()=>R(()=>I(t.getBoundingClientRect().bottom-edge()).toBeLessThanOrEqual(1))}});await R(()=>I(t.offset()).toBe(t.host.offsetHeight)),t.scroll(400),await t.away(),await I(t.offset()).toBe(0),t.scroll(300),await t.inView(),await I(t.offset()).toBe(t.host.offsetHeight);let i=z(t.area).getByRole(`heading`,{name:`Boete`});i.scrollIntoView({behavior:`instant`}),i.scrollIntoView({behavior:`instant`}),await I(i.getBoundingClientRect().top-t.area.getBoundingClientRect().top).toBeGreaterThanOrEqual(t.host.offsetHeight-1),t.scroll(100),await t.inView(),t.scroll(600),await t.away(),z(t.host).getByRole(`link`,{name:`Aangifte`}).focus({preventScroll:!0}),await t.inView(),n.scroll(400),await new Promise(e=>setTimeout(e,100)),await n.inView(),await I(n.offset()).toBe(n.host.offsetHeight),r.scroll(400),await r.away()}},Z={name:`Smal`,parameters:{controls:{disable:!0},...c(H)},render:()=>({template:o(header(`Smal menu in de header`,`logoAlign="center"`),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await I(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of Array.from(t.querySelectorAll(`a`)))await I(e.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right)}},Q={name:`Tokens`,parameters:{controls:{disable:!0},...c(`<header alef-page-header>…</header>`)},render:()=>u(f(N,{caption:`Tokens die de CSS van het component gebruikt`,tokenPrefix:B,referencedSummary:`Basis-tokens die het component gebruikt`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.rhc-theme`)??e,n=d(N);await I(n.length).toBeGreaterThan(0);for(let e of n)await I(getComputedStyle(t).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},$=[`Standard`,`LogoCenter`,`LogoOnly`,`Practice`,`Sticky`,`StickyTest`,`Narrow`,`Tokens`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector('header') as HTMLElement;
    const logoLink = within(host).getByRole('link', {
      name: 'Voorbeelddienst, naar de startpagina',
    });
    const nav = within(host).getByRole('navigation');

    // Een lijn onder de header, en geen tweede onder de navigatie.
    await expect(lineWidth(host)).toBeGreaterThan(0);
    await expect(lineWidth(nav)).toBe(0);

    // Het menu staat naast het logo, op dezelfde regel.
    const logoBox = logoLink.getBoundingClientRect();
    const navBox = nav.getBoundingClientRect();

    if (host.clientWidth > 1000) {
      await expect(navBox.left).toBeGreaterThan(logoBox.right);
      await expect(navBox.top).toBeLessThan(logoBox.bottom);
    }

    await userEvent.tab();
    await expect(logoLink).toHaveFocus();
    await expect(getComputedStyle(logoLink).outlineStyle).not.toBe('none');
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Logo in het midden',
  parameters: {
    controls: { disable: true },
    ...usage(\`<header alef-page-header logoAlign="center">...</header>\`),
  },
  render: () => ({ template: header('Menu bij een logo in het midden', 'logoAlign="center"') }),
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector('header') as HTMLElement;
    const link = host.querySelector('[alef-page-header-logo]') as HTMLElement;
    const hostBox = host.getBoundingClientRect();
    const box = link.getBoundingClientRect();

    await expect(
      Math.abs(box.left - hostBox.left - (hostBox.right - box.right)),
    ).toBeLessThanOrEqual(1);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Alleen logo',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <header alef-page-header>
        <a alef-page-header-logo href="/"><img src="logo.svg" alt="..." /></a>
      </header>
    \`),
  },
  render: () => ({ template: \`<section><header alef-page-header>\${logo}</header></section>\` }),
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector('header') as HTMLElement;
    const link = host.querySelector('[alef-page-header-logo]') as HTMLElement;
    const above = link.getBoundingClientRect().top - host.getBoundingClientRect().top;
    const below =
      host.getBoundingClientRect().bottom - lineWidth(host) - link.getBoundingClientRect().bottom;

    await expect(lineWidth(host)).toBeGreaterThan(0);
    await expect(Math.abs(above - below)).toBeLessThanOrEqual(1);
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
      </alef-shell>
    \`),
  },
  decorators: [
    moduleMetadata({
      imports: [Shell, SkipLink, Container, Stack, Heading, Paragraph],
    }),
  ],
  // De klik navigeert niet: dat zou de URL van Storybook veranderen.
  render: () => ({
    template: \`
      <alef-shell>
        <a alef-skip-link href="#inhoud-kop" (click)="$event.preventDefault(); inhoud.focus()">Naar de inhoud</a>
        <header alef-page-header alef-shell-header>\${logo}\${navigation('Menu in de shell')}</header>
        <div #inhoud alef-shell-main id="inhoud-kop" tabindex="-1">
          <alef-container>
            <alef-stack>
              <h1 alef-heading>Aangifte inkomstenbelasting</h1>
              <p alef-paragraph>Vul de gegevens in en controleer ze voordat u verstuurt.</p>
            </alef-stack>
          </alef-container>
        </div>
      </alef-shell>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const shell = canvasElement.querySelector('.alef-shell') as HTMLElement;
    const banner = canvas.getByRole('banner');
    const heading = canvas.getByRole('heading', { level: 1 });
    const logoLink = canvasElement.querySelector('[alef-page-header-logo]') as HTMLElement;

    await expect(shell.children[1]).toBe(banner);
    await expect(banner.getBoundingClientRect().width).toBe(shell.getBoundingClientRect().width);
    // Header en Container lijnen uit.
    await expect(
      Math.abs(logoLink.getBoundingClientRect().left - heading.getBoundingClientRect().left),
    ).toBeLessThanOrEqual(1);
  },
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In beeld blijven',
  parameters: {
    controls: { disable: true },
    ...usage(\`<header alef-page-header alef-shell-header sticky="scroll-up">...</header>\`),
  },
  decorators: [moduleMetadata({ imports: [Container, Heading, Paragraph] })],
  render: () => ({ template: scrollPage('scroll-up') }),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Test: in beeld blijven',
  tags: ['!dev', '!autodocs'],
  decorators: [moduleMetadata({ imports: [Container, Heading, Paragraph] })],
  render: () => ({
    template: scrollPage('scroll-up') + scrollPage('always') + scrollPage('always', '8rem'),
  }),
  play: async ({ canvasElement }) => {
    const [up, always, low] = Array.from(
      canvasElement.querySelectorAll<HTMLElement>('[data-area]'),
      (area) => {
        const host = area.querySelector('header')!;
        const theme = area.closest<HTMLElement>('.rhc-theme')!;
        const edge = (): number => area.getBoundingClientRect().top;

        return {
          area,
          host,
          scroll: (top: number): void => area.scrollTo({ top, behavior: 'instant' }),
          offset: (): number => parseFloat(theme.style.getPropertyValue('--alef-sticky-offset')),
          inView: (): Promise<void> =>
            waitFor(() =>
              expect(Math.abs(host.getBoundingClientRect().top - edge())).toBeLessThan(1),
            ),
          away: (): Promise<void> =>
            waitFor(() =>
              expect(host.getBoundingClientRect().bottom - edge()).toBeLessThanOrEqual(1),
            ),
        };
      },
    );

    // Omlaag: weg, en wat eronder plakt krijgt de ruimte. Omhoog: terug.
    await waitFor(() => expect(up.offset()).toBe(up.host.offsetHeight));
    up.scroll(400);
    await up.away();
    await expect(up.offset()).toBe(0);
    up.scroll(300);
    await up.inView();
    await expect(up.offset()).toBe(up.host.offsetHeight);

    // Een kop komt niet onder de header terecht.
    const heading = within(up.area).getByRole('heading', { name: 'Boete' });

    heading.scrollIntoView({ behavior: 'instant' });
    heading.scrollIntoView({ behavior: 'instant' });
    await expect(
      heading.getBoundingClientRect().top - up.area.getBoundingClientRect().top,
    ).toBeGreaterThanOrEqual(up.host.offsetHeight - 1);

    // Wie met Tab in de verborgen header komt, ziet hem.
    up.scroll(100);
    await up.inView();
    up.scroll(600);
    await up.away();
    within(up.host).getByRole('link', { name: 'Aangifte' }).focus({ preventScroll: true });
    await up.inView();

    always.scroll(400);
    await new Promise((resolve) => setTimeout(resolve, 100));
    await always.inView();
    await expect(always.offset()).toBe(always.host.offsetHeight);

    // Neemt de header te veel van een laag venster, dan gaat hij ook met always weg.
    low.scroll(400);
    await low.away();
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () => ({
    template: demoFrame(header('Smal menu in de header', 'logoAlign="center"'), {
      inlineSize: '320px',
      caption: '320 px',
    }),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const element of Array.from(frame.querySelectorAll('a'))) {
      await expect(element.getBoundingClientRect().right).toBeLessThanOrEqual(
        frame.getBoundingClientRect().right,
      );
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
    ...usage(\`<header alef-page-header>…</header>\`),
  },
  render: () =>
    htmlStory(
      componentTokenTable(pageHeaderCss, {
        caption: 'Tokens die de CSS van het component gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het component gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const tokens = componentTokens(pageHeaderCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{W as a,init_page_header_stories as c,q as i,F as l,K as n,Y as o,Z as r,Q as s,G as t};