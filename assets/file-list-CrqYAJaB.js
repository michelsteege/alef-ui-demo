import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./file-list.stories-BDRiSdtu.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(a,{of:f}),`
`,y.jsx(i,{}),`
`,y.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsx(r.p,{children:`De lijst met gekozen of verstuurde bestanden onder een File input. Per bestand staan er de naam, de grootte, de voortgang, de status, de fout en een knop om het te verwijderen. De app houdt de lijst bij en levert alle teksten.`}),`
`,y.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`import { FileList, type AlefFileItem } from 'alef-ui/file-list';
`})}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<alef-form-field label="Bewijsstukken" hint="PDF of JPG, maximaal 10 MB per bestand.">
  <input #field alef-file-input type="file" multiple dropzone (change)="add($event)" />
</alef-form-field>
<alef-file-list
  label="Gekozen bestanden"
  [files]="files()"
  removeLabel="Verwijder"
  (remove)="remove($event)"
  (allRemoved)="focusField()"
/>
`})}),`
`,y.jsxs(r.p,{children:[`Een `,y.jsx(r.code,{children:`#field`}),` op een `,y.jsx(r.code,{children:`input`}),` met `,y.jsx(r.code,{children:`alef-file-input`}),` geeft het component en niet het element. Vraag daarom om de `,y.jsx(r.code,{children:`ElementRef`}),`:`]}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`readonly field = viewChild.required('field', { read: ElementRef<HTMLInputElement> });

focusField() {
  this.field().nativeElement.focus();
}
`})}),`
`,y.jsxs(r.p,{children:[`Een bestand is een `,y.jsx(r.code,{children:`AlefFileItem`}),`:`]}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`interface AlefFileItem {
  readonly id: string; // uniek in de lijst
  readonly name: string;
  readonly size?: number; // bytes
  readonly progress?: number; // 0-100; aanwezig = bezig met versturen
  readonly status?: string; // bijvoorbeeld "Verstuurd"
  readonly error?: string; // foutmelding
}
`})}),`
`,y.jsxs(r.p,{children:[`Een eigen type met meer velden mag. `,y.jsx(r.code,{children:`remove`}),` geeft dan uw eigen object terug. Geef `,y.jsx(r.code,{children:`files`}),` een nieuwe array bij elke verandering.`]}),`
`,y.jsxs(r.p,{children:[`Bij `,y.jsx(r.code,{children:`multiple`}),` vervangt een nieuwe keuze in het veld de oude keuze. Daarom houdt de app zelf een lijst bij, en maakt zij het veld na elke keuze leeg. Het veld alleen heeft dan geen bestanden meer: verstuur de lijst van de app.`]}),`
`,y.jsxs(r.p,{children:[`De grootte staat in de taal van de app (`,y.jsx(r.code,{children:`LOCALE_ID`}),`), in byte, kB, MB of GB. 1 kB is 1000 byte.`]}),`
`,y.jsxs(r.p,{children:[`Een lege lijst neemt geen plek in. Laat het component in de pagina staan en zet er geen `,y.jsx(r.code,{children:`@if`}),` omheen: anders komt `,y.jsx(r.code,{children:`allRemoved`}),` niet aan.`]}),`
`,y.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Onder een File input, om te laten zien wat er gekozen is.`}),`
`,y.jsx(r.li,{children:`Tijdens en na het versturen, met voortgang, status en fouten per bestand.`}),`
`,y.jsxs(r.li,{children:[`Zonder `,y.jsx(r.code,{children:`removeLabel`}),`, voor een overzicht van verstuurde bestanden.`]}),`
`]}),`
`,y.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Voor bestanden om te downloaden: gebruik een lijst met links, met Unordered list en Link.`}),`
`,y.jsx(r.li,{children:`Voor gegevens in kolommen, zoals datum en afzender: gebruik Table.`}),`
`,y.jsx(r.li,{children:`Bij één bestand dat meteen met het formulier meegaat: het veld File input toont de naam al.`}),`
`]}),`
`,y.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:l}),`
`,y.jsx(n,{of:l}),`
`,y.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(r.h3,{id:`bezig-met-versturen`,children:`Bezig met versturen`}),`
`,y.jsxs(r.p,{children:[`Met `,y.jsx(r.code,{children:`progress`}),` (0 tot en met 100) staat er een Progress bij het bestand. Haal `,y.jsx(r.code,{children:`progress`}),` weg als het klaar is, en zet de uitkomst in `,y.jsx(r.code,{children:`status`}),`. De knop kan dan ook annuleren: geef `,y.jsx(r.code,{children:`removeLabel`}),` het juiste werkwoord. Het geldt voor de hele lijst.`]}),`
`,y.jsx(t,{of:g}),`
`,y.jsx(r.h3,{id:`met-fouten`,children:`Met fouten`}),`
`,y.jsxs(r.p,{children:[`Met `,y.jsx(r.code,{children:`error`}),` krijgt het bestand een rode rand, een dikke lijn aan het begin en een icoon bij de melding.`]}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(r.h3,{id:`zonder-verwijderen`,children:`Zonder verwijderen`}),`
`,y.jsxs(r.p,{children:[`Zonder `,y.jsx(r.code,{children:`removeLabel`}),` is er geen knop.`]}),`
`,y.jsx(t,{of:u}),`
`,y.jsx(r.h3,{id:`in-een-card`,children:`In een Card`}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsx(r.p,{children:`Kies bestanden: ze komen onder het veld. Een bestand groter dan 10 MB krijgt een fout.`}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`De lijst is een `,y.jsx(r.code,{children:`<ul>`}),` met `,y.jsx(r.code,{children:`label`}),` als naam. De naam van de verwijderknop is `,y.jsx(r.code,{children:`removeLabel`}),` met de bestandsnaam erachter, zoals "Verwijder jaaropgave.pdf". Hebben twee bestanden dezelfde naam, dan hebben hun knoppen dat ook.`]}),`
`,y.jsx(r.li,{children:`De voortgangsbalk heet naar het bestand.`}),`
`,y.jsx(r.li,{children:`Na verwijderen gaat de focus naar de knop van het volgende bestand, anders naar die van het vorige. Dat werkt ook als de app het bestand later weghaalt, bijvoorbeeld na een antwoord van de server. Heeft de bezoeker de focus intussen ergens anders gezet, dan blijft die daar.`}),`
`,y.jsxs(r.li,{children:[`Is er geen bestand meer, dan meldt het component `,y.jsx(r.code,{children:`allRemoved`}),`. Zet de focus dan op het veld, zoals hierboven. Doet de app niets, dan staat de focus nergens en begint wie met het toetsenbord werkt weer bovenaan.`]}),`
`,y.jsx(r.li,{children:`Vraagt de app eerst om bevestiging in een dialoog, zorg dan dat de dialoog dicht is voordat de app het bestand weghaalt. Anders staat de focus nog in de dialoog en verplaatst het component hem niet.`}),`
`,y.jsx(r.li,{children:`Voortgang en fouten worden niet vanzelf voorgelezen: een live region per regel geeft te veel meldingen. Houd één statusregel die al in de pagina staat, en zet daar in wat er gebeurd is, zoals "jaaropgave.pdf is verstuurd" of "1 bestand is te groot". Zie de Loading indicator.`}),`
`]}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<div role="status">{{ message() }}</div>
`})}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`Een fout bij een bestand staat niet bij het veld. Moet de bezoeker hem herstellen voor het versturen, zet dan ook `,y.jsx(r.code,{children:`error`}),` op het Form field of gebruik de Error summary.`]}),`
`,y.jsx(r.li,{children:`In Windows Hoog contrast blijven de randen, de dikke lijn en het icoon zichtbaar.`}),`
`,y.jsxs(r.li,{children:[`Een bestand dat erbij komt, vervaagt in 150 ms in beeld. De eerste lijst en het verwijderen bewegen niet. Bij verminderde beweging (`,y.jsx(r.code,{children:`prefers-reduced-motion`}),`) staat een nieuw bestand er meteen.`]}),`
`]}),`
`,y.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(r.p,{children:`De knop blijft rechts van de teksten. Een lange naam breekt af en staat er helemaal. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsxs(r.p,{children:[`De lijst gebruikt deze tokens. De lijst komt uit de CSS van het component. De tokens met `,y.jsx(r.code,{children:`file-input`}),` in de naam zijn van File input. Marge heeft de lijst niet: de ruimte eromheen geeft de layout.`]}),`
`,y.jsx(t,{of:m,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_file_list(){return(init_file_list=e((()=>{y=o(),c(),r(),v()})))()}init_file_list();export{MDXContent as default};