import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,d as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./select.stories-3Ny8B33V.js";function _createMdxContent(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(i,{of:u}),`
`,y.jsx(r,{}),`
`,y.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsxs(n.p,{children:[`Een keuzelijst laat de bezoeker één optie kiezen uit een lijst die pas bij het openen zichtbaar wordt, zoals een land of een provincie. Het component versterkt het native `,y.jsx(n.code,{children:`select`}),`-element met de rand, de ruimte en de kleuren uit het thema, ook voor uitgeschakeld en ongeldig. De pijl is de native pijl van de browser.`]}),`
`,y.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(n.pre,{children:y.jsx(n.code,{className:`language-ts`,children:`import { Select } from 'alef-ui/select';
import { FormLabel } from 'alef-ui/form-label';
`})}),`
`,y.jsx(n.pre,{children:y.jsx(n.code,{className:`language-html`,children:`<label alef-form-label for="land">Land</label>
<select alef-select id="land" name="land" autocomplete="country">
  <option value="">Kies een land</option>
  <option value="nl">Nederland</option>
  <option value="be">België</option>
</select>
`})}),`
`,y.jsxs(n.p,{children:[`Het veld heeft geen eigen label. Koppel altijd een `,y.jsx(n.code,{children:`<label alef-form-label for="...">`}),` met hetzelfde `,y.jsx(n.code,{children:`id`}),` als het veld.`]}),`
`,y.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(n.ul,{children:[`
`,y.jsx(n.li,{children:`Voor een keuze uit een lange lijst, zoals een land, een provincie of een jaar.`}),`
`,y.jsx(n.li,{children:`Als de ruimte beperkt is en de bezoeker de opties al kent.`}),`
`]}),`
`,y.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(n.ul,{children:[`
`,y.jsx(n.li,{children:`Bij minder dan ongeveer 7 opties: gebruik Radio buttons. Alle opties zijn dan meteen zichtbaar, de bezoeker hoeft niets te openen, en kiest met één klik in plaats van twee. Een keuzelijst verbergt de opties en kost dus meer klikken en meer onthouden.`}),`
`,y.jsx(n.li,{children:`Voor meer dan één keuze: gebruik Checkbox.`}),`
`,y.jsx(n.li,{children:`Voor een vrije invoer: gebruik Textbox.`}),`
`]}),`
`,y.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:m}),`
`,y.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(n.h3,{id:`eerste-optie`,children:`Eerste optie`}),`
`,y.jsxs(n.p,{children:[`Zet als eerste optie een lege keuze met een korte instructie, zoals "Kies een land", met `,y.jsx(n.code,{children:`value=""`}),`. Zonder die optie staat de eerste echte optie voorgeselecteerd en lijkt de keuze al gemaakt. Bij een verplicht veld is de lege optie dan ook de waarde die de controle afkeurt.`]}),`
`,y.jsx(n.h3,{id:`groepen`,children:`Groepen`}),`
`,y.jsxs(n.p,{children:[`Met `,y.jsx(n.code,{children:`optgroup`}),` deel je een lange lijst in groepen, elk met een label. Een schermlezer leest de groep voor. Gebruik het alleen als de groepen de bezoeker helpen zoeken.`]}),`
`,y.jsx(t,{of:f}),`
`,y.jsx(n.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,y.jsxs(n.p,{children:[`Met het native `,y.jsx(n.code,{children:`disabled`}),` is het veld niet te bereiken en wordt het niet meegestuurd. Een uitgeschakeld veld hoeft niet aan het contrast te voldoen. Leg daarom in de tekst uit waarom het veld niet te gebruiken is, als dat niet vanzelf duidelijk is. Een keuzelijst kent geen alleen-lezen toestand.`]}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(n.h3,{id:`ongeldig`,children:`Ongeldig`}),`
`,y.jsxs(n.p,{children:[`Zet `,y.jsx(n.code,{children:`aria-invalid="true"`}),` op het veld als de keuze niet klopt. De rand en de achtergrond veranderen, en een schermlezer meldt dat de keuze ongeldig is. De rand is niet het enige teken: zet een foutmelding bij het veld en koppel die met `,y.jsx(n.code,{children:`aria-describedby`}),`. Het formulierveld (molecule) doet dat later in één keer.`]}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(n.h3,{id:`focus`,children:`Focus`}),`
`,y.jsx(n.p,{children:`Bij focus met het toetsenbord krijgt het veld de focusring uit de basis-tokens, dezelfde als de knop, en de rand krijgt de kleur van het focus-token van het veld.`}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(n.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,y.jsxs(n.p,{children:[`Het veld werkt met `,y.jsx(n.code,{children:`[formControl]`}),` en `,y.jsx(n.code,{children:`ngModel`}),` zonder extra code, omdat het een gewoon `,y.jsx(n.code,{children:`select`}),` is. Het component zet de toestanden niet zelf: Angular zet `,y.jsx(n.code,{children:`disabled`}),` en de app of het formulierveld zet `,y.jsx(n.code,{children:`aria-invalid`}),`. `,y.jsx(n.code,{children:`@angular/forms`}),` is geen afhankelijkheid van de bibliotheek.`]}),`
`,y.jsx(t,{of:l}),`
`,y.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsx(n.p,{children:`Twee keuzelijsten in een formulier, elk met een label en een lege eerste optie.`}),`
`,y.jsx(t,{of:c}),`
`,y.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(n.ul,{children:[`
`,y.jsxs(n.li,{children:[`Het element is een native `,y.jsx(n.code,{children:`select`}),`. De rol is keuzelijst (combobox) en de toegankelijke naam komt van het label. Zonder gekoppeld label heeft het veld geen naam.`]}),`
`,y.jsxs(n.li,{children:[`De pijl en de lijst met opties zijn van de browser. Ze volgen `,y.jsx(n.code,{children:`color-scheme`}),` en Windows Hoog contrast, en werken met het toetsenbord en met een schermlezer.`]}),`
`,y.jsx(n.li,{children:`De rand van het veld heeft in licht en in donker minstens 3:1 contrast tegen de achtergrond (WCAG 1.4.11). Dat meet een test in Storybook.`}),`
`,y.jsx(n.li,{children:`Het veld is minstens zo hoog als het basis-token voor een aanwijsdoel, en haalt daarmee het doel van 24 bij 24 px (WCAG 2.5.8).`}),`
`,y.jsxs(n.li,{children:[y.jsx(n.code,{children:`aria-invalid`}),` hoort bij een foutmelding in tekst, gekoppeld met `,y.jsx(n.code,{children:`aria-describedby`}),`.`]}),`
`,y.jsx(n.li,{children:`De focus is zichtbaar. De ring komt van de basis-tokens voor focus.`}),`
`]}),`
`,y.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(n.p,{children:`Een veld wordt nooit breder dan zijn container. Een lange optietekst wordt afgekapt in het veld, de lijst zelf toont hem helemaal. Bij 320 px en bij 200% zoom loopt er niets over en komt er geen horizontale scrollbalk.`}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsx(n.p,{children:`De keuzelijst gebruikt deze tokens. De lijst komt uit de CSS van het component. Zet zo'n variabele op een ouder of op het veld om die eigenschap te wijzigen.`}),`
`,y.jsx(t,{of:g,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_select(){return(init_select=e((()=>{y=a(),s(),n(),v()})))()}init_select();export{MDXContent as default};