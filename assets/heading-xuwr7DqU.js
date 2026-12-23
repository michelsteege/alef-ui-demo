import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./heading.stories-DjUWStmf.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return _.jsxs(_.Fragment,{children:[_.jsx(a,{of:h}),`
`,_.jsx(i,{}),`
`,_.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,_.jsxs(r.p,{children:[`Een kop geeft een pagina of een sectie een titel. De aanroeper kiest het niveau met de tag, van `,_.jsx(r.code,{children:`h1`}),` tot en met `,_.jsx(r.code,{children:`h6`}),`. Het component versterkt dat native element met de kleur, het lettertype, de grootte en de regelhoogte uit het thema, voor elk niveau.`]}),`
`,_.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,_.jsx(r.pre,{children:_.jsx(r.code,{className:`language-ts`,children:`import { Heading } from 'alef-ui/heading';
`})}),`
`,_.jsx(r.pre,{children:_.jsx(r.code,{className:`language-html`,children:`<h2 alef-heading>Uw aangifte</h2>
<h2 alef-heading appearance="level-4">Een kop van niveau 2, kleiner getoond</h2>
`})}),`
`,_.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,_.jsxs(r.ul,{children:[`
`,_.jsx(r.li,{children:`Voor elke kop op een pagina, op elk niveau.`}),`
`,_.jsxs(r.li,{children:[`Met `,_.jsx(r.code,{children:`appearance`}),` als de koppenstructuur een ander niveau vraagt dan het uiterlijk dat past, bijvoorbeeld een `,_.jsx(r.code,{children:`h2`}),` die er als een kleinere kop uitziet.`]}),`
`]}),`
`,_.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,_.jsxs(r.ul,{children:[`
`,_.jsxs(r.li,{children:[`Voor tekst die groot moet zijn maar geen kop is, zoals een inleiding: gebruik een alinea met `,_.jsx(r.code,{children:`lead`}),` (zie Paragraph).`]}),`
`,_.jsxs(r.li,{children:[`Om een niveau te kiezen voor het uiterlijk: kies het niveau met de tag voor de structuur en gebruik `,_.jsx(r.code,{children:`appearance`}),` voor het uiterlijk.`]}),`
`]}),`
`,_.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,_.jsx(t,{of:l}),`
`,_.jsx(n,{of:l}),`
`,_.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,_.jsx(r.h3,{id:`niveaus`,children:`Niveaus`}),`
`,_.jsxs(r.p,{children:[`Zonder `,_.jsx(r.code,{children:`appearance`}),` volgt het uiterlijk de tag. Elk niveau heeft zijn eigen grootte uit het thema.`]}),`
`,_.jsx(t,{of:f}),`
`,_.jsx(r.h3,{id:`uiterlijk-los-van-niveau`,children:`Uiterlijk los van niveau`}),`
`,_.jsxs(r.p,{children:[_.jsx(r.code,{children:`appearance`}),` verandert alleen hoe de kop eruitziet. Deze kop blijft een `,_.jsx(r.code,{children:`h2`}),` in de koppenstructuur, met het uiterlijk van niveau 4. Er is bewust geen input die de tag kiest: dat zou de structuur van de pagina verbergen.`]}),`
`,_.jsx(t,{of:g}),`
`,_.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,_.jsx(r.p,{children:`Een paginakop met een inleiding en een sectie. De afstand tussen de blokken komt van de stack, niet van de kop.`}),`
`,_.jsx(t,{of:d}),`
`,_.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,_.jsxs(r.ul,{children:[`
`,_.jsxs(r.li,{children:[`Het element is een native `,_.jsx(r.code,{children:`h1`}),` tot en met `,_.jsx(r.code,{children:`h6`}),`. De rol is heading en het niveau is de tag.`]}),`
`,_.jsxs(r.li,{children:[`Sla geen niveau over: na een `,_.jsx(r.code,{children:`h2`}),` komt een `,_.jsx(r.code,{children:`h3`}),`, geen `,_.jsx(r.code,{children:`h4`}),`. Eén `,_.jsx(r.code,{children:`h1`}),` per pagina.`]}),`
`,_.jsxs(r.li,{children:[_.jsx(r.code,{children:`appearance`}),` verandert de koppenstructuur niet. Een schermlezer leest het niveau van de tag.`]}),`
`,_.jsx(r.li,{children:`De kleur van de kop houdt contrast in licht en in donker.`}),`
`,_.jsxs(r.li,{children:[`De kop heeft geen eigen marge. De themawaarden voor `,_.jsx(r.code,{children:`margin-block-start`}),` en `,_.jsx(r.code,{children:`margin-block-end`}),` zijn nul en vervangen de marge van de browser. De afstand tussen blokken regelt de layout, bijvoorbeeld de stack.`]}),`
`]}),`
`,_.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,_.jsx(r.p,{children:`Een lange kop wikkelt over meer regels. Bij 320 px en bij 200% zoom loopt er niets over en komt er geen horizontale scrollbalk.`}),`
`,_.jsx(t,{of:m}),`
`,_.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,_.jsx(r.p,{children:`De kop gebruikt deze tokens. De lijst komt uit de CSS van de kop. Zet zo'n variabele op een ouder of op de kop om die eigenschap te wijzigen.`}),`
`,_.jsx(t,{of:p,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?_.jsx(t,{...e,children:_.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var _;function init_heading(){return(init_heading=e((()=>{_=o(),c(),r(),u()})))()}init_heading();export{MDXContent as default};