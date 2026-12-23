import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,i as u,n as d,o as f,r as p,t as m}from"./number-badge.stories-BiYj9Yo7.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return h.jsxs(h.Fragment,{children:[h.jsx(a,{of:f}),`
`,h.jsx(i,{}),`
`,h.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,h.jsx(r.p,{children:`Een getalbadge toont een klein getal, zoals het aantal ongelezen berichten, vaak naast een link of een knop. Het component geeft het getal de kleur, de ronding en de minimale maat uit het thema.`}),`
`,h.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,h.jsx(r.pre,{children:h.jsx(r.code,{className:`language-ts`,children:`import { NumberBadge } from 'alef-ui/number-badge';
`})}),`
`,h.jsx(r.pre,{children:h.jsx(r.code,{className:`language-html`,children:`<alef-number-badge [value]="3" label="3 nieuwe berichten" />
`})}),`
`,h.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,h.jsxs(r.ul,{children:[`
`,h.jsx(r.li,{children:`Om een aantal bij iets anders te tonen, zoals ongelezen berichten of openstaande taken.`}),`
`,h.jsx(r.li,{children:`Wanneer het getal zelf het zichtbare deel is, en een zin de volledige betekenis geeft.`}),`
`]}),`
`,h.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,h.jsxs(r.ul,{children:[`
`,h.jsx(r.li,{children:`Om een status te tonen: gebruik de statusbadge (Status badge).`}),`
`,h.jsx(r.li,{children:`Voor een getal in lopende tekst of een tabel. Dat is gewone tekst.`}),`
`,h.jsxs(r.li,{children:[`Zonder `,h.jsx(r.code,{children:`label`}),`. Een los getal zegt een schermlezer niets.`]}),`
`]}),`
`,h.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,h.jsx(t,{of:p}),`
`,h.jsx(n,{of:p}),`
`,h.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,h.jsx(r.h3,{id:`groot-getal`,children:`Groot getal`}),`
`,h.jsx(r.p,{children:`De badge groeit mee met het getal en blijft leesbaar.`}),`
`,h.jsx(t,{of:m}),`
`,h.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,h.jsx(r.p,{children:`Zet de badge in de link of knop waar het getal bij hoort. Zo wordt de toegankelijke naam van de link de linktekst plus het label, bijvoorbeeld "Berichten 3 nieuwe berichten". Het zichtbare getal telt dan niet nog eens mee.`}),`
`,h.jsx(t,{of:d}),`
`,h.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,h.jsxs(r.ul,{children:[`
`,h.jsxs(r.li,{children:[`Het getal is zichtbaar en voor hulpmiddelen verborgen (`,h.jsx(r.code,{children:`aria-hidden`}),`). In plaats daarvan staat de tekst van `,h.jsx(r.code,{children:`label`}),` in een visueel verborgen element. Een schermlezer hoort dus de hele zin, zoals "3 nieuwe berichten", nooit alleen "3".`]}),`
`,h.jsxs(r.li,{children:[`We kozen een visueel verborgen tekst boven `,h.jsx(r.code,{children:`<data>`}),` en `,h.jsx(r.code,{children:`aria-label`}),`. Die tekst is gewone inhoud, werkt zo in een link of knop, en `,h.jsx(r.code,{children:`aria-label`}),` op een element zonder rol wordt door schermlezers niet betrouwbaar voorgelezen.`]}),`
`,h.jsxs(r.li,{children:[`Zet `,h.jsx(r.code,{children:`label`}),` altijd op de volledige zin met het getal erin, in de taal van de pagina.`]}),`
`,h.jsx(r.li,{children:`Het contrast van het getal op de achtergrond klopt in licht en in donker.`}),`
`]}),`
`,h.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,h.jsx(r.p,{children:`De badge is klein en loopt niet uit zijn plek. Een groot getal maakt hem breder, niet hoger.`}),`
`,h.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,h.jsx(r.p,{children:`De badge gebruikt deze tokens. De lijst komt uit de CSS van de badge. Zet zo'n variabele op een ouder of op de badge om die eigenschap te wijzigen.`}),`
`,h.jsx(t,{of:u,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?h.jsx(t,{...e,children:h.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var h;function init_number_badge(){return(init_number_badge=e((()=>{h=o(),c(),r(),l()})))()}init_number_badge();export{MDXContent as default};