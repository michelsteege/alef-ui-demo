import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,i as l,n as u,r as d,t as f}from"./table-of-contents.stories-3rfSa53N.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return p.jsxs(p.Fragment,{children:[p.jsx(i,{of:c}),`
`,p.jsx(r,{}),`
`,p.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,p.jsxs(n.p,{children:[`De inhoudsopgave toont links naar de onderdelen van deze pagina. Het onderdeel dat u leest is gemarkeerd, en de markering loopt mee als u schuift. Een klik scrolt soepel naar het onderdeel. Met `,p.jsx(n.code,{children:`sticky`}),` blijft de lijst in beeld.`]}),`
`,p.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,p.jsx(n.pre,{children:p.jsx(n.code,{className:`language-ts`,children:`import { TableOfContents, type AlefContentsItem } from 'alef-ui/table-of-contents';
`})}),`
`,p.jsx(n.pre,{children:p.jsx(n.code,{className:`language-html`,children:`<alef-table-of-contents label="Op deze pagina" [items]="parts" sticky />
<h2 alef-heading id="lenen">Lenen</h2>
`})}),`
`,p.jsxs(n.p,{children:[`De app geeft de onderdelen, met het `,p.jsx(n.code,{children:`id`}),` van elke kop. Een onderdeel mag `,p.jsx(n.code,{children:`children`}),` hebben.`]}),`
`,p.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,p.jsxs(n.ul,{children:[`
`,p.jsx(n.li,{children:`Bij een lange pagina met duidelijke koppen, zoals de beschrijving van een model.`}),`
`]}),`
`,p.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,p.jsxs(n.ul,{children:[`
`,p.jsxs(n.li,{children:[`Voor links naar andere pagina's: gebruik `,p.jsx(n.a,{href:`?path=/docs/molecules-navigation-bar--docs`,children:`Navigation bar`}),` of `,p.jsx(n.a,{href:`?path=/docs/molecules-tree--docs`,children:`Tree`}),`.`]}),`
`,p.jsx(n.li,{children:`Bij een korte pagina met twee of drie koppen.`}),`
`]}),`
`,p.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,p.jsx(t,{of:u}),`
`,p.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,p.jsx(n.h3,{id:`in-beeld-blijven`,children:`In beeld blijven`}),`
`,p.jsxs(n.p,{children:[`Met `,p.jsx(n.code,{children:`sticky`}),` blijft de lijst staan zolang zijn kolom in beeld is. Past de lijst niet in het venster, dan schuift hij zelf mee naar het gemarkeerde onderdeel.`]}),`
`,p.jsxs(n.ul,{children:[`
`,p.jsxs(n.li,{children:[`Met een `,p.jsx(n.a,{href:`?path=/docs/organisms-page-header--docs`,children:`Page header`}),` met `,p.jsx(n.code,{children:`sticky`}),` gaat dit vanzelf goed.`]}),`
`,p.jsxs(n.li,{children:[`Heeft de app een eigen vaste balk bovenaan, zet dan de hoogte daarvan in `,p.jsx(n.code,{children:`--alef-sticky-offset`}),`, bijvoorbeeld op `,p.jsx(n.code,{children:`body`}),`. Een `,p.jsx(n.a,{href:`?path=/docs/molecules-table--docs`,children:`Table`}),` met `,p.jsx(n.code,{children:`stickyHeader`}),` gebruikt dezelfde waarde.`]}),`
`,p.jsxs(n.li,{children:[`Geef de koppen dan `,p.jsx(n.code,{children:`scroll-margin-block-start: var(--alef-sticky-offset)`}),`. Anders springt een link naar een kop onder de balk. De markering houdt rekening met die marge.`]}),`
`,p.jsxs(n.li,{children:[`De kolom om de lijst moet zo hoog zijn als de inhoud ernaast, en geen `,p.jsx(n.code,{children:`overflow: hidden`}),` hebben.`]}),`
`]}),`
`,p.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,p.jsxs(n.ul,{children:[`
`,p.jsxs(n.li,{children:[`De lijst is een `,p.jsx(n.code,{children:`nav`}),` met de zichtbare titel als naam. Het gemarkeerde onderdeel heeft `,p.jsx(n.code,{children:`aria-current="location"`}),` en een balkje, dus niet alleen kleur.`]}),`
`,p.jsx(n.li,{children:`Een schermlezer meldt niet dat de markering verspringt tijdens het schuiven.`}),`
`,p.jsx(n.li,{children:`Het zijn gewone links: de terugknop werkt, en Tab gaat verder vanaf het onderdeel.`}),`
`,p.jsx(n.li,{children:`Wie in het systeem om minder beweging vraagt, gaat zonder animatie naar het onderdeel.`}),`
`,p.jsxs(n.li,{children:[`Staat het onderdeel in een dichte `,p.jsx(n.code,{children:`details`}),`, dan gaat die open.`]}),`
`]}),`
`,p.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,p.jsxs(n.p,{children:[`Zet de lijst op een smal scherm boven de inhoud, zonder `,p.jsx(n.code,{children:`sticky`}),`: anders bedekt hij de tekst. Lange namen breken af.`]}),`
`,p.jsx(t,{of:f}),`
`,p.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,p.jsx(t,{of:d,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?p.jsx(t,{...e,children:p.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var p;function init_table_of_contents(){return(init_table_of_contents=e((()=>{p=a(),s(),n(),l()})))()}init_table_of_contents();export{MDXContent as default};