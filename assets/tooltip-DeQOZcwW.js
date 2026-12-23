import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./tooltip.stories-DGOLbJ3o.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(a,{of:d}),`
`,b.jsx(i,{}),`
`,b.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,b.jsx(r.p,{children:`Een tooltip is een korte tekst in een ballon bij een knop, link of veld. Hij verschijnt bij hover en bij focus met het toetsenbord. De tooltip is een attribuut op het element: de app levert de tekst.`}),`
`,b.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-ts`,children:`import { Tooltip } from 'alef-ui/tooltip';
import { Button } from 'alef-ui/button';
`})}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-html`,children:`<button alef-button type="button" alef-tooltip="U kunt dit later wijzigen">Opslaan</button>

<button alef-button iconOnly type="button" alef-tooltip="Verwijderen" tooltipAs="label">
  <alef-icon>…</alef-icon>
</button>
`})}),`
`,b.jsx(r.p,{children:`De tekst is platte tekst. Links, knoppen en opmaak kunnen er niet in. Een lege tekst betekent geen tooltip.`}),`
`,b.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Om de naam te tonen van een knop met alleen een icoon.`}),`
`,b.jsx(r.li,{children:`Voor een korte, extra toelichting die niemand nodig heeft om verder te kunnen.`}),`
`]}),`
`,b.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Voor informatie die iemand nodig heeft. Op een aanraakscherm is er geen hover, dus die ziet de tooltip niet. Gebruik de hint van Form field of Fieldset, een Alert of een Accordion.`}),`
`,b.jsx(r.li,{children:`Voor tekst met links of knoppen, of voor lange uitleg: gebruik een Accordion of een Dialog.`}),`
`,b.jsxs(r.li,{children:[`Op een element dat geen focus kan krijgen, zoals gewone tekst of een icoon. Met het toetsenbord komt de tooltip daar niet in beeld. In ontwikkeling geeft de tooltip dan een `,b.jsx(r.code,{children:`console.error`}),`.`]}),`
`,b.jsxs(r.li,{children:[`Op een knop die `,b.jsx(r.code,{children:`disabled`}),` is. Die krijgt geen hover en geen focus. Zet de reden als zichtbare tekst bij de knop.`]}),`
`,b.jsxs(r.li,{children:[`Samen met het attribuut `,b.jsx(r.code,{children:`title`}),`: dan verschijnen er twee.`]}),`
`]}),`
`,b.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,b.jsx(t,{of:u}),`
`,b.jsx(n,{of:u}),`
`,b.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,b.jsx(r.h3,{id:`als-naam-van-een-icoonknop`,children:`Als naam van een icoonknop`}),`
`,b.jsxs(r.p,{children:[`Met `,b.jsx(r.code,{children:`tooltipAs="label"`}),` zet de tooltip de naam van het element (`,b.jsx(r.code,{children:`aria-label`}),`). Gebruik dit voor een knop met alleen een icoon. De standaard is `,b.jsx(r.code,{children:`description`}),`: de tekst komt erbij als beschrijving.`]}),`
`,b.jsx(t,{of:v}),`
`,b.jsx(r.h3,{id:`sneltoets`,children:`Sneltoets`}),`
`,b.jsxs(r.p,{children:[`Heeft het element ook `,b.jsx(r.code,{children:`alef-shortcut`}),` uit `,b.jsx(r.code,{children:`alef-ui/shortcuts`}),`, dan toont de ballon de toetsen achter de tekst: "Opslaan (Ctrl+S)", of "Opslaan (⌘S)" op een Mac. Een schermlezer krijgt ze via `,b.jsx(r.code,{children:`aria-keyshortcuts`}),`, niet in de beschrijving. Zie `,b.jsx(r.a,{href:`?path=/docs/hulpmiddelen-sneltoetsen--docs`,children:`Sneltoetsen`}),`.`]}),`
`,b.jsx(t,{of:g}),`
`,b.jsx(r.h3,{id:`kanten`,children:`Kanten`}),`
`,b.jsxs(r.p,{children:[`Met `,b.jsx(r.code,{children:`tooltipSide`}),` kies je de kant: `,b.jsx(r.code,{children:`block-start`}),` (de standaard), `,b.jsx(r.code,{children:`block-end`}),`, `,b.jsx(r.code,{children:`inline-start`}),` of `,b.jsx(r.code,{children:`inline-end`}),`. Is daar te weinig ruimte, dan komt de ballon aan de andere kant. Is het aan beide kanten te smal, dan komt hij boven of onder het element. Bij een schrijfrichting van rechts naar links draaien begin en einde mee.`]}),`
`,b.jsx(t,{of:_}),`
`,b.jsx(r.h3,{id:`lange-tekst`,children:`Lange tekst`}),`
`,b.jsx(r.p,{children:`De ballon is hoogstens 18rem breed en de tekst vouwt om. Houd de tekst toch kort.`}),`
`,b.jsx(t,{of:f}),`
`,b.jsx(r.h3,{id:`in-een-dialog`,children:`In een Dialog`}),`
`,b.jsx(r.p,{children:`De ballon staat boven de Dialog. De eerste keer Escape sluit alleen de tooltip, de tweede keer de Dialog.`}),`
`,b.jsx(t,{of:m}),`
`,b.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,b.jsx(t,{of:h}),`
`,b.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Bij hover verschijnt de ballon na een korte vertraging, bij focus met het toetsenbord direct.`}),`
`,b.jsx(r.li,{children:`Escape sluit de ballon, zonder de focus te verplaatsen en zonder een Dialog eromheen te sluiten.`}),`
`,b.jsx(r.li,{children:`De muis kan op de ballon gaan staan. Hij blijft tot de muis en de focus allebei weg zijn (WCAG 1.4.13).`}),`
`,b.jsx(r.li,{children:`Klikken of activeren sluit de ballon. Er is altijd hoogstens een tooltip in beeld.`}),`
`,b.jsxs(r.li,{children:[`De beschrijving staat als verborgen tekst in de pagina, gekoppeld met `,b.jsx(r.code,{children:`aria-describedby`}),`. Een schermlezer leest hem daardoor ook als de ballon nog nooit getoond is. Eigen waarden van `,b.jsx(r.code,{children:`aria-describedby`}),` blijven staan. Bindt de app dit attribuut zelf en verandert de waarde later, dan kan de koppeling verdwijnen tot het element weer focus krijgt.`]}),`
`,b.jsxs(r.li,{children:[`Met `,b.jsx(r.code,{children:`tooltipAs="label"`}),` vervangt de tekst een eigen `,b.jsx(r.code,{children:`aria-label`}),` van het element. Gebruik daarnaast geen `,b.jsx(r.code,{children:`aria-labelledby`}),`, want dat gaat voor.`]}),`
`,b.jsxs(r.li,{children:[`De ballon heeft `,b.jsx(r.code,{children:`role="tooltip"`}),`. Zet geen informatie in de tooltip die nergens anders staat en die iemand nodig heeft.`]}),`
`,b.jsx(r.li,{children:`Bij de voorkeur voor minder beweging verschijnt de ballon zonder overgang. In Windows Hoog contrast krijgt hij een rand.`}),`
`]}),`
`,b.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,b.jsx(r.p,{children:`De ballon blijft binnen het venster: hij schuift opzij of gaat naar de andere kant, en de tekst vouwt om. Bij scrollen beweegt hij mee. Is het element uit beeld, dan sluit hij.`}),`
`,b.jsx(t,{of:l}),`
`,b.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,b.jsx(r.p,{children:`De tooltip gebruikt deze tokens. Hij heeft geen eigen tokens en geen marge.`}),`
`,b.jsx(t,{of:p,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var b;function init_tooltip(){return(init_tooltip=e((()=>{b=o(),c(),r(),y()})))()}init_tooltip();export{MDXContent as default};