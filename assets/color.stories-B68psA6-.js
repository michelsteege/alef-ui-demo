import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import"./demo-BVlpWl9Z.js";import{d as i,f as a,p as o}from"./demo-ZXca7VzM.js";import{_ as s,a as c,c as l,d as u,f as d,g as f,l as p,n as m,o as h,p as g,s as _,t as v,u as y}from"./token-table-Da4cu57c.js";function colorFamily(e){return S.exec(e.replace(b,``))?.[1]??`overig`}function colorStep(e){let t=e.replace(b,``);return S.exec(t)?.[2]??t}function isColorAlias(e){return isColorName(e.name)?visibleReferences(e).some(t=>t.startsWith(`--basis-`)||isColorName(t)&&(colorFamily(t)!==colorFamily(e.name)||colorFamily(t)===`overig`)):!1}function paletteGroups(e){let t=new Map(e.map(e=>[e.name,e])),n=e.filter(e=>isColorName(e.name)&&e.$type===`color`),r=n.filter(isColorAlias),i=n.filter(e=>!isColorAlias(e)),a=new Set([C]),o=new Set,visit=e=>{let n=t.get(e);if(n&&!o.has(e)){o.add(e),isColorName(e)&&!isColorAlias(n)&&a.add(colorFamily(e));for(let e of n.references)visit(e)}};for(let t of e)(t.layer===`basis`||t.layer===`component`)&&visit(t.name);return{used:i.filter(e=>a.has(colorFamily(e.name))),unused:i.filter(e=>!a.has(colorFamily(e.name))),aliases:r}}function paletteSource(e,t){let n=new Map(e.map(e=>[e.name,e])),r=new Set,i=t;for(;i&&!r.has(i);){r.add(i);let e=n.get(i);if(isColorName(i)&&e&&!isColorAlias(e))return{token:i,family:colorFamily(i),step:colorStep(i)};i=e?visibleReferences(e)[0]:void 0}return null}function ownTokens(e,t){let n=`--basis-color-${t}-`;return e.filter(e=>e.name.startsWith(n)&&(t.endsWith(`-inverse`)||!e.name.startsWith(`${n}inverse-`)))}function roleFamilies(e,t){let n=new Map;for(let r of ownTokens(e,t))for(let t of visibleReferences(r)){let r=paletteSource(e,t);r&&r.family!==`overig`&&n.set(r.family,(n.get(r.family)??0)+1)}return[...n].sort((e,t)=>t[1]-e[1]).map(([e])=>e)}function roleSignature(e,t){let n=`--basis-color-${t}-`;return ownTokens(e,t).map(t=>{let r=visibleReferences(t)[0],i=r?paletteSource(e,r):null;return`${t.name.slice(n.length)}=${i?.token??t.value}|${t.dark??``}`}).sort().join(`;`)}function sameColourRoles(e,t){let n=new Map(t.map(t=>[t,roleSignature(e,t)])),r=new Map;for(let e of t){let i=t.filter(t=>t!==e&&n.get(t)===n.get(e));i.length>0&&r.set(e,i)}return r}var b,x,S,C,isColorName,visibleReferences;function init_color_model(){return(init_color_model=e((()=>{b=`--rhc-color-`,x=/^--rhc-color-(light|dark)-/,S=/^(.+)-(\d+|hover|active)$/,C=`overig`,isColorName=e=>e.startsWith(b)&&!x.test(e),visibleReferences=e=>e.references.filter(e=>!x.test(e))})))()}function familyLabel(e){return e===`overig`?`Basiskleuren`:e.charAt(0).toUpperCase()+e.slice(1).replace(/-/g,` `)}function colorCard(e){let t=e.extra?`<p class="alef-color-card-token"><span>${i(e.extra.label)}</span> ${l(e.extra.token,`alef-token-name`)}${h(e.extra.token)}</p>`:``;return`<li class="alef-color-card" data-testid="color-card"><p class="alef-color-card-name">${i(e.label)}</p><p class="alef-color-card-purpose">${i(e.purpose)}</p><p class="alef-color-card-token">${l(e.token,`alef-token-name`)}${h(e.token)}</p><div class="alef-color-card-schemes">${swatch(e.token,`light`,`Licht`)}${swatch(e.token,`dark`,`Donker`)}</div><p class="alef-color-card-source"><span>Palet</span> ${i(function sourceText(e){let t=paletteSource(v,e);return t?`${familyLabel(t.family)}${/^\d+$/.test(t.step)?` ${t.step}`:``}`:`Geen paletkleur, een vaste waarde`}(e.token))}</p>`+t+`</li>`}function mainColorCards(e=w){return`<div data-alef-token-table><ul class="alef-color-cards" aria-label="Hoofdkleuren">${e.map(colorCard).join(``)}</ul></div>`}function roleOverview(e,t){let n=function roleNames(e,t){return e.map(e=>/^--basis-color-(.+)-bg-document$/.exec(e.name)?.[1]).filter(e=>!!e&&e.endsWith(`-inverse`)===t)}(v,e),r=sameColourRoles(v,n),a=n.map(e=>{let t=e.replace(/-inverse$/,``),n=`--basis-color-${e}-`,a=roleFamilies(v,e).map(familyLabel).join(`, `),o=r.get(e),s=`<span class="alef-role-sample" aria-hidden="true" data-sample="Tekst" style="background-color: var(${n}bg-default); border: 1px solid var(${n}border-default); color: var(${n}color-default)"></span>`;return`<tr data-testid="role-row"><th scope="row"><span class="alef-role-name">${i(p(e))}</span>${l(`${n}*`,`alef-token-name`)}</th><td>${i(T[t]??`Een rol van dit thema.`)}</td><td>${s}</td><td>${i(a)}`+(o?`<span class="alef-role-same">Zelfde kleuren als ${i(o.map(p).join(`, `))} in dit thema</span>`:``)+`</td></tr>`}).join(``);return`<div class="alef-token-table-wrap alef-role-overview${e?` alef-role-overview--inverse`:``}"><table class="alef-token-table"><caption>${i(t)}</caption><thead><tr><th scope="col">Rol</th><th scope="col">Waarvoor</th><th scope="col">Voorbeeld</th><th scope="col">Komt uit</th></tr></thead><tbody>${a}</tbody></table></div>`}var w,swatch,T;function init_color_overview(){return(init_color_overview=e((()=>{a(),init_color_model(),_(),w=[{label:`Merkkleur`,purpose:`De kleur van de huisstijl, voor accenten en opvallende vlakken.`,token:`--basis-color-accent-1-border-default`,extra:{label:`Basiswaarde`,token:`--alef-lintblauw`}},{label:`Tekst`,purpose:`De kleur van gewone tekst op een pagina.`,token:`--basis-color-default-color-document`},{label:`Achtergrond`,purpose:`De achtergrond van de pagina.`,token:`--basis-color-default-bg-document`},{label:`Rand`,purpose:`De rand van velden, kaarten en lijnen.`,token:`--basis-color-default-border-default`},{label:`Actie en link`,purpose:`Links en tekst van acties waar je op klikt.`,token:`--basis-color-action-1-color-default`},{label:`Focus`,purpose:`De markering van het element waar het toetsenbord staat.`,token:`--basis-focus-background-color`},{label:`Positief`,purpose:`Gelukt, goedgekeurd of veilig.`,token:`--basis-color-positive-color-default`},{label:`Negatief`,purpose:`Een fout of een actie die gevaarlijk is.`,token:`--basis-color-negative-color-default`},{label:`Waarschuwing`,purpose:`Let op: nog geen fout, wel aandacht nodig.`,token:`--basis-color-warning-color-default`},{label:`Informatie`,purpose:`Neutrale uitleg en meldingen.`,token:`--basis-color-info-color-default`}],swatch=(e,t,n)=>`<div class="alef-color-card-scheme"><div class="rhc-theme--${t}"><span class="alef-token-swatch alef-color-card-swatch" style="background-color: var(${i(e)})" aria-hidden="true"></span></div><span class="alef-color-card-scheme-label">${n}</span> <code class="alef-color-card-hex" data-alef-measure="${t}" data-alef-token="${i(e)}" data-alef-type="color"></code></div>`,T={default:`De gewone pagina: tekst, achtergrond en randen.`,"accent-1":`Merkkleur voor accenten en opvallende vlakken.`,"accent-2":`Tweede accentkleur, voor onderscheid naast Accent 1.`,"accent-3":`Derde accentkleur, voor onderscheid naast Accent 1 en 2.`,"action-1":`Primaire acties en links.`,"action-2":`Secundaire acties.`,disabled:`Elementen die nu niet te gebruiken zijn.`,highlight:`Tekst of een vlak dat extra opvalt.`,info:`Neutrale uitleg en meldingen.`,negative:`Een fout of een gevaarlijke actie.`,positive:`Gelukt, goedgekeurd of veilig.`,selected:`Het gekozen item, zoals een geselecteerde rij of tab.`,warning:`Aandacht nodig, maar nog geen fout.`}})))()}var E=t({Contrast:()=>F,Focus:()=>I,Inverse:()=>P,MainColors:()=>M,Palette:()=>R,Roles:()=>N,Scheme:()=>L,__namedExportsOrder:()=>z,default:()=>j}),D,O,k,A,j,M,N,P,F,I,L,R,z;function init_color_stories(){return(init_color_stories=e((()=>{r(),_(),init_color_overview(),init_color_model(),s(),a(),n(),{expect:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j={title:`Tokens/Kleur`},M={name:`Hoofdkleuren`,parameters:{...o(`
      .alef-voorbeeld {
        color: var(--basis-color-default-color-document);
        background-color: var(--basis-color-default-bg-document);
        border-color: var(--basis-color-default-border-default);
      }
    `)},render:()=>f(mainColorCards()),play:async({canvasElement:e})=>{let t=A(e).getAllByTestId(`color-card`);await D(t).toHaveLength(10),await k(()=>{let t=e.querySelectorAll(`[data-alef-measure]`);D(t).toHaveLength(20);for(let e of t)D(e).toHaveTextContent(/^#[\da-f]{6}/)})}},N={name:`Rollen`,parameters:{...o(`
      .alef-voorbeeld {
        color: var(--basis-color-action-1-color-default);
        border-color: var(--basis-color-action-1-border-default);
      }
    `)},render:()=>f(roleOverview(!1,`De rollen van het thema`)+y(!1)),play:async({canvasElement:e})=>{let t=A(e).getByRole(`table`,{name:`De rollen van het thema`});await D(A(t).getAllByTestId(`role-row`)).toHaveLength(13);let n=e.querySelector(`details.alef-token-details`);await D(n.querySelector(`table`)).not.toBeInTheDocument(),await O.click(n.querySelector(`summary`));let r=await k(()=>{let e=n.querySelector(`details.alef-token-details`);return D(e).toBeInTheDocument(),e});await O.click(r.querySelector(`summary`)),await k(()=>{D(r.querySelector(`td[data-alef-measure]`)).toHaveTextContent(/^#[\da-f]{6}/)})}},P={name:`Rollen op donkere vlakken`,parameters:{...o(`
      <footer class="alef-voorbeeld">…</footer>

      .alef-voorbeeld {
        background-color: var(--basis-color-default-inverse-bg-document);
        color: var(--basis-color-default-inverse-color-document);
      }
    `)},render:()=>f(roleOverview(!0,`De rollen op een donker vlak`)+y(!0)),play:async({canvasElement:e})=>{let t=A(e).getByRole(`table`,{name:`De rollen op een donker vlak`});await D(A(t).getAllByTestId(`role-row`)).toHaveLength(13)}},F={name:`Contrast`,parameters:{...o(`
      /* Kies altijd een paar met dezelfde stap. */
      .alef-voorbeeld {
        background-color: var(--basis-color-action-1-bg-document);
        color: var(--basis-color-action-1-color-document);
      }
    `)},render:()=>f(c(`Contrast per rol, in licht en donker`)),play:async({canvasElement:e})=>{let t=A(e).getByRole(`table`,{name:/Contrast per rol/}),cells=()=>A(t).getAllByRole(`cell`).filter(e=>e.hasAttribute(`data-alef-contrast`));await k(()=>D(cells().every(e=>e.textContent!==``)).toBe(!0));let n=cells().map(e=>e.textContent);await D(n[0]).toMatch(/^\d+,\d\d:1 AA$/),await D(n[1]).toMatch(/^\d+,\d\d:1 AA$/)}},I={parameters:{...o(`
      button:focus-visible {
        outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style) var(--basis-focus-outline-color);
        outline-offset: var(--basis-focus-outline-offset);
      }
    `)},render:()=>f(d(g(`--basis-focus-`),{caption:`Tokens voor de focusring`}))},L={name:`Licht en donker`,parameters:{...o(`
      <div class="rhc-theme rhc-theme--dark">
        Dit blok is donker, ook als de rest van de pagina licht is.
      </div>
    `)},render:()=>({template:`
      <div class="alef-demo__scheme-row">
        <div class="rhc-theme rhc-theme--light alef-demo__scheme-block" data-testid="scheme-light">
          <p>Licht: dit blok is altijd licht.</p>
        </div>
        <div class="rhc-theme rhc-theme--dark alef-demo__scheme-block" data-testid="scheme-dark">
          <p>Donker: dit blok is altijd donker.</p>
          <div class="rhc-theme alef-demo__scheme-block" data-testid="scheme-nested">
            <p>Genest: dit blok kiest niet zelf en volgt het donkere blok.</p>
          </div>
        </div>
      </div>
    `}),play:async({canvasElement:e})=>{let t=A(e),n=getComputedStyle(t.getByTestId(`scheme-light`)),r=getComputedStyle(t.getByTestId(`scheme-dark`)),i=getComputedStyle(t.getByTestId(`scheme-nested`));await D(n.backgroundColor).not.toBe(r.backgroundColor),await D(i.backgroundColor).toBe(r.backgroundColor),await D(i.colorScheme).toBe(`dark`)}},R={name:`Palet`,parameters:{...o(`
      .alef-voorbeeld {
        /* Liever een rol dan een paletkleur. */
        color: var(--basis-color-default-color-document);
        background-color: var(--basis-color-default-bg-document);
      }
    `)},render:()=>{let e=paletteGroups(v);return f(`<div class="alef-token-tables"><div data-testid="palette-used">`+m(e.used)+u(`Alle waarden van de gebruikte paletkleuren`,d(e.used,{caption:`De paletkleuren die dit thema gebruikt, gesorteerd op naam`,scroll:!0}))+`</div><div data-testid="palette-unused">`+u(`Ook beschikbaar in de Rijkshuisstijl, niet gebruikt door dit thema`,m(e.unused))+`</div><div data-testid="palette-aliases">`+u(`Oudere aliassen: niet gebruiken in nieuwe code`,d(e.aliases,{caption:`Oudere aliassen, met het token waar ze naar wijzen`,scroll:!0}))+`</div></div>`)},play:async({canvasElement:e})=>{let t=A(e).getByTestId(`swatch---rhc-color-lintblauw-500`);await D(getComputedStyle(t).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`);let n=e.querySelector(`[data-testid="palette-used"]`);await D(n.querySelector(`[data-alef-copy]`)).not.toBeInTheDocument(),await O.click(A(n).getByText(`Alle waarden van de gebruikte paletkleuren`));let r=e.querySelector(`[data-testid="palette-used"] [data-alef-copy="--rhc-color-lintblauw-500"]`).closest(`tr`);await k(()=>D(r.cells[3]).toHaveTextContent(/^#[\da-f]{6}/));let i=e.querySelector(`[data-testid="palette-unused"]`);await O.click(A(i).getByText(`Ook beschikbaar in de Rijkshuisstijl, niet gebruikt door dit thema`)),await D(i.querySelector(`[data-family="paars"]`)).toBeInTheDocument(),await D(i.querySelector(`[data-family="lintblauw"]`)).not.toBeInTheDocument(),await O.click(A(e.querySelector(`[data-testid="palette-aliases"]`)).getByText(`Oudere aliassen: niet gebruiken in nieuwe code`)),await D(e.querySelector(`[data-testid="palette-aliases"] [data-alef-copy="--rhc-color-primary-500"]`)).toBeInTheDocument()}},z=[`MainColors`,`Roles`,`Inverse`,`Contrast`,`Focus`,`Scheme`,`Palette`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Hoofdkleuren',
  parameters: {
    ...usage(\`
      .alef-voorbeeld {
        color: var(--basis-color-default-color-document);
        background-color: var(--basis-color-default-bg-document);
        border-color: var(--basis-color-default-border-default);
      }
    \`),
  },
  render: () => htmlStory(mainColorCards()),
  play: async ({ canvasElement }) => {
    const cards = within(canvasElement).getAllByTestId('color-card');

    await expect(cards).toHaveLength(10);
    // Elke kaart heeft een gemeten hex in licht en in donker.
    await waitFor(() => {
      const values = canvasElement.querySelectorAll('[data-alef-measure]');

      expect(values).toHaveLength(20);
      for (const value of values) expect(value).toHaveTextContent(/^#[\\da-f]{6}/);
    });
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Rollen',
  parameters: {
    ...usage(\`
      .alef-voorbeeld {
        color: var(--basis-color-action-1-color-default);
        border-color: var(--basis-color-action-1-border-default);
      }
    \`),
  },
  render: () => htmlStory(roleOverview(false, 'De rollen van het thema') + roleTables(false)),
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table', { name: 'De rollen van het thema' });

    await expect(within(table).getAllByTestId('role-row')).toHaveLength(13);

    // Een dicht blok is leeg. Na openen staat de tabel erin en is de waarde gemeten.
    const block = canvasElement.querySelector('details.alef-token-details')!;

    await expect(block.querySelector('table')).not.toBeInTheDocument();
    await userEvent.click(block.querySelector('summary')!);
    // Het blok met alle waarden zit er weer lazy in.
    const inner = await waitFor(() => {
      const found = block.querySelector('details.alef-token-details');

      expect(found).toBeInTheDocument();

      return found!;
    });

    await userEvent.click(inner.querySelector('summary')!);
    await waitFor(() => {
      expect(inner.querySelector('td[data-alef-measure]')).toHaveTextContent(/^#[\\da-f]{6}/);
    });
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Rollen op donkere vlakken',
  parameters: {
    ...usage(\`
      <footer class="alef-voorbeeld">…</footer>

      .alef-voorbeeld {
        background-color: var(--basis-color-default-inverse-bg-document);
        color: var(--basis-color-default-inverse-color-document);
      }
    \`),
  },
  render: () => htmlStory(roleOverview(true, 'De rollen op een donker vlak') + roleTables(true)),
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('table', {
      name: 'De rollen op een donker vlak',
    });

    await expect(within(table).getAllByTestId('role-row')).toHaveLength(13);
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Contrast',
  parameters: {
    ...usage(\`
      /* Kies altijd een paar met dezelfde stap. */
      .alef-voorbeeld {
        background-color: var(--basis-color-action-1-bg-document);
        color: var(--basis-color-action-1-color-document);
      }
    \`),
  },
  render: () => htmlStory(contrastTable('Contrast per rol, in licht en donker')),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const table = canvas.getByRole('table', { name: /Contrast per rol/ });
    const cells = () =>
      within(table)
        .getAllByRole('cell')
        .filter((cell) => cell.hasAttribute('data-alef-contrast'));

    await waitFor(() => expect(cells().every((cell) => cell.textContent !== '')).toBe(true));
    // De standaardrol is de basis van de hele bibliotheek: licht en donker halen AA.
    const text = cells().map((cell) => cell.textContent);

    await expect(text[0]).toMatch(/^\\d+,\\d\\d:1 AA$/);
    await expect(text[1]).toMatch(/^\\d+,\\d\\d:1 AA$/);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...usage(\`
      button:focus-visible {
        outline: var(--basis-focus-outline-width) var(--basis-focus-outline-style) var(--basis-focus-outline-color);
        outline-offset: var(--basis-focus-outline-offset);
      }
    \`),
  },
  render: () =>
    htmlStory(
      tokenTable(tokensWithPrefix('--basis-focus-'), {
        caption: 'Tokens voor de focusring',
      }),
    ),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Licht en donker',
  parameters: {
    ...usage(\`
      <div class="rhc-theme rhc-theme--dark">
        Dit blok is donker, ook als de rest van de pagina licht is.
      </div>
    \`),
  },
  render: () => ({
    template: \`
      <div class="alef-demo__scheme-row">
        <div class="rhc-theme rhc-theme--light alef-demo__scheme-block" data-testid="scheme-light">
          <p>Licht: dit blok is altijd licht.</p>
        </div>
        <div class="rhc-theme rhc-theme--dark alef-demo__scheme-block" data-testid="scheme-dark">
          <p>Donker: dit blok is altijd donker.</p>
          <div class="rhc-theme alef-demo__scheme-block" data-testid="scheme-nested">
            <p>Genest: dit blok kiest niet zelf en volgt het donkere blok.</p>
          </div>
        </div>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const light = getComputedStyle(canvas.getByTestId('scheme-light'));
    const dark = getComputedStyle(canvas.getByTestId('scheme-dark'));
    const nested = getComputedStyle(canvas.getByTestId('scheme-nested'));

    await expect(light.backgroundColor).not.toBe(dark.backgroundColor);
    await expect(nested.backgroundColor).toBe(dark.backgroundColor);
    await expect(nested.colorScheme).toBe('dark');
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Palet',
  parameters: {
    ...usage(\`
      .alef-voorbeeld {
        /* Liever een rol dan een paletkleur. */
        color: var(--basis-color-default-color-document);
        background-color: var(--basis-color-default-bg-document);
      }
    \`),
  },
  render: () => {
    const groups = paletteGroups(allTokens);

    return htmlStory(
      '<div class="alef-token-tables">' +
        '<div data-testid="palette-used">' +
        brandFamilies(groups.used) +
        tokenDetails(
          'Alle waarden van de gebruikte paletkleuren',
          tokenTable(groups.used, {
            caption: 'De paletkleuren die dit thema gebruikt, gesorteerd op naam',
            scroll: true,
          }),
        ) +
        '</div>' +
        '<div data-testid="palette-unused">' +
        tokenDetails(
          'Ook beschikbaar in de Rijkshuisstijl, niet gebruikt door dit thema',
          brandFamilies(groups.unused),
        ) +
        '</div>' +
        '<div data-testid="palette-aliases">' +
        tokenDetails(
          'Oudere aliassen: niet gebruiken in nieuwe code',
          tokenTable(groups.aliases, {
            caption: 'Oudere aliassen, met het token waar ze naar wijzen',
            scroll: true,
          }),
        ) +
        '</div>' +
        '</div>',
    );
  },
  play: async ({ canvasElement }) => {
    const swatch = within(canvasElement).getByTestId('swatch---rhc-color-lintblauw-500');

    await expect(getComputedStyle(swatch).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    // De inhoud van een dichte details komt pas bij het openen in de pagina (lazy).
    const used = canvasElement.querySelector('[data-testid="palette-used"]')!;

    await expect(used.querySelector('[data-alef-copy]')).not.toBeInTheDocument();
    await userEvent.click(
      within(used as HTMLElement).getByText('Alle waarden van de gebruikte paletkleuren'),
    );
    // De waarde komt uit de meting: hex als hoofdwaarde.
    const row = canvasElement
      .querySelector('[data-testid="palette-used"] [data-alef-copy="--rhc-color-lintblauw-500"]')!
      .closest('tr')!;

    await waitFor(() => expect(row.cells[3]).toHaveTextContent(/^#[\\da-f]{6}/));

    // Paars gebruikt dit thema niet, lintblauw wel.
    const unused = canvasElement.querySelector('[data-testid="palette-unused"]')!;

    await userEvent.click(
      within(unused as HTMLElement).getByText(
        'Ook beschikbaar in de Rijkshuisstijl, niet gebruikt door dit thema',
      ),
    );

    await expect(unused.querySelector('[data-family="paars"]')).toBeInTheDocument();
    await expect(unused.querySelector('[data-family="lintblauw"]')).not.toBeInTheDocument();
    // De groep Aliassen bevat primary.
    await userEvent.click(
      within(
        canvasElement.querySelector('[data-testid="palette-aliases"]') as HTMLElement,
      ).getByText('Oudere aliassen: niet gebruiken in nieuwe code'),
    );
    await expect(
      canvasElement.querySelector(
        '[data-testid="palette-aliases"] [data-alef-copy="--rhc-color-primary-500"]',
      ),
    ).toBeInTheDocument();
  },
}`,...R.parameters?.docs?.source}}}})))()}export{R as a,E as c,M as i,init_color_stories as l,I as n,N as o,P as r,L as s,F as t};