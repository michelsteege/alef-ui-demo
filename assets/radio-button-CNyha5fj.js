import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,d as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./radio-button.stories-ClaIs_Dm.js";function _createMdxContent(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(i,{of:u}),`
`,y.jsx(r,{}),`
`,y.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsxs(n.p,{children:[`Een radio button laat de bezoeker precies één optie kiezen uit een kleine groep, zoals "Per post" of "Per e-mail". Het component versterkt het native `,y.jsx(n.code,{children:`input type="radio"`}),` met de rand, de kleuren en de stip uit het thema, ook voor uitgeschakeld en ongeldig. Het rondje is getekend met de tokens, en niet door de browser.`]}),`
`,y.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(n.pre,{children:y.jsx(n.code,{className:`language-ts`,children:`import { RadioButton } from 'alef-ui/radio-button';
import { FormLabel } from 'alef-ui/form-label';
`})}),`
`,y.jsx(n.pre,{children:y.jsx(n.code,{className:`language-html`,children:`<input type="radio" alef-radio-button id="post" name="contact" value="post" />
<label alef-form-label type="radio" for="post">Per post</label>
`})}),`
`,y.jsxs(n.p,{children:[`Een groep radio buttons hoort bij elkaar door dezelfde `,y.jsx(n.code,{children:`name`}),`. Het rondje heeft geen eigen label: koppel altijd een `,y.jsx(n.code,{children:`<label alef-form-label type="radio" for="...">`}),` met hetzelfde `,y.jsx(n.code,{children:`id`}),` als het rondje. Zet het label naast het rondje, bijvoorbeeld in een flex-rij met `,y.jsx(n.code,{children:`align-items: center`}),`. De ruimte tussen het rondje en het label zit al op het rondje zelf (het token voor `,y.jsx(n.code,{children:`margin-inline-end`}),`).`]}),`
`,y.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(n.ul,{children:[`
`,y.jsx(n.li,{children:`Voor precies één keuze uit twee tot ongeveer 7 opties, waarvan de bezoeker alle opties in één keer wil zien.`}),`
`,y.jsx(n.li,{children:`Als een keuze verplicht is en een bezoeker er één moet kiezen.`}),`
`]}),`
`,y.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(n.ul,{children:[`
`,y.jsx(n.li,{children:`Voor meerdere keuzes, of een ja/nee-keuze: gebruik Checkbox.`}),`
`,y.jsx(n.li,{children:`Voor een lange lijst met opties: gebruik Select.`}),`
`,y.jsx(n.li,{children:`Voor een actie die iets meteen doet: gebruik een knop.`}),`
`]}),`
`,y.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:g}),`
`,y.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(n.h3,{id:`gekozen`,children:`Gekozen`}),`
`,y.jsxs(n.p,{children:[`Met het native `,y.jsx(n.code,{children:`checked`}),` is het rondje gekozen. Zet dit op hooguit één rondje per groep. De stip heeft de kleur van het token voor gekozen. Bij een verplichte keuze zet je er vooraf geen: een voorgekozen optie is makkelijk te missen en wordt dan een keuze die de bezoeker niet gemaakt heeft.`]}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(n.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,y.jsxs(n.p,{children:[`Met het native `,y.jsx(n.code,{children:`disabled`}),` is het rondje niet te bereiken en wordt het niet meegestuurd. Een uitgeschakeld rondje hoeft niet aan het contrast te voldoen. Leg daarom in de tekst uit waarom het niet te gebruiken is, als dat niet vanzelf duidelijk is.`]}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(n.h3,{id:`ongeldig`,children:`Ongeldig`}),`
`,y.jsxs(n.p,{children:[`Zet `,y.jsx(n.code,{children:`aria-invalid="true"`}),` op de rondjes van de groep als er geen keuze is gemaakt terwijl dat moet. De rand en de achtergrond veranderen, en een schermlezer meldt dat de keuze ongeldig is. De rand is niet het enige teken: zet een foutmelding bij de groep en koppel die met `,y.jsx(n.code,{children:`aria-describedby`}),`. Het formulierveld (molecule) doet dat later in één keer.`]}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(n.h3,{id:`focus`,children:`Focus`}),`
`,y.jsx(n.p,{children:`Bij focus met het toetsenbord krijgt het rondje de focusring uit de basis-tokens, dezelfde als de knop. Met Tab kom je in de groep, en de pijltjestoetsen verplaatsen de keuze binnen de groep. Dat is het gedrag van de browser, het component voegt er niets aan toe.`}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(n.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,y.jsxs(n.p,{children:[`De rondjes werken met `,y.jsx(n.code,{children:`[formControl]`}),` en `,y.jsx(n.code,{children:`ngModel`}),` zonder extra code, omdat het gewone `,y.jsx(n.code,{children:`input`}),`-elementen zijn. Het component zet de toestanden niet zelf: Angular zet `,y.jsx(n.code,{children:`checked`}),` en `,y.jsx(n.code,{children:`disabled`}),`, en de app of het formulierveld zet `,y.jsx(n.code,{children:`aria-invalid`}),`. `,y.jsx(n.code,{children:`@angular/forms`}),` is geen afhankelijkheid van de bibliotheek.`]}),`
`,y.jsx(t,{of:f}),`
`,y.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsxs(n.p,{children:[`Een radiogroep in een `,y.jsx(n.code,{children:`fieldset`}),` met een `,y.jsx(n.code,{children:`legend`}),`. Het fieldset en de legend geven de groep een naam: een schermlezer leest de legend voor bij elk rondje in de groep. Zonder die naam weet de bezoeker niet waar de keuze over gaat. De molecule voor een groep velden komt later, en doet dit in één keer.`]}),`
`,y.jsx(t,{of:m}),`
`,y.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(n.ul,{children:[`
`,y.jsxs(n.li,{children:[`Het element is een native `,y.jsx(n.code,{children:`input type="radio"`}),`. De rol is radio en de toegankelijke naam komt van het label. Zonder gekoppeld label heeft het rondje geen naam.`]}),`
`,y.jsxs(n.li,{children:[`Het rondje is 24 bij 24 px. Daarmee haalt het doel de eis van WCAG 2.5.8. Het label telt mee als je het koppelt met `,y.jsx(n.code,{children:`for`}),` en `,y.jsx(n.code,{children:`id`}),`: een klik op het label kiest het rondje, zodat het klikgebied groter is dan het rondje.`]}),`
`,y.jsx(n.li,{children:`De rand van het rondje heeft in licht en in donker minstens 3:1 contrast tegen de achtergrond (WCAG 1.4.11). De stip heeft minstens 3:1 tegen het rondje. Dat meet een test in Storybook.`}),`
`,y.jsx(n.li,{children:`De stip heeft de kleur van het token, geen vaste kleur.`}),`
`,y.jsxs(n.li,{children:[`In Windows Hoog contrast (`,y.jsx(n.code,{children:`forced-colors: active`}),`) gebruikt het rondje systeemkleuren: de rand `,y.jsx(n.code,{children:`ButtonText`}),` en de stip `,y.jsx(n.code,{children:`Highlight`}),`. Zonder dat zou de stip verdwijnen, omdat het rondje niet door de browser wordt getekend.`]}),`
`,y.jsxs(n.li,{children:[y.jsx(n.code,{children:`aria-invalid`}),` hoort bij een foutmelding in tekst, gekoppeld met `,y.jsx(n.code,{children:`aria-describedby`}),`. In Hoog contrast is de ongeldige rand gestreept, zodat de toestand niet alleen aan de kleur te zien is.`]}),`
`,y.jsx(n.li,{children:`De focus is zichtbaar. De ring komt van de basis-tokens voor focus.`}),`
`]}),`
`,y.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(n.p,{children:`Het rondje blijft 24 bij 24 px. Een lang label loopt over meer regels en het rondje blijft naast de eerste regel staan. Bij 320 px en bij 200% zoom loopt er niets over en komt er geen horizontale scrollbalk.`}),`
`,y.jsx(t,{of:c}),`
`,y.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsx(n.p,{children:`De radio button gebruikt deze tokens. De lijst komt uit de CSS van het component. Zet zo'n variabele op een ouder of op het rondje om die eigenschap te wijzigen.`}),`
`,y.jsx(t,{of:l,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_radio_button(){return(init_radio_button=e((()=>{y=a(),s(),n(),v()})))()}init_radio_button();export{MDXContent as default};