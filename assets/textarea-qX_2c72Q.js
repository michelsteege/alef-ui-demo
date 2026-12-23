import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./textarea.stories-CKqcSp9D.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(a,{of:_}),`
`,S.jsx(i,{}),`
`,S.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,S.jsxs(r.p,{children:[`Een tekstvlak laat de bezoeker een langere tekst invullen, over meerdere regels, zoals een toelichting of een bericht. Het component versterkt het native `,S.jsx(r.code,{children:`textarea`}),`-element met de rand, de ruimte en de kleuren uit het thema, ook voor alleen-lezen, uitgeschakeld en ongeldig.`]}),`
`,S.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-ts`,children:`import { Textarea } from 'alef-ui/textarea';
import { FormLabel } from 'alef-ui/form-label';
`})}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-html`,children:`<label alef-form-label for="toelichting">Toelichting</label>
<textarea alef-textarea id="toelichting" name="toelichting" rows="5"></textarea>
`})}),`
`,S.jsxs(r.p,{children:[`Het veld heeft geen eigen label. Koppel altijd een `,S.jsx(r.code,{children:`<label alef-form-label for="...">`}),` met hetzelfde `,S.jsx(r.code,{children:`id`}),` als het veld.`]}),`
`,S.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor een tekst van meer dan een regel: een toelichting, een vraag, een bericht.`}),`
`,S.jsx(r.li,{children:`Als je niet kunt voorspellen hoe lang het antwoord wordt.`}),`
`]}),`
`,S.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor een korte invoer van één regel, zoals een naam of een postcode: gebruik Textbox.`}),`
`,S.jsx(r.li,{children:`Voor een keuze uit een vaste lijst: gebruik Select, Checkbox of Radio button.`}),`
`]}),`
`,S.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,S.jsx(t,{of:m}),`
`,S.jsx(n,{of:m}),`
`,S.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,S.jsx(r.h3,{id:`aantal-regels`,children:`Aantal regels`}),`
`,S.jsxs(r.p,{children:[`Het aantal zichtbare regels stel je in met het native `,S.jsx(r.code,{children:`rows`}),`. Kies het aantal naar de lengte die je verwacht: een paar regels voor een korte toelichting, meer voor een bericht. De bezoeker kan het veld in de hoogte vergroten, maar niet in de breedte. Een veld dat breder kan worden dan zijn vlak, loopt de pagina uit.`]}),`
`,S.jsx(t,{of:u}),`
`,S.jsx(r.h3,{id:`placeholder`,children:`Placeholder`}),`
`,S.jsx(r.p,{children:`Een placeholder is een voorbeeld, geen label. Hij verdwijnt zodra de bezoeker typt, en het contrast is vaak laag. Gebruik altijd een zichtbaar label en zet de placeholder alleen als aanvulling.`}),`
`,S.jsx(t,{of:l}),`
`,S.jsx(r.h3,{id:`alleen-lezen`,children:`Alleen-lezen`}),`
`,S.jsxs(r.p,{children:[`Met het native `,S.jsx(r.code,{children:`readonly`}),` staat de waarde vast. Het veld is nog wel met Tab te bereiken en de waarde is te kopiëren. Het wordt ook meegestuurd met het formulier.`]}),`
`,S.jsx(t,{of:y}),`
`,S.jsx(r.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,S.jsxs(r.p,{children:[`Met het native `,S.jsx(r.code,{children:`disabled`}),` is het veld niet te bereiken en wordt het niet meegestuurd. Een uitgeschakeld veld hoeft niet aan het contrast te voldoen. Leg daarom in de tekst uit waarom het veld niet te gebruiken is, als dat niet vanzelf duidelijk is.`]}),`
`,S.jsx(t,{of:b}),`
`,S.jsx(r.h3,{id:`ongeldig`,children:`Ongeldig`}),`
`,S.jsxs(r.p,{children:[`Zet `,S.jsx(r.code,{children:`aria-invalid="true"`}),` op het veld als de invoer niet klopt. De rand en de achtergrond veranderen, en een schermlezer meldt dat de invoer ongeldig is. De rand is niet het enige teken: zet een foutmelding bij het veld en koppel die met `,S.jsx(r.code,{children:`aria-describedby`}),`. Het formulierveld (molecule) doet dat later in één keer.`]}),`
`,S.jsx(t,{of:v}),`
`,S.jsx(r.h3,{id:`focus`,children:`Focus`}),`
`,S.jsx(r.p,{children:`Bij focus met het toetsenbord krijgt het veld de focusring uit de basis-tokens, dezelfde als de knop, en de rand krijgt de kleur van het focus-token van het veld. Het thema heeft voor een tekstvlak geen hover-tokens, dus de aanwijzer verandert niets aan het veld.`}),`
`,S.jsx(t,{of:h}),`
`,S.jsx(r.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,S.jsxs(r.p,{children:[`Het veld werkt met `,S.jsx(r.code,{children:`[formControl]`}),` en `,S.jsx(r.code,{children:`ngModel`}),` zonder extra code, omdat het een gewoon `,S.jsx(r.code,{children:`textarea`}),` is. Het component zet de toestanden niet zelf: Angular zet `,S.jsx(r.code,{children:`disabled`}),` en de app of het formulierveld zet `,S.jsx(r.code,{children:`aria-invalid`}),`. `,S.jsx(r.code,{children:`@angular/forms`}),` is geen afhankelijkheid van de bibliotheek.`]}),`
`,S.jsx(t,{of:d}),`
`,S.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,S.jsx(r.p,{children:`Een onderwerp als tekstveld en een bericht als tekstvlak.`}),`
`,S.jsx(t,{of:g}),`
`,S.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[`Het element is een native `,S.jsx(r.code,{children:`textarea`}),`. De rol is tekstvak en de toegankelijke naam komt van het label. Zonder gekoppeld label heeft het veld geen naam.`]}),`
`,S.jsx(r.li,{children:`Geef elk veld een zichtbaar label. Een placeholder is geen label.`}),`
`,S.jsx(r.li,{children:`De rand van het veld heeft in licht en in donker minstens 3:1 contrast tegen de achtergrond (WCAG 1.4.11). Dat meet een test in Storybook.`}),`
`,S.jsx(r.li,{children:`Het veld is minstens zo hoog als het basis-token voor een aanwijsdoel, en haalt daarmee het doel van 24 bij 24 px (WCAG 2.5.8).`}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`aria-invalid`}),` hoort bij een foutmelding in tekst, gekoppeld met `,S.jsx(r.code,{children:`aria-describedby`}),`.`]}),`
`,S.jsx(r.li,{children:`De focus is zichtbaar. De ring komt van de basis-tokens voor focus.`}),`
`]}),`
`,S.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,S.jsx(r.p,{children:`Een veld wordt nooit breder dan zijn container, en kan alleen in de hoogte worden vergroot. Bij 320 px en bij 200% zoom loopt er niets over en komt er geen horizontale scrollbalk.`}),`
`,S.jsx(t,{of:p}),`
`,S.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,S.jsx(r.p,{children:`Het tekstvlak gebruikt deze tokens. De lijst komt uit de CSS van het component. Zet zo'n variabele op een ouder of op het veld om die eigenschap te wijzigen.`}),`
`,S.jsx(t,{of:x,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var S;function init_textarea(){return(init_textarea=e((()=>{S=o(),c(),r(),f()})))()}init_textarea();export{MDXContent as default};