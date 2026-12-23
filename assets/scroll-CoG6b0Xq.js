import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{n as c,r as l,t as u}from"./scroll.stories-BOeUfuA-.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return d.jsxs(d.Fragment,{children:[d.jsx(i,{of:l}),`
`,d.jsx(r,{}),`
`,d.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,d.jsxs(n.p,{children:[`Met `,d.jsx(n.code,{children:`alef-scroll-to`}),` scrolt een link rustig naar een plek op dezelfde pagina, in plaats van te springen. De functie `,d.jsx(n.code,{children:`scrollToElement()`}),` doet hetzelfde vanuit de code.`]}),`
`,d.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,d.jsx(n.pre,{children:d.jsx(n.code,{className:`language-ts`,children:`import { ScrollTo, scrollToElement } from 'alef-ui/scroll';
`})}),`
`,d.jsx(n.pre,{children:d.jsx(n.code,{className:`language-html`,children:`<a alef-link alef-scroll-to href="#voorwaarden">Naar de voorwaarden</a>
<a alef-link alef-scroll-to href="#top">Naar boven</a>
`})}),`
`,d.jsxs(n.p,{children:[d.jsx(n.code,{children:`#top`}),` is de bovenkant van de pagina. Bestaat de plek niet, of leidt de link naar een andere pagina, dan doet de browser wat hij altijd doet.`]}),`
`,d.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,d.jsxs(n.ul,{children:[`
`,d.jsx(n.li,{children:`Een link "Naar boven" onderaan een lange pagina.`}),`
`,d.jsx(n.li,{children:`Een link naar een onderdeel verderop op dezelfde pagina.`}),`
`,d.jsxs(n.li,{children:[d.jsx(n.code,{children:`scrollToElement(element)`}),` na een actie, bijvoorbeeld naar een nieuw onderdeel. Het adres en de focus veranderen dan niet.`]}),`
`]}),`
`,d.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,d.jsxs(n.ul,{children:[`
`,d.jsxs(n.li,{children:[`Voor een lijst met alle onderdelen: gebruik `,d.jsx(n.a,{href:`?path=/docs/molecules-table-of-contents--docs`,children:`Table of contents`}),`. Die scrolt al zo.`]}),`
`,d.jsxs(n.li,{children:[`Voor de `,d.jsx(n.a,{href:`?path=/docs/atoms-skip-link--docs`,children:`Skip link`}),`: die moet meteen springen.`]}),`
`,d.jsxs(n.li,{children:[`In een app die het deel na `,d.jsx(n.code,{children:`#`}),` zelf gebruikt om te navigeren. De link verandert dat deel.`]}),`
`]}),`
`,d.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,d.jsx(t,{of:u}),`
`,d.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,d.jsxs(n.ul,{children:[`
`,d.jsx(n.li,{children:`Het blijft een gewone link: Enter werkt, openen in een nieuw tabblad werkt, en de terugknop gaat terug.`}),`
`,d.jsxs(n.li,{children:[`Tab gaat verder vanaf de nieuwe plek. Na `,d.jsx(n.code,{children:`#top`}),` begint Tab weer bovenaan.`]}),`
`,d.jsx(n.li,{children:`Wie in het systeem om minder beweging vraagt, gaat zonder animatie naar de plek.`}),`
`,d.jsxs(n.li,{children:[`Staat de plek in een dichte `,d.jsx(n.code,{children:`details`}),`, dan gaat die open.`]}),`
`]}),`
`,d.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,d.jsxs(n.p,{children:[`Een `,d.jsx(n.a,{href:`?path=/docs/organisms-page-header--docs`,children:`Page header`}),` met `,d.jsx(n.code,{children:`sticky`}),` houdt vanzelf ruimte vrij, zodat de plek er niet onder verdwijnt. Heeft de app een eigen vaste balk, zet dan `,d.jsx(n.code,{children:`scroll-padding-top`}),` op het element dat scrolt.`]})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?d.jsx(t,{...e,children:d.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var d;function init_scroll(){return(init_scroll=e((()=>{d=a(),s(),n(),c()})))()}init_scroll();export{MDXContent as default};