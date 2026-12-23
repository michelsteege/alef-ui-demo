import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,i as l,n as u,o as d,r as f,s as p,t as m}from"./sidebar.stories-defNnT3O.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return h.jsxs(h.Fragment,{children:[h.jsx(i,{of:p}),`
`,h.jsx(r,{}),`
`,h.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,h.jsxs(n.p,{children:[`Sidebar zet een kolom links, rechts of aan beide kanten van de inhoud. De pagina zelf scrolt. Met `,h.jsx(n.code,{children:`sticky`}),` blijven de kolommen in beeld.`]}),`
`,h.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-ts`,children:`import { Sidebar } from 'alef-ui/sidebar';
`})}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-html`,children:`<alef-sidebar sticky>
  <nav alef-sidebar-start aria-label="Onderdelen">…</nav>
  <article>…</article>
  <alef-table-of-contents alef-sidebar-end label="Op deze pagina" [items]="parts" />
</alef-sidebar>
`})}),`
`,h.jsx(n.p,{children:`Beide kolommen zijn niet verplicht. Alles zonder attribuut is de inhoud.`}),`
`,h.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,h.jsxs(n.ul,{children:[`
`,h.jsx(n.li,{children:`Een boom, menu of inhoudsopgave hoort bij een lange pagina en moet bereikbaar blijven.`}),`
`]}),`
`,h.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,h.jsxs(n.ul,{children:[`
`,h.jsxs(n.li,{children:[`De bezoeker moet de breedte zelf verschuiven, zoals in een editor: gebruik `,h.jsx(n.a,{href:`?path=/docs/layout-split-panel--docs`,children:`Split panel`}),`.`]}),`
`,h.jsxs(n.li,{children:[`Een menu voor de hele app: gebruik `,h.jsx(n.a,{href:`?path=/docs/templates-shell--docs`,children:`Shell`}),`.`]}),`
`]}),`
`,h.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,h.jsx(t,{of:l}),`
`,h.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,h.jsx(n.h3,{id:`eén-kolom`,children:`Eén kolom`}),`
`,h.jsx(t,{of:f}),`
`,h.jsx(n.h3,{id:`ingeklapt-op-een-smal-scherm`,children:`Ingeklapt op een smal scherm`}),`
`,h.jsxs(n.p,{children:[`Met `,h.jsx(n.code,{children:`startLabel`}),` en `,h.jsx(n.code,{children:`endLabel`}),` staat een kolom die niet naast de inhoud past achter een knop met die tekst. Hij begint dicht, zodat de inhoud meteen in beeld is. Naast de inhoud is er geen knop en is de kolom altijd open. Zonder deze teksten staat de kolom open boven de inhoud.`]}),`
`,h.jsx(t,{of:m}),`
`,h.jsx(n.h3,{id:`in-beeld-blijven`,children:`In beeld blijven`}),`
`,h.jsxs(n.p,{children:[`Met `,h.jsx(n.code,{children:`sticky`}),` blijft een kolom staan die naast de inhoud staat. Is hij hoger dan het venster, dan scrolt hij zelf. Heeft de app een vaste balk bovenaan, zet dan de hoogte daarvan in `,h.jsx(n.code,{children:`--alef-sticky-offset`}),`.`]}),`
`,h.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,h.jsxs(n.ul,{children:[`
`,h.jsx(n.li,{children:`De leesvolgorde is: links, rechts, inhoud. Zo komt een inhoudsopgave voor de tekst, ook als hij rechts staat.`}),`
`,h.jsxs(n.li,{children:[`De knop van een ingeklapte kolom vertelt met `,h.jsx(n.code,{children:`aria-expanded`}),` of hij open is. Een dichte kolom is ook voor een schermlezer weg.`]}),`
`,h.jsxs(n.li,{children:[`Sidebar zet geen rol. Gebruik zelf `,h.jsx(n.code,{children:`nav`}),` of `,h.jsx(n.code,{children:`aside`}),` met een naam.`]}),`
`]}),`
`,h.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,h.jsx(n.p,{children:`Het component kijkt naar zijn eigen breedte. Vanaf 68rem staan beide kolommen naast de inhoud, vanaf 48rem alleen de linker, en daaronder staat alles onder elkaar. Dan plakt er niets, want dat zou de tekst bedekken.`}),`
`,h.jsx(t,{of:u}),`
`,h.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,h.jsx(t,{of:c,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?h.jsx(t,{...e,children:h.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var h;function init_sidebar(){return(init_sidebar=e((()=>{h=a(),s(),n(),d()})))()}init_sidebar();export{MDXContent as default};