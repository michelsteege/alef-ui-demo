import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,r as _,s as v,t as y,u as b}from"./combobox.stories-BsR51Tf_.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return x.jsxs(x.Fragment,{children:[x.jsx(a,{of:d}),`
`,x.jsx(i,{}),`
`,x.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,x.jsx(r.p,{children:`Een combobox is een tekstveld met een lijst van suggesties. De bezoeker typt een paar letters en kiest uit wat overblijft. Label, hint en foutmelding zitten erbij, zoals bij Form field. Alleen een keuze uit de lijst telt.`}),`
`,x.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,x.jsx(r.pre,{children:x.jsx(r.code,{className:`language-ts`,children:`import { Combobox, type AlefComboboxOption } from 'alef-ui/combobox';
`})}),`
`,x.jsx(r.pre,{children:x.jsx(r.code,{className:`language-html`,children:`<alef-combobox
  label="Gemeente"
  hint="Typ de eerste letters"
  [options]="options"
  [(value)]="gemeente"
  [(query)]="tekst"
  [error]="fout()"
  toggleLabel="Toon gemeenten"
  emptyText="Geen gemeente gevonden"
  [resultText]="aantal"
/>
`})}),`
`,x.jsxs(r.p,{children:[`Een optie is `,x.jsx(r.code,{children:`{ value, label, description?, disabled? }`}),`. Elke `,x.jsx(r.code,{children:`value`}),` komt één keer voor.`]}),`
`,x.jsxs(r.p,{children:[x.jsx(r.code,{children:`value`}),` is de `,x.jsx(r.code,{children:`value`}),` van de gekozen optie, of `,x.jsx(r.code,{children:`null`}),`. `,x.jsx(r.code,{children:`query`}),` is de tekst in het veld. Typt de bezoeker iets en kiest hij niet, ook niet als de tekst precies gelijk is aan een optie, dan blijft de tekst staan en is `,x.jsx(r.code,{children:`value`}),` `,x.jsx(r.code,{children:`null`}),`. Maak daar bij het versturen een foutmelding van: bij een lege `,x.jsx(r.code,{children:`query`}),` "Vul uw gemeente in.", anders "Kies een gemeente uit de lijst.".`]}),`
`,x.jsxs(r.p,{children:[`Zet de app `,x.jsx(r.code,{children:`value`}),`, dan komt het label van die optie in het veld, ook als de opties later binnenkomen. Zet de app `,x.jsx(r.code,{children:`value`}),` van een keuze naar `,x.jsx(r.code,{children:`null`}),`, dan wordt het veld leeg. Staat `,x.jsx(r.code,{children:`value`}),` al op `,x.jsx(r.code,{children:`null`}),`, zet dan `,x.jsx(r.code,{children:`query`}),` op `,x.jsx(r.code,{children:`''`}),`.`]}),`
`,x.jsxs(r.p,{children:[x.jsx(r.code,{children:`required`}),` gaat naar het tekstveld. De browser kijkt dan alleen of er tekst staat, niet of er gekozen is.`]}),`
`,x.jsxs(r.p,{children:[x.jsx(r.code,{children:`focus()`}),` zet de focus in het veld. Met `,x.jsx(r.code,{children:`inputId`}),` geeft u het veld een vast `,x.jsx(r.code,{children:`id`}),`, voor een link vanuit een Error summary. Het veld heeft geen `,x.jsx(r.code,{children:`name`}),`: verstuur `,x.jsx(r.code,{children:`value`}),` zelf mee.`]}),`
`,x.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,x.jsx(r.p,{children:`Voor een keuze uit een lange lijst die de bezoeker bij naam kent, zoals een gemeente, een land of een aanslag. Kies naar het aantal:`}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsx(r.li,{children:`Tot ongeveer 5 keuzes: Fieldset met radio buttons. Alles is in één keer te zien.`}),`
`,x.jsx(r.li,{children:`Tot ongeveer 15 keuzes: Select. Het apparaat toont de lijst en typen is niet nodig.`}),`
`,x.jsx(r.li,{children:`Meer keuzes, of keuzes die van een server komen: Combobox.`}),`
`]}),`
`,x.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsx(r.li,{children:`Voor een paar keuzes: gebruik Radio button of Select.`}),`
`,x.jsx(r.li,{children:`Voor vrije tekst met hulp, waarbij ook iets anders dan de suggesties mag: deze combobox keurt dat niet goed. Gebruik Textbox in een Form field.`}),`
`,x.jsx(r.li,{children:`Voor een lijst met acties: gebruik Menu.`}),`
`,x.jsx(r.li,{children:`Voor meer dan één keuze: gebruik Fieldset met checkboxes.`}),`
`]}),`
`,x.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,x.jsx(t,{of:v}),`
`,x.jsx(n,{of:v}),`
`,x.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,x.jsx(r.h3,{id:`met-omschrijving`,children:`Met omschrijving`}),`
`,x.jsxs(r.p,{children:[x.jsx(r.code,{children:`description`}),` staat onder de naam en wordt erna voorgelezen. Zoeken gaat alleen over `,x.jsx(r.code,{children:`label`}),`. Een optie met `,x.jsx(r.code,{children:`disabled`}),` is met de pijlen te bereiken, zodat ook een schermlezer hoort dat ze bestaat, maar niet te kiezen.`]}),`
`,x.jsx(t,{of:m}),`
`,x.jsx(r.h3,{id:`zoeken-op-een-server`,children:`Zoeken op een server`}),`
`,x.jsxs(r.p,{children:[`Zet `,x.jsx(r.code,{children:`filter="none"`}),`, luister naar `,x.jsx(r.code,{children:`(queryChange)`}),` en geef de gevonden opties aan `,x.jsx(r.code,{children:`options`}),`. Zet `,x.jsx(r.code,{children:`loading`}),` en `,x.jsx(r.code,{children:`loadingText`}),` zolang het antwoord er niet is: de lijst toont dan alleen die tekst. Na een keuze is `,x.jsx(r.code,{children:`query`}),` het label van de optie, dus de app krijgt ook die tekst. Wacht in de app even met zoeken en negeer een antwoord op een oude vraag.`]}),`
`,x.jsx(t,{of:g}),`
`,x.jsx(r.h3,{id:`fout`,children:`Fout`}),`
`,x.jsx(t,{of:b}),`
`,x.jsx(r.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,x.jsx(t,{of:y}),`
`,x.jsx(r.h3,{id:`lange-lijst`,children:`Lange lijst`}),`
`,x.jsxs(r.p,{children:[`De lijst tekent hoogstens `,x.jsx(r.code,{children:`maxOptions`}),` opties, standaard 50. De rest vindt de bezoeker door verder te typen. Geef `,x.jsx(r.code,{children:`moreText`}),` mee, zoals "Typ verder voor meer aanslagen": die tekst staat onder de lijst zolang er meer zijn. `,x.jsx(r.code,{children:`resultText`}),` krijgt het hele aantal. Zeg in de hint dat typen helpt.`]}),`
`,x.jsx(t,{of:_}),`
`,x.jsx(r.h3,{id:`in-een-dialog`,children:`In een Dialog`}),`
`,x.jsx(r.p,{children:`De lijst ligt in de bovenste laag en wordt niet afgesneden. Escape sluit eerst de lijst, dan leegt het het veld, en pas daarna sluit het de dialog.`}),`
`,x.jsx(t,{of:h}),`
`,x.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,x.jsx(r.p,{children:`Een formulier dat bij het versturen controleert of er gekozen is.`}),`
`,x.jsx(t,{of:l}),`
`,x.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,x.jsxs(r.p,{children:[`Het component volgt het WAI-ARIA-patroon "editable combobox with list autocomplete". De focus blijft in het tekstveld; `,x.jsx(r.code,{children:`aria-activedescendant`}),` wijst de actieve optie aan.`]}),`
`,x.jsx(r.p,{children:`| Toets                    | Wat er gebeurt                                                           |
| ------------------------ | ------------------------------------------------------------------------ |
| Pijl omlaag, omhoog      | Opent de lijst en loopt door de opties. Aan het eind begint hij opnieuw. |
| Alt en pijl omlaag       | Opent de lijst zonder een optie aan te wijzen.                           |
| Enter                    | Kiest de actieve optie en verstuurt het formulier dan niet.              |
| Escape                   | Sluit de lijst. Is die al dicht, dan wordt het veld leeg.                |
| Tab                      | Sluit de lijst zonder te kiezen en gaat verder.                          |
| Home, End, links, rechts | Verplaatsen de cursor in de tekst.                                       |`}),`
`,x.jsx(r.p,{children:`Tijdens het samenstellen van een teken met een invoermethode (IME) doet het component niets met toetsen.`}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsxs(r.li,{children:[`Het aantal resultaten, `,x.jsx(r.code,{children:`loadingText`}),` en `,x.jsx(r.code,{children:`emptyText`}),` gaan via `,x.jsx(r.code,{children:`role="status"`}),`, een halve seconde na de laatste letter. Maak van `,x.jsx(r.code,{children:`resultText`}),` een korte zin.`]}),`
`,x.jsx(r.li,{children:`Alle teksten komen van de app. Het component spreekt geen eigen tekst uit.`}),`
`,x.jsxs(r.li,{children:[`De knop met `,x.jsx(r.code,{children:`toggleLabel`}),` is geen tabstop: met het toetsenbord opent u de lijst met de pijlen.`]}),`
`,x.jsxs(r.li,{children:[`De gekozen optie heeft een vinkje en `,x.jsx(r.code,{children:`aria-selected`}),`. De actieve optie heeft een achtergrond en een streep, ook in Windows Hoog contrast.`]}),`
`,x.jsxs(r.li,{children:[`Met een schermlezer op een telefoon werkt `,x.jsx(r.code,{children:`aria-activedescendant`}),` niet overal even goed. Test dat met uw eigen doelgroep.`]}),`
`]}),`
`,x.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,x.jsx(r.p,{children:`Het veld en de knop staan naast elkaar; het veld krimpt. De lijst is even breed als die twee samen en namen breken af. Is er onder het veld te weinig ruimte, dan komt de lijst erboven en wordt ze zo nodig lager. Er is geen eigen buitenmarge.`}),`
`,x.jsx(t,{of:p}),`
`,x.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,x.jsxs(r.p,{children:[`Label, hint, foutmelding en de rand bij een fout gebruiken dezelfde tokens als Form field. De lijst gebruikt de listbox-tokens, de gekozen optie de `,x.jsx(r.code,{children:`--basis-color-selected-*`}),`-tokens. De breedte van het listbox-token en de groeps-tokens gebruikt het component niet. Het veld en de knop hebben de tokens van Textbox en Button.`]}),`
`,x.jsx(t,{of:u,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?x.jsx(t,{...e,children:x.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var x;function init_combobox(){return(init_combobox=e((()=>{x=o(),c(),r(),f()})))()}init_combobox();export{MDXContent as default};