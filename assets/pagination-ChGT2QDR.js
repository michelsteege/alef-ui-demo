import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./pagination.stories-zY3rDcIP.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(a,{of:v}),`
`,y.jsx(i,{}),`
`,y.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsx(r.p,{children:`Paginering verdeelt een lange lijst of tabel over pagina's. De bezoeker ziet de huidige pagina, gaat naar de vorige of volgende, of kiest een nummer. De app bepaalt wat er op elke pagina staat.`}),`
`,y.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`import { Pagination, type AlefPageSelect } from 'alef-ui/pagination';
`})}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<alef-pagination
  label="Pagina's met aanslagen"
  [(page)]="page"
  [pageCount]="20"
  pageLabel="Pagina"
  previousLabel="Vorige"
  nextLabel="Volgende"
/>
`})}),`
`,y.jsxs(r.p,{children:[`Alle teksten komen van de app en zijn verplicht. `,y.jsx(r.code,{children:`page`}),` telt vanaf 1. Een waarde buiten het bereik wordt als de dichtstbijzijnde pagina getoond, maar niet teruggeschreven.`]}),`
`,y.jsx(r.p,{children:`De paginering heeft geen eigen marge: de ruimte eromheen geeft de layout, zoals een Stack.`}),`
`,y.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Bij een tabel of lijst die te lang is voor één pagina, zoals aanslagen of berichten.`}),`
`,y.jsx(r.li,{children:`Bij zoekresultaten waarin de bezoeker naar een bepaalde pagina wil kunnen terugkeren.`}),`
`]}),`
`,y.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Bij één pagina. De paginering toont dan niets.`}),`
`,y.jsx(r.li,{children:`Voor stappen in een formulier. Toon per stap de vragen, met een Button voor de vorige en volgende stap.`}),`
`,y.jsx(r.li,{children:`Om tussen verschillende soorten inhoud te wisselen: gebruik Tabs.`}),`
`]}),`
`,y.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:m}),`
`,y.jsx(n,{of:m}),`
`,y.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(r.h3,{id:`met-links`,children:`Met links`}),`
`,y.jsxs(r.p,{children:[`Met `,y.jsx(r.code,{children:`href`}),` zijn de pagina's echte links, die de bezoeker ook in een nieuw tabblad kan openen. De browser volgt de link en het component zet `,y.jsx(r.code,{children:`page`}),` niet zelf: geef `,y.jsx(r.code,{children:`page`}),` door vanuit het adres. Een app met een router vangt `,y.jsx(r.code,{children:`pageSelect`}),` op en roept `,y.jsx(r.code,{children:`event.preventDefault()`}),` aan. Bij een klik met Ctrl, Meta, Shift of Alt komt `,y.jsx(r.code,{children:`pageSelect`}),` niet. In dit voorbeeld zet de story `,y.jsx(r.code,{children:`page`}),` zelf, zoals een router dat zou doen.`]}),`
`,y.jsx(t,{of:u}),`
`,y.jsxs(r.p,{children:[`Zonder `,y.jsx(r.code,{children:`href`}),` zijn het knoppen. Een klik meldt `,y.jsx(r.code,{children:`pageSelect`}),` en zet daarna `,y.jsx(r.code,{children:`page`}),`.`]}),`
`,y.jsx(r.h3,{id:`weinig-paginas`,children:`Weinig pagina's`}),`
`,y.jsx(r.p,{children:`Tot en met zeven pagina's staan alle nummers er. Op de eerste pagina staat Vorige uit en op de laatste Volgende. Ze blijven grijs staan, zodat er geen gat valt en de nummers niet verspringen.`}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(r.h3,{id:`veel-paginas`,children:`Veel pagina's`}),`
`,y.jsxs(r.p,{children:[`Vanaf acht pagina's staan er altijd zeven plekken: de eerste, de laatste, de huidige met een buur aan elke kant en `,y.jsx(r.code,{children:`…`}),` voor de pagina's ertussen. Zo houdt de rij dezelfde breedte.`]}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(r.h3,{id:`plaats-in-de-breedte`,children:`Plaats in de breedte`}),`
`,y.jsxs(r.p,{children:[`Met `,y.jsx(r.code,{children:`align`}),` staat de rij aan het begin (`,y.jsx(r.code,{children:`start`}),`, de standaard), in het midden (`,y.jsx(r.code,{children:`center`}),`) of aan het einde (`,y.jsx(r.code,{children:`end`}),`). Het component is zo breed als zijn vlak, dus een Row of Stack eromheen kan dit niet doen. Zo verspringt er niets bij het bladeren.`]}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsx(r.p,{children:`De paginering onder een tabel. De tekst boven de paginering zegt welke rijen er staan.`}),`
`,y.jsx(t,{of:l}),`
`,y.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`De paginering is een `,y.jsx(r.code,{children:`nav`}),` met de naam uit `,y.jsx(r.code,{children:`label`}),`. Geef elke paginering op een pagina een eigen naam.`]}),`
`,y.jsxs(r.li,{children:[`De toegankelijke naam van een nummer is `,y.jsx(r.code,{children:`pageLabel`}),` met het nummer, zoals "Pagina 3". De huidige pagina heeft `,y.jsx(r.code,{children:`aria-current="page"`}),`, is vet en heeft een lijn eronder.`]}),`
`,y.jsx(r.li,{children:`De huidige pagina blijft een knop of link. Een klik erop doet niets.`}),`
`,y.jsxs(r.li,{children:[`Tab gaat langs Vorige, de nummers en Volgende. `,y.jsx(r.code,{children:`…`}),` wordt niet voorgelezen en krijgt geen focus.`]}),`
`,y.jsx(r.li,{children:`Na een klik blijft de focus op de gekozen knop. Gaat Vorige of Volgende uit terwijl die de focus heeft, dan gaat de focus naar de huidige pagina.`}),`
`,y.jsxs(r.li,{children:[`Het component meldt niet dat de inhoud is veranderd. De app regelt dat, bijvoorbeeld met een tekst met `,y.jsx(r.code,{children:`role="status"`}),`, of door de focus naar de kop van de resultaten te zetten. Bij links met een volledige paginalading is dat niet nodig.`]}),`
`,y.jsx(r.li,{children:`In Windows Hoog contrast houdt alleen de huidige pagina een zichtbare lijn.`}),`
`]}),`
`,y.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(r.p,{children:`Past alles niet op één regel, dan staan Vorige en Volgende samen boven de nummers. De nummers staan daar dichter op elkaar, met klikdoelen van minstens 28 px breed. Tot en met 999 pagina's passen ze bij 320 px op één regel; langere nummers lopen door op de volgende. De volgorde met Tab blijft Vorige, de nummers, Volgende.`}),`
`,y.jsx(r.p,{children:`Het component vraagt de volle breedte van zijn vlak. Zet het dus niet naast iets anders in een Row zonder het daar een breedte te geven.`}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsx(r.p,{children:`De paginering gebruikt deze tokens. De lijst komt uit de CSS van het component.`}),`
`,y.jsx(t,{of:g,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_pagination(){return(init_pagination=e((()=>{y=o(),c(),r(),f()})))()}init_pagination();export{MDXContent as default};