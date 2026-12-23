import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./form-field.stories-yu4nZAN6.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(a,{of:f}),`
`,S.jsx(i,{}),`
`,S.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,S.jsx(r.p,{children:`Een formulierveld zet een label, een hint, een foutmelding en een veld bij elkaar. Het koppelt de ids en de aria-attributen zelf, zodat een app daar niets van hoeft te onthouden. Het is de eerste molecule: het gebruikt de atoms Form label, Textbox, Textarea, Select en File input.`}),`
`,S.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-ts`,children:`import { FormField } from 'alef-ui/form-field';
import { Textbox } from 'alef-ui/textbox';
`})}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-html`,children:`<alef-form-field
  label="E-mailadres"
  hint="We sturen de bevestiging naar dit adres."
  [error]="emailFout"
>
  <input alef-textbox type="email" autocomplete="email" [formControl]="email" />
</alef-form-field>
`})}),`
`,S.jsxs(r.p,{children:[`Het veld is de inhoud van het formulierveld: een `,S.jsx(r.code,{children:`input[alef-textbox]`}),`, een `,S.jsx(r.code,{children:`textarea[alef-textarea]`}),` of een `,S.jsx(r.code,{children:`select[alef-select]`}),`. Het label staat niet in de inhoud: het komt uit `,S.jsx(r.code,{children:`label`}),`.`]}),`
`,S.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor elk tekstveld, tekstvlak of elke keuzelijst met een label, en eventueel een hint of foutmelding. Zo is het label altijd gekoppeld, en zijn hint en fout altijd bij het veld te horen.`}),`
`,S.jsxs(r.li,{children:[`Als een formulier uit Angular forms komt en de fout van de status van de control afhangt: bind `,S.jsx(r.code,{children:`[error]`}),` aan die status.`]}),`
`]}),`
`,S.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor een checkbox of radio button: dat kan niet in een formulierveld. Het label staat bij een vinkje achter het veld, en een fout hoort bij de vraag. Zet één vinkje met een foutmelding, zoals "akkoord met de voorwaarden", in een Fieldset met één optie.`}),`
`,S.jsx(r.li,{children:`Voor een groep velden bij één vraag: gebruik een Fieldset.`}),`
`,S.jsxs(r.li,{children:[`Als je maar één los veld nodig hebt zonder hint en fout, en je het label zelf wilt plaatsen: gebruik de losse atoms Form label en Textbox, zoals op hun pagina's staat. Je koppelt dan `,S.jsx(r.code,{children:`for`}),`, `,S.jsx(r.code,{children:`id`}),` en `,S.jsx(r.code,{children:`aria-describedby`}),` zelf.`]}),`
`]}),`
`,S.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,S.jsx(t,{of:p}),`
`,S.jsx(n,{of:p}),`
`,S.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,S.jsx(r.h3,{id:`hint`,children:`Hint`}),`
`,S.jsx(r.p,{children:`Een hint is een korte uitleg bij het veld, zoals de vorm van de invoer. Een schermlezer leest hem voor bij het veld.`}),`
`,S.jsx(t,{of:x}),`
`,S.jsx(r.h3,{id:`foutmelding`,children:`Foutmelding`}),`
`,S.jsxs(r.p,{children:[`Zolang `,S.jsx(r.code,{children:`error`}),` gevuld is, is het veld ongeldig: het formulierveld zet `,S.jsx(r.code,{children:`aria-invalid="true"`}),` op het veld, en toont de foutmelding met een rand aan de beginkant. De rand is niet het enige teken: de tekst staat bij het veld. Is `,S.jsx(r.code,{children:`error`}),` leeg, dan verdwijnt de foutmelding en haalt het formulierveld `,S.jsx(r.code,{children:`aria-invalid`}),` weer weg.`]}),`
`,S.jsx(t,{of:u}),`
`,S.jsx(r.h3,{id:`hint-en-foutmelding`,children:`Hint en foutmelding`}),`
`,S.jsxs(r.p,{children:[`De volgorde is label, hint, foutmelding, veld. Dat is dezelfde volgorde als bij NL Design System. De bezoeker leest de fout dan voordat hij het veld opnieuw invult. Een schermlezer leest de hint en de fout bij het veld voor, via `,S.jsx(r.code,{children:`aria-describedby`}),`.`]}),`
`,S.jsx(t,{of:d}),`
`,S.jsx(r.h3,{id:`tekstvlak-en-keuzelijst`,children:`Tekstvlak en keuzelijst`}),`
`,S.jsx(r.p,{children:`Het formulierveld werkt ook met een Textarea en een Select.`}),`
`,S.jsx(t,{of:l}),`
`,S.jsx(r.h3,{id:`met-een-bestandsveld`,children:`Met een bestandsveld`}),`
`,S.jsx(r.p,{children:`Een File input werkt hetzelfde. Zeg in de hint welke bestanden mogen en hoe groot ze mogen zijn.`}),`
`,S.jsx(t,{of:m}),`
`,S.jsx(r.h3,{id:`eigen-id-en-aria-describedby`,children:`Eigen id en aria-describedby`}),`
`,S.jsxs(r.p,{children:[`Heeft het veld al een `,S.jsx(r.code,{children:`id`}),`, dan gebruikt het formulierveld dat. Anders geeft het veld er een, met een teller (`,S.jsx(r.code,{children:`alef-form-field-1-field`}),`). Die ids kunnen bij SSR en hydration verschillen tussen de server en de browser: zet een vast `,S.jsx(r.code,{children:`id`}),` op het veld als het id stabiel moet zijn. Een `,S.jsx(r.code,{children:`aria-describedby`}),` die al op het veld staat, blijft staan. Het formulierveld voegt de ids van de hint en de foutmelding erbij.`]}),`
`,S.jsx(t,{of:h}),`
`,S.jsx(r.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,S.jsxs(r.p,{children:[`Bind `,S.jsx(r.code,{children:`[error]`}),` aan de status van de control. De fout verschijnt na een ongeldige invoer en verdwijnt weer na een geldige. De molecule zelf kent `,S.jsx(r.code,{children:`@angular/forms`}),` niet: het is een gewone string.`]}),`
`,S.jsx(t,{of:y}),`
`,S.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,S.jsxs(r.p,{children:[`Een formulier met een naam, een postcode met hint en een opmerking. Alle velden hebben hun eigen label, en de postcode toont een fout. Het formulierveld heeft geen buitenmarge, net als de fieldset: zet velden in een `,S.jsx(r.code,{children:`alef-stack`}),` voor de ruimte ertussen.`]}),`
`,S.jsx(t,{of:v}),`
`,S.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[`Het formulierveld rendert een `,S.jsx(r.code,{children:`<label>`}),` met `,S.jsx(r.code,{children:`for`}),` naar het veld. De toegankelijke naam van het veld is de tekst van `,S.jsx(r.code,{children:`label`}),`.`]}),`
`,S.jsxs(r.li,{children:[`De hint en de foutmelding staan bij het veld via `,S.jsx(r.code,{children:`aria-describedby`}),`. Een bestaande `,S.jsx(r.code,{children:`aria-describedby`}),` blijft.`]}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`aria-invalid="true"`}),` staat op het veld zolang `,S.jsx(r.code,{children:`error`}),` gevuld is. Is `,S.jsx(r.code,{children:`error`}),` leeg, dan haalt het formulierveld het weg als het formulierveld het zelf heeft gezet.`]}),`
`,S.jsxs(r.li,{children:[`De tekst is van de app: `,S.jsx(r.code,{children:`label`}),`, `,S.jsx(r.code,{children:`hint`}),` en `,S.jsx(r.code,{children:`error`}),` zijn strings. Er komt geen vast voorvoegsel zoals "Fout:" bij, omdat de bibliotheek ook voor andere talen en diensten is, en `,S.jsx(r.code,{children:`aria-invalid`}),` de toestand al meldt. Een rijke foutmelding met een link kan later komen, met content projection.`]}),`
`,S.jsx(r.li,{children:`De foutmelding is niet alleen kleur: er staat tekst bij het veld, en de rand aan de beginkant is een extra teken. De tekst haalt in licht en in donker minstens 4,5:1 (WCAG 1.4.3). Dat meet een test in Storybook.`}),`
`,S.jsx(r.li,{children:`De foutmelding is geen live region. Een schermlezer leest hem bij het veld, niet op het moment dat hij verschijnt. Zet bij het versturen de focus op het eerste veld met een fout, of geef een samenvatting boven het formulier.`}),`
`,S.jsx(r.li,{children:`Een veld met label, hint en fout haalt het aanwijsdoel van het veld zelf (WCAG 2.5.8): het label is een klikdoel.`}),`
`]}),`
`,S.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,S.jsx(r.p,{children:`Het formulierveld is een blok dat de breedte van zijn container volgt. Het label, de hint en de foutmelding lopen door op de volgende regel. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,S.jsx(t,{of:b}),`
`,S.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,S.jsxs(r.p,{children:[`Het formulierveld gebruikt deze tokens. De lijst komt uit de CSS van het component. Het token `,S.jsx(r.code,{children:`--utrecht-form-field-description-margin-block-start`}),` gebruikt het niet: de waarde in het thema is `,S.jsx(r.code,{children:`-var(...)`}),`, en dat is geen geldige CSS.`]}),`
`,S.jsx(t,{of:g,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var S;function init_form_field(){return(init_form_field=e((()=>{S=o(),c(),r(),_()})))()}init_form_field();export{MDXContent as default};