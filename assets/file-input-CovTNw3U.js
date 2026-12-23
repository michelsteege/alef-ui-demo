import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./file-input.stories-VvpCGGYX.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(a,{of:f}),`
`,y.jsx(i,{}),`
`,y.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsxs(r.p,{children:[`Met de bestandskiezer (File input) kiest de bezoeker een of meer bestanden van zijn apparaat. Het component versterkt het native `,y.jsx(r.code,{children:`input type="file"`}),` met de rand, de ruimte en de kleuren uit het thema. De knop van de browser krijgt de stijl van een secundaire knop.`]}),`
`,y.jsx(r.p,{children:`De teksten in het veld, zoals "Bestand kiezen" en "Geen bestand gekozen", komen van de browser en niet van de app. Ze volgen de taal van de browser. Op een Engelstalige browser staat er dus Engels in een Nederlandse pagina. De app en het thema kunnen dat niet wijzigen.`}),`
`,y.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`import { FileInput } from 'alef-ui/file-input';
import { FormLabel } from 'alef-ui/form-label';
`})}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<label alef-form-label for="bewijs">Bewijsstuk</label>
<p alef-paragraph id="bewijs-uitleg">Een PDF-bestand van maximaal 10 MB.</p>
<input type="file" alef-file-input id="bewijs" accept=".pdf" aria-describedby="bewijs-uitleg" />
`})}),`
`,y.jsxs(r.p,{children:[`Het `,y.jsx(r.code,{children:`type="file"`}),` staat als vast attribuut op het element, anders herkent Angular het component niet. Lees de gekozen bestanden in het `,y.jsx(r.code,{children:`change`}),`-event uit `,y.jsx(r.code,{children:`input.files`}),`, met `,y.jsx(r.code,{children:`(change)="kies($event)"`}),` en `,y.jsx(r.code,{children:`event.target`}),`. Een template-verwijzing zoals `,y.jsx(r.code,{children:`#veld`}),` geeft het component en niet het element.`]}),`
`,y.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Als de bezoeker een document of foto moet meesturen, zoals een bewijsstuk.`}),`
`,y.jsxs(r.li,{children:[`Met `,y.jsx(r.code,{children:`dropzone`}),` als bestanden slepen een gewone manier van werken is, bijvoorbeeld bij meerdere bijlagen op een werkscherm.`]}),`
`]}),`
`,y.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Voor tekst die de bezoeker zelf typt: gebruik Textbox of Textarea.`}),`
`,y.jsx(r.li,{children:`Voor een keuze uit bestanden of gegevens die de dienst al heeft: gebruik Checkbox, Radio button of Select.`}),`
`]}),`
`,y.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:g}),`
`,y.jsx(n,{of:g}),`
`,y.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(r.h3,{id:`meerdere-bestanden`,children:`Meerdere bestanden`}),`
`,y.jsxs(r.p,{children:[`Met het native `,y.jsx(r.code,{children:`multiple`}),` kiest de bezoeker meer bestanden tegelijk. Een nieuwe keuze vervangt de oude. Moeten bestanden bij elkaar komen, dan houdt de app zelf een lijst bij, zoals in de praktijk hieronder.`]}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(r.h3,{id:`sleepvlak`,children:`Sleepvlak`}),`
`,y.jsxs(r.p,{children:[`Met `,y.jsx(r.code,{children:`dropzone`}),` is hetzelfde veld een groot vlak met een stippelrand. De browser neemt de gesleepte bestanden zelf aan. Het component verandert alleen de rand en de achtergrond zolang er een bestand boven het vlak hangt. Slepen is een extra: kiezen met een klik of het toetsenbord kan altijd (WCAG 2.5.7).`]}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(r.h3,{id:`ongeldig`,children:`Ongeldig`}),`
`,y.jsxs(r.p,{children:[`Zet `,y.jsx(r.code,{children:`aria-invalid="true"`}),` op het veld als het gekozen bestand niet voldoet, met een foutmelding in tekst die met `,y.jsx(r.code,{children:`aria-describedby`}),` gekoppeld is.`]}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(r.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,y.jsxs(r.p,{children:[`Met het native `,y.jsx(r.code,{children:`disabled`}),` is het veld niet te bereiken, ook niet door te slepen. Leg in de tekst uit waarom.`]}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(r.h3,{id:`wat-de-browser-doet`,children:`Wat de browser doet`}),`
`,y.jsxs(r.p,{children:[y.jsx(r.code,{children:`accept`}),`, `,y.jsx(r.code,{children:`multiple`}),`, `,y.jsx(r.code,{children:`required`}),`, `,y.jsx(r.code,{children:`disabled`}),` en `,y.jsx(r.code,{children:`capture`}),` zijn de gewone HTML-attributen.`]}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[y.jsx(r.code,{children:`accept`}),` is geen controle. Het filtert alleen wat de kiezer voorstelt, en bij slepen filtert de browser niet. De app en de server controleren het type en de grootte.`]}),`
`,y.jsxs(r.li,{children:[`Zonder `,y.jsx(r.code,{children:`multiple`}),` neemt Chromium geen twee gesleepte bestanden tegelijk aan: er gebeurt dan niets, ook geen `,y.jsx(r.code,{children:`change`}),`-event. Zeg daarom in de uitleg dat het om één bestand gaat.`]}),`
`,y.jsx(r.li,{children:`Zeg vooraf welke bestanden mogen en hoe groot ze mogen zijn.`}),`
`,y.jsxs(r.li,{children:[`De app kan de waarde niet zetten. Leegmaken kan wel, met `,y.jsx(r.code,{children:`input.value = ''`}),`. Daarbij komt er geen `,y.jsx(r.code,{children:`change`}),`-event, dus werk de eigen lijst ook zelf bij.`]}),`
`,y.jsxs(r.li,{children:[`Koppel het veld niet met `,y.jsx(r.code,{children:`formControl`}),` of `,y.jsx(r.code,{children:`ngModel`}),`. Angular geeft dan alleen een schijnpad als tekst, niet het bestand. Gebruik `,y.jsx(r.code,{children:`(change)`}),` en `,y.jsx(r.code,{children:`input.files`}),`.`]}),`
`]}),`
`,y.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsx(r.p,{children:`De app houdt de gekozen bestanden in een eigen lijst en maakt het veld na elke keuze leeg. Zo komen nieuwe bestanden erbij en is elk bestand apart te verwijderen. Het veld zegt daarna weer dat er niets gekozen is, de lijst eronder is wat de app verstuurt.`}),`
`,y.jsx(t,{of:m}),`
`,y.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`Het element is een native `,y.jsx(r.code,{children:`input`}),`. De naam komt van het label. Zonder gekoppeld label heeft het veld geen goede naam.`]}),`
`,y.jsxs(r.li,{children:[`Koppel de uitleg over type en grootte en de foutmelding met `,y.jsx(r.code,{children:`aria-describedby`}),`.`]}),`
`,y.jsx(r.li,{children:`Met het toetsenbord is het veld met Tab te bereiken, en Enter of spatie opent de kiezer. De focus is zichtbaar.`}),`
`,y.jsx(r.li,{children:`Een klik op het hele veld opent de kiezer. Het klikdoel is groter dan 24 bij 24 px (WCAG 2.5.8).`}),`
`,y.jsx(r.li,{children:`De taal van de teksten in het veld is die van de browser. Een schermlezer kan ze daardoor met de uitspraak van de pagina voorlezen (WCAG 3.1.2). Dat is niet door het component op te lossen.`}),`
`,y.jsx(r.li,{children:`Meld na het kiezen zelf wat er met het bestand gebeurt, zoals in een lijst of een foutmelding.`}),`
`,y.jsx(r.li,{children:`In Windows Hoog contrast houden het veld en de knop hun randen. Bij slepen krijgt de rand de markeringskleur.`}),`
`]}),`
`,y.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(r.p,{children:`Het veld wordt nooit breder dan zijn container. Past een bestandsnaam niet, dan kort de browser hem in. Bij 320 px en bij 200% zoom loopt er niets buiten het kader.`}),`
`,y.jsx(t,{of:l}),`
`,y.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsxs(r.p,{children:[`De lijst komt uit de CSS van het component. Het veld gebruikt de tokens van het tekstveld, de knop gebruikt die van de secundaire knop. Het component heeft geen eigen buitenmarge: de layout geeft de ruimte tussen label, uitleg en veld. In het sleepvlak staat de bestandsnaam onder de knop, met `,y.jsx(r.code,{children:`--rhc-file-input-row-gap`}),` ertussen.`]}),`
`,y.jsx(t,{of:u,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_file_input(){return(init_file_input=e((()=>{y=o(),c(),r(),v()})))()}init_file_input();export{MDXContent as default};