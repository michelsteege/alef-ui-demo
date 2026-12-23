import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,i as d,r as f,s as p}from"./token-table-Da4cu57c.js";import{n as m,t as h}from"./components-D4I6Wdly.js";import{a as g,i as _,n as v,r as y,t as b}from"./navigation-bar-BPqu69y9.js";import{n as x,t as S}from"./navigation-bar--09WWp5k.js";var C=t({Collapsible:()=>z,CollapsibleWide:()=>V,CurrentPage:()=>N,Focused:()=>P,InPageHeader:()=>H,MotionTest:()=>B,Narrow:()=>L,Practice:()=>I,Standard:()=>M,Tokens:()=>U,WithEndGroup:()=>F,__namedExportsOrder:()=>W,default:()=>j}),w,T,E,D,O,k,list,bar,A,j,links,M,N,P,F,I,L,R,collapsible,stayOnPage,menuButton,z,B,V,H,U,W;function init_navigation_bar_stories(){return(init_navigation_bar_stories=e((()=>{r(),a(),s(),l(),p(),g(),y(),S(),m(),n(),{expect:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O=h.components.find(({name:e})=>e===`navigation-bar`)?.tokenPrefix,k=[`Start`,`Aangifte`,`Toeslagen`,`Betalen`,`Contact`],list=(e,t)=>`<ul>${e.map(e=>`<li><a alef-navigation-link href="#${e.toLowerCase().replaceAll(` `,`-`)}"${e===t?` aria-current="page"`:``}>${e}</a></li>`).join(``)}</ul>`,bar=(e,t)=>`<nav alef-navigation-bar aria-label="${e}">${t}</nav>`,A=`
  <nav alef-navigation-bar aria-label="Hoofdmenu">
    <ul>
      <li><a alef-navigation-link href="/" aria-current="page">Start</a></li>
      <li><a alef-navigation-link href="/aangifte">Aangifte</a></li>
    </ul>
  </nav>
`,j={title:`Molecules/Navigation bar`,component:b,decorators:[i({imports:[b,v,_]})],parameters:{...c(A)},render:()=>({template:bar(`Hoofdmenu`,list(k))})},links=e=>D(e).getAllByRole(`link`),M={name:`Standaard`,parameters:{controls:{disable:!0},...c(A)},play:async({canvasElement:e})=>{let t=D(e);await w(t.getByRole(`navigation`,{name:`Hoofdmenu`})).toHaveClass(`alef-navigation-bar`),await w(t.getByRole(`list`)).toBeVisible(),await w(getComputedStyle(t.getByRole(`list`)).listStyleType).toBe(`none`),await w(links(e)).toHaveLength(k.length);for(let t of links(e))await w(t.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);await T.tab(),await w(links(e)[0]).toHaveFocus()}},N={name:`Huidige pagina`,parameters:{...c(`
      <a alef-navigation-link routerLink="/aangifte" routerLinkActive ariaCurrentWhenActive="page">
        Aangifte
      </a>
    `)},render:()=>({template:bar(`Menu met huidige pagina`,list(k,`Aangifte`))}),play:async({canvasElement:e})=>{let t=D(e).getByRole(`link`,{current:`page`}),n=links(e)[0];await w(t).toHaveTextContent(`Aangifte`),await w(Number(getComputedStyle(t).fontWeight)).toBeGreaterThan(Number(getComputedStyle(n).fontWeight)),await w(parseFloat(getComputedStyle(t).borderBottomWidth)).toBeGreaterThan(0),await w(getComputedStyle(n).borderBottomColor).toBe(`rgba(0, 0, 0, 0)`),await w(getComputedStyle(t).borderBottomColor).not.toBe(`rgba(0, 0, 0, 0)`)}},P={name:`Met focus`,parameters:{...c(A)},render:()=>({template:bar(`Menu met focus`,list(k,`Start`))}),play:async({canvasElement:e})=>{let[t]=links(e);await T.tab(),await w(t).toHaveFocus(),await w(getComputedStyle(t).outlineStyle).not.toBe(`none`),await w(parseFloat(getComputedStyle(t).outlineWidth)).toBeGreaterThan(0)}},F={name:`Met groep aan het einde`,parameters:{...c(`
      <nav alef-navigation-bar aria-label="Hoofdmenu">
        <ul>
          <li><a alef-navigation-link href="/">Start</a></li>
          <li><a alef-navigation-link href="/aangifte">Aangifte</a></li>
        </ul>
        <ul>
          <li><a alef-navigation-link href="/inloggen">Inloggen</a></li>
        </ul>
      </nav>
    `)},render:()=>({template:bar(`Menu met inloggen`,list([`Start`,`Aangifte`])+list([`Inloggen`]))}),play:async({canvasElement:e})=>{let t=D(e).getByRole(`navigation`),n=D(e).getByRole(`link`,{name:`Inloggen`});await w(Math.abs(t.getBoundingClientRect().right-n.getBoundingClientRect().right)).toBeLessThanOrEqual(1)}},I={name:`In de praktijk`,parameters:{...c(A)},render:()=>({template:bar(`Menu Mijn gegevens`,list([`Overzicht`,`Inkomstenbelasting`,`Toeslagen`,`Berichten`],`Toeslagen`)+list([`Uitloggen`]))}),play:async({canvasElement:e})=>{await w(D(e).getByRole(`link`,{current:`page`})).toHaveTextContent(`Toeslagen`)}},L={name:`Smal`,parameters:{...c(A)},render:()=>({template:o(bar(`Smal menu`,list([`Start`,`Voorlopigeaanslaginkomstenbelastingherinneringsbericht`,`Toeslagen`,`Betalen en ontvangen`,`Contact`],`Start`)+list([`Inloggen`])),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let n of links(e))await w(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right);let n=links(e).map(e=>Math.round(e.getBoundingClientRect().top));await w(new Set(n).size).toBeGreaterThan(1)}},R=`
  <nav alef-navigation-bar aria-label="Hoofdmenu" menuLabel="Menu">
    <ul>
      <li><a alef-navigation-link href="/" aria-current="page">Start</a></li>
      <li><a alef-navigation-link href="/aangifte">Aangifte</a></li>
    </ul>
    <ul>
      <li><a alef-navigation-link href="/uitloggen">Uitloggen</a></li>
    </ul>
  </nav>
`,collapsible=e=>`<nav alef-navigation-bar aria-label="${e}" menuLabel="Menu">${list(k,`Aangifte`)+list([`Uitloggen`])}</nav>`,stayOnPage=e=>e.addEventListener(`click`,e=>{e.target.closest(`a`)&&e.preventDefault()}),menuButton=e=>D(e).getByRole(`button`,{name:`Menu`}),z={name:`Inklapbaar`,parameters:{controls:{disable:!0},...c(R)},render:()=>({template:o(collapsible(`Inklapbaar menu`),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=D(e),n=e.querySelector(`.alef-demo__frame`);stayOnPage(e),await E(()=>w(menuButton(e)).toBeVisible());let r=menuButton(e),i=e.querySelector(`#${r.getAttribute(`aria-controls`)}`);await w(r).toHaveAttribute(`aria-expanded`,`false`),await w(r).toHaveAttribute(`type`,`button`),await w(i).not.toBeVisible(),await w(t.queryAllByRole(`link`)).toHaveLength(0),await w(r.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),r.focus(),await T.tab(),await w(i.contains(e.ownerDocument.activeElement)).toBe(!1),await T.click(r),await w(r).toHaveAttribute(`aria-expanded`,`true`),await w(r).toHaveTextContent(`Menu`);let a=t.getAllByRole(`link`);await w(a).toHaveLength(k.length+1),await w(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth);let o=i.closest(`nav`).getBoundingClientRect().width;for(let[e,t]of a.entries())await w(Math.abs(t.getBoundingClientRect().width-o)).toBeLessThanOrEqual(1),await w(t.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),e>0&&await w(t.getBoundingClientRect().top).toBeGreaterThanOrEqual(a[e-1].getBoundingClientRect().bottom-1);let s=t.getByRole(`link`,{current:`page`});await w(parseFloat(getComputedStyle(s).borderLeftWidth)).toBeGreaterThan(0),await w(getComputedStyle(a[0]).borderLeftWidth).toBe(`0px`),a[1].focus(),await T.keyboard(`{Escape}`),await w(r).toHaveAttribute(`aria-expanded`,`false`),await w(r).toHaveFocus(),await w(i).not.toBeVisible(),await T.keyboard(`{Enter}`),await w(r).toHaveAttribute(`aria-expanded`,`true`),await T.tab(),await w(t.getAllByRole(`link`)[0]).toHaveFocus(),await T.tab({shift:!0}),await T.keyboard(` `),await w(r).toHaveAttribute(`aria-expanded`,`false`),await T.click(r),await T.click(t.getByRole(`link`,{name:`Toeslagen`})),await w(r).toHaveAttribute(`aria-expanded`,`false`),await w(r).toHaveFocus(),await w(i).not.toBeVisible()}},B={name:`Test: beweging`,tags:[`!dev`,`!autodocs`],render:z.render,play:async({canvasElement:e})=>{await E(()=>w(menuButton(e)).toBeVisible());let t=menuButton(e),n=e.querySelector(`#${t.getAttribute(`aria-controls`)}`);await w(n.getAnimations()).toHaveLength(0),await T.click(t),await E(()=>w(n.getAnimations()).toHaveLength(2)),await Promise.all(n.getAnimations().map(e=>e.finished)),await w(getComputedStyle(n).opacity).toBe(`1`),await T.click(t),await w(n).not.toBeVisible(),await w(n.getAnimations()).toHaveLength(0)}},V={name:`Inklapbaar op breed`,parameters:{controls:{disable:!0},...c(R)},render:()=>({template:o(collapsible(`Inklapbaar menu op breed`),{inlineSize:`48rem`,caption:`48rem`})}),play:async({canvasElement:e})=>{let t=D(e),n=e.querySelector(`.alef-demo__frame`),r=e.querySelector(`.alef-navigation-bar__toggle`),i=n.style.inlineSize;n.style.maxInlineSize=`none`,await E(()=>w(e.querySelector(`nav`)).toHaveClass(`alef-navigation-bar--ready`)),await w(r).not.toBeVisible(),await w(t.queryByRole(`button`)).toBeNull(),await w(t.getAllByRole(`link`)).toHaveLength(k.length+1),await T.tab(),await w(t.getAllByRole(`link`)[0]).toHaveFocus(),t.getAllByRole(`link`)[0].blur(),n.style.inlineSize=`320px`,await E(()=>w(r).toBeVisible()),await w(t.queryAllByRole(`link`)).toHaveLength(0),await T.click(r),await w(t.getAllByRole(`link`)).toHaveLength(k.length+1),n.style.inlineSize=i,await E(()=>w(r).not.toBeVisible());let[a,o]=t.getAllByRole(`link`);await w(o.getBoundingClientRect().top).toBe(a.getBoundingClientRect().top),a.focus(),await T.keyboard(`{Escape}`),await w(a).toHaveFocus()}},H={name:`Inklapbaar in de page header`,parameters:{controls:{disable:!0},...c(`
      <header alef-page-header>
        <a alef-page-header-logo href="/">…</a>
        <nav alef-navigation-bar aria-label="Hoofdmenu" menuLabel="Menu">…</nav>
      </header>
    `)},render:()=>({template:[`48rem`,`320px`].map(e=>o(`<section><header alef-page-header>
            <a alef-page-header-logo href="#start">Voorbeelddienst</a>
            ${collapsible(`Menu in de header van ${e}`)}
          </header></section>`,{inlineSize:e,caption:e})).join(``)}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`.alef-demo__frame`));t[0].style.maxInlineSize=`none`;for(let e of t){let t=e.querySelector(`header`),n=e.querySelector(`nav`),r=t.querySelector(`.alef-page-header__inner`),i=2*parseFloat(getComputedStyle(r).paddingInlineStart),a=-2*parseFloat(getComputedStyle(n).marginInlineStart);await E(()=>w(n).toHaveClass(`alef-navigation-bar--ready`)),await w(Math.abs(n.getBoundingClientRect().width-(r.clientWidth-i+a))).toBeLessThanOrEqual(1),await w(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth)}let[n,r]=t;await w(D(n).queryByRole(`button`)).toBeNull(),await w(D(n).getAllByRole(`link`)).toHaveLength(k.length+2),await w(menuButton(r)).toBeVisible();let i=menuButton(r).querySelector(`alef-icon`),a=r.querySelector(`[alef-page-header-logo]`);await w(Math.abs(i.getBoundingClientRect().left-a.getBoundingClientRect().left)).toBeLessThanOrEqual(2)}},U={name:`Tokens`,parameters:{controls:{disable:!0},...c(`<nav alef-navigation-bar aria-label="Hoofdmenu">…</nav>`)},render:()=>u(f(x,{caption:`Tokens die de CSS van het component gebruikt`,tokenPrefix:O,referencedSummary:`Basis-tokens die het component gebruikt`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.rhc-theme`)??e,n=d(x);await w(n.length).toBeGreaterThan(0);for(let e of n)await w(getComputedStyle(t).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},W=[`Standard`,`CurrentPage`,`Focused`,`WithEndGroup`,`Practice`,`Narrow`,`Collapsible`,`MotionTest`,`CollapsibleWide`,`InPageHeader`,`Tokens`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: { controls: { disable: true }, ...usage(code) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('navigation', { name: 'Hoofdmenu' })).toHaveClass(
      'alef-navigation-bar',
    );
    await expect(canvas.getByRole('list')).toBeVisible();
    await expect(getComputedStyle(canvas.getByRole('list')).listStyleType).toBe('none');
    await expect(links(canvasElement)).toHaveLength(items.length);

    for (const link of links(canvasElement)) {
      await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }

    await userEvent.tab();
    await expect(links(canvasElement)[0]).toHaveFocus();
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Huidige pagina',
  parameters: {
    ...usage(\`
      <a alef-navigation-link routerLink="/aangifte" routerLinkActive ariaCurrentWhenActive="page">
        Aangifte
      </a>
    \`),
  },
  render: () => ({ template: bar('Menu met huidige pagina', list(items, 'Aangifte')) }),
  play: async ({ canvasElement }) => {
    const current = within(canvasElement).getByRole('link', { current: 'page' });
    const other = links(canvasElement)[0];

    // Vet en een lijn eronder, dus niet alleen kleur.
    await expect(current).toHaveTextContent('Aangifte');
    await expect(Number(getComputedStyle(current).fontWeight)).toBeGreaterThan(
      Number(getComputedStyle(other).fontWeight),
    );
    await expect(parseFloat(getComputedStyle(current).borderBottomWidth)).toBeGreaterThan(0);
    // De andere links hebben dezelfde lijn, maar onzichtbaar: zo verspringt de tekst niet.
    await expect(getComputedStyle(other).borderBottomColor).toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(current).borderBottomColor).not.toBe('rgba(0, 0, 0, 0)');
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Met focus',
  parameters: { ...usage(code) },
  render: () => ({ template: bar('Menu met focus', list(items, 'Start')) }),
  play: async ({ canvasElement }) => {
    const [first] = links(canvasElement);

    await userEvent.tab();
    await expect(first).toHaveFocus();
    await expect(getComputedStyle(first).outlineStyle).not.toBe('none');
    await expect(parseFloat(getComputedStyle(first).outlineWidth)).toBeGreaterThan(0);
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Met groep aan het einde',
  parameters: {
    ...usage(\`
      <nav alef-navigation-bar aria-label="Hoofdmenu">
        <ul>
          <li><a alef-navigation-link href="/">Start</a></li>
          <li><a alef-navigation-link href="/aangifte">Aangifte</a></li>
        </ul>
        <ul>
          <li><a alef-navigation-link href="/inloggen">Inloggen</a></li>
        </ul>
      </nav>
    \`),
  },
  render: () => ({
    template: bar('Menu met inloggen', list(['Start', 'Aangifte']) + list(['Inloggen'])),
  }),
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation');
    const login = within(canvasElement).getByRole('link', { name: 'Inloggen' });

    await expect(
      Math.abs(nav.getBoundingClientRect().right - login.getBoundingClientRect().right),
    ).toBeLessThanOrEqual(1);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: { ...usage(code) },
  render: () => ({
    template: bar(
      'Menu Mijn gegevens',
      list(['Overzicht', 'Inkomstenbelasting', 'Toeslagen', 'Berichten'], 'Toeslagen') +
        list(['Uitloggen']),
    ),
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link', { current: 'page' })).toHaveTextContent(
      'Toeslagen',
    );
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { ...usage(code) },
  render: () => ({
    template: demoFrame(
      bar(
        'Smal menu',
        list(
          [
            'Start',
            'Voorlopigeaanslaginkomstenbelastingherinneringsbericht',
            'Toeslagen',
            'Betalen en ontvangen',
            'Contact',
          ],
          'Start',
        ) + list(['Inloggen']),
      ),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const link of links(canvasElement)) {
      await expect(link.getBoundingClientRect().right).toBeLessThanOrEqual(
        frame.getBoundingClientRect().right,
      );
    }

    // De links staan op meer dan een regel.
    const tops = links(canvasElement).map((link) => Math.round(link.getBoundingClientRect().top));

    await expect(new Set(tops).size).toBeGreaterThan(1);
  },
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Inklapbaar',
  parameters: { controls: { disable: true }, ...usage(collapsibleCode) },
  render: () => ({
    template: demoFrame(collapsible('Inklapbaar menu'), {
      inlineSize: '320px',
      caption: '320 px',
    }),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    stayOnPage(canvasElement);
    await waitFor(() => expect(menuButton(canvasElement)).toBeVisible());

    const button = menuButton(canvasElement);
    const menu = canvasElement.querySelector(\`#\${button.getAttribute('aria-controls')}\`)!;

    // Dicht: de links zijn niet in de toegankelijkheidsboom en niet in de tabvolgorde.
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveAttribute('type', 'button');
    await expect(menu).not.toBeVisible();
    await expect(canvas.queryAllByRole('link')).toHaveLength(0);
    await expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    button.focus();
    await userEvent.tab();
    await expect(menu.contains(canvasElement.ownerDocument.activeElement)).toBe(false);

    // Open met een klik.
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(button).toHaveTextContent('Menu');

    const all = canvas.getAllByRole('link');

    await expect(all).toHaveLength(items.length + 1);
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    // Onder elkaar, over de volle breedte, ook de tweede lijst.
    const width = menu.closest('nav')!.getBoundingClientRect().width;

    for (const [index, link] of all.entries()) {
      await expect(Math.abs(link.getBoundingClientRect().width - width)).toBeLessThanOrEqual(1);
      await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
      if (index > 0) {
        await expect(link.getBoundingClientRect().top).toBeGreaterThanOrEqual(
          all[index - 1].getBoundingClientRect().bottom - 1,
        );
      }
    }

    // De huidige pagina heeft een lijn aan het begin.
    const current = canvas.getByRole('link', { current: 'page' });

    await expect(parseFloat(getComputedStyle(current).borderLeftWidth)).toBeGreaterThan(0);
    // Alleen die link: in Windows Hoog contrast zou ook een doorzichtige lijn te zien zijn.
    await expect(getComputedStyle(all[0]).borderLeftWidth).toBe('0px');

    // Escape sluit en zet de focus op de knop.
    all[1].focus();
    await userEvent.keyboard('{Escape}');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveFocus();
    await expect(menu).not.toBeVisible();

    // Open en dicht met het toetsenbord.
    await userEvent.keyboard('{Enter}');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await userEvent.tab();
    await expect(canvas.getAllByRole('link')[0]).toHaveFocus();
    await userEvent.tab({ shift: true });
    await userEvent.keyboard(' ');
    await expect(button).toHaveAttribute('aria-expanded', 'false');

    // Een klik op een link sluit het menu.
    await userEvent.click(button);
    await userEvent.click(canvas.getByRole('link', { name: 'Toeslagen' }));
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveFocus();
    await expect(menu).not.toBeVisible();
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Test: beweging',
  tags: ['!dev', '!autodocs'],
  render: Collapsible.render,
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(menuButton(canvasElement)).toBeVisible());

    const button = menuButton(canvasElement);
    const menu = canvasElement.querySelector<HTMLElement>(
      \`#\${button.getAttribute('aria-controls')}\`,
    )!;

    await expect(menu.getAnimations()).toHaveLength(0);
    await userEvent.click(button);
    await waitFor(() => expect(menu.getAnimations()).toHaveLength(2));
    await Promise.all(menu.getAnimations().map((animation) => animation.finished));
    await expect(getComputedStyle(menu).opacity).toBe('1');

    // Sluiten is direct.
    await userEvent.click(button);
    await expect(menu).not.toBeVisible();
    await expect(menu.getAnimations()).toHaveLength(0);
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Inklapbaar op breed',
  parameters: { controls: { disable: true }, ...usage(collapsibleCode) },
  render: () => ({
    template: demoFrame(collapsible('Inklapbaar menu op breed'), {
      inlineSize: '48rem',
      caption: '48rem',
    }),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const toggle = canvasElement.querySelector('.alef-navigation-bar__toggle') as HTMLElement;
    const wide = frame.style.inlineSize;

    // Het kader mag hier niet krimpen met het venster van de test.
    frame.style.maxInlineSize = 'none';
    await waitFor(() =>
      expect(canvasElement.querySelector('nav')).toHaveClass('alef-navigation-bar--ready'),
    );

    // Breed: geen knop, ook niet te focussen, en de links staan er terwijl het menu 'dicht' is.
    await expect(toggle).not.toBeVisible();
    await expect(canvas.queryByRole('button')).toBeNull();
    await expect(canvas.getAllByRole('link')).toHaveLength(items.length + 1);
    await userEvent.tab();
    await expect(canvas.getAllByRole('link')[0]).toHaveFocus();
    canvas.getAllByRole('link')[0].blur();

    // Smal: de knop komt, de links gaan weg.
    frame.style.inlineSize = '320px';
    await waitFor(() => expect(toggle).toBeVisible());
    await expect(canvas.queryAllByRole('link')).toHaveLength(0);
    await userEvent.click(toggle);
    await expect(canvas.getAllByRole('link')).toHaveLength(items.length + 1);

    // En terug: de links naast elkaar, zonder knop.
    frame.style.inlineSize = wide;
    await waitFor(() => expect(toggle).not.toBeVisible());

    const [first, second] = canvas.getAllByRole('link');

    await expect(second.getBoundingClientRect().top).toBe(first.getBoundingClientRect().top);

    // Escape doet breed niets met de balk.
    first.focus();
    await userEvent.keyboard('{Escape}');
    await expect(first).toHaveFocus();
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Inklapbaar in de page header',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <header alef-page-header>
        <a alef-page-header-logo href="/">…</a>
        <nav alef-navigation-bar aria-label="Hoofdmenu" menuLabel="Menu">…</nav>
      </header>
    \`),
  },
  // Een section rond de header: zo staan er op de docs-pagina niet meer banner-landmarks.
  render: () => ({
    template: ['48rem', '320px']
      .map((inlineSize) =>
        demoFrame(
          \`<section><header alef-page-header>
            <a alef-page-header-logo href="#start">Voorbeelddienst</a>
            \${collapsible(\`Menu in de header van \${inlineSize}\`)}
          </header></section>\`,
          { inlineSize, caption: inlineSize },
        ),
      )
      .join(''),
  }),
  play: async ({ canvasElement }) => {
    const frames = Array.from(canvasElement.querySelectorAll<HTMLElement>('.alef-demo__frame'));

    frames[0].style.maxInlineSize = 'none';

    for (const frame of frames) {
      const header = frame.querySelector('header')!;
      const nav = frame.querySelector('nav')!;
      const inner = header.querySelector('.alef-page-header__inner')!;
      const room = 2 * parseFloat(getComputedStyle(inner).paddingInlineStart);
      const own = -2 * parseFloat(getComputedStyle(nav).marginInlineStart);

      // De balk vult de inhoud van de header, met zijn eigen binnenruimte erbuiten.
      await waitFor(() => expect(nav).toHaveClass('alef-navigation-bar--ready'));
      await expect(
        Math.abs(nav.getBoundingClientRect().width - (inner.clientWidth - room + own)),
      ).toBeLessThanOrEqual(1);
      await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    }

    const [wide, narrow] = frames;

    await expect(within(wide).queryByRole('button')).toBeNull();
    await expect(within(wide).getAllByRole('link')).toHaveLength(items.length + 2);
    await expect(menuButton(narrow)).toBeVisible();

    // De tekst van de knop begint op dezelfde lijn als het logo.
    const button = menuButton(narrow);
    const icon = button.querySelector('alef-icon')!;
    const logo = narrow.querySelector('[alef-page-header-logo]')!;

    await expect(
      Math.abs(icon.getBoundingClientRect().left - logo.getBoundingClientRect().left),
    ).toBeLessThanOrEqual(2);
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
    ...usage(\`<nav alef-navigation-bar aria-label="Hoofdmenu">…</nav>\`),
  },
  render: () =>
    htmlStory(
      componentTokenTable(navigationBarCss, {
        caption: 'Tokens die de CSS van het component gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die het component gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const tokens = componentTokens(navigationBarCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...U.parameters?.docs?.source}}}})))()}export{H as a,M as c,init_navigation_bar_stories as d,C as f,P as i,U as l,V as n,L as o,N as r,I as s,z as t,F as u};