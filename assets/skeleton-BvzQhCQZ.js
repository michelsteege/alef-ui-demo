import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./skeleton.stories-Byq65Aw1.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return _.jsxs(_.Fragment,{children:[_.jsx(a,{of:u}),`
`,_.jsx(i,{}),`
`,_.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,_.jsx(r.p,{children:`Een skeleton is een rustig vlak op de plek van inhoud die nog laadt. Het laat zien wat er komt en houdt de ruimte vrij, zodat de pagina niet verspringt als de inhoud er is.`}),`
`,_.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,_.jsx(r.pre,{children:_.jsx(r.code,{className:`language-ts`,children:`import { Skeleton } from 'alef-ui/skeleton';
`})}),`
`,_.jsx(r.pre,{children:_.jsx(r.code,{className:`language-html`,children:`<div [attr.aria-busy]="loading">
  <p alef-paragraph>
    @if (loading) {
    <alef-skeleton lines="3" />
    } @else { Inkomstenbelasting 2025… }
  </p>
</div>
`})}),`
`,_.jsx(r.p,{children:`Zet het skeleton in het element dat straks de tekst krijgt, zoals een alinea. Een regel is dan even hoog als een regel tekst. Zet het niet als enige inhoud in een kop, een knop of een link: die blijven dan zonder naam. Is de titel al bekend, toon die dan meteen.`}),`
`,_.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,_.jsxs(r.ul,{children:[`
`,_.jsx(r.li,{children:`Als inhoud met een bekende vorm later komt, zoals een aanslag, een lijst berichten of een afbeelding.`}),`
`,_.jsx(r.li,{children:`Als het laden zo lang duurt dat de bezoeker het merkt.`}),`
`]}),`
`,_.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,_.jsxs(r.ul,{children:[`
`,_.jsx(r.li,{children:`Niet voor korte wachttijden. Een skeleton dat flitst, leidt af. Wacht liever even met tonen.`}),`
`,_.jsxs(r.li,{children:[`Is de vorm van de inhoud niet bekend, of wacht de bezoeker op een actie: gebruik de `,_.jsx(r.a,{href:`?path=/docs/atoms-loading-indicator--docs`,children:`Loading indicator`}),`.`]}),`
`,_.jsxs(r.li,{children:[`Is bekend hoe ver iets is: gebruik `,_.jsx(r.a,{href:`?path=/docs/atoms-progress--docs`,children:`Progress`}),`.`]}),`
`]}),`
`,_.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,_.jsx(t,{of:d}),`
`,_.jsx(n,{of:d}),`
`,_.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,_.jsx(r.h3,{id:`vormen`,children:`Vormen`}),`
`,_.jsxs(r.p,{children:[`Met `,_.jsx(r.code,{children:`shape`}),` kies je `,_.jsx(r.code,{children:`text`}),` (de standaard, met `,_.jsx(r.code,{children:`lines`}),` regels en een kortere laatste regel), `,_.jsx(r.code,{children:`block`}),` of `,_.jsx(r.code,{children:`circle`}),`. Een `,_.jsx(r.code,{children:`block`}),` vult de breedte. Met `,_.jsx(r.code,{children:`ratio`}),` volgt de hoogte de breedte, met dezelfde waarden als Image. Zonder `,_.jsx(r.code,{children:`ratio`}),` heeft het vlak een vaste hoogte.`]}),`
`,_.jsx(t,{of:m}),`
`,_.jsx(r.h3,{id:`wisselen-naar-inhoud`,children:`Wisselen naar inhoud`}),`
`,_.jsx(r.p,{children:`De app vervangt het skeleton door de inhoud. Staat het skeleton in het element van de tekst, dan verspringt er niets.`}),`
`,_.jsx(t,{of:l}),`
`,_.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,_.jsx(r.p,{children:`Een lijst die laadt, met een statusregel die dat zegt.`}),`
`,_.jsx(t,{of:f}),`
`,_.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,_.jsxs(r.ul,{children:[`
`,_.jsxs(r.li,{children:[`Het skeleton heeft altijd `,_.jsx(r.code,{children:`aria-hidden="true"`}),`: een schermlezer slaat het over.`]}),`
`,_.jsxs(r.li,{children:[`De app zet `,_.jsx(r.code,{children:`aria-busy="true"`}),` op het gebied dat laadt en haalt dat weg als de inhoud er is.`]}),`
`,_.jsxs(r.li,{children:[`De app meldt het laden met de Loading indicator of een `,_.jsx(r.code,{children:`role="status"`}),` dat al in de pagina staat. Zonder die melding merkt een schermlezergebruiker niets.`]}),`
`,_.jsx(r.li,{children:`Het vlak pulseert rustig. Wie om minder beweging vraagt, ziet een stil vlak.`}),`
`,_.jsx(r.li,{children:`In Windows Hoog contrast krijgt het vlak een rand.`}),`
`]}),`
`,_.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,_.jsx(r.p,{children:`Het skeleton volgt de breedte van zijn container. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,_.jsx(t,{of:g}),`
`,_.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,_.jsx(t,{of:p,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?_.jsx(t,{...e,children:_.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var _;function init_skeleton(){return(init_skeleton=e((()=>{_=o(),c(),r(),h()})))()}init_skeleton();export{MDXContent as default};