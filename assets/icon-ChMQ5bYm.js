import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,r as _,s as v,t as y,u as b}from"./icon.stories-fxFEWOBh.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return x.jsxs(x.Fragment,{children:[x.jsx(a,{of:d}),`
`,x.jsx(i,{}),`
`,x.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,x.jsx(r.p,{children:`Icon is een vierkant vak voor één icoon. Het vak regelt de maat en zegt tegen een schermlezer of het icoon versiering is of betekenis heeft. De kleur is die van de tekst eromheen.`}),`
`,x.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,x.jsx(r.pre,{children:x.jsx(r.code,{className:`language-ts`,children:`import { Icon } from 'alef-ui/icon';
`})}),`
`,x.jsx(r.pre,{children:x.jsx(r.code,{className:`language-html`,children:`<alef-icon name="close" />

<alef-icon size="lg" label="Ontbreekt">
  <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
    <path d="M12 3l9 8h-3v10H6V11H3z" />
  </svg>
</alef-icon>
`})}),`
`,x.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsx(r.li,{children:`Voor een icoon bij een tekst of in een knop, zodat het overal dezelfde maat heeft.`}),`
`,x.jsx(r.li,{children:`Voor een eigen icoon van de app: svg, img of een element van een icon font.`}),`
`]}),`
`,x.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsx(r.li,{children:`Voor de status van iets in een tabel of lijst: gebruik de Status badge, met tekst.`}),`
`,x.jsx(r.li,{children:`Voor een melding met een icoon: gebruik Alert, die heeft zijn eigen iconen.`}),`
`,x.jsx(r.li,{children:`Voor een grote illustratie of een logo: zet de afbeelding zelf in de pagina.`}),`
`]}),`
`,x.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,x.jsx(t,{of:v}),`
`,x.jsx(n,{of:v}),`
`,x.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,x.jsx(r.h3,{id:`ingebouwde-iconen`,children:`Ingebouwde iconen`}),`
`,x.jsxs(r.p,{children:[`De bibliotheek levert zes iconen, omdat haar eigen onderdelen die nodig hebben: `,x.jsx(r.code,{children:`close`}),`, `,x.jsx(r.code,{children:`menu`}),`, `,x.jsx(r.code,{children:`chevron-down`}),`, `,x.jsx(r.code,{children:`chevron-up`}),`, `,x.jsx(r.code,{children:`copy`}),` en `,x.jsx(r.code,{children:`check`}),`. Het is geen iconenset. Andere iconen brengt de app zelf mee, en de app let op de licentie van die iconen.`]}),`
`,x.jsx(t,{of:y}),`
`,x.jsx(r.h3,{id:`maten`,children:`Maten`}),`
`,x.jsxs(r.p,{children:[x.jsx(r.code,{children:`size`}),` is `,x.jsx(r.code,{children:`sm`}),`, `,x.jsx(r.code,{children:`md`}),` (de standaard), `,x.jsx(r.code,{children:`lg`}),` of `,x.jsx(r.code,{children:`xl`}),`. De maten komen uit het thema: `,x.jsx(r.code,{children:`--basis-size-icon-sm`}),` tot en met `,x.jsx(r.code,{children:`xl`}),`. In het huidige thema zijn `,x.jsx(r.code,{children:`sm`}),` en `,x.jsx(r.code,{children:`md`}),` allebei 1,25 rem, dus die zien er hetzelfde uit.`]}),`
`,x.jsx(t,{of:g}),`
`,x.jsx(r.h3,{id:`eigen-svg`,children:`Eigen svg`}),`
`,x.jsxs(r.p,{children:[`Laat `,x.jsx(r.code,{children:`name`}),` weg en geef de svg als inhoud. De svg vult het vak. Gebruik `,x.jsx(r.code,{children:`currentColor`}),` in de svg, dan volgt het icoon de tekstkleur. Zet `,x.jsx(r.code,{children:`focusable="false"`}),` op de svg.`]}),`
`,x.jsx(r.p,{children:`Gebruik bij voorkeur svg. Een icon font kan wegvallen als het niet laadt, of als iemand een eigen lettertype instelt, bijvoorbeeld bij dyslexie. Dan staat er een leeg blokje of een woord. Een svg staat in de pagina en blijft.`}),`
`,x.jsxs(r.p,{children:[`Zet een svg uit een onbetrouwbare bron nooit met `,x.jsx(r.code,{children:`innerHTML`}),` in de pagina: in een svg kan script zitten. Toon zo'n bestand met `,x.jsx(r.code,{children:`<img>`}),` in het vak. De kleur van de tekst volgt het dan niet.`]}),`
`,x.jsx(t,{of:p}),`
`,x.jsx(r.h3,{id:`icon-font`,children:`Icon font`}),`
`,x.jsx(r.p,{children:`Een element van een icon font kan ook als inhoud. De app laadt het font en de stylesheet zelf. Het teken krijgt de maat van het vak.`}),`
`,x.jsx(r.p,{children:`De demo gebruikt een eigen lettertype van één teken, geen Font Awesome of Material Symbols. De derde variant laat zien wat er gebeurt als een ligatuurfont niet laadt: de naam blijft in het vak en wordt afgeknipt.`}),`
`,x.jsxs(r.p,{children:[`Er is een grens. Het vak wint van een font dat met `,x.jsx(r.strong,{children:`één class`}),` een maat zet, zoals `,x.jsx(r.code,{children:`.material-symbols-outlined`}),`. Een selector die zwaarder is, zoals `,x.jsx(r.code,{children:`.fa-solid.fa-2x`}),` of een maatclass met `,x.jsx(r.code,{children:`!important`}),` (`,x.jsx(r.code,{children:`.fa-2x`}),` in Font Awesome kan dat zijn), wint van het vak. Gebruik geen maatclasses van het font, maar `,x.jsx(r.code,{children:`size`}),`. Een font zonder vierkante tekens kan aan de zijkanten worden afgeknipt.`]}),`
`,x.jsx(t,{of:h}),`
`,x.jsx(r.h3,{id:`met-label`,children:`Met label`}),`
`,x.jsxs(r.p,{children:[`Zonder `,x.jsx(r.code,{children:`label`}),` is het icoon versiering en krijgt het `,x.jsx(r.code,{children:`aria-hidden="true"`}),`. Met `,x.jsx(r.code,{children:`label`}),` krijgt het `,x.jsx(r.code,{children:`role="img"`}),` en die naam.`]}),`
`,x.jsx(t,{of:m}),`
`,x.jsx(r.h3,{id:`bij-tekst-en-in-een-knop`,children:`Bij tekst en in een knop`}),`
`,x.jsx(t,{of:b}),`
`,x.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,x.jsx(r.p,{children:`Een lijst met wat ontbreekt. Het icoon zegt iets wat niet in de tekst staat en heeft daarom een label. De sluitknop heeft de naam op de knop.`}),`
`,x.jsx(t,{of:l}),`
`,x.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsxs(r.li,{children:[`Staat de betekenis al in de tekst ernaast, geef dan `,x.jsx(r.strong,{children:`geen`}),` label. Anders hoort een schermlezergebruiker alles twee keer.`]}),`
`,x.jsx(r.li,{children:`Zegt alleen het icoon iets, geef dan een label dat de betekenis noemt ("Ontbreekt"), niet de vorm ("kruis").`}),`
`,x.jsxs(r.li,{children:[`In een knop met alleen een icoon hoort de naam op de knop (`,x.jsx(r.code,{children:`aria-label`}),`), niet op het icoon.`]}),`
`,x.jsx(r.li,{children:`Een icoon met betekenis haalt 3:1 tegen de achtergrond (WCAG 1.4.11). Met de tekstkleur van het thema is dat zo.`}),`
`,x.jsx(r.li,{children:`Het icoon is geen klikdoel. Zet het in een knop of link.`}),`
`]}),`
`,x.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,x.jsxs(r.p,{children:[`Het vak heeft een vaste maat in `,x.jsx(r.code,{children:`rem`}),`, krimpt niet en groeit mee met de tekstgrootte van de browser. Tekst ernaast loopt door op de volgende regel.`]}),`
`,x.jsx(t,{of:_}),`
`,x.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,x.jsx(t,{of:u,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?x.jsx(t,{...e,children:x.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var x;function init_icon(){return(init_icon=e((()=>{x=o(),c(),r(),f()})))()}init_icon();export{MDXContent as default};