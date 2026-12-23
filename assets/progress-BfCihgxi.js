import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./progress.stories-a3EPovad.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return _.jsxs(_.Fragment,{children:[_.jsx(a,{of:u}),`
`,_.jsx(i,{}),`
`,_.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,_.jsxs(r.p,{children:[`Een balk die laat zien hoever iets is. Het is de native `,_.jsx(r.code,{children:`<progress>`}),`, met in elke browser hetzelfde uiterlijk. Naam, waarde en tekst komen van de app.`]}),`
`,_.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,_.jsx(r.pre,{children:_.jsx(r.code,{className:`language-ts`,children:`import { Progress } from 'alef-ui/progress';
`})}),`
`,_.jsx(r.pre,{children:_.jsx(r.code,{className:`language-html`,children:`<label alef-form-label for="upload">Bijlage versturen</label>
<progress alef-progress id="upload" value="60" max="100"></progress>
`})}),`
`,_.jsxs(r.p,{children:[_.jsx(r.code,{children:`value`}),` en `,_.jsx(r.code,{children:`max`}),` zijn de gewone attributen van `,_.jsx(r.code,{children:`<progress>`}),`. Is de waarde soms onbekend, bind dan `,_.jsx(r.code,{children:`[attr.value]="value"`}),`: met `,_.jsx(r.code,{children:`null`}),` verdwijnt het attribuut. De property `,_.jsx(r.code,{children:`[value]="null"`}),` maakt de waarde 0.`]}),`
`,_.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,_.jsxs(r.ul,{children:[`
`,_.jsx(r.li,{children:`Als bekend is hoever een actie is, zoals bij het versturen van een bestand.`}),`
`,_.jsxs(r.li,{children:[`Zonder `,_.jsx(r.code,{children:`value`}),`, als een actie bezig is en er toch een balk past, bijvoorbeeld voordat de eerste waarde binnen is.`]}),`
`]}),`
`,_.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,_.jsxs(r.ul,{children:[`
`,_.jsx(r.li,{children:`Is de duur onbekend en is er geen balk nodig: gebruik de Loading indicator.`}),`
`,_.jsx(r.li,{children:`Gaat het om de stappen van een formulier: schrijf in de tekst bij welke stap de bezoeker is, bijvoorbeeld in een kop.`}),`
`]}),`
`,_.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,_.jsx(t,{of:d}),`
`,_.jsx(n,{of:d}),`
`,_.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,_.jsx(r.h3,{id:`onbepaald`,children:`Onbepaald`}),`
`,_.jsxs(r.p,{children:[`Zonder `,_.jsx(r.code,{children:`value`}),` beweegt een stuk van de balk heen.`]}),`
`,_.jsx(t,{of:g}),`
`,_.jsx(r.h3,{id:`met-tekst`,children:`Met tekst`}),`
`,_.jsx(r.p,{children:`Een percentage of aantal als zichtbare tekst schrijft de app zelf.`}),`
`,_.jsx(t,{of:p}),`
`,_.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,_.jsx(r.p,{children:`Bijlagen versturen: een balk met een waarde en een balk zonder waarde.`}),`
`,_.jsx(t,{of:m}),`
`,_.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,_.jsxs(r.ul,{children:[`
`,_.jsxs(r.li,{children:[`De app geeft de naam, met een `,_.jsx(r.code,{children:`<label for>`}),` of met `,_.jsx(r.code,{children:`aria-label`}),`. Zonder naam weet een schermlezer niet waar de balk over gaat.`]}),`
`,_.jsxs(r.li,{children:[`Een schermlezer kan de waarde van een `,_.jsx(r.code,{children:`<progress>`}),` zelf noemen. Een verandering wordt niet overal voorgelezen. Meld een belangrijk moment, zoals "Versturen is gelukt", in een vaste statusregel.`]}),`
`,_.jsx(r.li,{children:`De rand van de baan haalt 3:1 tegen de pagina, en de waarde haalt 3:1 tegen de baan, in licht en in donker.`}),`
`,_.jsxs(r.li,{children:[`Bij `,_.jsx(r.code,{children:`prefers-reduced-motion`}),` beweegt een onbepaalde balk niet: een stil stuk in het midden wisselt rustig in helderheid.`]}),`
`,_.jsxs(r.li,{children:[`Bij een nieuwe waarde loopt de vulling er in 150 ms naartoe. Bij verminderde beweging (`,_.jsx(r.code,{children:`prefers-reduced-motion`}),`) springt hij.`]}),`
`,_.jsx(r.li,{children:`In Windows Hoog contrast krijgt de baan een rand in de tekstkleur en de waarde de selectiekleur van het systeem.`}),`
`]}),`
`,_.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,_.jsx(r.p,{children:`De balk vult zijn container. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,_.jsx(t,{of:f}),`
`,_.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,_.jsx(r.p,{children:`De balk gebruikt deze tokens. De lijst komt uit de CSS van het component. Hij heeft geen marge: de ruimte eromheen geeft de layout.`}),`
`,_.jsx(t,{of:l,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?_.jsx(t,{...e,children:_.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var _;function init_progress(){return(init_progress=e((()=>{_=o(),c(),r(),h()})))()}init_progress();export{MDXContent as default};