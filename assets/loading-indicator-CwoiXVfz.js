import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./loading-indicator.stories-BL7JWUbH.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(a,{of:v}),`
`,y.jsx(i,{}),`
`,y.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsx(r.p,{children:`Een draaiende boog die laat zien dat iets bezig is, zonder dat bekend is hoelang het duurt. De app levert de tekst. De indicator heeft de kleur van de tekst eromheen.`}),`
`,y.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`import { LoadingIndicator } from 'alef-ui/loading-indicator';
`})}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<div role="status">
  @if (loading) {
  <alef-loading-indicator label="Gegevens laden" />
  }
</div>
`})}),`
`,y.jsxs(r.p,{children:[`De `,y.jsx(r.code,{children:`<div role="status">`}),` staat altijd in de pagina. Alleen de indicator erin komt en gaat.`]}),`
`,y.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Terwijl gegevens worden opgehaald of verstuurd en de duur onbekend is.`}),`
`,y.jsx(r.li,{children:`In een knop die bezig is, als versiering naast de tekst van de knop.`}),`
`]}),`
`,y.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Is bekend hoever het is, zoals bij een upload: gebruik Progress.`}),`
`,y.jsx(r.li,{children:`Is de actie klaar of mislukt: gebruik de Alert.`}),`
`,y.jsx(r.li,{children:`Is er een vaste toestand te melden, zoals "In behandeling": gebruik de Status badge.`}),`
`]}),`
`,y.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:m}),`
`,y.jsx(n,{of:m}),`
`,y.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(r.h3,{id:`maten`,children:`Maten`}),`
`,y.jsxs(r.p,{children:[y.jsx(r.code,{children:`size`}),` is `,y.jsx(r.code,{children:`sm`}),` (de standaard, past in een tekstregel en in een knop), `,y.jsx(r.code,{children:`md`}),` of `,y.jsx(r.code,{children:`lg`}),`. Een `,y.jsx(r.code,{children:`lg`}),` neemt de hele breedte en staat in het midden, voor een heel vlak.`]}),`
`,y.jsx(t,{of:l}),`
`,y.jsx(r.h3,{id:`met-zichtbare-tekst`,children:`Met zichtbare tekst`}),`
`,y.jsxs(r.p,{children:[`Met `,y.jsx(r.code,{children:`showLabel`}),` staat de tekst naast de indicator, bij `,y.jsx(r.code,{children:`lg`}),` eronder.`]}),`
`,y.jsx(t,{of:u}),`
`,y.jsx(r.h3,{id:`in-een-knop`,children:`In een knop`}),`
`,y.jsxs(r.p,{children:[`Geef geen `,y.jsx(r.code,{children:`label`}),`: de indicator is dan versiering en de tekst van de knop zegt wat er gebeurt. Zet `,y.jsx(r.code,{children:`aria-disabled="true"`}),` op de knop en niet `,y.jsx(r.code,{children:`disabled`}),`. Een knop met `,y.jsx(r.code,{children:`disabled`}),` verliest de focus, en wie met het toetsenbord werkt, staat dan weer bovenaan de pagina. Met `,y.jsx(r.code,{children:`aria-disabled`}),` houdt de app klikken zelf tegen. De Button heeft geen eigen uiterlijk voor `,y.jsx(r.code,{children:`aria-disabled`}),`: de knop ziet er niet uitgeschakeld uit.`]}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(r.h3,{id:`een-vlak-dat-laadt`,children:`Een vlak dat laadt`}),`
`,y.jsxs(r.p,{children:[`Zet de indicator in een vaste statusregel en zet `,y.jsx(r.code,{children:`aria-busy="true"`}),` op het vlak waar de inhoud komt.`]}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(r.h3,{id:`vertraagd`,children:`Vertraagd`}),`
`,y.jsxs(r.p,{children:[`Met `,y.jsx(r.code,{children:`delayed`}),` verschijnt de indicator na 400 ms. Is de actie eerder klaar, dan ziet de bezoeker niets flitsen. Alleen het zien wacht: de ruimte en de tekst zijn er meteen, dus een schermlezer kan de tekst ook bij een snelle actie voorlezen.`]}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsx(r.p,{children:`Zie "Een vlak dat laadt" hierboven: een knop haalt gegevens op, de statusregel meldt dat en daarna staat de inhoud er.`}),`
`,y.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`De indicator heeft zelf geen `,y.jsx(r.code,{children:`role`}),` en is geen live region. Een `,y.jsx(r.code,{children:`role="status"`}),` die samen met zijn tekst in de pagina komt, wordt vaak niet voorgelezen. Daarom houdt de app een statusregel die er al staat, en zet de indicator met `,y.jsx(r.code,{children:`label`}),` erin. De tekst wordt dan één keer voorgelezen.`]}),`
`,y.jsxs(r.li,{children:[`Zet niet ook nog `,y.jsx(r.code,{children:`aria-label`}),` of dezelfde tekst ergens anders in de statusregel: dan hoort de bezoeker hem twee keer.`]}),`
`,y.jsxs(r.li,{children:[y.jsx(r.code,{children:`aria-busy="true"`}),` hoort op het vlak dat laadt, niet op de statusregel of een element eromheen. Een schermlezer mag wachten met voorlezen wat binnen een bezig element staat.`]}),`
`,y.jsxs(r.li,{children:[`Zonder `,y.jsx(r.code,{children:`label`}),` heeft de indicator `,y.jsx(r.code,{children:`aria-hidden="true"`}),`.`]}),`
`,y.jsx(r.li,{children:`Verandert de tekst van een knop die de focus heeft, dan leest niet elke schermlezer die voor. Moet de start zeker gehoord worden, meld hem dan ook in een vaste statusregel.`}),`
`,y.jsx(r.li,{children:`De app meldt zelf dat het klaar of mislukt is, als de bezoeker dat niet uit de focus of de inhoud merkt.`}),`
`,y.jsx(r.li,{children:`De boog is de tekstkleur, ook op een knop, en haalt daar 3:1.`}),`
`,y.jsxs(r.li,{children:[`Bij `,y.jsx(r.code,{children:`prefers-reduced-motion`}),` draait de boog niet, maar wisselt hij rustig in helderheid.`]}),`
`,y.jsx(r.li,{children:`In Windows Hoog contrast volgt de boog de tekstkleur van het systeem.`}),`
`]}),`
`,y.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(r.p,{children:`Een zichtbare tekst loopt door op de volgende regel. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsx(r.p,{children:`De indicator gebruikt deze tokens. De lijst komt uit de CSS van het component. Kleurtokens gebruikt hij niet, en marge ook niet: de ruimte eromheen geeft de layout.`}),`
`,y.jsx(t,{of:g,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_loading_indicator(){return(init_loading_indicator=e((()=>{y=o(),c(),r(),f()})))()}init_loading_indicator();export{MDXContent as default};