import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _}from"./steps.stories-CNnCyMB5.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(a,{of:f}),`
`,v.jsx(i,{}),`
`,v.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,v.jsx(r.p,{children:`Steps laat de stappen van een formulier of proces zien: welke klaar zijn, waar de bezoeker is en wat nog komt. Het toont alleen. De inhoud van een stap en de knoppen Vorige en Volgende zijn van de app.`}),`
`,v.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,v.jsx(r.pre,{children:v.jsx(r.code,{className:`language-ts`,children:`import { Steps, type AlefStep } from 'alef-ui/steps';
`})}),`
`,v.jsx(r.pre,{children:v.jsx(r.code,{className:`language-html`,children:`<alef-steps label="Voortgang" [steps]="steps" current="gegevens" completedLabel="Klaar" />
`})}),`
`,v.jsxs(r.p,{children:[`Een `,v.jsx(r.code,{children:`AlefStep`}),` is `,v.jsx(r.code,{children:`{ id, label, href?, completed? }`}),`. `,v.jsx(r.code,{children:`current`}),` is de `,v.jsx(r.code,{children:`id`}),` van de huidige stap. Zet "Stap 2 van 4" ook in de kop of in de titel van de pagina, zodat de bezoeker en een schermlezer na het wisselen weten waar ze zijn.`]}),`
`,v.jsxs(r.p,{children:[`Alleen een stap met `,v.jsx(r.code,{children:`href`}),` is een link. Bij een klik meldt `,v.jsx(r.code,{children:`stepSelect`}),` de stap en de klik. Met een router roept de app `,v.jsx(r.code,{children:`event.preventDefault()`}),` aan en navigeert ze zelf. Een klik met Ctrl, Cmd, Shift of Alt laat de browser met rust, en een klik op de huidige stap doet niets.`]}),`
`,v.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsx(r.li,{children:`Bij een formulier of proces van een paar stappen in een vaste volgorde, zoals een aangifte of een aanvraag.`}),`
`]}),`
`,v.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[`Voor de plaats van een pagina in de site: gebruik de `,v.jsx(r.a,{href:`?path=/docs/molecules-breadcrumb--docs`,children:`Breadcrumb`}),`.`]}),`
`,v.jsxs(r.li,{children:[`Voor onderdelen die de bezoeker in elke volgorde bekijkt: gebruik `,v.jsx(r.a,{href:`?path=/docs/molecules-tabs--docs`,children:`Tabs`}),`.`]}),`
`,v.jsxs(r.li,{children:[`Om te tonen hoe ver een taak van het systeem is: gebruik `,v.jsx(r.a,{href:`?path=/docs/atoms-progress--docs`,children:`Progress`}),`.`]}),`
`,v.jsx(r.li,{children:`Bij veel stappen: splits het proces of toon alleen "Stap 7 van 12".`}),`
`]}),`
`,v.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,v.jsx(t,{of:l}),`
`,v.jsx(n,{of:l}),`
`,v.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,v.jsx(r.h3,{id:`met-links`,children:`Met links`}),`
`,v.jsxs(r.p,{children:[`Met `,v.jsx(r.code,{children:`href`}),` op een stap is die stap een link en staat de lijst in een `,v.jsx(r.code,{children:`<nav>`}),`. Geef alleen een adres aan stappen waar de bezoeker heen mag.`]}),`
`,v.jsx(t,{of:g}),`
`,v.jsx(r.h3,{id:`lange-labels`,children:`Lange labels`}),`
`,v.jsx(t,{of:_}),`
`,v.jsx(r.h3,{id:`rechts-naar-links`,children:`Rechts naar links`}),`
`,v.jsx(t,{of:d}),`
`,v.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,v.jsx(r.p,{children:`Vorige en Volgende zijn gewone knoppen van de app. De kop noemt de stap.`}),`
`,v.jsx(t,{of:h}),`
`,v.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[`De stappen zijn een genummerde lijst. Met links staat die in een `,v.jsx(r.code,{children:`<nav>`}),` met de naam uit `,v.jsx(r.code,{children:`label`}),`; zonder links heeft de lijst zelf die naam.`]}),`
`,v.jsxs(r.li,{children:[`De huidige stap heeft `,v.jsx(r.code,{children:`aria-current="step"`}),`.`]}),`
`,v.jsxs(r.li,{children:[`Een klare stap heeft een vinkje en de tekst uit `,v.jsx(r.code,{children:`completedLabel`}),` voor een schermlezer.`]}),`
`,v.jsx(r.li,{children:`Het zichtbare nummer wordt niet voorgelezen: de lijst geeft de plaats al.`}),`
`,v.jsx(r.li,{children:`Niet alleen kleur: de huidige stap heeft een vet label en een gevuld nummer, een klare stap een vinkje, een link een streep.`}),`
`,v.jsx(r.li,{children:`Verschijnt na een stap nieuwe inhoud zonder dat de pagina laadt, dan verplaatst de app de focus, bijvoorbeeld naar de kop.`}),`
`]}),`
`,v.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,v.jsx(r.p,{children:`Vanaf 40rem staan de stappen naast elkaar, smaller onder elkaar. Het gaat om de breedte van de plek, niet van het venster. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,v.jsx(t,{of:p}),`
`,v.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,v.jsx(t,{of:m,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var v;function init_steps(){return(init_steps=e((()=>{v=o(),c(),r(),u()})))()}init_steps();export{MDXContent as default};