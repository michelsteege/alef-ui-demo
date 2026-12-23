import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as u,f as d,i as f,p,t as m}from"./demo-ZXca7VzM.js";import{_ as h,g,i as _,r as v,s as y}from"./token-table-Da4cu57c.js";import{n as b,t as x}from"./stack-DZzzM-NK.js";import{n as S,t as C}from"./grid-CBrtVpuR.js";import{n as w,t as T}from"./image-D6hdmPZ-.js";import{n as E,t as D}from"./image-BGqw4pe5.js";var O=t({Broken:()=>K,DevMode:()=>X,Fit:()=>W,InGrid:()=>q,Narrow:()=>J,Ratios:()=>U,Rounded:()=>G,Standard:()=>H,Tokens:()=>Z,__namedExportsOrder:()=>Q,default:()=>V}),k,A,j,M,N,picture,P,F,I,L,R,z,B,rootOf,tokenValue,images,loaded,ratioOf,V,H,U,W,G,K,q,J,Y,X,Z,Q;function init_image_stories(){return(init_image_stories=e((()=>{s(),l(),i(),a(),d(),h(),y(),S(),b(),w(),E(),o(),{expect:k,fn:A,spyOn:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,picture=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}"><rect width="100%" height="100%" fill="#cde4f4"/><circle cx="${e*.75}" cy="${t*.3}" r="${t*.12}" fill="#f4c542"/><path d="M0 ${t*.75}Q${e*.3} ${t*.45} ${e*.6} ${t*.75}T${e} ${t*.65}V${t}H0Z" fill="#4f8a5b"/><rect x="4" y="4" width="${e-8}" height="${t-8}" fill="none" stroke="#154273" stroke-width="8"/></svg>`)}`,P=picture(800,450),F=picture(800,600),I=picture(600,800),L=`data:image/png;base64,AAAA`,R=`Getekend landschap met een zon boven groene heuvels`,z=`Kaart van de looproute van het station naar de ingang van het kantoor`,B=[`16/9`,`4/3`,`3/2`,`1/1`],rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),images=e=>Array.from(e.querySelectorAll(`img`)),loaded=async e=>{await M(()=>k(images(e).every(e=>e.complete&&e.naturalWidth>0)).toBe(!0))},ratioOf=e=>{let{width:t,height:n}=e.getBoundingClientRect();return t/n},V={title:`Atoms/Image`,component:T,decorators:[c({imports:[T,C,x]})],parameters:{...p(`
      <img alef-image src="/kantoor.jpg" alt="Het kantoor in Utrecht" width="800" height="600" />
    `)},argTypes:{ratio:{description:`Een vaste verhouding. Leeg is de eigen verhouding van de afbeelding.`,control:`select`,options:[void 0,...B]},fit:{description:"Bijsnijden (`cover`) of helemaal tonen (`contain`) bij een andere verhouding.",control:`inline-radio`,options:[`cover`,`contain`]},rounded:{description:`Afgeronde hoeken uit het thema.`,control:`boolean`}},args:{ratio:void 0,fit:`cover`,rounded:!1},render:e=>({props:e,template:`<img alef-image src="${F}" alt="${R}" width="800" height="600" [ratio]="ratio" [fit]="fit" [rounded]="rounded" />`})},H={name:`Standaard`,play:async({canvasElement:e})=>{await loaded(e);let t=N(e).getByRole(`img`,{name:R}),n=getComputedStyle(t);await k(n.display).toBe(`block`),await k(n.marginTop).toBe(`0px`),await k(t.getBoundingClientRect().width).toBeLessThanOrEqual(t.parentElement.getBoundingClientRect().width),await k(ratioOf(t)).toBeCloseTo(4/3,1)}},U={name:`Verhoudingen`,parameters:{controls:{disable:!0},...p(`
      <img alef-image src="/kantoor.jpg" alt="Het kantoor" width="800" height="600" ratio="16/9" />
      <img alef-image src="/kantoor.jpg" alt="Het kantoor" width="800" height="600" ratio="1/1" />
    `)},render:()=>({template:`<alef-grid minColumn="sm">${B.map(e=>`<div>${m(`ratio="${e}"`)}<img alef-image src="${F}" alt="${R}" width="800" height="600" ratio="${e}" /></div>`).join(``)}</alef-grid>`}),play:async({canvasElement:e})=>{await loaded(e);let t=images(e);for(let[e,n]of B.entries()){let[r,i]=n.split(`/`).map(Number);await k(ratioOf(t[e]),n).toBeCloseTo(r/i,1)}}},W={name:`Passend maken`,parameters:{controls:{disable:!0},...p(`
      <img alef-image src="/staand.jpg" alt="…" width="600" height="800" ratio="16/9" />
      <img alef-image src="/staand.jpg" alt="…" width="600" height="800" ratio="16/9" fit="contain" />
    `)},render:()=>({template:`<alef-grid minColumn="sm">${[`cover`,`contain`].map(e=>`<div>${m(`fit="${e}"`)}<img alef-image src="${I}" alt="${R}" width="600" height="800" ratio="16/9" fit="${e}" /></div>`).join(``)}</alef-grid>`}),play:async({canvasElement:e})=>{await loaded(e);let[t,n]=images(e);await k(getComputedStyle(t).objectFit).toBe(`cover`),await k(getComputedStyle(n).objectFit).toBe(`contain`),await k(ratioOf(t)).toBeCloseTo(16/9,1),await k(ratioOf(n)).toBeCloseTo(16/9,1)}},G={name:`Afgerond`,args:{rounded:!0},parameters:{...p(`
      <img alef-image src="/kantoor.jpg" alt="Het kantoor" width="800" height="600" rounded />
    `)},play:async({canvasElement:e})=>{let t=N(e).getByRole(`img`,{name:R});await k(getComputedStyle(t).borderTopLeftRadius).not.toBe(`0px`)}},K={name:`Laadt niet`,parameters:{controls:{disable:!0},...p(`
      <img alef-image src="/weg.png" alt="Kaart van de looproute van het station naar de ingang" />
    `)},render:()=>({template:f(`<img alef-image src="${L}" alt="${z}" />`,`<img alef-image src="${L}" alt="${z}" width="800" height="450" ratio="16/9" />`)}),play:async({canvasElement:e})=>{await M(()=>k(images(e).every(e=>e.complete)).toBe(!0));for(let t of images(e))await k(t.naturalWidth).toBe(0),await k(t).toHaveAccessibleName(z),await k(t).toBeVisible(),await k(t.getBoundingClientRect().height).toBeGreaterThan(0),await k(t.getBoundingClientRect().width).toBeLessThanOrEqual(t.parentElement.getBoundingClientRect().width);for(let t of[`light`,`dark`]){let i=e.ownerDocument.createElement(`img`);i.className=`alef-image`,i.alt=``,i.style.colorScheme=t,rootOf(e).append(i);let a=getComputedStyle(i),o=n(r(a.color),r(a.backgroundColor));i.remove(),await k(o,`alt-tekst (${t})`).toBeGreaterThanOrEqual(4.5)}}},q={name:`In een Grid`,parameters:{controls:{disable:!0},...p(`
      <alef-grid minColumn="sm">
        <img alef-image src="/een.jpg" alt="…" width="800" height="600" ratio="4/3" />
        <img alef-image src="/twee.jpg" alt="…" width="600" height="800" ratio="4/3" />
        <img alef-image src="/drie.jpg" alt="…" width="800" height="450" ratio="4/3" />
      </alef-grid>
    `)},render:()=>({template:`<alef-grid minColumn="sm">
      <img alef-image src="${F}" alt="Liggend landschap" width="800" height="600" ratio="4/3" rounded />
      <img alef-image src="${I}" alt="Staand landschap" width="600" height="800" ratio="4/3" rounded />
      <img alef-image src="${P}" alt="Breed landschap" width="800" height="450" ratio="4/3" rounded />
    </alef-grid>`}),play:async({canvasElement:e})=>{await loaded(e);let t=e.querySelector(`alef-grid`),n=images(e);await k(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of n)await k(ratioOf(e)).toBeCloseTo(4/3,1),await k(e.getBoundingClientRect().height).toBeCloseTo(n[0].getBoundingClientRect().height,0)}},J={name:`Smal`,parameters:{controls:{disable:!0},...p(`
      <img alef-image src="/kantoor.jpg" alt="Het kantoor" width="800" height="600" />
    `)},render:()=>({template:u(f(`<img alef-image src="${F}" alt="${R}" width="800" height="600" />`,`<img alef-image src="${I}" alt="Staand landschap" width="600" height="800" ratio="16/9" fit="contain" />`,`<img alef-image src="${L}" alt="Plattegrondvandebeganeverdiepingmetalleingangenenbalies" />`),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{await M(()=>k(images(e).every(e=>e.complete)).toBe(!0));let t=e.querySelector(`.alef-demo__frame`);await k(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let n of images(e))await k(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right)}},X={name:`Test: alt en ruimte voor het laden`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},beforeEach:()=>{Y=A();let e=j(console,`error`).mockImplementation(Y);return()=>e.mockRestore()},render:()=>({template:`
      <img alef-image hidden src="${F}" />
      <img alef-image hidden src="${F}" alt="" />
      <div style="inline-size: 400px">
        <img alef-image alt="" ratio="16/9" />
        <img alef-image alt="" width="200" height="100" />
        <img alef-image alt="" width="800" height="600" />
      </div>
    `}),play:async({canvasElement:e})=>{let messages=()=>Y.mock.calls.map(([e])=>String(e)).filter(e=>e.startsWith(`alef-`));await M(()=>k(messages()).toHaveLength(1)),await k(messages()[0]).toContain(`alt`);let[t,n,r]=images(e).slice(2);await k(t.getBoundingClientRect().width).toBe(400),await k(t.getBoundingClientRect().height).toBe(225),await k(n.getBoundingClientRect().width).toBe(200),await k(n.getBoundingClientRect().height).toBe(100),await k(r.getBoundingClientRect().width).toBe(400),await k(r.getBoundingClientRect().height).toBe(300),images(e)[0].remove()}},Z={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>g(v(D,{caption:`Tokens die de CSS van de afbeelding gebruikt`})),play:async({canvasElement:e})=>{let t=_(D);await k(t.length).toBeGreaterThan(0);for(let n of t)await k(tokenValue(e,n.name),n.name).not.toBe(``)}},Q=[`Standard`,`Ratios`,`Fit`,`Rounded`,`Broken`,`InGrid`,`Narrow`,`DevMode`,`Tokens`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    await loaded(canvasElement);

    const image = within(canvasElement).getByRole('img', { name: alt });
    const style = getComputedStyle(image);

    await expect(style.display).toBe('block');
    await expect(style.marginTop).toBe('0px');
    // Nooit breder dan de container, en de hoogte volgt de eigen verhouding.
    await expect(image.getBoundingClientRect().width).toBeLessThanOrEqual(
      image.parentElement!.getBoundingClientRect().width,
    );
    await expect(ratioOf(image)).toBeCloseTo(4 / 3, 1);
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Verhoudingen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <img alef-image src="/kantoor.jpg" alt="Het kantoor" width="800" height="600" ratio="16/9" />
      <img alef-image src="/kantoor.jpg" alt="Het kantoor" width="800" height="600" ratio="1/1" />
    \`),
  },
  render: () => ({
    template: \`<alef-grid minColumn="sm">\${ratios
      .map(
        (ratio) =>
          \`<div>\${demoCaption(\`ratio="\${ratio}"\`)}<img alef-image src="\${landscape}" alt="\${alt}" width="800" height="600" ratio="\${ratio}" /></div>\`,
      )
      .join('')}</alef-grid>\`,
  }),
  play: async ({ canvasElement }) => {
    await loaded(canvasElement);

    const found = images(canvasElement);

    for (const [index, ratio] of ratios.entries()) {
      const [width, height] = ratio.split('/').map(Number);

      await expect(ratioOf(found[index]), ratio).toBeCloseTo(width / height, 1);
    }
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Passend maken',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <img alef-image src="/staand.jpg" alt="…" width="600" height="800" ratio="16/9" />
      <img alef-image src="/staand.jpg" alt="…" width="600" height="800" ratio="16/9" fit="contain" />
    \`),
  },
  render: () => ({
    template: \`<alef-grid minColumn="sm">\${['cover', 'contain']
      .map(
        (fit) =>
          \`<div>\${demoCaption(\`fit="\${fit}"\`)}<img alef-image src="\${portrait}" alt="\${alt}" width="600" height="800" ratio="16/9" fit="\${fit}" /></div>\`,
      )
      .join('')}</alef-grid>\`,
  }),
  play: async ({ canvasElement }) => {
    await loaded(canvasElement);

    const [cover, contain] = images(canvasElement);

    await expect(getComputedStyle(cover).objectFit).toBe('cover');
    await expect(getComputedStyle(contain).objectFit).toBe('contain');
    await expect(ratioOf(cover)).toBeCloseTo(16 / 9, 1);
    await expect(ratioOf(contain)).toBeCloseTo(16 / 9, 1);
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Afgerond',
  args: { rounded: true },
  parameters: {
    ...usage(\`
      <img alef-image src="/kantoor.jpg" alt="Het kantoor" width="800" height="600" rounded />
    \`),
  },
  play: async ({ canvasElement }) => {
    const image = within(canvasElement).getByRole('img', { name: alt });

    await expect(getComputedStyle(image).borderTopLeftRadius).not.toBe('0px');
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Laadt niet',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <img alef-image src="/weg.png" alt="Kaart van de looproute van het station naar de ingang" />
    \`),
  },
  render: () => ({
    template: demoFields(
      \`<img alef-image src="\${broken}" alt="\${brokenAlt}" />\`,
      \`<img alef-image src="\${broken}" alt="\${brokenAlt}" width="800" height="450" ratio="16/9" />\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(images(canvasElement).every((image) => image.complete)).toBe(true));

    for (const image of images(canvasElement)) {
      await expect(image.naturalWidth).toBe(0);
      await expect(image).toHaveAccessibleName(brokenAlt);
      await expect(image).toBeVisible();
      await expect(image.getBoundingClientRect().height).toBeGreaterThan(0);
      await expect(image.getBoundingClientRect().width).toBeLessThanOrEqual(
        image.parentElement!.getBoundingClientRect().width,
      );
    }

    // De alt-tekst haalt 4,5:1 tegen het vlak, in licht en in donker (axe kijkt niet naar alt-tekst).
    for (const scheme of ['light', 'dark']) {
      const probe = canvasElement.ownerDocument.createElement('img');

      probe.className = 'alef-image';
      probe.alt = '';
      probe.style.colorScheme = scheme;
      rootOf(canvasElement).append(probe);

      const style = getComputedStyle(probe);
      const ratio = contrastRatio(
        cssColorToRgb(style.color)!,
        cssColorToRgb(style.backgroundColor)!,
      );

      probe.remove();

      await expect(ratio, \`alt-tekst (\${scheme})\`).toBeGreaterThanOrEqual(4.5);
    }
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'In een Grid',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-grid minColumn="sm">
        <img alef-image src="/een.jpg" alt="…" width="800" height="600" ratio="4/3" />
        <img alef-image src="/twee.jpg" alt="…" width="600" height="800" ratio="4/3" />
        <img alef-image src="/drie.jpg" alt="…" width="800" height="450" ratio="4/3" />
      </alef-grid>
    \`),
  },
  render: () => ({
    template: \`<alef-grid minColumn="sm">
      <img alef-image src="\${landscape}" alt="Liggend landschap" width="800" height="600" ratio="4/3" rounded />
      <img alef-image src="\${portrait}" alt="Staand landschap" width="600" height="800" ratio="4/3" rounded />
      <img alef-image src="\${wide}" alt="Breed landschap" width="800" height="450" ratio="4/3" rounded />
    </alef-grid>\`,
  }),
  play: async ({ canvasElement }) => {
    await loaded(canvasElement);

    const grid = canvasElement.querySelector('alef-grid') as HTMLElement;
    const found = images(canvasElement);

    await expect(grid.scrollWidth).toBeLessThanOrEqual(grid.clientWidth);

    for (const image of found) {
      await expect(ratioOf(image)).toBeCloseTo(4 / 3, 1);
      await expect(image.getBoundingClientRect().height).toBeCloseTo(
        found[0].getBoundingClientRect().height,
        0,
      );
    }
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <img alef-image src="/kantoor.jpg" alt="Het kantoor" width="800" height="600" />
    \`),
  },
  render: () => ({
    template: demoFrame(
      demoFields(
        \`<img alef-image src="\${landscape}" alt="\${alt}" width="800" height="600" />\`,
        \`<img alef-image src="\${portrait}" alt="Staand landschap" width="600" height="800" ratio="16/9" fit="contain" />\`,
        \`<img alef-image src="\${broken}" alt="Plattegrondvandebeganeverdiepingmetalleingangenenbalies" />\`,
      ),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(images(canvasElement).every((image) => image.complete)).toBe(true));

    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const image of images(canvasElement)) {
      await expect(image.getBoundingClientRect().right).toBeLessThanOrEqual(
        frame.getBoundingClientRect().right,
      );
    }
  },
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Test: alt en ruimte voor het laden',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  beforeEach: () => {
    errors = fn();
    const spy = spyOn(console, 'error').mockImplementation(errors);

    return () => spy.mockRestore();
  },
  // \`hidden\`: de eerste twee staan er alleen voor de melding.
  render: () => ({
    template: \`
      <img alef-image hidden src="\${landscape}" />
      <img alef-image hidden src="\${landscape}" alt="" />
      <div style="inline-size: 400px">
        <img alef-image alt="" ratio="16/9" />
        <img alef-image alt="" width="200" height="100" />
        <img alef-image alt="" width="800" height="600" />
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const messages = () =>
      errors.mock.calls.map(([message]) => String(message)).filter((m) => m.startsWith('alef-'));

    // Eén melding: een leeg alt mag.
    await waitFor(() => expect(messages()).toHaveLength(1));
    await expect(messages()[0]).toContain('alt');

    // Zonder bron staat de ruimte er al, zodat de pagina bij het laden niet springt.
    const [ratio, small, large] = images(canvasElement).slice(2);

    await expect(ratio.getBoundingClientRect().width).toBe(400);
    await expect(ratio.getBoundingClientRect().height).toBe(225);
    await expect(small.getBoundingClientRect().width).toBe(200);
    await expect(small.getBoundingClientRect().height).toBe(100);
    await expect(large.getBoundingClientRect().width).toBe(400);
    await expect(large.getBoundingClientRect().height).toBe(300);

    // De afbeelding zonder alt is expres fout: haal hem weg vóór de toegankelijkheidscheck.
    images(canvasElement)[0].remove();
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(imageCss, { caption: 'Tokens die de CSS van de afbeelding gebruikt' }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(imageCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Z.parameters?.docs?.source}}}})))()}export{U as a,Z as c,J as i,O as l,W as n,G as o,q as r,H as s,K as t,init_image_stories as u};