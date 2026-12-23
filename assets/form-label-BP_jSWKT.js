import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,i as u,n as d,o as f,r as p,t as m}from"./form-label.stories-BV-8lFf-.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return h.jsxs(h.Fragment,{children:[h.jsx(a,{of:l}),`
`,h.jsx(i,{}),`
`,h.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,h.jsxs(r.p,{children:[`Een formulierlabel geeft een veld zijn naam. Het component versterkt het native `,h.jsx(r.code,{children:`label`}),`-element met het lettertype, het gewicht en de kleur uit het thema. Het label van een vinkje of keuzerondje is lichter dan het label van een tekstveld.`]}),`
`,h.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,h.jsx(r.pre,{children:h.jsx(r.code,{className:`language-ts`,children:`import { FormLabel } from 'alef-ui/form-label';
`})}),`
`,h.jsx(r.pre,{children:h.jsx(r.code,{className:`language-html`,children:`<label alef-form-label for="naam">Naam</label>
<input id="naam" name="naam" />

<input type="checkbox" id="nieuwsbrief" name="nieuwsbrief" />
<label alef-form-label type="checkbox" for="nieuwsbrief">Ik wil de nieuwsbrief ontvangen</label>
`})}),`
`,h.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,h.jsxs(r.ul,{children:[`
`,h.jsx(r.li,{children:`Bij elk veld van een formulier: een tekstveld, een tekstvlak, een keuzelijst, een vinkje of een keuzerondje.`}),`
`,h.jsxs(r.li,{children:[`Met `,h.jsx(r.code,{children:`type="checkbox"`}),` of `,h.jsx(r.code,{children:`type="radio"`}),` als het label naast het vinkje of keuzerondje staat.`]}),`
`]}),`
`,h.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,h.jsxs(r.ul,{children:[`
`,h.jsxs(r.li,{children:[`Voor de titel van een groep velden, zoals een groep keuzerondjes: gebruik een `,h.jsx(r.code,{children:`fieldset`}),` met een `,h.jsx(r.code,{children:`legend`}),`.`]}),`
`,h.jsx(r.li,{children:`Voor tekst die niets met een veld te maken heeft: gebruik een alinea (Paragraph).`}),`
`]}),`
`,h.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,h.jsx(t,{of:d}),`
`,h.jsx(n,{of:d}),`
`,h.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,h.jsx(r.h3,{id:`bij-checkbox-of-radio`,children:`Bij checkbox of radio`}),`
`,h.jsxs(r.p,{children:[`Met `,h.jsx(r.code,{children:`type="checkbox"`}),` of `,h.jsx(r.code,{children:`type="radio"`}),` krijgt het label het gewicht en de kleur van het label naast een vinkje of keuzerondje. In dit voorbeeld staan nog gewone, onopgemaakte invoerelementen. De opgemaakte Checkbox en Radio button komen als eigen component.`]}),`
`,h.jsx(t,{of:u}),`
`,h.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,h.jsx(r.p,{children:`Het label staat bij het veld in de voorbeelden van het tekstveld: zie Atoms/Textbox, onder In de praktijk.`}),`
`,h.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,h.jsxs(r.ul,{children:[`
`,h.jsxs(r.li,{children:[`Het element is een native `,h.jsx(r.code,{children:`label`}),`. Koppel het met `,h.jsx(r.code,{children:`for`}),` aan het `,h.jsx(r.code,{children:`id`}),` van het veld, of zet het veld in het label. Dan geeft het label het veld zijn toegankelijke naam.`]}),`
`,h.jsx(r.li,{children:`Een label dat goed gekoppeld is, is ook klikbaar. Bij een vinkje of keuzerondje telt het label mee als doel van WCAG 2.5.8, zodat het klikgebied groter is dan het vinkje zelf.`}),`
`,h.jsx(r.li,{children:`Laat de tekst zeggen wat er ingevuld moet worden. Een placeholder is geen vervanger voor een label.`}),`
`,h.jsx(r.li,{children:`Een label van een uitgeschakeld veld krijgt de kleur voor uitgeschakeld.`}),`
`]}),`
`,h.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,h.jsx(r.p,{children:`Een lang label breekt af op meerdere regels. Bij 320 px en bij 200% zoom loopt er niets over en komt er geen horizontale scrollbalk.`}),`
`,h.jsx(t,{of:m}),`
`,h.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,h.jsx(r.p,{children:`Het label gebruikt deze tokens. De lijst komt uit de CSS van het component. Zet zo'n variabele op een ouder of op het label om die eigenschap te wijzigen.`}),`
`,h.jsx(t,{of:p,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?h.jsx(t,{...e,children:h.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var h;function init_form_label(){return(init_form_label=e((()=>{h=o(),c(),r(),f()})))()}init_form_label();export{MDXContent as default};