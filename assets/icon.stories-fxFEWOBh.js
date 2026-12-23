import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,l as c,p as l}from"./demo-ZXca7VzM.js";import{_ as u,g as d,i as f,r as p,s as m}from"./token-table-Da4cu57c.js";import{n as h,t as g}from"./paragraph-Bq8iBLg0.js";import{n as _,t as v}from"./button-DSy3ZWRm.js";import{n as y,t as b}from"./icon-Y-P_DgLd.js";import{n as x,t as S}from"./icon-zo8nugZj.js";var C=t({BuiltIn:()=>j,IconFont:()=>F,Narrow:()=>z,OwnSvg:()=>P,Practice:()=>R,Sizes:()=>M,Standard:()=>A,Tokens:()=>B,WithLabel:()=>I,WithText:()=>L,__namedExportsOrder:()=>V,default:()=>k}),w,T,E,D,O,installDemoFont,rootOf,icons,row,k,A,j,M,N,P,F,I,L,R,z,B,V;function init_icon_stories(){return(init_icon_stories=e((()=>{r(),a(),s(),u(),m(),_(),h(),y(),x(),n(),{expect:w,within:T}=__STORYBOOK_MODULE_TEST__,E=[`close`,`menu`,`chevron-down`,`chevron-up`,`copy`,`check`],D=[`sm`,`md`,`lg`,`xl`],O=`
  @font-face { font-family: AlefDemoIcons; src: url(data:font/ttf;base64,AAEAAAALAIAAAwAwR1NVQrEOtAYAAAC8AAAAVE9TLzJVWS0cAAABEAAAAGBjbWFwAPPhNwAAAXAAAABMZ2x5Zoe7e/MAAAG8AAAANGhlYWRi/0M9AAAB8AAAADZoaGVhBwoDJwAAAigAAAAkaG10eA+gAGQAAAJMAAAAGGxvY2EATgA0AAACZAAAAA5tYXhwAAgACQAAAnQAAAAgbmFtZQYyFqwAAAKUAAAAdHBvc3T/nwAyAAADCAAAACAAAQAAAAoAHgAsAAFERkxUAAgABAAAAAD//wABAAAAAWxpZ2EACAAAAAEAAAABAAQABAAAAAEACAABAAgAAQAOAAEAAQADAAEABAABAAQABQAEAAIABAH0AZAABQAAAooCWAAAAEsCigJYAAABXgAyAPoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQUxFRgBAAGXgAQMg/zgAAAMgAMgAAAABAAAAAAH0ArwAAAAgAAQAAAABAAMAAQAAAAwABABAAAAADAAIAAIABABlAGgAbQBv4AH//wAAAGUAaABtAG/gAf///53/m/+X/5YgAAABAAAAAAAAAAAAAAAAAAEAZP/OA4QC7gAGAAABAQEBAQEBAfQBkP+IAAD90AAA/4gC7v6iAAD+PgAAAcIAAAAAAAABAAAAAQAAQHUHQ18PPPUAAwPoAAAAAAAAAAAAAAAAAAAAAAAA/zgD6AMgAAAACAACAAAAAAAAAAEAAAMg/zgAAAPoAAAAAAPoAAEAAAAAAAAAAAAAAAAAAAAGA+gAAAPoAGQB9AAAAfQAAAH0AAAB9AAAAAAAAAAaABoAGgAaABoAAAABAAAABgAHAAEAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAABAA2AAMAAQQJAAEAEAAAAAMAAQQJAAIADgAQAAMAAQQJAAQAEAAeAAMAAQQJAAYAEAAuAEEAbABlAGYARABlAG0AbwBSAGUAZwB1AGwAYQByAEEAbABlAGYARABlAG0AbwBBAGwAZQBmAEQAZQBtAG8AAwAAAAAAAP+cADIAAAAAAAAAAAAAAAAAAAAAAAAAAA==); }
  .alef-demo-font { font-family: AlefDemoIcons; font-style: normal; font-size: 3rem; }
  .alef-demo-font--house::before { content: '\\e001'; }
`,installDemoFont=async()=>{if(!document.getElementById(`alef-demo-icon-font`)){let e=document.createElement(`style`);e.id=`alef-demo-icon-font`,e.textContent=O,document.head.append(e)}await document.fonts.load(`1em AlefDemoIcons`,``)},rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),icons=e=>Array.from(e.querySelectorAll(`alef-icon`)),row=e=>`<div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--basis-space-inline-xl); color: var(--basis-color-default-color-document); font-family: var(--basis-text-font-family-default)">${e}</div>`,k={title:`Atoms/Icon`,component:b,decorators:[i({imports:[b,v,g]})],parameters:{...l(`<alef-icon name="close" />`)},argTypes:{name:{description:`Een ingebouwd icoon. Laat leeg om een eigen icoon als inhoud te geven.`,control:`select`,options:E},size:{description:"De maat van het vak, uit de tokens `--basis-size-icon-*`.",control:`select`,options:D},label:{description:`Het tekstalternatief. Alleen voor een icoon dat iets zegt wat de tekst ernaast niet zegt.`,control:`text`}},args:{name:`close`,size:`md`,label:``},render:e=>({props:e,template:row(`<alef-icon [name]="name" [size]="size" [label]="label" />`)})},A={name:`Standaard`,play:async({canvasElement:e})=>{let[t]=icons(e),n=t.querySelector(`svg`);await w(t).toHaveAttribute(`aria-hidden`,`true`),await w(t).not.toHaveAttribute(`role`),await w(t).not.toHaveAttribute(`aria-label`),await w(n).toHaveAttribute(`focusable`,`false`),await w(getComputedStyle(n).stroke).toBe(getComputedStyle(t.parentElement).color)}},j={name:`Ingebouwde iconen`,parameters:{controls:{disable:!0},...l(`
      <alef-icon name="close" />
      <alef-icon name="menu" />
      <alef-icon name="chevron-down" />
      <alef-icon name="chevron-up" />
    `)},render:()=>({template:row(E.map(e=>`<span><alef-icon name="${e}" /> <code>${e}</code></span>`).join(``))}),play:async({canvasElement:e})=>{let t=icons(e).map(e=>e.querySelector(`path`).getAttribute(`d`));await w(t).toHaveLength(E.length),await w(new Set(t).size).toBe(E.length)}},M={name:`Maten`,parameters:{controls:{disable:!0},...l(`
      <alef-icon name="menu" size="sm" />
      <alef-icon name="menu" size="xl" />
    `)},render:()=>({template:c(D,e=>row(`<alef-icon name="menu" size="${e}" />`),e=>`size="${e}"`)}),play:async({canvasElement:e})=>{let t=[];for(let[n,r]of icons(e).entries()){let e=r.getBoundingClientRect(),i=r.querySelector(`svg`).getBoundingClientRect(),a=r.parentElement.appendChild(document.createElement(`span`));a.style.fontSize=`var(--basis-size-icon-${D[n]})`,await w(e.width).toBeCloseTo(parseFloat(getComputedStyle(a).fontSize),1),a.remove(),await w(e.height).toBeCloseTo(e.width,1),await w(i.width).toBeCloseTo(e.width,1),t.push(e.width)}await w(t).toHaveLength(4),await w([...t].sort((e,t)=>e-t)).toEqual(t),await w(t[2]).toBeGreaterThan(t[1]),await w(t[3]).toBeGreaterThan(t[2])}},N=`<svg viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d="M12 3l9 8h-3v10H6V11H3z" /></svg>`,P={name:`Eigen svg`,parameters:{controls:{disable:!0},...l(`
      <alef-icon size="lg">
        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
          <path d="M12 3l9 8h-3v10H6V11H3z" />
        </svg>
      </alef-icon>
    `)},render:()=>({template:row(D.map(e=>`<alef-icon size="${e}">${N}</alef-icon>`).join(``))}),play:async({canvasElement:e})=>{for(let t of icons(e)){let e=t.querySelector(`svg`),n=t.getBoundingClientRect();await w(e.getBoundingClientRect().width).toBeCloseTo(n.width,1),await w(e.getBoundingClientRect().height).toBeCloseTo(n.height,1),await w(getComputedStyle(e).fill).toBe(getComputedStyle(t.parentElement).color)}}},F={name:`Icon font`,parameters:{controls:{disable:!0},...l(`
      <!-- Een font met een class per icoon, zoals Font Awesome -->
      <alef-icon><i class="fa-solid fa-house"></i></alef-icon>

      <!-- Een font met ligaturen, zoals Material Symbols -->
      <alef-icon><span class="material-symbols-outlined">home</span></alef-icon>
    `)},loaders:[installDemoFont],render:()=>({template:row(`<span><alef-icon size="xl"><i class="alef-demo-font alef-demo-font--house"></i></alef-icon> class-font</span>
      <span><alef-icon size="xl"><span class="alef-demo-font">home</span></alef-icon> ligatuurfont</span>
      <span><alef-icon size="xl"><span style="font-family: serif">notifications</span></alef-icon> ligatuurnaam zonder geladen font</span>`)}),play:async({canvasElement:e})=>{await installDemoFont();let[t,n,r]=icons(e);for(let e of[t,n]){let t=e.firstElementChild,n=e.getBoundingClientRect();await w(getComputedStyle(t).fontSize).toBe(getComputedStyle(e).fontSize),await w(t.getBoundingClientRect().width).toBeCloseTo(n.width,0),await w(t.getBoundingClientRect().height).toBeCloseTo(n.height,0),await w(e).toHaveAttribute(`aria-hidden`,`true`)}let i=r.getBoundingClientRect();await w(i.width).toBeCloseTo(parseFloat(getComputedStyle(r).fontSize),1),await w(i.height).toBeCloseTo(i.width,1),await w(r.scrollWidth).toBeGreaterThan(r.clientWidth),await w(getComputedStyle(r).overflow).toBe(`hidden`)}},I={name:`Met label`,parameters:{controls:{disable:!0},...l(`<alef-icon name="close" label="Niet ingevuld" />`)},render:()=>({template:row(`<alef-icon name="close" size="lg" label="Niet ingevuld" />`)}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`img`,{name:`Niet ingevuld`});await w(t.tagName).toBe(`ALEF-ICON`),await w(t).not.toHaveAttribute(`aria-hidden`)}},L={name:`Bij tekst en in een knop`,parameters:{controls:{disable:!0},...l(`
      <p alef-paragraph>Lees de toelichting <alef-icon name="chevron-down" size="sm" /></p>
      <button alef-button appearance="secondary">
        <alef-icon name="menu" />
        Menu
      </button>
    `)},render:()=>({template:`
      <p alef-paragraph>Lees de toelichting <alef-icon name="chevron-down" size="sm" /></p>
      ${row(`
        <button alef-button><alef-icon name="menu" />Menu</button>
        <button alef-button appearance="secondary"><alef-icon name="close" />Sluiten</button>
      `)}
    `}),play:async({canvasElement:e})=>{let t=T(e);for(let e of[`Menu`,`Sluiten`]){let n=t.getByRole(`button`,{name:e}),r=n.querySelector(`svg`);await w(getComputedStyle(r).stroke).toBe(getComputedStyle(n).color)}}},R={name:`In de praktijk`,parameters:{controls:{disable:!0},...l(`
      <ul>
        <li><alef-icon name="close" label="Ontbreekt" /> Jaaropgave van uw werkgever</li>
      </ul>
      <button alef-button iconOnly appearance="subtle" aria-label="Sluiten">
        <alef-icon name="close" />
      </button>
    `)},render:()=>({template:`
      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--basis-space-inline-md); max-inline-size: 30rem; color: var(--basis-color-default-color-document); font-family: var(--basis-text-font-family-default)">
        <ul style="margin: 0; padding: 0; list-style: none">
          <li><alef-icon name="close" label="Ontbreekt" /> Jaaropgave van uw werkgever</li>
          <li><alef-icon name="close" label="Ontbreekt" /> WOZ-waarde van uw woning</li>
        </ul>
        <button alef-button iconOnly appearance="subtle" aria-label="Lijst sluiten"><alef-icon name="close" /></button>
      </div>
    `}),play:async({canvasElement:e})=>{let t=T(e);await w(t.getAllByRole(`img`,{name:`Ontbreekt`})).toHaveLength(2),await w(t.getByRole(`button`,{name:`Lijst sluiten`})).toBeVisible()}},z={name:`Smal`,parameters:{controls:{disable:!0},...l(`<p alef-paragraph><alef-icon name="menu" /> Overzicht van uw aanslagen</p>`)},render:()=>({template:o(`<p alef-paragraph><alef-icon name="menu" size="xl" /> Overzicht van uw voorlopige aanslagen inkomstenbelasting en premie volksverzekeringen</p>
      ${row(Array.from({length:12},()=>`<alef-icon name="menu" size="xl" />`).join(``))}`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let n of icons(e)){let e=n.getBoundingClientRect();await w(e.width).toBeCloseTo(e.height,1),await w(e.right).toBeLessThanOrEqual(t.getBoundingClientRect().right)}}},B={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>d(p(S,{caption:`Tokens die de CSS van het icoon gebruikt`})),play:async({canvasElement:e})=>{let t=f(S);await w(t.length).toBeGreaterThan(0);for(let n of t){let t=getComputedStyle(rootOf(e)).getPropertyValue(n.name);await w(t.trim(),n.name).not.toBe(``)}}},V=[`Standard`,`BuiltIn`,`Sizes`,`OwnSvg`,`IconFont`,`WithLabel`,`WithText`,`Practice`,`Narrow`,`Tokens`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const [icon] = icons(canvasElement);
    const svg = icon.querySelector('svg')!;

    // Zonder label is het icoon versiering.
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
    await expect(icon).not.toHaveAttribute('role');
    await expect(icon).not.toHaveAttribute('aria-label');
    await expect(svg).toHaveAttribute('focusable', 'false');

    // De lijn heeft de kleur van de tekst eromheen.
    await expect(getComputedStyle(svg).stroke).toBe(getComputedStyle(icon.parentElement!).color);
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Ingebouwde iconen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-icon name="close" />
      <alef-icon name="menu" />
      <alef-icon name="chevron-down" />
      <alef-icon name="chevron-up" />
    \`),
  },
  render: () => ({
    template: row(
      names
        .map((name) => \`<span><alef-icon name="\${name}" /> <code>\${name}</code></span>\`)
        .join(''),
    ),
  }),
  play: async ({ canvasElement }) => {
    const shapes = icons(canvasElement).map((icon) =>
      icon.querySelector('path')!.getAttribute('d'),
    );

    await expect(shapes).toHaveLength(names.length);
    await expect(new Set(shapes).size).toBe(names.length);
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Maten',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-icon name="menu" size="sm" />
      <alef-icon name="menu" size="xl" />
    \`),
  },
  render: () => ({
    template: demoScale(
      sizes,
      (size) => row(\`<alef-icon name="menu" size="\${size}" />\`),
      (size) => \`size="\${size}"\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    const widths = [];

    for (const [index, icon] of icons(canvasElement).entries()) {
      const box = icon.getBoundingClientRect();
      const svg = icon.querySelector('svg')!.getBoundingClientRect();
      const probe = icon.parentElement!.appendChild(document.createElement('span'));

      // De browser rekent het token uit naar pixels.
      probe.style.fontSize = \`var(--basis-size-icon-\${sizes[index]})\`;
      await expect(box.width).toBeCloseTo(parseFloat(getComputedStyle(probe).fontSize), 1);
      probe.remove();
      await expect(box.height).toBeCloseTo(box.width, 1);
      await expect(svg.width).toBeCloseTo(box.width, 1);
      widths.push(box.width);
    }

    await expect(widths).toHaveLength(4);
    await expect([...widths].sort((a, b) => a - b)).toEqual(widths);
    // In dit thema zijn \`sm\` en \`md\` even groot. De andere stappen lopen op.
    await expect(widths[2]).toBeGreaterThan(widths[1]);
    await expect(widths[3]).toBeGreaterThan(widths[2]);
  },
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Eigen svg',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-icon size="lg">
        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
          <path d="M12 3l9 8h-3v10H6V11H3z" />
        </svg>
      </alef-icon>
    \`),
  },
  render: () => ({
    template: row(sizes.map((size) => \`<alef-icon size="\${size}">\${ownSvg}</alef-icon>\`).join('')),
  }),
  play: async ({ canvasElement }) => {
    for (const icon of icons(canvasElement)) {
      const svg = icon.querySelector('svg')!;
      const box = icon.getBoundingClientRect();

      await expect(svg.getBoundingClientRect().width).toBeCloseTo(box.width, 1);
      await expect(svg.getBoundingClientRect().height).toBeCloseTo(box.height, 1);
      await expect(getComputedStyle(svg).fill).toBe(getComputedStyle(icon.parentElement!).color);
    }
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Icon font',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <!-- Een font met een class per icoon, zoals Font Awesome -->
      <alef-icon><i class="fa-solid fa-house"></i></alef-icon>

      <!-- Een font met ligaturen, zoals Material Symbols -->
      <alef-icon><span class="material-symbols-outlined">home</span></alef-icon>
    \`),
  },
  loaders: [installDemoFont],
  render: () => ({
    template: row(
      \`<span><alef-icon size="xl"><i class="alef-demo-font alef-demo-font--house"></i></alef-icon> class-font</span>
      <span><alef-icon size="xl"><span class="alef-demo-font">home</span></alef-icon> ligatuurfont</span>
      <span><alef-icon size="xl"><span style="font-family: serif">notifications</span></alef-icon> ligatuurnaam zonder geladen font</span>\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    await installDemoFont();

    const [classFont, ligature, missing] = icons(canvasElement);

    // Het teken krijgt de maat van het vak, ook al zet de class van het font zelf 3rem.
    for (const icon of [classFont, ligature]) {
      const glyph = icon.firstElementChild as HTMLElement;
      const box = icon.getBoundingClientRect();

      await expect(getComputedStyle(glyph).fontSize).toBe(getComputedStyle(icon).fontSize);
      await expect(glyph.getBoundingClientRect().width).toBeCloseTo(box.width, 0);
      await expect(glyph.getBoundingClientRect().height).toBeCloseTo(box.height, 0);
      await expect(icon).toHaveAttribute('aria-hidden', 'true');
    }

    // Zonder font staat de naam er als gewone tekst. Het vak knipt die af en rekt niet op.
    const box = missing.getBoundingClientRect();

    await expect(box.width).toBeCloseTo(parseFloat(getComputedStyle(missing).fontSize), 1);
    await expect(box.height).toBeCloseTo(box.width, 1);
    await expect(missing.scrollWidth).toBeGreaterThan(missing.clientWidth);
    await expect(getComputedStyle(missing).overflow).toBe('hidden');
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Met label',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-icon name="close" label="Niet ingevuld" />\`),
  },
  render: () => ({
    template: row(\`<alef-icon name="close" size="lg" label="Niet ingevuld" />\`),
  }),
  play: async ({ canvasElement }) => {
    const icon = within(canvasElement).getByRole('img', { name: 'Niet ingevuld' });

    await expect(icon.tagName).toBe('ALEF-ICON');
    await expect(icon).not.toHaveAttribute('aria-hidden');
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Bij tekst en in een knop',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <p alef-paragraph>Lees de toelichting <alef-icon name="chevron-down" size="sm" /></p>
      <button alef-button appearance="secondary">
        <alef-icon name="menu" />
        Menu
      </button>
    \`),
  },
  render: () => ({
    template: \`
      <p alef-paragraph>Lees de toelichting <alef-icon name="chevron-down" size="sm" /></p>
      \${row(\`
        <button alef-button><alef-icon name="menu" />Menu</button>
        <button alef-button appearance="secondary"><alef-icon name="close" />Sluiten</button>
      \`)}
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Het icoon hoort niet bij de naam van de knop.
    for (const name of ['Menu', 'Sluiten']) {
      const button = canvas.getByRole('button', { name });
      const svg = button.querySelector('svg')!;

      await expect(getComputedStyle(svg).stroke).toBe(getComputedStyle(button).color);
    }
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <ul>
        <li><alef-icon name="close" label="Ontbreekt" /> Jaaropgave van uw werkgever</li>
      </ul>
      <button alef-button iconOnly appearance="subtle" aria-label="Sluiten">
        <alef-icon name="close" />
      </button>
    \`),
  },
  render: () => ({
    template: \`
      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--basis-space-inline-md); max-inline-size: 30rem; color: var(--basis-color-default-color-document); font-family: var(--basis-text-font-family-default)">
        <ul style="margin: 0; padding: 0; list-style: none">
          <li><alef-icon name="close" label="Ontbreekt" /> Jaaropgave van uw werkgever</li>
          <li><alef-icon name="close" label="Ontbreekt" /> WOZ-waarde van uw woning</li>
        </ul>
        <button alef-button iconOnly appearance="subtle" aria-label="Lijst sluiten"><alef-icon name="close" /></button>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getAllByRole('img', { name: 'Ontbreekt' })).toHaveLength(2);
    await expect(canvas.getByRole('button', { name: 'Lijst sluiten' })).toBeVisible();
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<p alef-paragraph><alef-icon name="menu" /> Overzicht van uw aanslagen</p>\`),
  },
  render: () => ({
    template: demoFrame(
      \`<p alef-paragraph><alef-icon name="menu" size="xl" /> Overzicht van uw voorlopige aanslagen inkomstenbelasting en premie volksverzekeringen</p>
      \${row(Array.from({ length: 12 }, () => \`<alef-icon name="menu" size="xl" />\`).join(''))}\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const icon of icons(canvasElement)) {
      const box = icon.getBoundingClientRect();

      // Het vak krimpt niet: het blijft vierkant.
      await expect(box.width).toBeCloseTo(box.height, 1);
      await expect(box.right).toBeLessThanOrEqual(frame.getBoundingClientRect().right);
    }
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(iconCss, { caption: 'Tokens die de CSS van het icoon gebruikt' }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(iconCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      const value = getComputedStyle(rootOf(canvasElement)).getPropertyValue(token.name);

      await expect(value.trim(), token.name).not.toBe('');
    }
  },
}`,...B.parameters?.docs?.source}}}})))()}export{R as a,B as c,C as d,init_icon_stories as f,P as i,I as l,F as n,M as o,z as r,A as s,j as t,L as u};