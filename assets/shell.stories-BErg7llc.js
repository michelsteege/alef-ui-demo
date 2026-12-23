import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,c as s,f as c,l,p as u,s as d,u as f}from"./demo-ZXca7VzM.js";import{n as p,t as m}from"./stack-DZzzM-NK.js";import{n as h,t as g}from"./space-O-dBqMPb.js";import{n as _,t as v}from"./container-CLfOvpxE.js";import{n as y,t as b}from"./shell-Coo8pv7d.js";import{n as x,t as S}from"./skip-link-PtKwpj3N.js";var C=t({Gap:()=>F,Narrow:()=>B,Page:()=>z,Standard:()=>P,WithoutAside:()=>L,WithoutHeaderAndFooter:()=>R,WithoutNav:()=>I,__namedExportsOrder:()=>V,default:()=>N}),w,T,E,D,O,k,A,j,M,N,region,P,F,I,L,R,z,B,V;function init_shell_stories(){return(init_shell_stories=e((()=>{r(),a(),h(),c(),_(),x(),p(),y(),n(),{expect:w,userEvent:T,within:E}=__STORYBOOK_MODULE_TEST__,D=s({tag:`div`,attribute:`alef-shell-header`,label:`Header`}),O=s({tag:`div`,attribute:`alef-shell-nav`,label:`Menu`}),k=s({tag:`div`,attribute:`alef-shell-main`,label:`Inhoud`}),A=s({tag:`div`,attribute:`alef-shell-aside`,label:`Zijbalk`}),j=s({tag:`div`,attribute:`alef-shell-footer`,label:`Footer`}),M=`${D}${O}${k}${A}${j}`,N={title:`Templates/Shell`,component:b,decorators:[i({imports:[b]})],argTypes:{gap:{description:`Afstand tussen menu, inhoud en zijbalk, dezelfde trap voor rijen en kolommen.`,control:`select`,options:[...g]}},args:{gap:`lg`},parameters:{...u(`
      <alef-shell>
        <a alef-skip-link href="#inhoud">Naar de inhoud</a>
        <header alef-shell-header>...</header>
        <nav alef-shell-nav>...</nav>
        <main alef-shell-main id="inhoud" tabindex="-1">...</main>
        <aside alef-shell-aside>...</aside>
        <footer alef-shell-footer>...</footer>
      </alef-shell>
    `)},render:e=>({props:e,template:o(f(`<alef-shell [gap]="gap">${M}</alef-shell>`),{inlineSize:`75rem`,caption:`Vlak van 75rem: menu, inhoud en zijbalk naast elkaar`})})},region=(e,t)=>e.querySelector(`[alef-shell-${t}]`),P={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-shell`),n=t.querySelector(`.alef-shell__body`);await w(Array.from(t.children).map(e=>e.getAttribute(`alef-shell-header`)===null?e.getAttribute(`alef-shell-footer`)===null?`body`:`footer`:`header`)).toEqual([`header`,`body`,`footer`]),await w(Array.from(n.children).map(e=>e.getAttributeNames().find(e=>e.startsWith(`alef-shell-`)))).toEqual([`alef-shell-nav`,`alef-shell-main`,`alef-shell-aside`]),e.querySelector(`.alef-demo__frame`).style.maxInlineSize=`none`;let r=[`nav`,`main`,`aside`].map(t=>Math.round(region(e,t).getBoundingClientRect().top));await w(new Set(r).size).toBe(1);let i=getComputedStyle(t);await w(i.display).toBe(`flex`),await w(i.flexDirection).toBe(`column`),await w(getComputedStyle(n).flexWrap).toBe(`wrap`)}},F={name:`Afstand`,parameters:{controls:{disable:!0},...u(`
      <alef-shell gap="sm">...</alef-shell>
      <alef-shell gap="xl">...</alef-shell>
    `)},render:()=>({template:l(g,e=>f(`<alef-shell gap="${e}">${O}${k}${A}</alef-shell>`),e=>`gap="${e}"`)})},I={name:`Zonder menu`,parameters:{controls:{disable:!0},...u(`
      <alef-shell>
        <main alef-shell-main>...</main>
        <aside alef-shell-aside>...</aside>
      </alef-shell>
    `)},render:()=>({template:f(`<alef-shell>${D}${k}${A}${j}</alef-shell>`)}),play:async({canvasElement:e})=>{await w(region(e,`nav`)).toBeNull(),await w(region(e,`main`)).toHaveTextContent(`Inhoud`),await w(region(e,`aside`)).toHaveTextContent(`Zijbalk`)}},L={name:`Zonder zijbalk`,parameters:{controls:{disable:!0},...u(`
      <alef-shell>
        <nav alef-shell-nav>...</nav>
        <main alef-shell-main>...</main>
      </alef-shell>
    `)},render:()=>({template:f(`<alef-shell>${D}${O}${k}${j}</alef-shell>`)}),play:async({canvasElement:e})=>{await w(region(e,`nav`)).toHaveTextContent(`Menu`),await w(region(e,`main`)).toHaveTextContent(`Inhoud`),await w(region(e,`aside`)).toBeNull()}},R={name:`Zonder header en footer`,parameters:{controls:{disable:!0},...u(`
      <alef-shell>
        <nav alef-shell-nav>...</nav>
        <main alef-shell-main>...</main>
        <aside alef-shell-aside>...</aside>
      </alef-shell>
    `)},render:()=>({template:f(`<alef-shell>${O}${k}${A}</alef-shell>`)}),play:async({canvasElement:e})=>{await w(region(e,`header`)).toBeNull(),await w(region(e,`footer`)).toBeNull(),await w(region(e,`main`)).toHaveTextContent(`Inhoud`)}},z={name:`Pagina`,parameters:{controls:{disable:!0},...u(`
      <alef-shell>
        <a alef-skip-link href="#inhoud">Naar de inhoud</a>
        <header alef-shell-header>
          <p>Belastingdienst</p>
        </header>
        <nav alef-shell-nav aria-label="Hoofdmenu">...</nav>
        <main alef-shell-main id="inhoud" tabindex="-1">
          <alef-container>
            <alef-stack>
              <h1>Aangifte</h1>
              <p>...</p>
            </alef-stack>
          </alef-container>
        </main>
        <aside alef-shell-aside aria-label="Hulp">...</aside>
        <footer alef-shell-footer>...</footer>
      </alef-shell>
    `)},decorators:[i({imports:[b,S,v,m]})],render:()=>({template:d(`
      <alef-shell>
        <a alef-skip-link href="#inhoud" (click)="$event.preventDefault(); inhoud.focus()">Naar de inhoud</a>
        <header alef-shell-header class="alef-demo__item alef-demo__region">Belastingdienst</header>
        <nav alef-shell-nav aria-label="Hoofdmenu" class="alef-demo__item alef-demo__region">Menu</nav>
        <main #inhoud alef-shell-main id="inhoud" tabindex="-1">
          <alef-container>
            <alef-stack>
              <h1>Aangifte inkomstenbelasting</h1>
              <p>Vul de gegevens in en controleer ze voordat je verstuurt.</p>
            </alef-stack>
          </alef-container>
        </main>
        <aside alef-shell-aside aria-label="Hulp" class="alef-demo__item alef-demo__region">Zijbalk</aside>
        <footer alef-shell-footer class="alef-demo__item alef-demo__region">Footer</footer>
      </alef-shell>
    `)}),play:async({canvasElement:e})=>{let t=E(e),n=e.querySelector(`.alef-shell`),r=t.getByRole(`link`,{name:`Naar de inhoud`}),i=t.getByRole(`main`);await w(n.firstElementChild).toBe(r),await w(n.children[1]).toHaveAttribute(`alef-shell-header`),await w(n.children[2]).toHaveClass(`alef-shell__body`),await w(n.children[3]).toHaveAttribute(`alef-shell-footer`),await w(i.querySelector(`.alef-container .alef-stack`)).toBeTruthy(),await T.tab(),await w(r).toHaveFocus(),await T.click(r),await w(i).toHaveFocus()}},B={name:`Smal`,parameters:{controls:{disable:!0},...u(`
      <alef-shell>
        <header alef-shell-header>...</header>
        <nav alef-shell-nav>...</nav>
        <main alef-shell-main>...</main>
        <aside alef-shell-aside>...</aside>
        <footer alef-shell-footer>...</footer>
      </alef-shell>
    `)},render:()=>({template:o(f(`<alef-shell>${M}</alef-shell>`),{inlineSize:`320px`,caption:`Vlak van 320px: alle plekken onder elkaar`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.querySelector(`.alef-shell`);await w(n.scrollWidth).toBeLessThanOrEqual(t.clientWidth+1);let r=[`header`,`nav`,`main`,`aside`,`footer`].map(t=>region(e,t).getBoundingClientRect().top);for(let e=1;e<r.length;e++)await w(r[e]).toBeGreaterThan(r[e-1])}},V=[`Standard`,`Gap`,`WithoutNav`,`WithoutAside`,`WithoutHeaderAndFooter`,`Page`,`Narrow`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const shell = canvasElement.querySelector('.alef-shell') as HTMLElement;
    const body = shell.querySelector('.alef-shell__body') as HTMLElement;

    // De volgorde in de DOM is de leesvolgorde: header, body (menu, inhoud, zijbalk), footer.
    await expect(
      Array.from(shell.children).map((child) =>
        child.getAttribute('alef-shell-header') !== null
          ? 'header'
          : child.getAttribute('alef-shell-footer') !== null
            ? 'footer'
            : 'body',
      ),
    ).toEqual(['header', 'body', 'footer']);
    await expect(
      Array.from(body.children).map((child) =>
        child.getAttributeNames().find((name) => name.startsWith('alef-shell-')),
      ),
    ).toEqual(['alef-shell-nav', 'alef-shell-main', 'alef-shell-aside']);

    // In een vlak van 75rem staan menu, inhoud en zijbalk in één rij.
    (canvasElement.querySelector('.alef-demo__frame') as HTMLElement).style.maxInlineSize = 'none';

    const rowTops = ['nav', 'main', 'aside'].map((name) =>
      Math.round((region(canvasElement, name) as HTMLElement).getBoundingClientRect().top),
    );

    await expect(new Set(rowTops).size).toBe(1);

    const styles = getComputedStyle(shell);

    await expect(styles.display).toBe('flex');
    await expect(styles.flexDirection).toBe('column');
    await expect(getComputedStyle(body).flexWrap).toBe('wrap');
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Afstand',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-shell gap="sm">...</alef-shell>
      <alef-shell gap="xl">...</alef-shell>
    \`),
  },
  render: () => ({
    template: demoScale(
      alefSpaceSteps,
      (gap) => demoSurface(\`<alef-shell gap="\${gap}">\${nav}\${main}\${aside}</alef-shell>\`),
      (gap) => \`gap="\${gap}"\`,
    ),
  }),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Zonder menu',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-shell>
        <main alef-shell-main>...</main>
        <aside alef-shell-aside>...</aside>
      </alef-shell>
    \`),
  },
  render: () => ({
    template: demoSurface(\`<alef-shell>\${header}\${main}\${aside}\${footer}</alef-shell>\`),
  }),
  play: async ({ canvasElement }) => {
    await expect(region(canvasElement, 'nav')).toBeNull();
    await expect(region(canvasElement, 'main')).toHaveTextContent('Inhoud');
    await expect(region(canvasElement, 'aside')).toHaveTextContent('Zijbalk');
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Zonder zijbalk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-shell>
        <nav alef-shell-nav>...</nav>
        <main alef-shell-main>...</main>
      </alef-shell>
    \`),
  },
  render: () => ({
    template: demoSurface(\`<alef-shell>\${header}\${nav}\${main}\${footer}</alef-shell>\`),
  }),
  play: async ({ canvasElement }) => {
    await expect(region(canvasElement, 'nav')).toHaveTextContent('Menu');
    await expect(region(canvasElement, 'main')).toHaveTextContent('Inhoud');
    await expect(region(canvasElement, 'aside')).toBeNull();
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Zonder header en footer',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-shell>
        <nav alef-shell-nav>...</nav>
        <main alef-shell-main>...</main>
        <aside alef-shell-aside>...</aside>
      </alef-shell>
    \`),
  },
  render: () => ({
    template: demoSurface(\`<alef-shell>\${nav}\${main}\${aside}</alef-shell>\`),
  }),
  play: async ({ canvasElement }) => {
    await expect(region(canvasElement, 'header')).toBeNull();
    await expect(region(canvasElement, 'footer')).toBeNull();
    await expect(region(canvasElement, 'main')).toHaveTextContent('Inhoud');
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Pagina',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-shell>
        <a alef-skip-link href="#inhoud">Naar de inhoud</a>
        <header alef-shell-header>
          <p>Belastingdienst</p>
        </header>
        <nav alef-shell-nav aria-label="Hoofdmenu">...</nav>
        <main alef-shell-main id="inhoud" tabindex="-1">
          <alef-container>
            <alef-stack>
              <h1>Aangifte</h1>
              <p>...</p>
            </alef-stack>
          </alef-container>
        </main>
        <aside alef-shell-aside aria-label="Hulp">...</aside>
        <footer alef-shell-footer>...</footer>
      </alef-shell>
    \`),
  },
  decorators: [
    moduleMetadata({
      imports: [Shell, SkipLink, Container, Stack],
    }),
  ],
  // De klik navigeert niet: dat zou de URL van Storybook veranderen. De link zet de focus zelf.
  render: () => ({
    template: demoPage(\`
      <alef-shell>
        <a alef-skip-link href="#inhoud" (click)="$event.preventDefault(); inhoud.focus()">Naar de inhoud</a>
        <header alef-shell-header class="alef-demo__item alef-demo__region">Belastingdienst</header>
        <nav alef-shell-nav aria-label="Hoofdmenu" class="alef-demo__item alef-demo__region">Menu</nav>
        <main #inhoud alef-shell-main id="inhoud" tabindex="-1">
          <alef-container>
            <alef-stack>
              <h1>Aangifte inkomstenbelasting</h1>
              <p>Vul de gegevens in en controleer ze voordat je verstuurt.</p>
            </alef-stack>
          </alef-container>
        </main>
        <aside alef-shell-aside aria-label="Hulp" class="alef-demo__item alef-demo__region">Zijbalk</aside>
        <footer alef-shell-footer class="alef-demo__item alef-demo__region">Footer</footer>
      </alef-shell>
    \`),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const shell = canvasElement.querySelector('.alef-shell') as HTMLElement;
    const link = canvas.getByRole('link', { name: 'Naar de inhoud' });
    const main = canvas.getByRole('main');

    // De skiplink is het eerste kind, dan header, body en footer.
    await expect(shell.firstElementChild).toBe(link);
    await expect(shell.children[1]).toHaveAttribute('alef-shell-header');
    await expect(shell.children[2]).toHaveClass('alef-shell__body');
    await expect(shell.children[3]).toHaveAttribute('alef-shell-footer');
    await expect(main.querySelector('.alef-container .alef-stack')).toBeTruthy();

    // Tab komt eerst op de skiplink. De klik zet de focus op main.
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await userEvent.click(link);
    await expect(main).toHaveFocus();
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-shell>
        <header alef-shell-header>...</header>
        <nav alef-shell-nav>...</nav>
        <main alef-shell-main>...</main>
        <aside alef-shell-aside>...</aside>
        <footer alef-shell-footer>...</footer>
      </alef-shell>
    \`),
  },
  render: () => ({
    template: demoFrame(demoSurface(\`<alef-shell>\${regions}</alef-shell>\`), {
      inlineSize: '320px',
      caption: 'Vlak van 320px: alle plekken onder elkaar',
    }),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const shell = frame.querySelector('.alef-shell') as HTMLElement;

    await expect(shell.scrollWidth).toBeLessThanOrEqual(frame.clientWidth + 1);

    // Alles staat onder elkaar, in DOM-volgorde: elke plek begint lager dan de vorige.
    const tops = ['header', 'nav', 'main', 'aside', 'footer'].map(
      (name) => (region(canvasElement, name) as HTMLElement).getBoundingClientRect().top,
    );

    for (let index = 1; index < tops.length; index++) {
      await expect(tops[index]).toBeGreaterThan(tops[index - 1]);
    }
  },
}`,...B.parameters?.docs?.source}}}})))()}export{L as a,init_shell_stories as c,P as i,C as l,B as n,R as o,z as r,I as s,F as t};