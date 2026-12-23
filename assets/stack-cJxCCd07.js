import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./stack.stories-4h4Z4LBm.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return g.jsxs(g.Fragment,{children:[g.jsx(a,{of:m}),`
`,g.jsx(i,{}),`
`,g.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,g.jsxs(r.p,{children:[`Stack zet zijn kinderen onder elkaar, met een vaste afstand ertussen. De afstand is een trap uit `,g.jsx(r.code,{children:`--basis-space-block-*`}),`, standaard `,g.jsx(r.code,{children:`md`}),`. De aanroeper levert de inhoud.`]}),`
`,g.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,g.jsx(r.pre,{children:g.jsx(r.code,{className:`language-ts`,children:`import { Stack } from 'alef-ui/stack';
`})}),`
`,g.jsx(r.pre,{children:g.jsx(r.code,{className:`language-html`,children:`<alef-stack gap="md">
  <p>Eerste blok</p>
  <p>Tweede blok</p>
</alef-stack>
`})}),`
`,g.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,g.jsxs(r.ul,{children:[`
`,g.jsx(r.li,{children:`Velden of blokken staan onder elkaar en hebben dezelfde ruimte ertussen nodig.`}),`
`,g.jsx(r.li,{children:`Je wilt afstand tussen kinderen zonder marges op de kinderen zelf.`}),`
`,g.jsx(r.li,{children:`Je zet een pagina of kaart op uit lagen die onder elkaar komen.`}),`
`]}),`
`,g.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,g.jsxs(r.ul,{children:[`
`,g.jsxs(r.li,{children:[`De kinderen staan naast elkaar: gebruik `,g.jsx(r.a,{href:`?path=/docs/layout-row--docs`,children:`Row`}),`.`]}),`
`,g.jsxs(r.li,{children:[`De kinderen staan in gelijke kolommen: gebruik `,g.jsx(r.a,{href:`?path=/docs/layout-grid--docs`,children:`Grid`}),`.`]}),`
`]}),`
`,g.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,g.jsx(t,{of:l}),`
`,g.jsx(n,{of:l}),`
`,g.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,g.jsx(r.h3,{id:`afstand`,children:`Afstand`}),`
`,g.jsxs(r.p,{children:[g.jsx(r.code,{children:`gap`}),` kiest een trap uit de block-schaal, van `,g.jsx(r.code,{children:`2xs`}),` tot `,g.jsx(r.code,{children:`6xl`}),`. Gebruik `,g.jsx(r.code,{children:`section`}),` tussen de grote delen van een pagina: die ruimte wordt kleiner op een smal scherm. Het bijschrift boven elk voorbeeld noemt de waarde.`]}),`
`,g.jsx(t,{of:d}),`
`,g.jsx(r.h3,{id:`uitlijning`,children:`Uitlijning`}),`
`,g.jsxs(r.p,{children:[g.jsx(r.code,{children:`align`}),` bepaalt de plaats van de kinderen in de breedte. Bij `,g.jsx(r.code,{children:`stretch`}),` vullen ze de hele breedte, de andere waarden laten ze zo smal als hun inhoud.`]}),`
`,g.jsx(t,{of:h}),`
`,g.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,g.jsxs(r.p,{children:[`Een formulierblok: twee velden met elk een label, en daaronder een knop. De afstand tussen label en veld is `,g.jsx(r.code,{children:`2xs`}),`, tussen de velden en de knop `,g.jsx(r.code,{children:`lg`}),`.`]}),`
`,g.jsx(t,{of:u}),`
`,g.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,g.jsxs(r.ul,{children:[`
`,g.jsx(r.li,{children:`De leesvolgorde is de volgorde in de DOM. Stack verandert die niet.`}),`
`,g.jsxs(r.li,{children:[`Layout verandert geen semantiek. Stack zet geen rol en maakt geen lijst. Is de inhoud een lijst, gebruik dan `,g.jsx(r.code,{children:`ul`}),` of `,g.jsx(r.code,{children:`ol`}),`.`]}),`
`,g.jsxs(r.li,{children:[`Labels en velden blijven gewone `,g.jsx(r.code,{children:`label`}),` en `,g.jsx(r.code,{children:`input`}),`. De aanroeper koppelt ze met `,g.jsx(r.code,{children:`for`}),` en `,g.jsx(r.code,{children:`id`}),`.`]}),`
`]}),`
`,g.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,g.jsx(r.p,{children:`Bij 320 px en bij 200% zoom blijft de stapel binnen het vlak. De tekst wikkelt, er komt geen horizontale scrollbalk. Stack vraagt de viewport niet.`}),`
`,g.jsx(t,{of:p}),`
`,g.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,g.jsxs(r.ul,{children:[`
`,g.jsxs(r.li,{children:[g.jsx(r.code,{children:`--alef-section-gap`}),` voor `,g.jsx(r.code,{children:`section`}),`.`]}),`
`,g.jsxs(r.li,{children:[g.jsx(r.code,{children:`--basis-space-block-2xs`}),` tot en met `,g.jsx(r.code,{children:`--basis-space-block-6xl`}),` voor de afstand.`]}),`
`]})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?g.jsx(t,{...e,children:g.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var g;function init_stack(){return(init_stack=e((()=>{g=o(),c(),r(),f()})))()}init_stack();export{MDXContent as default};