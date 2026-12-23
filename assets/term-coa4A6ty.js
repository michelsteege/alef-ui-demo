import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./term.stories-pwA1hUSQ.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(a,{of:v}),`
`,y.jsx(i,{}),`
`,y.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsx(r.p,{children:`Een term is een naam met een eigen betekenis, zoals een begrip uit een model of een woordenlijst. De kleur laat zien wat voor soort naam het is. De app bepaalt welke soorten er zijn en welke kleur erbij hoort.`}),`
`,y.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`import { Term, type AlefTermColor } from 'alef-ui/term';
`})}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<span alef-term kind="Persoon" color="1">lezer</span>
`})}),`
`,y.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`In teksten en tabellen met veel namen van verschillende soorten, waar de lezer het verschil snel moet zien.`}),`
`]}),`
`,y.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`Voor technische tekst, zoals een versie of een adres: gebruik `,y.jsx(r.a,{href:`?path=/docs/atoms-code--docs`,children:`Code`}),`.`]}),`
`,y.jsxs(r.li,{children:[`Voor de stand van iets, zoals goedgekeurd: gebruik `,y.jsx(r.a,{href:`?path=/docs/atoms-status-badge--docs`,children:`Status badge`}),`.`]}),`
`,y.jsxs(r.li,{children:[`Om een woord te laten opvallen: gebruik `,y.jsx(r.code,{children:`strong`}),`.`]}),`
`]}),`
`,y.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:l}),`
`,y.jsx(n,{of:l}),`
`,y.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(r.h3,{id:`kleuren`,children:`Kleuren`}),`
`,y.jsx(r.p,{children:`Er zijn zes kleuren. Ze zijn in licht en donker leesbaar en van elkaar te onderscheiden; meer kleuren lijken te veel op elkaar. Zijn er meer soorten, geef dan de belangrijkste een kleur en laat de rest neutraal. Geef een soort in de hele app dezelfde kleur. Kleur 6 is rood en kan op een fout lijken: gebruik hem als laatste.`}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(r.h3,{id:`met-soort`,children:`Met soort`}),`
`,y.jsxs(r.p,{children:[`Met `,y.jsx(r.code,{children:`showKind`}),` staat de soort achter de term. Gebruik dat voor een losse naam, zoals in een kop.`]}),`
`,y.jsx(t,{of:u}),`
`,y.jsx(r.h3,{id:`onbekende-soort`,children:`Onbekende soort`}),`
`,y.jsx(r.p,{children:`Weet u niet vooraf welke soorten er zijn? Houd dan in de app een lijst bij van soort en kleur. Een soort zonder kleur wordt neutraal en toont altijd zijn naam. Zo werkt een nieuwe soort meteen, en geeft een kleur nooit een verkeerde betekenis.`}),`
`,y.jsx(t,{of:g}),`
`,y.jsx(r.h3,{id:`als-link`,children:`Als link`}),`
`,y.jsx(r.p,{children:`Zet de term in een Link. Die regelt de onderstreping en de focus.`}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsxs(r.p,{children:[`Een label bij elk woord maakt een tekst onrustig. Geef de lezer daarom een schakelaar die `,y.jsx(r.code,{children:`showKind`}),` op alle termen aanzet, en zet er een `,y.jsx(r.a,{href:`?path=/docs/molecules-term-legend--docs`,children:`Term legend`}),` bij.`]}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`Kleur is nooit de enige aanwijzing (WCAG 1.4.1). Zorg dat de soort ook in tekst te vinden is: met `,y.jsx(r.code,{children:`showKind`}),`, met een schakelaar die dat aanzet, of met een kolom of groepskop in een tabel. Een legenda alleen is niet genoeg voor wie de kleuren niet onderscheidt.`]}),`
`,y.jsx(r.li,{children:`Staat de soort er niet bij, dan hoort een schermlezer hem ook niet.`}),`
`,y.jsx(r.li,{children:`Een term is gewone tekst en geen tabstop.`}),`
`,y.jsx(r.li,{children:`De kleuren hebben genoeg contrast op de achtergrond van de pagina. Zet een term niet op een gekleurd vlak.`}),`
`]}),`
`,y.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(r.p,{children:`Een lange naam en een lange soort breken af binnen hun plek, ook bij 320 px en bij 200% zoom.`}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsxs(r.p,{children:[`De kleuren zijn `,y.jsx(r.code,{children:`--alef-term-color-1`}),` tot en met `,y.jsx(r.code,{children:`--alef-term-color-6`}),`. Zet ze op een ouder om ze te wijzigen, en controleer dan zelf het contrast in licht en donker.`]}),`
`,y.jsx(t,{of:m,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_term(){return(init_term=e((()=>{y=o(),c(),r(),f()})))()}init_term();export{MDXContent as default};