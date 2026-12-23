import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,d as u,f as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./checkbox.stories-CK1Wdw0C.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(i,{of:u}),`
`,b.jsx(r,{}),`
`,b.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,b.jsxs(n.p,{children:[`Een checkbox laat de bezoeker een keuze aan- of uitzetten, zoals "Ik wil de nieuwsbrief ontvangen". Het component versterkt het native `,b.jsx(n.code,{children:`input type="checkbox"`}),` met de rand, de kleuren en het vinkje uit het thema, ook voor gedeeltelijk, uitgeschakeld en ongeldig. Het vakje is getekend met de tokens, en niet door de browser.`]}),`
`,b.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,b.jsx(n.pre,{children:b.jsx(n.code,{className:`language-ts`,children:`import { Checkbox } from 'alef-ui/checkbox';
import { FormLabel } from 'alef-ui/form-label';
`})}),`
`,b.jsx(n.pre,{children:b.jsx(n.code,{className:`language-html`,children:`<input type="checkbox" alef-checkbox id="nieuwsbrief" name="nieuwsbrief" />
<label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
`})}),`
`,b.jsxs(n.p,{children:[`Het vakje heeft geen eigen label. Koppel altijd een `,b.jsx(n.code,{children:`<label alef-form-label type="checkbox" for="...">`}),` met hetzelfde `,b.jsx(n.code,{children:`id`}),` als het vakje. Zet het label naast het vakje, bijvoorbeeld in een flex-rij met `,b.jsx(n.code,{children:`align-items: center`}),`. De ruimte tussen het vakje en het label zit al op het vakje zelf (het token voor `,b.jsx(n.code,{children:`margin-inline-end`}),`).`]}),`
`,b.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsx(n.li,{children:`Voor één ja/nee-keuze die de bezoeker zelf aan- of uitzet, zoals het akkoord met de voorwaarden.`}),`
`,b.jsx(n.li,{children:`Voor meerdere keuzes tegelijk, als de bezoeker er geen, één of meer mag kiezen.`}),`
`]}),`
`,b.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsx(n.li,{children:`Voor precies één keuze uit meerdere opties: gebruik Radio button.`}),`
`,b.jsx(n.li,{children:`Voor een lange lijst met opties: gebruik Select.`}),`
`,b.jsx(n.li,{children:`Voor een actie die iets meteen doet: gebruik een knop.`}),`
`]}),`
`,b.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,b.jsx(t,{of:l}),`
`,b.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,b.jsx(n.h3,{id:`aangevinkt`,children:`Aangevinkt`}),`
`,b.jsxs(n.p,{children:[`Met het native `,b.jsx(n.code,{children:`checked`}),` is het vakje aangevinkt. Het vinkje heeft de kleur van het token voor aangevinkt.`]}),`
`,b.jsx(t,{of:v}),`
`,b.jsx(n.h3,{id:`gedeeltelijk`,children:`Gedeeltelijk`}),`
`,b.jsxs(n.p,{children:[`Een gedeeltelijk vakje toont een streepje. Het is bedoeld voor een vakje dat een groep vakjes samenvat, waarvan een deel is aangevinkt. De app zet de toestand met de property `,b.jsx(n.code,{children:`indeterminate`}),`, het is geen HTML-attribuut:`]}),`
`,b.jsx(n.pre,{children:b.jsx(n.code,{className:`language-ts`,children:`checkbox.indeterminate = true;
`})}),`
`,b.jsx(n.p,{children:`Een klik zet de toestand weer uit. De app bepaalt zelf wat het vakje daarna wordt.`}),`
`,b.jsx(t,{of:f}),`
`,b.jsx(n.h3,{id:`alles-kiezen`,children:`Alles kiezen`}),`
`,b.jsxs(n.p,{children:[`Met `,b.jsx(n.code,{children:`alef-check-all`}),` vat een vakje een groep samen. Geef de waarden van de groep en de gekozen waarden, met `,b.jsx(n.code,{children:`CheckAll`}),` uit `,b.jsx(n.code,{children:`alef-ui/checkbox`}),`:`]}),`
`,b.jsx(n.pre,{children:b.jsx(n.code,{className:`language-html`,children:`<input type="checkbox" alef-checkbox id="alle" [alef-check-all]="soorten" [(chosen)]="gekozen" />
<label alef-form-label type="checkbox" for="alle">Alle soorten</label>
`})}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsx(n.li,{children:`Het vakje is aangevinkt als alles gekozen is, en gedeeltelijk bij een deel. Een klik kiest alles, of maakt alles leeg als alles al gekozen was.`}),`
`,b.jsxs(n.li,{children:[`De app tekent de losse vakjes en houdt `,b.jsx(n.code,{children:`gekozen`}),` bij, een lijst met waarden.`]}),`
`,b.jsx(n.li,{children:`Kan de bezoeker in de lijst zoeken, geef dan alleen de zichtbare waarden. Keuzes die niet in beeld zijn, blijven staan. Pas het label daarop aan.`}),`
`,b.jsx(n.li,{children:`Laat waarden die niet te kiezen zijn weg, dan slaat het vakje ze over.`}),`
`,b.jsx(n.li,{children:`Bij een paar opties voegt het weinig toe: laat het dan weg.`}),`
`]}),`
`,b.jsxs(n.p,{children:[`Een filterlijst staat bij `,b.jsx(n.a,{href:`?path=/docs/molecules-fieldset--docs`,children:`Fieldset`}),`, en rijen kiezen bij `,b.jsx(n.a,{href:`?path=/docs/molecules-table--docs`,children:`Table`}),`.`]}),`
`,b.jsx(n.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,b.jsxs(n.p,{children:[`Met het native `,b.jsx(n.code,{children:`disabled`}),` is het vakje niet te bereiken en wordt het niet meegestuurd. Een uitgeschakeld vakje, ook aangevinkt, hoeft niet aan het contrast te voldoen. Leg daarom in de tekst uit waarom het niet te gebruiken is, als dat niet vanzelf duidelijk is.`]}),`
`,b.jsx(t,{of:m}),`
`,b.jsx(n.h3,{id:`ongeldig`,children:`Ongeldig`}),`
`,b.jsxs(n.p,{children:[`Zet `,b.jsx(n.code,{children:`aria-invalid="true"`}),` op het vakje als de keuze niet klopt, bijvoorbeeld een voorwaarde waarmee de bezoeker akkoord moet gaan. De rand en de achtergrond veranderen, en een schermlezer meldt dat de keuze ongeldig is. De rand is niet het enige teken: zet een foutmelding bij het vakje en koppel die met `,b.jsx(n.code,{children:`aria-describedby`}),`. Het formulierveld (molecule) doet dat later in één keer.`]}),`
`,b.jsx(t,{of:c}),`
`,b.jsx(n.h3,{id:`focus`,children:`Focus`}),`
`,b.jsx(n.p,{children:`Bij focus met het toetsenbord krijgt het vakje de focusring uit de basis-tokens, dezelfde als de knop. Spatie wisselt het vakje.`}),`
`,b.jsx(t,{of:g}),`
`,b.jsx(n.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,b.jsxs(n.p,{children:[`Het vakje werkt met `,b.jsx(n.code,{children:`[formControl]`}),` en `,b.jsx(n.code,{children:`ngModel`}),` zonder extra code, omdat het een gewoon `,b.jsx(n.code,{children:`input`}),` is. Het component zet de toestanden niet zelf: Angular zet `,b.jsx(n.code,{children:`checked`}),` en `,b.jsx(n.code,{children:`disabled`}),`, en de app of het formulierveld zet `,b.jsx(n.code,{children:`aria-invalid`}),`. `,b.jsx(n.code,{children:`@angular/forms`}),` is geen afhankelijkheid van de bibliotheek.`]}),`
`,b.jsx(t,{of:y}),`
`,b.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,b.jsxs(n.p,{children:[`Een groep checkboxes in een `,b.jsx(n.code,{children:`fieldset`}),` met een `,b.jsx(n.code,{children:`legend`}),`. Het fieldset en de legend geven de groep een naam: een schermlezer leest de legend voor bij elk vakje in de groep. Zonder die naam weet de bezoeker niet waar de keuzes over gaan. De molecule voor een groep velden komt later, en doet dit in één keer.`]}),`
`,b.jsx(t,{of:_}),`
`,b.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsxs(n.li,{children:[`Het element is een native `,b.jsx(n.code,{children:`input type="checkbox"`}),`. De rol is checkbox en de toegankelijke naam komt van het label. Zonder gekoppeld label heeft het vakje geen naam.`]}),`
`,b.jsxs(n.li,{children:[`Het vakje is 24 bij 24 px. Daarmee haalt het doel de eis van WCAG 2.5.8. Het label telt mee als je het koppelt met `,b.jsx(n.code,{children:`for`}),` en `,b.jsx(n.code,{children:`id`}),`: een klik op het label wisselt het vakje, zodat het klikgebied groter is dan het vakje.`]}),`
`,b.jsx(n.li,{children:`De rand van het vakje heeft in licht en in donker minstens 3:1 contrast tegen de achtergrond (WCAG 1.4.11). Het vinkje heeft minstens 3:1 tegen het aangevinkte vlak. Dat meet een test in Storybook.`}),`
`,b.jsx(n.li,{children:`Het vinkje is een masker in de kleur van het token, geen vaste kleur.`}),`
`,b.jsxs(n.li,{children:[`In Windows Hoog contrast (`,b.jsx(n.code,{children:`forced-colors: active`}),`) gebruikt het vakje systeemkleuren: de rand `,b.jsx(n.code,{children:`ButtonText`}),`, het aangevinkte vlak `,b.jsx(n.code,{children:`Highlight`}),` en het vinkje `,b.jsx(n.code,{children:`HighlightText`}),`. Zonder dat zou het vinkje verdwijnen, omdat het vakje niet door de browser wordt getekend.`]}),`
`,b.jsxs(n.li,{children:[b.jsx(n.code,{children:`aria-invalid`}),` hoort bij een foutmelding in tekst, gekoppeld met `,b.jsx(n.code,{children:`aria-describedby`}),`. In Hoog contrast is de ongeldige rand gestreept, zodat de toestand niet alleen aan de kleur te zien is.`]}),`
`,b.jsx(n.li,{children:`De focus is zichtbaar. De ring komt van de basis-tokens voor focus.`}),`
`]}),`
`,b.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,b.jsx(n.p,{children:`Het vakje blijft 24 bij 24 px. Een lang label loopt over meer regels en het vakje blijft naast de eerste regel staan. Bij 320 px en bij 200% zoom loopt er niets over en komt er geen horizontale scrollbalk.`}),`
`,b.jsx(t,{of:h}),`
`,b.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,b.jsx(n.p,{children:`De checkbox gebruikt deze tokens. De lijst komt uit de CSS van het component. Zet zo'n variabele op een ouder of op het vakje om die eigenschap te wijzigen.`}),`
`,b.jsx(t,{of:p,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var b;function init_checkbox(){return(init_checkbox=e((()=>{b=a(),s(),n(),d()})))()}init_checkbox();export{MDXContent as default};