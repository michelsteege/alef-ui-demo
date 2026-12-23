import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _}from"./grid.stories-BDpZ1hH0.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(a,{of:u}),`
`,v.jsx(i,{}),`
`,v.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,v.jsxs(r.p,{children:[`Grid zet zijn kinderen in gelijke kolommen. `,v.jsx(r.code,{children:`columns`}),` is het maximum aantal kolommen. `,v.jsx(r.code,{children:`minColumn`}),` is de kleinste breedte van een kolom: wordt het vlak smaller, dan vouwt het raster om naar minder kolommen. Dat gebeurt zonder de viewport te vragen. De aanroeper levert de inhoud.`]}),`
`,v.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,v.jsx(r.pre,{children:v.jsx(r.code,{className:`language-ts`,children:`import { Grid, GridItem } from 'alef-ui/grid';
`})}),`
`,v.jsx(r.pre,{children:v.jsx(r.code,{className:`language-html`,children:`<alef-grid columns="3" minColumn="md">
  <p>Eerste</p>
  <p>Tweede</p>
  <p>Derde</p>
</alef-grid>
`})}),`
`,v.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsx(r.li,{children:`Gelijkwaardige blokken, zoals kaarten, staan in gelijke kolommen.`}),`
`,v.jsx(r.li,{children:`Het aantal kolommen moet meebewegen met de breedte van het vlak, ook in een smalle zijbalk of kolom.`}),`
`,v.jsx(r.li,{children:`Je wilt dezelfde afstand tussen rijen en kolommen, zonder marges op de kinderen.`}),`
`]}),`
`,v.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[`De kinderen hebben ongelijke breedte en bepalen die zelf: gebruik `,v.jsx(r.a,{href:`?path=/docs/layout-row--docs`,children:`Row`}),`.`]}),`
`,v.jsxs(r.li,{children:[`De kinderen staan onder elkaar: gebruik `,v.jsx(r.a,{href:`?path=/docs/layout-stack--docs`,children:`Stack`}),`.`]}),`
`]}),`
`,v.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,v.jsx(r.p,{children:`De voorbeelden staan in een kader van vaste breedte, 54rem, zodat je het omvouwen ziet. In een smaller scherm wordt het kader smaller en zie je minder kolommen. Het streeppatroon laat de ruimte tussen de vakjes zien.`}),`
`,v.jsx(t,{of:g}),`
`,v.jsx(n,{of:g}),`
`,v.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,v.jsx(r.h3,{id:`afstand`,children:`Afstand`}),`
`,v.jsxs(r.p,{children:[v.jsx(r.code,{children:`gap`}),` kiest een trap voor de ruimte tussen rijen en kolommen, van `,v.jsx(r.code,{children:`2xs`}),` tot `,v.jsx(r.code,{children:`6xl`}),`. Het bijschrift boven elk voorbeeld noemt de waarde.`]}),`
`,v.jsx(t,{of:p}),`
`,v.jsx(r.h3,{id:`kolommen`,children:`Kolommen`}),`
`,v.jsxs(r.p,{children:[v.jsx(r.code,{children:`columns`}),` is het maximum. Bij `,v.jsx(r.code,{children:`auto`}),` bepaalt alleen `,v.jsx(r.code,{children:`minColumn`}),` hoeveel kolommen er passen. Bij een getal van 1 tot en met 6 zijn dat er nooit meer, wel minder als het vlak te smal is. Alle voorbeelden hebben acht vakjes en `,v.jsx(r.code,{children:`minColumn="sm"`}),`, zodat 1, 2, 3, 4 en 5 er anders uitzien. In een kader van 54rem passen er niet meer dan vijf kolommen van `,v.jsx(r.code,{children:`sm`}),`, dus `,v.jsx(r.code,{children:`columns="6"`}),` ziet er hier hetzelfde uit als 5.`]}),`
`,v.jsx(t,{of:_}),`
`,v.jsx(r.h3,{id:`minimale-kolom`,children:`Minimale kolom`}),`
`,v.jsxs(r.p,{children:[v.jsx(r.code,{children:`minColumn`}),` is de kleinste kolombreedte, van `,v.jsx(r.code,{children:`sm`}),` tot `,v.jsx(r.code,{children:`2xl`}),`. Hoe groter de waarde, hoe eerder het raster omvouwt. Standaard is `,v.jsx(r.code,{children:`md`}),`. `,v.jsx(r.code,{children:`minColumn`}),` is de kleinste kolom: `,v.jsx(r.code,{children:`sm`}),` is 10rem, `,v.jsx(r.code,{children:`md`}),` 15rem, `,v.jsx(r.code,{children:`lg`}),` 20rem, `,v.jsx(r.code,{children:`xl`}),` 25rem en `,v.jsx(r.code,{children:`2xl`}),` 30rem. Hetzelfde raster in hetzelfde kader krijgt van `,v.jsx(r.code,{children:`sm`}),` naar `,v.jsx(r.code,{children:`2xl`}),` steeds minder kolommen. In dit kader geven `,v.jsx(r.code,{children:`lg`}),` en `,v.jsx(r.code,{children:`xl`}),` allebei twee kolommen, want de stappen liggen dichter bij elkaar dan de kolommen breed zijn.`]}),`
`,v.jsx(t,{of:d}),`
`,v.jsx(r.h2,{id:`blokken`,children:`Blokken`}),`
`,v.jsxs(r.p,{children:[`Grid regelt de kolommen, het blok past zichzelf aan. Zet `,v.jsx(r.code,{children:`alef-grid-item`}),` als attribuut op een kind van Grid, op elk element: `,v.jsx(r.code,{children:`<article alef-grid-item>`}),`. Importeer `,v.jsx(r.code,{children:`GridItem`}),` uit `,v.jsx(r.code,{children:`alef-ui/grid`}),`.`]}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:`Input`}),v.jsx(`th`,{children:`Waarde`}),v.jsx(`th`,{children:`Effect`}),v.jsx(`th`,{children:`Wanneer`})]})}),v.jsx(`tbody`,{children:v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`code`,{children:`span`})}),v.jsx(`td`,{children:v.jsx(`code`,{children:`full`})}),v.jsx(`td`,{children:`Het blok neemt de hele breedte van het raster.`}),v.jsx(`td`,{children:`Een kop, melding of toelichting boven kaarten.`})]})})]}),`
`,v.jsx(r.h3,{id:`hele-breedte`,children:`Hele breedte`}),`
`,v.jsx(t,{of:h}),`
`,v.jsxs(r.p,{children:[`Er is bewust geen `,v.jsx(r.code,{children:`span`}),` met een getal. Grid vouwt zelf het aantal kolommen terug. Een `,v.jsx(r.code,{children:`span 2`}),` in een raster dat op dat moment één kolom heeft, maakt een extra impliciete kolom en loopt dan buiten het vlak, en dat breekt reflow bij 320 px. Wil je een breder blok naast andere blokken, gebruik dan `,v.jsx(r.a,{href:`?path=/docs/layout-row--docs`,children:`Row`}),` met een Row-item met een grotere `,v.jsx(r.code,{children:`basis`}),`.`]}),`
`,v.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,v.jsxs(r.p,{children:[`Een raster van kaarten, elk een `,v.jsx(r.code,{children:`article`}),` met een kop en een zin. Met `,v.jsx(r.code,{children:`columns="3"`}),` staan er drie naast elkaar. Is het vlak te smal voor drie kolommen van `,v.jsx(r.code,{children:`md`}),`, dan komen er twee of een.`]}),`
`,v.jsx(t,{of:m}),`
`,v.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsx(r.li,{children:`De leesvolgorde is de volgorde in de DOM. Grid verandert die niet, ook niet als het omvouwt.`}),`
`,v.jsxs(r.li,{children:[`Layout verandert geen semantiek. Grid zet geen rol en maakt geen lijst. Is de inhoud een lijst, gebruik dan `,v.jsx(r.code,{children:`ul`}),` of `,v.jsx(r.code,{children:`ol`}),`.`]}),`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`span="full"`}),` verandert de plek, niet de leesvolgorde. Zet het blok in de DOM op de plek waar het gelezen moet worden.`]}),`
`,v.jsx(r.li,{children:`Geef elke kaart een eigen kop op het niveau dat bij de pagina past.`}),`
`]}),`
`,v.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,v.jsxs(r.p,{children:[`Bij 320 px en bij 200% zoom past er één kolom. De kolommen vouwen om en er komt geen horizontale scrollbalk. Een blok met `,v.jsx(r.code,{children:`span="full"`}),` is dan even breed als de andere.`]}),`
`,v.jsx(t,{of:l}),`
`,v.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`--basis-space-column-2xs`}),` tot en met `,v.jsx(r.code,{children:`--basis-space-column-6xl`}),` voor de ruimte tussen kolommen.`]}),`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`--basis-space-row-2xs`}),` tot en met `,v.jsx(r.code,{children:`--basis-space-row-6xl`}),` voor de ruimte tussen rijen.`]}),`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`--alef-column-sm`}),` tot en met `,v.jsx(r.code,{children:`--alef-column-2xl`}),` voor de minimale kolom. Die trap volgt `,v.jsx(r.code,{children:`--alef-space`}),`, zie `,v.jsx(r.a,{href:`?path=/docs/tokens-afstand-en-maat--docs`,children:`Afstand en maat`}),`.`]}),`
`]})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var v;function init_grid(){return(init_grid=e((()=>{v=o(),c(),r(),f()})))()}init_grid();export{MDXContent as default};