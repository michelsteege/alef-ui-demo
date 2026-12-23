import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./textbox.stories-HRG0XLi0.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(a,{of:_}),`
`,S.jsx(i,{}),`
`,S.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,S.jsxs(r.p,{children:[`Een tekstveld laat de bezoeker één regel tekst invullen, zoals een naam, een e-mailadres of een postcode. Het component versterkt het native `,S.jsx(r.code,{children:`input`}),`-element met de rand, de ruimte en de kleuren uit het thema, ook voor alleen-lezen, uitgeschakeld en ongeldig.`]}),`
`,S.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-ts`,children:`import { Textbox } from 'alef-ui/textbox';
import { FormLabel } from 'alef-ui/form-label';
`})}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-html`,children:`<label alef-form-label for="naam">Naam</label>
<input alef-textbox id="naam" name="naam" autocomplete="name" />
`})}),`
`,S.jsxs(r.p,{children:[`Het veld heeft geen eigen label. Koppel altijd een `,S.jsx(r.code,{children:`<label alef-form-label for="...">`}),` met hetzelfde `,S.jsx(r.code,{children:`id`}),` als het veld.`]}),`
`,S.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor een korte invoer van één regel: een naam, een e-mailadres, een telefoonnummer, een postcode.`}),`
`,S.jsxs(r.li,{children:[`Met een breedte in tekens (`,S.jsx(r.code,{children:`chars`}),`) als de lengte van de invoer bekend is, zoals bij een huisnummer.`]}),`
`]}),`
`,S.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor een langere tekst met meerdere regels: gebruik een tekstvlak (Textarea).`}),`
`,S.jsx(r.li,{children:`Voor een keuze uit een vaste lijst: gebruik Select, Checkbox of Radio button.`}),`
`,S.jsxs(r.li,{children:[`Voor een wachtwoord of bestand: dat is een ander soort invoer. Gebruik daar het veld met zijn eigen `,S.jsx(r.code,{children:`type`}),`, en houd je aan de eisen voor wachtwoorden.`]}),`
`]}),`
`,S.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,S.jsx(t,{of:m}),`
`,S.jsx(n,{of:m}),`
`,S.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,S.jsx(r.h3,{id:`soort-invoer`,children:`Soort invoer`}),`
`,S.jsxs(r.p,{children:[`Kies het soort invoer met het native `,S.jsx(r.code,{children:`type`}),`: `,S.jsx(r.code,{children:`text`}),` (standaard), `,S.jsx(r.code,{children:`email`}),`, `,S.jsx(r.code,{children:`tel`}),`, `,S.jsx(r.code,{children:`url`}),` of `,S.jsx(r.code,{children:`search`}),`. De browser kiest daarbij het juiste toetsenbord. Voor cijfers die geen getal zijn, zoals een postcode, een BSN of een IBAN, gebruik je geen `,S.jsx(r.code,{children:`type="number"`}),`. Dat veld heeft pijltjes, verandert de waarde met het scrollwiel en haalt voorloopnullen weg. Gebruik `,S.jsx(r.code,{children:`type="text"`}),` met `,S.jsx(r.code,{children:`inputmode="numeric"`}),`: dat geeft het cijfertoetsenbord zonder die nadelen.`]}),`
`,S.jsx(r.h3,{id:`autocomplete`,children:`Autocomplete`}),`
`,S.jsxs(r.p,{children:[`Zet `,S.jsx(r.code,{children:`autocomplete`}),` op velden met gegevens van de bezoeker zelf, zoals `,S.jsx(r.code,{children:`name`}),`, `,S.jsx(r.code,{children:`email`}),`, `,S.jsx(r.code,{children:`tel`}),`, `,S.jsx(r.code,{children:`postal-code`}),` en `,S.jsx(r.code,{children:`bday`}),`. Zo kan de browser het veld invullen (WCAG 1.3.5, Het doel van invoer bepalen). Voor een veld dat niet over de bezoeker gaat, zet je `,S.jsx(r.code,{children:`autocomplete="off"`}),`.`]}),`
`,S.jsx(r.h3,{id:`breedte-in-tekens`,children:`Breedte in tekens`}),`
`,S.jsxs(r.p,{children:[`Met `,S.jsx(r.code,{children:`chars`}),` (2, 3, 4, 5, 10 of 20) is het veld zo breed als de verwachte invoer. Een kort veld voor een huisnummer vertelt de bezoeker dat er een kort antwoord past. De breedte is de tekens plus de ruimte en de rand, en het veld wordt nooit breder dan zijn container.`]}),`
`,S.jsx(t,{of:b}),`
`,S.jsx(r.h3,{id:`placeholder`,children:`Placeholder`}),`
`,S.jsx(r.p,{children:`Een placeholder is een voorbeeld, geen label. Hij verdwijnt zodra de bezoeker typt, en het contrast is vaak laag. Gebruik altijd een zichtbaar label en zet de placeholder alleen als aanvulling, bijvoorbeeld een voorbeeld van de vorm.`}),`
`,S.jsx(t,{of:g}),`
`,S.jsx(r.h3,{id:`alleen-lezen`,children:`Alleen-lezen`}),`
`,S.jsxs(r.p,{children:[`Met het native `,S.jsx(r.code,{children:`readonly`}),` staat de waarde vast. Het veld is nog wel met Tab te bereiken en de waarde is te kopiëren. Het wordt ook meegestuurd met het formulier.`]}),`
`,S.jsx(t,{of:u}),`
`,S.jsx(r.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,S.jsxs(r.p,{children:[`Met het native `,S.jsx(r.code,{children:`disabled`}),` is het veld niet te bereiken en wordt het niet meegestuurd. Een uitgeschakeld veld hoeft niet aan het contrast te voldoen. Leg daarom in de tekst uit waarom het veld niet te gebruiken is, als dat niet vanzelf duidelijk is.`]}),`
`,S.jsx(t,{of:h}),`
`,S.jsx(r.h3,{id:`ongeldig`,children:`Ongeldig`}),`
`,S.jsxs(r.p,{children:[`Zet `,S.jsx(r.code,{children:`aria-invalid="true"`}),` op het veld als de invoer niet klopt. De rand en de achtergrond veranderen, en een schermlezer meldt dat de invoer ongeldig is. De rand is niet het enige teken: zet een foutmelding bij het veld en koppel die met `,S.jsx(r.code,{children:`aria-describedby`}),`. Het formulierveld (molecule) doet dat later in één keer.`]}),`
`,S.jsx(t,{of:p}),`
`,S.jsx(r.h3,{id:`focus`,children:`Focus`}),`
`,S.jsx(r.p,{children:`Bij focus met het toetsenbord krijgt het veld de focusring uit de basis-tokens, dezelfde als de knop, en de rand krijgt de kleur van het focus-token van het veld.`}),`
`,S.jsx(t,{of:v}),`
`,S.jsx(r.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,S.jsxs(r.p,{children:[`Het veld werkt met `,S.jsx(r.code,{children:`[formControl]`}),` en `,S.jsx(r.code,{children:`ngModel`}),` zonder extra code, omdat het een gewoon `,S.jsx(r.code,{children:`input`}),` is. Het component zet de toestanden niet zelf: Angular zet `,S.jsx(r.code,{children:`disabled`}),` en de app of het formulierveld zet `,S.jsx(r.code,{children:`aria-invalid`}),`. `,S.jsx(r.code,{children:`@angular/forms`}),` is geen afhankelijkheid van de bibliotheek.`]}),`
`,S.jsx(t,{of:d}),`
`,S.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,S.jsxs(r.p,{children:[`Een formulier met een naam, een e-mailadres, een postcode en een BSN. Elk veld heeft een label, `,S.jsx(r.code,{children:`autocomplete`}),` waar het over de bezoeker gaat, en `,S.jsx(r.code,{children:`inputmode`}),` voor cijfers.`]}),`
`,S.jsx(t,{of:y}),`
`,S.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[`Het element is een native `,S.jsx(r.code,{children:`input`}),`. De rol is tekstvak en de toegankelijke naam komt van het label. Zonder gekoppeld label heeft het veld geen naam.`]}),`
`,S.jsx(r.li,{children:`Geef elk veld een zichtbaar label. Een placeholder is geen label.`}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`autocomplete`}),` laat de browser persoonsgegevens invullen (WCAG 1.3.5).`]}),`
`,S.jsx(r.li,{children:`De rand van het veld heeft in licht en in donker minstens 3:1 contrast tegen de achtergrond (WCAG 1.4.11). Dat meet een test in Storybook.`}),`
`,S.jsx(r.li,{children:`Het veld is minstens zo hoog als het basis-token voor een aanwijsdoel, en haalt daarmee het doel van 24 bij 24 px (WCAG 2.5.8).`}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`aria-invalid`}),` hoort bij een foutmelding in tekst, gekoppeld met `,S.jsx(r.code,{children:`aria-describedby`}),`.`]}),`
`,S.jsx(r.li,{children:`De focus is zichtbaar. De ring komt van de basis-tokens voor focus.`}),`
`]}),`
`,S.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,S.jsxs(r.p,{children:[`Een veld wordt nooit breder dan zijn container, ook niet met `,S.jsx(r.code,{children:`chars="20"`}),`. Bij 320 px en bij 200% zoom loopt er niets over en komt er geen horizontale scrollbalk.`]}),`
`,S.jsx(t,{of:l}),`
`,S.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,S.jsx(r.p,{children:`Het tekstveld gebruikt deze tokens. De lijst komt uit de CSS van het component. Zet zo'n variabele op een ouder of op het veld om die eigenschap te wijzigen.`}),`
`,S.jsx(t,{of:x,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var S;function init_textbox(){return(init_textbox=e((()=>{S=o(),c(),r(),f()})))()}init_textbox();export{MDXContent as default};