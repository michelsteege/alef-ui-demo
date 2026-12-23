import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{i as c,n as l,r as u,t as d}from"./skip-link.stories--WwrxrvB.js";function _createMdxContent(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(i,{of:c}),`
`,f.jsx(r,{}),`
`,f.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,f.jsxs(n.p,{children:[`De skiplink laat een toetsenbordgebruiker het menu en de kop van een pagina overslaan. Hij is onzichtbaar tot hij focus krijgt. Dan verschijnt hij linksboven, boven de inhoud. De aanroeper levert de tekst en de `,f.jsx(n.code,{children:`href`}),`.`]}),`
`,f.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,f.jsx(n.pre,{children:f.jsx(n.code,{className:`language-ts`,children:`import { SkipLink } from 'alef-ui/skip-link';
`})}),`
`,f.jsx(n.pre,{children:f.jsx(n.code,{className:`language-html`,children:`<a alef-skip-link href="#inhoud">Naar de inhoud</a>
<nav>...</nav>
<main id="inhoud" tabindex="-1">...</main>
`})}),`
`,f.jsxs(n.p,{children:[`De link staat als eerste focusbare element op de pagina. Het doel krijgt `,f.jsx(n.code,{children:`tabindex="-1"`}),`, zodat de focus er na het volgen van de link echt naartoe gaat.`]}),`
`,f.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsx(n.li,{children:`Elke pagina met herhaalde blokken voor de inhoud, zoals een menu of een kop (WCAG 2.4.1, Blokken omzeilen).`}),`
`,f.jsxs(n.li,{children:[`Als eerste element in de `,f.jsx(n.code,{children:`body`}),` of aan het begin van de shell.`]}),`
`]}),`
`,f.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsx(n.li,{children:`Een pagina zonder herhaald blok voor de inhoud heeft geen skiplink nodig.`}),`
`,f.jsx(n.li,{children:`Navigatie binnen de pagina voor iedereen, zoals een inhoudsopgave: gebruik een gewone link.`}),`
`]}),`
`,f.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,f.jsx(n.p,{children:`In rust is de link niet te zien. Een schermlezer leest hem wel voor.`}),`
`,f.jsx(t,{of:l}),`
`,f.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,f.jsx(n.h3,{id:`met-focus`,children:`Met focus`}),`
`,f.jsx(n.p,{children:`Zo ziet een toetsenbordgebruiker de link na de eerste druk op Tab: de focuslook van het thema (geel vlak), met de focusrand eromheen.`}),`
`,f.jsx(t,{of:d}),`
`,f.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsxs(n.li,{children:[`Het is een gewone `,f.jsx(n.code,{children:`a`}),` met `,f.jsx(n.code,{children:`href`}),`. De rol is link en Enter volgt hem.`]}),`
`,f.jsxs(n.li,{children:[`De link is verborgen met `,f.jsx(n.code,{children:`clip-path`}),` en een maat van 1 px, niet met `,f.jsx(n.code,{children:`display: none`}),`. Daardoor blijft hij bereikbaar met Tab en leest een schermlezer hem voor.`]}),`
`,f.jsx(n.li,{children:`Met focus staat hij linksboven in de leesrichting. In een taal die van rechts naar links leest staat hij rechtsboven.`}),`
`,f.jsxs(n.li,{children:[`De positie is relatief aan het dichtstbijzijnde element met een `,f.jsx(n.code,{children:`position`}),`. Zonder zo'n element is dat de pagina.`]}),`
`,f.jsx(n.li,{children:`De tekst is van de aanroeper, in de taal van de pagina.`}),`
`,f.jsx(n.li,{children:`De focuskleuren houden contrast in licht en in donker.`}),`
`]}),`
`,f.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsxs(n.li,{children:[f.jsx(n.code,{children:`--nl-skip-link-*`}),` uit het thema voor de ruimte rond de tekst, de lettergrootte, de regelhoogte, de minimale maat en de streep onder de tekst.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.code,{children:`--basis-focus-background-color`}),` en `,f.jsx(n.code,{children:`--basis-focus-color`}),` voor het vlak en de tekstkleur met focus.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.code,{children:`--basis-focus-outline-*`}),` voor de focusrand.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.code,{children:`--basis-text-font-family-default`}),` en `,f.jsx(n.code,{children:`--basis-text-font-weight-bold`}),` voor het lettertype en het gewicht, omdat het thema daar geen skiplink-token voor heeft.`]}),`
`]})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var f;function init_skip_link(){return(init_skip_link=e((()=>{f=a(),s(),n(),u()})))()}init_skip_link();export{MDXContent as default};