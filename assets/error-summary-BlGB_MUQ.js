import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./error-summary.stories-B5koVgXN.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(a,{of:f}),`
`,S.jsx(i,{}),`
`,S.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,S.jsx(r.p,{children:`De error summary is een samenvatting boven een formulier van wat er nog niet klopt. Elke fout is een link die de focus op het veld zet. De app levert de kop en de fouten, het component toont ze in een alert en regelt de links.`}),`
`,S.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-ts`,children:`import { ErrorSummary, type AlefFormError } from 'alef-ui/error-summary';
import { Heading } from 'alef-ui/heading';
`})}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-html`,children:`<alef-error-summary [errors]="errors()">
  <h2 alef-heading appearance="level-4">Controleer uw antwoorden</h2>
</alef-error-summary>
`})}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`errors`}),` is een lijst van `,S.jsx(r.code,{children:`{ fieldId, message }`}),`:`]}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`fieldId`}),` is het `,S.jsx(r.code,{children:`id`}),` van het veld. Geef elk veld een vast `,S.jsx(r.code,{children:`id`}),`: Form field behoudt het. Voor een groep radio buttons of checkboxes is het het `,S.jsx(r.code,{children:`id`}),` van de eerste optie.`]}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`message`}),` is dezelfde tekst als bij het veld.`]}),`
`,S.jsx(r.li,{children:`De volgorde is die van het formulier.`}),`
`]}),`
`,S.jsxs(r.p,{children:[`Zet de samenvatting boven het formulier. Controleer bij het versturen, en zet de focus dan op de samenvatting met `,S.jsx(r.code,{children:`focus()`}),`. Doe dat pas als de fouten zijn gerenderd: zonder fouten is het component verborgen en krijgt het geen focus.`]}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-ts`,children:`private readonly injector = inject(Injector);
private readonly summary = viewChild.required(ErrorSummary);

protected submit(): void {
  this.errors.set(this.validate());

  if (this.errors().length) {
    afterNextRender(() => this.summary().focus(), { injector: this.injector });
  }
}
`})}),`
`,S.jsx(r.p,{children:`Zet de focus alleen na het versturen, niet bij elke toets. De tekst bij het veld blijft nodig: de samenvatting vervangt die niet.`}),`
`,S.jsx(r.p,{children:`De error summary heeft geen eigen marge: de ruimte eromheen geeft de layout, zoals een Stack.`}),`
`,S.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Na het versturen van een formulier met meer dan één veld, als er een of meer fouten zijn.`}),`
`]}),`
`,S.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Bij een formulier met één veld: zet na het versturen de focus op het veld. De melding van Form field is genoeg.`}),`
`,S.jsx(r.li,{children:`Voor een algemene fout, zoals een server die niet bereikbaar is: gebruik Alert. Er is dan geen veld om naar te wijzen.`}),`
`,S.jsx(r.li,{children:`Voor de melding bij het veld zelf: gebruik Form field of Fieldset.`}),`
`]}),`
`,S.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,S.jsx(t,{of:m}),`
`,S.jsx(n,{of:m}),`
`,S.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,S.jsx(r.h3,{id:`eén-fout`,children:`Eén fout`}),`
`,S.jsx(r.p,{children:`Ook één fout staat in een lijst.`}),`
`,S.jsx(t,{of:u}),`
`,S.jsx(r.h3,{id:`zonder-fouten`,children:`Zonder fouten`}),`
`,S.jsx(r.p,{children:`Met een lege lijst toont het component niets, ook niet de kop van de app.`}),`
`,S.jsx(t,{of:g}),`
`,S.jsx(r.h3,{id:`met-focus`,children:`Met focus`}),`
`,S.jsx(r.p,{children:`De ring om het blok laat zien waar de focus staat.`}),`
`,S.jsx(t,{of:b}),`
`,S.jsx(r.h3,{id:`toetsenbord-en-klikken`,children:`Toetsenbord en klikken`}),`
`,S.jsx(r.p,{children:`Enter en een klik brengen het label en het veld in beeld en zetten de focus op het veld.`}),`
`,S.jsx(t,{of:v}),`
`,S.jsx(r.h3,{id:`naar-een-groep`,children:`Naar een groep`}),`
`,S.jsxs(r.p,{children:[`Voor een groep wijst `,S.jsx(r.code,{children:`fieldId`}),` naar de eerste optie. De vraag van de groep komt mee in beeld.`]}),`
`,S.jsx(t,{of:h}),`
`,S.jsx(r.h3,{id:`ontbrekend-veld`,children:`Ontbrekend veld`}),`
`,S.jsxs(r.p,{children:[`Bestaat het `,S.jsx(r.code,{children:`id`}),` niet, dan meldt het component dat in ontwikkelmodus in de console en doet de link wat een gewone link doet.`]}),`
`,S.jsx(t,{of:p}),`
`,S.jsx(r.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,S.jsx(r.p,{children:`Verstuur het formulier leeg om de samenvatting te zien. Klik op een fout, vul de velden in en verstuur opnieuw.`}),`
`,S.jsx(t,{of:d}),`
`,S.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,S.jsx(r.p,{children:`Een formulier na een mislukte verzending: de fouten staan boven het formulier en bij de velden.`}),`
`,S.jsx(t,{of:y}),`
`,S.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[`Het blok is een groep (`,S.jsx(r.code,{children:`role="group"`}),`) met de inhoud die de app meegeeft als naam. Geef daarom alleen de kop mee. Kies het niveau van de kop dat in de pagina past.`]}),`
`,S.jsxs(r.li,{children:[`Het blok heeft `,S.jsx(r.code,{children:`tabindex="-1"`}),`: `,S.jsx(r.code,{children:`focus()`}),` kan erheen, maar Tab slaat het over. De focusring is ook na een klik op de verstuurknop zichtbaar.`]}),`
`,S.jsxs(r.li,{children:[`Het component is geen live region. De focus laat de schermlezer de samenvatting lezen, en met een live region hoort de bezoeker alles twee keer. Zet er zelf ook geen `,S.jsx(r.code,{children:`role="alert"`}),` op.`]}),`
`,S.jsxs(r.li,{children:[`Elke fout is een echte link met `,S.jsx(r.code,{children:`href="#<fieldId>"`}),`. Een gewone klik en Enter volgt het component zelf, want met `,S.jsx(r.code,{children:`<base href>`}),` gaat zo'n link naar een andere pagina. Ctrl-, Cmd-, Shift- en middelste klik blijven van de browser.`]}),`
`,S.jsxs(r.li,{children:[`Het component scrollt zonder animatie, ook als de app `,S.jsx(r.code,{children:`scroll-behavior: smooth`}),` zet.`]}),`
`,S.jsxs(r.li,{children:[`Bij een radio button of checkbox in een `,S.jsx(r.code,{children:`fieldset`}),` komt de hele groep in beeld, anders het label van het veld. Staat er iets vast bovenaan de pagina, zoals een header, zet dan `,S.jsx(r.code,{children:`scroll-padding-block-start`}),` op `,S.jsx(r.code,{children:`html`}),`, zodat het label niet eronder valt.`]}),`
`,S.jsx(r.li,{children:`Zorg dat de paginatitel na een mislukte verzending ook zegt dat er fouten zijn, bijvoorbeeld "Fout: uw gegevens".`}),`
`]}),`
`,S.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,S.jsx(r.p,{children:`De samenvatting volgt de breedte van zijn container. Lange meldingen en woorden lopen door op de volgende regel. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,S.jsx(t,{of:l}),`
`,S.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,S.jsx(r.p,{children:`De error summary gebruikt voor zichzelf alleen basis-tokens, voor de ronding en de focusring. Kleur, icoon en ruimte komen van de Alert, de links van Link en de lijst van Unordered list.`}),`
`,S.jsx(t,{of:x,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var S;function init_error_summary(){return(init_error_summary=e((()=>{S=o(),c(),r(),_()})))()}init_error_summary();export{MDXContent as default};