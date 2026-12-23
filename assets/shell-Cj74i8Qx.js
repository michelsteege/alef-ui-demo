import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _}from"./shell.stories-BErg7llc.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(a,{of:f}),`
`,v.jsx(i,{}),`
`,v.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,v.jsxs(r.p,{children:[`Shell is het skelet van een pagina. Het kent vijf plekken: header, menu (`,v.jsx(r.code,{children:`nav`}),`), inhoud (`,v.jsx(r.code,{children:`main`}),`), zijbalk (`,v.jsx(r.code,{children:`aside`}),`) en footer, plus een plek voor een skiplink bovenaan. Menu, inhoud en zijbalk staan naast elkaar en vouwen om als het vlak te smal is. Dat gebeurt zonder de viewport te vragen. De applicatie levert de inhoud van elke plek.`]}),`
`,v.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,v.jsx(r.pre,{children:v.jsx(r.code,{className:`language-ts`,children:`import { Shell } from 'alef-ui/shell';
`})}),`
`,v.jsx(r.pre,{children:v.jsx(r.code,{className:`language-html`,children:`<alef-shell>
  <a alef-skip-link href="#inhoud">Naar de inhoud</a>
  <header alef-shell-header>...</header>
  <nav alef-shell-nav>...</nav>
  <main alef-shell-main id="inhoud" tabindex="-1">...</main>
  <aside alef-shell-aside>...</aside>
  <footer alef-shell-footer>...</footer>
</alef-shell>
`})}),`
`,v.jsx(r.p,{children:`Een plek die je weglaat, laat die kolom of rij weg. Shell importeert de skiplink, container en stack niet. De applicatie importeert die zelf, elk via zijn eigen ingang.`}),`
`,v.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsx(r.li,{children:`Je bouwt een pagina met een menu, inhoud en eventueel een zijbalk.`}),`
`,v.jsx(r.li,{children:`Je wilt een vaste plek voor header en footer, in de juiste leesvolgorde.`}),`
`,v.jsx(r.li,{children:`Je wilt een skiplink als eerste element van de pagina.`}),`
`]}),`
`,v.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[`Je wilt alleen de inhoud begrenzen op de paginabreedte: gebruik `,v.jsx(r.a,{href:`?path=/docs/layout-container--docs`,children:`Container`}),` in `,v.jsx(r.code,{children:`main`}),`.`]}),`
`,v.jsxs(r.li,{children:[`Je wilt blokken naast elkaar of onder elkaar binnen de inhoud: gebruik `,v.jsx(r.a,{href:`?path=/docs/layout-row--docs`,children:`Row`}),`, `,v.jsx(r.a,{href:`?path=/docs/layout-grid--docs`,children:`Grid`}),` of `,v.jsx(r.a,{href:`?path=/docs/layout-stack--docs`,children:`Stack`}),`.`]}),`
`]}),`
`,v.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,v.jsxs(r.p,{children:[`Elke plek is een vak met een label. In de demo's is de inhoud een `,v.jsx(r.code,{children:`div`}),` met `,v.jsx(r.code,{children:`alef-shell-main`}),`, en niet een `,v.jsx(r.code,{children:`main`}),`. Op een docs-pagina staan meer voorbeelden naast elkaar en een pagina heeft maar één echt `,v.jsx(r.code,{children:`main`}),`-landmark. Alleen het voorbeeld Pagina gebruikt een echte `,v.jsx(r.code,{children:`<main>`}),`. In je eigen pagina gebruik je altijd `,v.jsx(r.code,{children:`<main>`}),`.`]}),`
`,v.jsx(t,{of:d}),`
`,v.jsx(n,{of:d}),`
`,v.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,v.jsx(r.h3,{id:`afstand`,children:`Afstand`}),`
`,v.jsxs(r.p,{children:[`De shell geeft de pagina zijn achtergrond, `,v.jsx(r.code,{children:`--alef-surface-page`}),`. Zet inhoud die bij elkaar hoort in een `,v.jsx(r.a,{href:`?path=/docs/molecules-card--docs`,children:`Card`}),`.`]}),`
`,v.jsxs(r.p,{children:[v.jsx(r.code,{children:`gap`}),` kiest een trap voor de ruimte tussen de plekken, van `,v.jsx(r.code,{children:`2xs`}),` tot `,v.jsx(r.code,{children:`6xl`}),`. Het bijschrift boven elk voorbeeld noemt de waarde. Dezelfde afstand staat ook tussen header, de rij met menu, inhoud en zijbalk, en footer.`]}),`
`,v.jsx(t,{of:_}),`
`,v.jsx(r.h3,{id:`zonder-menu`,children:`Zonder menu`}),`
`,v.jsx(r.p,{children:`Laat je het menu weg, dan nemen de inhoud en de zijbalk de ruimte.`}),`
`,v.jsx(t,{of:g}),`
`,v.jsx(r.h3,{id:`zonder-zijbalk`,children:`Zonder zijbalk`}),`
`,v.jsx(r.p,{children:`Laat je de zijbalk weg, dan nemen het menu en de inhoud de ruimte.`}),`
`,v.jsx(t,{of:l}),`
`,v.jsx(r.h3,{id:`zonder-header-en-footer`,children:`Zonder header en footer`}),`
`,v.jsx(r.p,{children:`Header en footer zijn optioneel. Zonder die twee blijft alleen de rij met menu, inhoud en zijbalk over.`}),`
`,v.jsx(t,{of:m}),`
`,v.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,v.jsxs(r.p,{children:[`Een volledige pagina: skiplink, header, menu, inhoud met een container en een stack, zijbalk en footer. Druk op Tab: de skiplink verschijnt bovenaan de shell. Volg je hem, dan gaat de focus naar de inhoud. Dit voorbeeld gebruikt een echte `,v.jsx(r.code,{children:`<main>`}),`.`]}),`
`,v.jsx(t,{of:h}),`
`,v.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsx(r.li,{children:`De leesvolgorde is de volgorde in de DOM: skiplink, header, menu, inhoud, zijbalk, footer. Layout verandert die niet, ook niet als het vlak omvouwt.`}),`
`,v.jsxs(r.li,{children:[`Layout verandert geen semantiek. Shell zet zelf geen rol. Gebruik `,v.jsx(r.code,{children:`header`}),`, `,v.jsx(r.code,{children:`nav`}),`, `,v.jsx(r.code,{children:`main`}),`, `,v.jsx(r.code,{children:`aside`}),` en `,v.jsx(r.code,{children:`footer`}),`.`]}),`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`header`}),` en `,v.jsx(r.code,{children:`footer`}),` zijn alleen landmarks (`,v.jsx(r.code,{children:`banner`}),` en `,v.jsx(r.code,{children:`contentinfo`}),`) als ze rechtstreeks onder de `,v.jsx(r.code,{children:`body`}),` staan, niet binnen een `,v.jsx(r.code,{children:`article`}),`, `,v.jsx(r.code,{children:`section`}),` of ander sectie-element. Zet de shell daarom direct in de pagina.`]}),`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`main`}),` heeft `,v.jsx(r.code,{children:`id`}),` en `,v.jsx(r.code,{children:`tabindex="-1"`}),` nodig. De skiplink wijst met zijn `,v.jsx(r.code,{children:`href`}),` naar die `,v.jsx(r.code,{children:`id`}),`, en `,v.jsx(r.code,{children:`tabindex="-1"`}),` laat de focus er echt naartoe gaan, ook al staat `,v.jsx(r.code,{children:`main`}),` niet in de tabvolgorde.`]}),`
`,v.jsxs(r.li,{children:[`De applicatie levert de tekst van de skiplink, bijvoorbeeld "Naar de inhoud", en dus ook de vertaling. De skiplink staat als eerste in de shell. Shell is daarvoor positioneringsbasis (`,v.jsx(r.code,{children:`position: relative`}),`): de skiplink verschijnt bij focus bovenaan de shell.`]}),`
`,v.jsxs(r.li,{children:[`Heeft de pagina meer dan één `,v.jsx(r.code,{children:`nav`}),` of `,v.jsx(r.code,{children:`aside`}),`, geef elk dan een eigen `,v.jsx(r.code,{children:`aria-label`}),`, zodat de landmarks te onderscheiden zijn.`]}),`
`]}),`
`,v.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,v.jsxs(r.p,{children:[`Bij 320 px en bij 200% zoom staan alle plekken onder elkaar, in DOM-volgorde. Menu en zijbalk zijn minimaal `,v.jsx(r.code,{children:`sm`}),` breed (10rem), de inhoud minimaal `,v.jsx(r.code,{children:`lg`}),` (20rem). Vanaf ongeveer 75rem staan menu, inhoud en zijbalk naast elkaar. Header en footer blijven bovenaan en onderaan. Er komt geen horizontale scrollbalk.`]}),`
`,v.jsx(t,{of:p}),`
`,v.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`--basis-space-column-2xs`}),` tot en met `,v.jsx(r.code,{children:`--basis-space-column-6xl`}),` voor de ruimte tussen kolommen.`]}),`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`--basis-space-row-2xs`}),` tot en met `,v.jsx(r.code,{children:`--basis-space-row-6xl`}),` voor de ruimte tussen rijen.`]}),`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`--alef-column-sm`}),`, `,v.jsx(r.code,{children:`--alef-column-md`}),` en `,v.jsx(r.code,{children:`--alef-column-lg`}),` voor de breedte van menu, zijbalk en inhoud. Zie `,v.jsx(r.a,{href:`?path=/docs/tokens-afstand-en-maat--docs`,children:`Afstand en maat`}),`.`]}),`
`]})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var v;function init_shell(){return(init_shell=e((()=>{v=o(),c(),r(),u()})))()}init_shell();export{MDXContent as default};