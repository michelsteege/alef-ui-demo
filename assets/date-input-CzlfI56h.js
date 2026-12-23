import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./date-input.stories-aEIzSdxC.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(a,{of:f}),`
`,S.jsx(i,{}),`
`,S.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,S.jsxs(r.p,{children:[`Een date input vraagt een datum in drie tekstvelden: dag, maand en jaar, in een echte `,S.jsx(r.code,{children:`<fieldset>`}),` met een `,S.jsx(r.code,{children:`<legend>`}),`. Met `,S.jsx(r.code,{children:`pickerLabel`}),` komt er een kalenderknop bij die de datumkiezer van de browser opent. Er is geen eigen kalender en geen extra package.`]}),`
`,S.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-ts`,children:`import { DateInput } from 'alef-ui/date-input';
`})}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-html`,children:`<alef-date-input
  legend="Wat is uw geboortedatum?"
  hint="Bijvoorbeeld 31 3 1980"
  [error]="fout()"
  dayLabel="Dag"
  monthLabel="Maand"
  yearLabel="Jaar"
  autocomplete="bday"
  [(value)]="datum"
/>
`})}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`value`}),` is een datum als `,S.jsx(r.code,{children:`JJJJ-MM-DD`}),`, of `,S.jsx(r.code,{children:`''`}),`. Alleen een volledige, bestaande datum geeft een waarde. Wat de bezoeker typte blijft staan, ook als `,S.jsx(r.code,{children:`value`}),` daardoor `,S.jsx(r.code,{children:`''`}),` is. Zet de app een andere waarde, dan vult die de velden. Zet de app een datum die niet bestaat, zoals `,S.jsx(r.code,{children:`2023-02-29`}),`, dan staat die in de velden en wordt `,S.jsx(r.code,{children:`value`}),` `,S.jsx(r.code,{children:`''`}),`.`]}),`
`,S.jsxs(r.p,{children:[`Staat `,S.jsx(r.code,{children:`value`}),` al op `,S.jsx(r.code,{children:`''`}),` en zet de app opnieuw `,S.jsx(r.code,{children:`''`}),`, dan verandert er niets. Roep dan `,S.jsx(r.code,{children:`clear()`}),` aan, bijvoorbeeld bij het wissen van een formulier.`]}),`
`,S.jsxs(r.p,{children:[`Het signaal `,S.jsx(r.code,{children:`state()`}),` zegt wat er in de velden staat, zodat de app de juiste foutmelding kiest:`]}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`empty`}),`: niets ingevuld.`]}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`incomplete`}),`: een veld is leeg of het jaar heeft minder dan vier cijfers. Van "80" raadt het component geen eeuw.`]}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`invalid`}),`: een teken dat geen cijfer is, een dag of maand die niet kan, of een datum die niet bestaat, zoals 31 april.`]}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`unavailable`}),`: een bestaande datum die buiten `,S.jsx(r.code,{children:`min`}),` en `,S.jsx(r.code,{children:`max`}),` valt of die `,S.jsx(r.code,{children:`dateDisabled`}),` afkeurt.`]}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`valid`}),`: een bestaande datum die mag.`]}),`
`]}),`
`,S.jsxs(r.p,{children:[`Bij `,S.jsx(r.code,{children:`unavailable`}),` staat de datum wel in `,S.jsx(r.code,{children:`value`}),`. De app beslist met `,S.jsx(r.code,{children:`state()`}),` of hij verder mag.`]}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`focus()`}),` zet de focus op het eerste veld dat niet klopt, en anders op de dag.`]}),`
`,S.jsxs(r.p,{children:[`De volgorde is altijd dag, maand, jaar. Spaties tellen niet mee. De focus springt niet vanzelf naar het volgende veld. Wie een hele datum in het dagveld plakt, zoals `,S.jsx(r.code,{children:`31-03-1980`}),`, `,S.jsx(r.code,{children:`31/3/1980`}),` of `,S.jsx(r.code,{children:`1980-03-31`}),`, ziet hem over de drie velden verdeeld.`]}),`
`,S.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor een datum die de bezoeker al weet, zoals een geboortedatum of de datum op een aanslag: de drie velden zonder knop.`}),`
`,S.jsx(r.li,{children:`Voor een datum die de bezoeker kiest, zoals een afspraak: met de kalenderknop erbij, zodat de dag van de week te zien is.`}),`
`]}),`
`,S.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor alleen een maand of alleen een jaar: gebruik Select of een Textbox in een Form field.`}),`
`,S.jsx(r.li,{children:`Voor een periode: het component heeft geen begin en eind samen. Zet twee date inputs neer, elk met een eigen vraag.`}),`
`,S.jsx(r.li,{children:`Voor een keuze uit een paar vaste dagen: gebruik Fieldset met radio buttons.`}),`
`]}),`
`,S.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,S.jsx(t,{of:g}),`
`,S.jsx(n,{of:g}),`
`,S.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,S.jsx(r.h3,{id:`met-kalenderknop`,children:`Met kalenderknop`}),`
`,S.jsxs(r.p,{children:[`De knop verschijnt als `,S.jsx(r.code,{children:`pickerLabel`}),` gevuld is en de browser `,S.jsx(r.code,{children:`showPicker()`}),` kent. `,S.jsx(r.code,{children:`pickerLabel`}),` is de naam van de knop. De kiezer is van de browser: hij ziet er per browser en telefoon anders uit, en het thema bepaalt dat niet. In de kiezer zijn datums buiten `,S.jsx(r.code,{children:`min`}),` en `,S.jsx(r.code,{children:`max`}),` (`,S.jsx(r.code,{children:`JJJJ-MM-DD`}),`) niet te kiezen.`]}),`
`,S.jsx(t,{of:d}),`
`,S.jsx(r.h3,{id:`niet-beschikbare-datums`,children:`Niet-beschikbare datums`}),`
`,S.jsxs(r.p,{children:[`Met `,S.jsx(r.code,{children:`min`}),`, `,S.jsx(r.code,{children:`max`}),` en `,S.jsx(r.code,{children:`dateDisabled`}),` geeft de app aan welke datums niet mogen. `,S.jsx(r.code,{children:`dateDisabled`}),` krijgt een datum als `,S.jsx(r.code,{children:`JJJJ-MM-DD`}),` en geeft `,S.jsx(r.code,{children:`true`}),` als die niet kan, zoals een weekend. Kiest of typt de bezoeker zo'n datum, dan wordt `,S.jsx(r.code,{children:`state()`}),` `,S.jsx(r.code,{children:`unavailable`}),`. Zet zelf een foutmelding die zegt welke dagen wel kunnen, en noem dat ook al in de hint.`]}),`
`,S.jsx(r.p,{children:`De kiezer van de browser kan losse dagen niet uitzetten: een weekend is daar gewoon te kiezen, en het veld keurt het daarna af.`}),`
`,S.jsx(t,{of:u}),`
`,S.jsx(r.h3,{id:`met-fout`,children:`Met fout`}),`
`,S.jsxs(r.p,{children:[`Zolang `,S.jsx(r.code,{children:`error`}),` gevuld is, staat de melding bij de groep. Is de datum zelf goed maar keurt de app hem af, dan zijn alle drie de velden ongeldig.`]}),`
`,S.jsx(t,{of:x}),`
`,S.jsx(r.h3,{id:`fout-per-veld`,children:`Fout per veld`}),`
`,S.jsxs(r.p,{children:[`Ligt de fout in een of twee velden, dan krijgen alleen die `,S.jsx(r.code,{children:`aria-invalid`}),`. Bij een datum die niet bestaat is niet te zeggen welk veld fout is, dus dan zijn het er drie.`]}),`
`,S.jsx(t,{of:v}),`
`,S.jsx(r.h3,{id:`geboortedatum`,children:`Geboortedatum`}),`
`,S.jsxs(r.p,{children:[`Met `,S.jsx(r.code,{children:`autocomplete="bday"`}),` krijgen de velden `,S.jsx(r.code,{children:`bday-day`}),`, `,S.jsx(r.code,{children:`bday-month`}),` en `,S.jsx(r.code,{children:`bday-year`}),`. Gebruik dat alleen voor de geboortedatum van de bezoeker zelf.`]}),`
`,S.jsx(t,{of:b}),`
`,S.jsx(r.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`disabled`}),` en `,S.jsx(r.code,{children:`required`}),` gaan naar de drie velden. `,S.jsx(r.code,{children:`disabled`}),` schakelt ook de knop uit.`]}),`
`,S.jsx(t,{of:h}),`
`,S.jsx(r.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,S.jsxs(r.p,{children:[`Bind `,S.jsx(r.code,{children:`[value]`}),` en `,S.jsx(r.code,{children:`(valueChange)`}),` aan de control. Het component kent `,S.jsx(r.code,{children:`@angular/forms`}),` niet, dus `,S.jsx(r.code,{children:`[formControl]`}),` werkt niet. Een reset van de control wist niet wat half is ingevuld: roep daarbij `,S.jsx(r.code,{children:`clear()`}),` aan.`]}),`
`,S.jsx(t,{of:m}),`
`,S.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,S.jsxs(r.p,{children:[`Een afspraak met een geboortedatum en een gekozen dag. De app controleert bij het versturen en toont een Error summary. Geef elke date input dan een `,S.jsx(r.code,{children:`idPrefix`}),`: de velden heten `,S.jsx(r.code,{children:`<idPrefix>-day`}),`, `,S.jsx(r.code,{children:`-month`}),` en `,S.jsx(r.code,{children:`-year`}),`, en daar linkt de samenvatting naar.`]}),`
`,S.jsx(t,{of:l}),`
`,S.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[`De groep is een echte `,S.jsx(r.code,{children:`<fieldset>`}),`. De naam is de tekst van `,S.jsx(r.code,{children:`legend`}),`. Hint en fout staan bij de groep via `,S.jsx(r.code,{children:`aria-describedby`}),`.`]}),`
`,S.jsx(r.li,{children:`Elk veld heeft een zichtbaar label. Alle teksten komen van de app.`}),`
`,S.jsxs(r.li,{children:[`De velden zijn tekstvelden met `,S.jsx(r.code,{children:`inputmode="numeric"`}),`, niet `,S.jsx(r.code,{children:`type="number"`}),`: een datum is geen getal om mee te rekenen, en een getalveld verandert bij scrollen of pijltjestoetsen.`]}),`
`,S.jsxs(r.li,{children:[`De foutmelding is geen live region. Zet bij het versturen de focus met `,S.jsx(r.code,{children:`focus()`}),`, of gebruik een Error summary.`]}),`
`,S.jsxs(r.li,{children:[`Het component gebruikt geen `,S.jsx(r.code,{children:`<input type="date">`}),` om in te typen. Dat veld ziet er per browser anders uit, de volgorde en de tekens volgen de instellingen van het apparaat en niet de taal van de pagina, en een foute datum geeft een lege waarde zonder te zeggen wat er mis is. Voor een datum ver terug, zoals een geboortedatum, is typen bovendien sneller dan bladeren in een kalender.`]}),`
`,S.jsx(r.li,{children:`Het datumveld van de browser staat verborgen onder de knop, alleen om de kiezer te openen. Het is geen tabstop, een schermlezer slaat het over en het doet niet mee met het formulier.`}),`
`,S.jsx(r.li,{children:`Na een keuze in de kiezer staat de focus weer op de knop. Hoe de kiezer zelf met toetsenbord en schermlezer werkt, bepaalt de browser.`}),`
`,S.jsx(r.li,{children:`Weigert de browser de kiezer te openen, zoals in sommige frames, dan gebeurt er mogelijk niets. De drie velden werken altijd.`}),`
`]}),`
`,S.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,S.jsx(r.p,{children:`De velden en de knop staan naast elkaar, uitgelijnd op hun onderkant. Is er geen ruimte, dan loopt het door op een volgende regel. Legend, hint en fout breken gewoon af. Er is geen eigen buitenmarge.`}),`
`,S.jsx(t,{of:p}),`
`,S.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,S.jsxs(r.p,{children:[`Legend, hint, foutmelding en de rand bij een fout gebruiken dezelfde tokens als Fieldset. De ruimte tussen de velden is `,S.jsx(r.code,{children:`--utrecht-form-field-margin-block-end`}),`. De margin-tokens van het thema voor de fieldset gebruikt het component niet, en `,S.jsx(r.code,{children:`--utrecht-form-field-description-margin-block-start`}),` ook niet: die waarde is geen geldige CSS. De velden en de knop hebben de tokens van Textbox en Button.`]}),`
`,S.jsx(t,{of:y,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var S;function init_date_input(){return(init_date_input=e((()=>{S=o(),c(),r(),_()})))()}init_date_input();export{MDXContent as default};