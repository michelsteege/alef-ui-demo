import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,i as u,l as d,n as f,o as p,r as m,s as h,t as g,u as _}from"./breadcrumb.stories-DWSguqzS.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(i,{of:d}),`
`,v.jsx(r,{}),`
`,v.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,v.jsxs(n.p,{children:[`Het kruimelpad laat zien waar een pagina in de site staat, met links naar de niveaus erboven. Het versterkt een echte `,v.jsx(n.code,{children:`<nav>`}),`. De app levert de genummerde lijst, de links en de naam van de navigatie.`]}),`
`,v.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,v.jsx(n.pre,{children:v.jsx(n.code,{className:`language-ts`,children:`import { Breadcrumb, BreadcrumbLink } from 'alef-ui/breadcrumb';
`})}),`
`,v.jsx(n.pre,{children:v.jsx(n.code,{className:`language-html`,children:`<nav alef-breadcrumb aria-label="Kruimelpad">
  <ol>
    <li><a alef-breadcrumb-link href="/">Home</a></li>
    <li><a alef-breadcrumb-link href="/aanslagen">Aanslagen</a></li>
    <li><a alef-breadcrumb-link href="/aanslagen/2025" aria-current="page">Aanslag 2025</a></li>
  </ol>
</nav>
`})}),`
`,v.jsxs(n.p,{children:[`Maak van de laatste kruimel de huidige pagina en zet daar `,v.jsx(n.code,{children:`aria-current="page"`}),` op. De app zet dat attribuut: alleen de app weet welke pagina open is. Met de Angular Router gebruik je `,v.jsx(n.code,{children:`routerLink`}),` op de link.`]}),`
`,v.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsx(n.li,{children:`Op een site met meer dan een niveau, zodat iemand die via een zoekmachine binnenkomt omhoog kan.`}),`
`,v.jsxs(n.li,{children:[`Boven de titel van de pagina, onder de `,v.jsx(n.a,{href:`?path=/docs/organisms-page-header--docs`,children:`Page header`}),`.`]}),`
`]}),`
`,v.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[`Niet als hoofdnavigatie: gebruik de `,v.jsx(n.a,{href:`?path=/docs/molecules-navigation-bar--docs`,children:`Navigation bar`}),`.`]}),`
`,v.jsx(n.li,{children:`Niet voor de stappen van een formulier. Het kruimelpad toont de plaats in de site, niet de voortgang.`}),`
`,v.jsx(n.li,{children:`Niet op een site met maar een niveau. Dan is er niets om naar terug te gaan.`}),`
`]}),`
`,v.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,v.jsx(t,{of:p}),`
`,v.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,v.jsx(n.h3,{id:`met-focus`,children:`Met focus`}),`
`,v.jsx(t,{of:g}),`
`,v.jsx(n.h3,{id:`zonder-link-voor-de-huidige-pagina`,children:`Zonder link voor de huidige pagina`}),`
`,v.jsxs(n.p,{children:[`De huidige pagina mag ook een `,v.jsx(n.code,{children:`<span aria-current="page">`}),` zijn, of ontbreken. Alle drie de vormen werken. Ontbreekt ze, dan moet de titel van de pagina duidelijk zeggen waar je bent.`]}),`
`,v.jsx(t,{of:l}),`
`,v.jsx(n.h3,{id:`lang-pad`,children:`Lang pad`}),`
`,v.jsx(n.p,{children:`Een lang pad loopt door op de volgende regel. Het pijltje blijft bij zijn kruimel.`}),`
`,v.jsx(t,{of:f}),`
`,v.jsx(n.h3,{id:`rechts-naar-links`,children:`Rechts naar links`}),`
`,v.jsx(n.p,{children:`In een tekst van rechts naar links staat de eerste kruimel rechts en wijzen de pijltjes naar links.`}),`
`,v.jsx(t,{of:c}),`
`,v.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,v.jsx(t,{of:u}),`
`,v.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[`Geef de `,v.jsx(n.code,{children:`<nav>`}),` een `,v.jsx(n.code,{children:`aria-label`}),`, bijvoorbeeld "Kruimelpad". Zo is hij van andere navigaties te onderscheiden.`]}),`
`,v.jsxs(n.li,{children:[`Gebruik een `,v.jsx(n.code,{children:`<ol>`}),`: de volgorde heeft betekenis, en een schermlezer noemt het aantal. De lijst heeft geen nummers. Safari haalt met VoiceOver de lijstbetekenis weg bij een lijst zonder tekens, maar niet binnen een `,v.jsx(n.code,{children:`<nav>`}),`. `,v.jsx(n.code,{children:`role="list"`}),` is hier dus niet nodig.`]}),`
`,v.jsx(n.li,{children:`De pijltjes zijn met CSS getekend. Ze bevatten geen tekst en worden niet voorgelezen. In Windows Hoog contrast blijven ze zichtbaar.`}),`
`,v.jsxs(n.li,{children:[`De huidige pagina heeft een andere kleur en geen streep, en `,v.jsx(n.code,{children:`aria-current="page"`}),` meldt haar aan een schermlezer.`]}),`
`,v.jsx(n.li,{children:`De klikdoelen zijn hoger dan 24 px, met de ruimte van de kruimel erbij.`}),`
`]}),`
`,v.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,v.jsx(n.p,{children:`Bij 320 px en bij 200% zoom loopt het pad door op de volgende regel. Een lang woord breekt af. Er komt geen horizontale scrollbalk, en er wordt niets ingeklapt of weggelaten.`}),`
`,v.jsx(t,{of:m}),`
`,v.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,v.jsx(n.p,{children:`Van de tokens van de bron gebruikt het kruimelpad niet: de focustokens (de focusring komt uit de basis-tokens, zoals bij andere links), de kleur voor een uitgeschakelde link en de maat voor een icoon in een link. Het component heeft geen eigen marge.`}),`
`,v.jsx(t,{of:h,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var v;function init_breadcrumb(){return(init_breadcrumb=e((()=>{v=a(),s(),n(),_()})))()}init_breadcrumb();export{MDXContent as default};