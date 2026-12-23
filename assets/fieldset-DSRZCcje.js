import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,h as p,i as m,l as h,m as g,n as _,o as v,p as y,r as b,s as x,t as S,u as C}from"./fieldset.stories-BJedSlmw.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return w.jsxs(w.Fragment,{children:[w.jsx(a,{of:g}),`
`,w.jsx(i,{}),`
`,w.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,w.jsxs(r.p,{children:[`Een fieldset zet een groep bij elkaar horende keuzes onder een vraag: een legend, een hint, een foutmelding en de opties. Het rendert een echte `,w.jsx(r.code,{children:`<fieldset>`}),` met een `,w.jsx(r.code,{children:`<legend>`}),`, en koppelt de aria zelf, zodat een app daar niets van hoeft te onthouden. Het gebruikt de atoms Checkbox, Radio button, Switch en Form label.`]}),`
`,w.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,w.jsx(r.pre,{children:w.jsx(r.code,{className:`language-ts`,children:`import { Fieldset } from 'alef-ui/fieldset';
import { RadioButton } from 'alef-ui/radio-button';
import { FormLabel } from 'alef-ui/form-label';
`})}),`
`,w.jsx(r.pre,{children:w.jsx(r.code,{className:`language-html`,children:`<alef-fieldset legend="Hoe wilt u bericht ontvangen?" [error]="keuzeFout">
  <div>
    <input type="radio" alef-radio-button id="post" name="bericht" value="post" />
    <label alef-form-label type="radio" for="post">Per post</label>
  </div>
  <div>
    <input type="radio" alef-radio-button id="email" name="bericht" value="email" />
    <label alef-form-label type="radio" for="email">Per e-mail</label>
  </div>
</alef-fieldset>
`})}),`
`,w.jsxs(r.p,{children:[`De opties zijn de inhoud van de fieldset: elk een `,w.jsx(r.code,{children:`input[alef-checkbox]`}),` of `,w.jsx(r.code,{children:`input[alef-radio-button]`}),` met zijn eigen label, zoals op de pagina's van die atoms staat. De legend staat niet in de inhoud: hij komt uit `,w.jsx(r.code,{children:`legend`}),`. De opties staan onder elkaar, met de ruimte die het thema voor een formulierveld geeft.`]}),`
`,w.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,w.jsxs(r.ul,{children:[`
`,w.jsx(r.li,{children:`Voor een groep keuzerondjes: één keuze uit meerdere opties.`}),`
`,w.jsx(r.li,{children:`Voor een groep vinkjes: geen, één of meer keuzes.`}),`
`,w.jsx(r.li,{children:`Voor één vinkje met een foutmelding, zoals "akkoord met de voorwaarden": zet het in een fieldset met één optie. De vraag is de legend, en de fout hoort bij de vraag.`}),`
`]}),`
`,w.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,w.jsxs(r.ul,{children:[`
`,w.jsx(r.li,{children:`Voor een tekstveld, tekstvlak of keuzelijst: gebruik Form field. Een checkbox of radio button kan niet in een Form field: het label staat bij een vinkje achter het veld.`}),`
`,w.jsx(r.li,{children:`Voor een groep zonder gemeenschappelijke vraag: een fieldset zonder vraag heeft geen betekenis. Zet de velden dan los neer.`}),`
`]}),`
`,w.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,w.jsx(t,{of:x}),`
`,w.jsx(n,{of:x}),`
`,w.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,w.jsx(r.h3,{id:`hint`,children:`Hint`}),`
`,w.jsx(r.p,{children:`Een hint is een korte uitleg bij de groep. Een schermlezer leest hem voor bij de groep.`}),`
`,w.jsx(t,{of:f}),`
`,w.jsx(r.h3,{id:`foutmelding`,children:`Foutmelding`}),`
`,w.jsxs(r.p,{children:[`Zolang `,w.jsx(r.code,{children:`error`}),` gevuld is, is de groep ongeldig: de fieldset zet `,w.jsx(r.code,{children:`aria-invalid="true"`}),` op elk vinkje en elk keuzerondje erin, en toont de foutmelding met een rand aan de beginkant. De rand is niet het enige teken: de tekst staat bij de groep. Is `,w.jsx(r.code,{children:`error`}),` leeg, dan verdwijnt de foutmelding en haalt de fieldset `,w.jsx(r.code,{children:`aria-invalid`}),` weer weg. Een `,w.jsx(r.code,{children:`aria-invalid`}),` dat de app zelf op een optie zette, blijft staan.`]}),`
`,w.jsx(t,{of:d}),`
`,w.jsx(r.h3,{id:`hint-en-foutmelding`,children:`Hint en foutmelding`}),`
`,w.jsxs(r.p,{children:[`De volgorde is legend, hint, foutmelding, opties. Dat is dezelfde volgorde als bij NL Design System. De bezoeker leest de fout dan voordat hij opnieuw kiest. Een schermlezer leest de hint en de fout bij de groep voor, via `,w.jsx(r.code,{children:`aria-describedby`}),` op de `,w.jsx(r.code,{children:`<fieldset>`}),`.`]}),`
`,w.jsx(t,{of:y}),`
`,w.jsx(r.h3,{id:`radiogroep`,children:`Radiogroep`}),`
`,w.jsxs(r.p,{children:[`Geef alle keuzerondjes dezelfde `,w.jsx(r.code,{children:`name`}),`. De pijltjestoetsen werken dan native binnen de groep: de browser verplaatst de focus en de keuze, en Tab verlaat de groep. De fieldset voegt daar niets aan toe.`]}),`
`,w.jsx(t,{of:l}),`
`,w.jsx(r.h3,{id:`checkboxgroep`,children:`Checkboxgroep`}),`
`,w.jsxs(r.p,{children:[`Bij vinkjes kiest de bezoeker geen, één of meer opties. Elk vinkje heeft zijn eigen `,w.jsx(r.code,{children:`name`}),` en `,w.jsx(r.code,{children:`id`}),`.`]}),`
`,w.jsx(t,{of:S}),`
`,w.jsx(r.h3,{id:`filterlijst`,children:`Filterlijst`}),`
`,w.jsxs(r.p,{children:[`Een vakje met `,w.jsx(r.code,{children:`alef-check-all`}),` uit `,w.jsx(r.code,{children:`alef-ui/checkbox`}),` kiest alles of maakt alles leeg. Bij een deel toont het een streepje. De opties springen iets in, zodat duidelijk is dat ze erbij horen. Zoekt de bezoeker in de lijst, dan gaat het vakje alleen over wat in beeld is, en zegt het label dat ook. Andere keuzes blijven staan.`]}),`
`,w.jsx(t,{of:_}),`
`,w.jsx(r.h3,{id:`schakelaars`,children:`Schakelaars`}),`
`,w.jsx(r.p,{children:`Voor instellingen die meteen werken, zoals meldingen aan of uit.`}),`
`,w.jsx(t,{of:u}),`
`,w.jsx(r.h3,{id:`eén-vinkje-met-een-fout`,children:`Eén vinkje met een fout`}),`
`,w.jsx(r.p,{children:`Een vinkje met een foutmelding, zoals "akkoord met de voorwaarden", past niet in Form field. Zet het in een fieldset met één optie. De legend is de vraag of het onderwerp, het label bij het vinkje is de stelling.`}),`
`,w.jsx(t,{of:v}),`
`,w.jsx(r.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,w.jsxs(r.p,{children:[`Bind `,w.jsx(r.code,{children:`[error]`}),` aan de status van de control, zoals `,w.jsx(r.code,{children:`keuze.invalid && keuze.touched`}),`. De fout verschijnt na het versturen zonder keuze en verdwijnt weer na een keuze. De molecule zelf kent `,w.jsx(r.code,{children:`@angular/forms`}),` niet: het is een gewone string.`]}),`
`,w.jsx(t,{of:C}),`
`,w.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,w.jsx(r.p,{children:`Een formulier met een radiogroep, een checkboxgroep met een fout en één vinkje met een fout.`}),`
`,w.jsx(t,{of:m}),`
`,w.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,w.jsxs(r.ul,{children:[`
`,w.jsxs(r.li,{children:[`De fieldset rendert een echte `,w.jsx(r.code,{children:`<fieldset>`}),` met een `,w.jsx(r.code,{children:`<legend>`}),` als eerste kind. De toegankelijke naam van de groep (`,w.jsx(r.code,{children:`role="group"`}),`) is de tekst van `,w.jsx(r.code,{children:`legend`}),`.`]}),`
`,w.jsxs(r.li,{children:[`De hint en de foutmelding staan bij de groep via `,w.jsx(r.code,{children:`aria-describedby`}),` op de `,w.jsx(r.code,{children:`<fieldset>`}),`.`]}),`
`,w.jsxs(r.li,{children:[w.jsx(r.code,{children:`aria-invalid="true"`}),` staat op elke checkbox en elke radio button in de groep zolang `,w.jsx(r.code,{children:`error`}),` gevuld is. De fieldset haalt het weg als hij het zelf heeft gezet.`]}),`
`,w.jsx(r.li,{children:`Pijltjestoetsen in een radiogroep en Spatie bij een vinkje zijn native: de fieldset breekt ze niet.`}),`
`,w.jsxs(r.li,{children:[`De tekst is van de app: `,w.jsx(r.code,{children:`legend`}),`, `,w.jsx(r.code,{children:`hint`}),` en `,w.jsx(r.code,{children:`error`}),` zijn strings. Er komt geen vast voorvoegsel zoals "Fout:" bij, omdat de bibliotheek ook voor andere talen en diensten is, en `,w.jsx(r.code,{children:`aria-invalid`}),` de toestand al meldt. Een rijke foutmelding met een link kan later komen, met content projection.`]}),`
`,w.jsx(r.li,{children:`De foutmelding is niet alleen kleur: er staat tekst bij de groep, en de rand aan de beginkant is een extra teken. De tekst haalt in licht en in donker minstens 4,5:1 (WCAG 1.4.3). Dat meet een test in Storybook.`}),`
`,w.jsx(r.li,{children:`De foutmelding is geen live region. Een schermlezer leest hem bij de groep, niet op het moment dat hij verschijnt. Zet bij het versturen de focus op de eerste optie van de groep met een fout, of geef een samenvatting boven het formulier.`}),`
`,w.jsxs(r.li,{children:[`Staat er geen Checkbox, Radio button of Switch in de fieldset, dan meldt hij dat eenmalig met `,w.jsx(r.code,{children:`console.error`}),`, in dev-modus.`]}),`
`]}),`
`,w.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,w.jsx(r.p,{children:`De fieldset is een blok dat de breedte van zijn container volgt, en heeft geen vaste minimumbreedte. De legend, de hint en de foutmelding lopen door op de volgende regel. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,w.jsx(t,{of:b}),`
`,w.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,w.jsxs(r.p,{children:[`De fieldset gebruikt deze tokens. De lijst komt uit de CSS van het component. Het token `,w.jsx(r.code,{children:`--utrecht-form-field-description-margin-block-start`}),` gebruikt hij niet: de waarde in het thema is `,w.jsx(r.code,{children:`-var(...)`}),`, en dat is geen geldige CSS. De ruimte tussen de opties is `,w.jsx(r.code,{children:`--utrecht-form-field-margin-block-end`}),`.`]}),`
`,w.jsx(t,{of:h,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?w.jsx(t,{...e,children:w.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var w;function init_fieldset(){return(init_fieldset=e((()=>{w=o(),c(),r(),p()})))()}init_fieldset();export{MDXContent as default};