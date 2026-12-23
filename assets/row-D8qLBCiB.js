import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./row.stories-BTWpgPx8.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(a,{of:_}),`
`,S.jsx(i,{}),`
`,S.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,S.jsxs(r.p,{children:[`Row zet zijn kinderen naast elkaar, met een vaste afstand ertussen. Passen ze niet, dan gaan ze vanzelf op de volgende regel. De afstand komt uit `,S.jsx(r.code,{children:`--basis-space-column-*`}),` en `,S.jsx(r.code,{children:`--basis-space-row-*`}),`, standaard `,S.jsx(r.code,{children:`md`}),`.`]}),`
`,S.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-ts`,children:`import { Row, RowItem } from 'alef-ui/row';
`})}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-html`,children:`<alef-row gap="md">
  <button alef-button appearance="primary">Opslaan</button>
  <button alef-button appearance="secondary">Annuleren</button>
</alef-row>
`})}),`
`,S.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Knoppen of labels staan naast elkaar en mogen omvouwen.`}),`
`,S.jsx(r.li,{children:`Je wilt dat de inhoud zelf bepaalt hoeveel er op een regel past.`}),`
`,S.jsx(r.li,{children:`Je verdeelt een regel over links, midden, rechts of de ruimte ertussen.`}),`
`]}),`
`,S.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[`De kinderen moeten in gelijke kolommen staan: gebruik `,S.jsx(r.a,{href:`?path=/docs/layout-grid--docs`,children:`Grid`}),`.`]}),`
`,S.jsxs(r.li,{children:[`De kinderen staan onder elkaar: gebruik `,S.jsx(r.a,{href:`?path=/docs/layout-stack--docs`,children:`Stack`}),`.`]}),`
`]}),`
`,S.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,S.jsx(t,{of:d}),`
`,S.jsx(n,{of:d}),`
`,S.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,S.jsx(r.h3,{id:`afstand`,children:`Afstand`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`gap`}),` kiest één trap voor de ruimte tussen de kinderen, zowel naast elkaar als tussen regels. Het bijschrift boven elk voorbeeld noemt de waarde.`]}),`
`,S.jsx(t,{of:h}),`
`,S.jsx(r.h3,{id:`uitlijning`,children:`Uitlijning`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`align`}),` bepaalt de plaats in de hoogte, als de kinderen niet even hoog zijn. Het tweede vakje is hoger dan de andere.`]}),`
`,S.jsx(t,{of:b}),`
`,S.jsx(r.h3,{id:`verdeling`,children:`Verdeling`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`justify`}),` bepaalt hoe de kinderen over de regel staan. Bij `,S.jsx(r.code,{children:`space-between`}),` zit de ruimte tussen de kinderen.`]}),`
`,S.jsx(t,{of:u}),`
`,S.jsx(r.h2,{id:`blokken`,children:`Blokken`}),`
`,S.jsxs(r.p,{children:[`Row regelt de regel, het blok past zichzelf aan. Zet `,S.jsx(r.code,{children:`alef-row-item`}),` als attribuut op een kind van Row, op elk element: `,S.jsx(r.code,{children:`<li alef-row-item>`}),` of `,S.jsx(r.code,{children:`<div alef-row-item>`}),`. De semantiek van je eigen element blijft staan. Importeer `,S.jsx(r.code,{children:`RowItem`}),` uit `,S.jsx(r.code,{children:`alef-ui/row`}),`. De booleans zet je ook als attribuut zonder waarde, zoals `,S.jsx(r.code,{children:`<div alef-row-item grow>`}),`.`]}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:`Input`}),S.jsx(`th`,{children:`Waarde`}),S.jsx(`th`,{children:`Effect`}),S.jsx(`th`,{children:`Wanneer`})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`code`,{children:`grow`})}),S.jsx(`td`,{children:S.jsxs(r.p,{children:[S.jsx(`code`,{children:`true`}),` of `,S.jsx(`code`,{children:`false`}),` (standaard)`]})}),S.jsx(`td`,{children:`Het blok vult de rest van de regel.`}),S.jsx(`td`,{children:`Een zoekveld naast knoppen.`})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`code`,{children:`shrink`})}),S.jsx(`td`,{children:S.jsxs(r.p,{children:[S.jsx(`code`,{children:`true`}),` (standaard) of `,S.jsx(`code`,{children:`false`})]})}),S.jsx(`td`,{children:S.jsxs(r.p,{children:[`Met `,S.jsx(`code`,{children:`false`}),` wordt het blok nooit smaller dan zijn inhoud of basis.`]})}),S.jsx(`td`,{children:`Een knop of icoon dat niet mag knellen.`})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`code`,{children:`basis`})}),S.jsx(`td`,{children:S.jsxs(r.p,{children:[S.jsx(`code`,{children:`sm`}),`, `,S.jsx(`code`,{children:`md`}),`, `,S.jsx(`code`,{children:`lg`}),`, `,S.jsx(`code`,{children:`xl`}),` of `,S.jsx(`code`,{children:`2xl`})]})}),S.jsx(`td`,{children:`De gewenste breedte, uit de kolomtrap, en nooit breder dan het vlak.`}),S.jsx(`td`,{children:`Kolommen die naast elkaar staan en onder elkaar vouwen.`})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`code`,{children:`align`})}),S.jsx(`td`,{children:S.jsxs(r.p,{children:[S.jsx(`code`,{children:`start`}),`, `,S.jsx(`code`,{children:`center`}),`, `,S.jsx(`code`,{children:`end`}),`, `,S.jsx(`code`,{children:`stretch`})]})}),S.jsx(`td`,{children:S.jsxs(r.p,{children:[`De plaats van dit blok in de hoogte, los van `,S.jsx(`code`,{children:`align`}),` van Row.`]})}),S.jsx(`td`,{children:`Eén blok dat anders staat dan de rest.`})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`code`,{children:`push`})}),S.jsx(`td`,{children:S.jsxs(r.p,{children:[S.jsx(`code`,{children:`true`}),` of `,S.jsx(`code`,{children:`false`}),` (standaard)`]})}),S.jsx(`td`,{children:`Duwt het blok en alles erna naar het einde van de regel.`}),S.jsx(`td`,{children:`Annuleren links en Opslaan rechts.`})]})]})]}),`
`,S.jsx(r.p,{children:`Stack heeft geen blok-instellingen: onder elkaar valt er per blok niets te regelen dat je niet met gewone CSS in je app doet.`}),`
`,S.jsx(r.h3,{id:`blok-vult-de-rest`,children:`Blok vult de rest`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`grow`}),` laat één blok de ruimte nemen die over is. De andere blokken houden hun eigen breedte.`]}),`
`,S.jsx(t,{of:l}),`
`,S.jsx(r.h3,{id:`kolommen`,children:`Kolommen`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`basis`}),` met `,S.jsx(r.code,{children:`grow`}),` geeft kolommen die naast elkaar staan en onder elkaar vouwen als ze niet passen, zonder de viewport te vragen. Een breder blok in een raster bouw je zo: geef dat blok een grotere `,S.jsx(r.code,{children:`basis`}),`.`]}),`
`,S.jsx(t,{of:p}),`
`,S.jsx(r.h3,{id:`niet-krimpen`,children:`Niet krimpen`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`shrink="false"`}),` houdt een blok op zijn inhoud of basis. Het kan daardoor op een eigen regel komen te staan.`]}),`
`,S.jsx(t,{of:g}),`
`,S.jsx(r.h3,{id:`naar-het-einde`,children:`Naar het einde`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`push`}),` zet het blok en alles erna aan het einde van de regel. Dat verandert alleen de plek op het scherm, niet de leesvolgorde.`]}),`
`,S.jsx(t,{of:y}),`
`,S.jsx(r.h3,{id:`uitlijnen-per-blok`,children:`Uitlijnen per blok`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`align`}),` op een blok wint van `,S.jsx(r.code,{children:`align`}),` op Row, voor alleen dat blok.`]}),`
`,S.jsx(t,{of:v}),`
`,S.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,S.jsx(r.p,{children:`Een knoppengroep met een primaire en een secundaire knop, en daaronder een rij labels die omvouwt in een smalle kolom.`}),`
`,S.jsx(t,{of:x}),`
`,S.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`De leesvolgorde is de volgorde in de DOM. Row verandert die niet, ook niet als de kinderen op een tweede regel komen.`}),`
`,S.jsxs(r.li,{children:[`Layout verandert geen semantiek. Row zet geen rol en maakt geen lijst. Is de inhoud een lijst, gebruik dan `,S.jsx(r.code,{children:`ul`}),` of `,S.jsx(r.code,{children:`ol`}),`.`]}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`push`}),` en `,S.jsx(r.code,{children:`basis`}),` veranderen alleen de plek op het scherm. De volgorde voor een schermlezer en voor Tab blijft de volgorde in de DOM, dus zet de blokken in de volgorde waarin ze gelezen moeten worden.`]}),`
`,S.jsx(r.li,{children:`De knoppen in een rij blijven gewone knoppen met hun eigen label en focus.`}),`
`]}),`
`,S.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,S.jsx(r.p,{children:`Bij 320 px en bij 200% zoom gaan de kinderen onder elkaar als ze niet naast elkaar passen. Er komt geen horizontale scrollbalk. Row vraagt de viewport niet, alleen de breedte van zijn eigen vlak.`}),`
`,S.jsxs(r.p,{children:[`Een blok met `,S.jsx(r.code,{children:`basis`}),` wordt nooit breder dan het vlak, dus ook bij 320 px loopt er niets buiten beeld. Een blok met `,S.jsx(r.code,{children:`shrink="false"`}),` dat breder is dan het vlak komt op een eigen regel.`]}),`
`,S.jsx(t,{of:m}),`
`,S.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`--basis-space-column-2xs`}),` tot en met `,S.jsx(r.code,{children:`--basis-space-column-6xl`}),` voor de ruimte naast elkaar.`]}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`--basis-space-row-2xs`}),` tot en met `,S.jsx(r.code,{children:`--basis-space-row-6xl`}),` voor de ruimte tussen regels.`]}),`
`]})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var S;function init_row(){return(init_row=e((()=>{S=o(),c(),r(),f()})))()}init_row();export{MDXContent as default};