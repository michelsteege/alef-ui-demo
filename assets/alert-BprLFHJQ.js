import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./alert.stories-BDT9blnl.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(a,{of:f}),`
`,y.jsx(i,{}),`
`,y.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsx(r.p,{children:`Een alert is een melding in een licht gekleurd blok, met een icoon dat bij de soort past. De app levert de inhoud: een kop, alinea's en links. De alert zorgt voor de kleur, het icoon en de ruimte.`}),`
`,y.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`import { Alert } from 'alef-ui/alert';
import { Heading } from 'alef-ui/heading';
import { Paragraph } from 'alef-ui/paragraph';
`})}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<alef-alert status="warning">
  <h2 alef-heading appearance="level-4">Controleer uw rekeningnummer</h2>
  <p alef-paragraph>Geef uw rekeningnummer door vóór 1 april.</p>
</alef-alert>
`})}),`
`,y.jsxs(r.p,{children:[`Elk onderdeel van de inhoud is een eigen element. De onderdelen staan onder elkaar, met de ruimte uit het thema. Zet lopende tekst met een link erin dus in een alinea, anders komen de tekst en de link op aparte regels. Kies het niveau van de kop (`,y.jsx(r.code,{children:`h2`}),`, `,y.jsx(r.code,{children:`h3`}),`) dat in de pagina past, en het uiterlijk met `,y.jsx(r.code,{children:`appearance`}),`.`]}),`
`,y.jsx(r.p,{children:`De alert heeft geen eigen marge: de ruimte eromheen geeft de layout, zoals een Stack.`}),`
`,y.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Voor informatie die voor de hele pagina of een deel ervan geldt, zoals een storing of een termijn.`}),`
`,y.jsx(r.li,{children:`Om te melden hoe een actie is afgelopen, zoals "Uw aangifte is ontvangen".`}),`
`,y.jsx(r.li,{children:`Om te waarschuwen voor iets wat de bezoeker moet doen of controleren.`}),`
`]}),`
`,y.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Voor een fout bij één veld of één groep keuzes: gebruik Form field of Fieldset. Die koppelen de fout aan het veld.`}),`
`,y.jsx(r.li,{children:`Voor een korte status in de tekst of in een tabelrij: gebruik de Status badge.`}),`
`,y.jsx(r.li,{children:`Voor gewone uitleg: gebruik een alinea. Staat alles in een alert, dan valt niets meer op.`}),`
`]}),`
`,y.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:l}),`
`,y.jsx(n,{of:l}),`
`,y.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(r.h3,{id:`status`,children:`Status`}),`
`,y.jsxs(r.p,{children:[`Met `,y.jsx(r.code,{children:`status`}),` kies je de soort: `,y.jsx(r.code,{children:`informative`}),` (de standaard), `,y.jsx(r.code,{children:`positive`}),`, `,y.jsx(r.code,{children:`warning`}),` of `,y.jsx(r.code,{children:`negative`}),`. Elke soort heeft een eigen kleur en een eigen vorm van het icoon: een i in een cirkel, een vinkje in een cirkel, een uitroepteken in een driehoek en een kruis in een cirkel.`]}),`
`,y.jsx(t,{of:u}),`
`,y.jsx(r.h3,{id:`alleen-tekst`,children:`Alleen tekst`}),`
`,y.jsx(r.p,{children:`Een kop is niet verplicht. Een korte melding kan met alleen een alinea.`}),`
`,y.jsx(t,{of:m}),`
`,y.jsx(r.h3,{id:`verschijnt-na-een-actie`,children:`Verschijnt na een actie`}),`
`,y.jsxs(r.p,{children:[`Komt de melding pas na een actie in de pagina, dan zet de app een `,y.jsx(r.code,{children:`role`}),` op de alert, zodat een schermlezer hem voorleest.`]}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(r.h3,{id:`contrast`,children:`Contrast`}),`
`,y.jsx(r.p,{children:`In licht en in donker haalt de tekst minstens 4,5:1 en het icoon minstens 3:1 tegen de achtergrond. Een test in Storybook meet dat voor alle vier de soorten.`}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsx(r.p,{children:`Een waarschuwing boven de gegevens waar hij over gaat.`}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`De alert zet zelf geen `,y.jsx(r.code,{children:`role`}),` en is geen live region. De app weet wanneer de melding verschijnt, de alert niet.`]}),`
`,y.jsxs(r.li,{children:[`Staat de melding er al bij het laden van de pagina, dan is geen `,y.jsx(r.code,{children:`role`}),` nodig. Een schermlezer leest hem in de leesvolgorde.`]}),`
`,y.jsxs(r.li,{children:[`Verschijnt de melding na een actie, dan zet de app `,y.jsx(r.code,{children:`role="status"`}),` op `,y.jsx(r.code,{children:`<alef-alert>`}),` als hij niet dringend is, en `,y.jsx(r.code,{children:`role="alert"`}),` als hij dringend is, zoals een fout. `,y.jsx(r.code,{children:`role="alert"`}),` onderbreekt wat de schermlezer aan het voorlezen is, dus gebruik hem spaarzaam.`]}),`
`,y.jsxs(r.li,{children:[`Een schermlezer leest een `,y.jsx(r.code,{children:`role="status"`}),` die samen met zijn tekst verschijnt niet altijd voor. Test het met de schermlezers die u ondersteunt. Een `,y.jsx(r.code,{children:`<div role="status">`}),` die al in de pagina staat, met de alert erin, is betrouwbaarder.`]}),`
`,y.jsxs(r.li,{children:[`De tekst zelf moet duidelijk maken wat voor melding het is, zoals "Let op:" of "Uw aangifte is ontvangen". Icoon en kleur worden niet voorgelezen: het icoon heeft `,y.jsx(r.code,{children:`aria-hidden="true"`}),`.`]}),`
`,y.jsx(r.li,{children:`De soorten zijn ook zonder kleur te onderscheiden aan de vorm van het icoon.`}),`
`,y.jsx(r.li,{children:`In donker heeft de alert een donkere tint met lichte tekst, net als de Status badge. Een blok is iets lichter dan het vlak waar het op ligt, zodat het zichtbaar blijft.`}),`
`,y.jsxs(r.li,{children:[`Het gele icoon van het thema haalt geen 3:1 op de achtergrond van een waarschuwing (WCAG 1.4.11). Het icoon van `,y.jsx(r.code,{children:`warning`}),` gebruikt daarom `,y.jsx(r.code,{children:`--basis-color-warning-color-document`}),`.`]}),`
`,y.jsx(r.li,{children:`In Windows Hoog contrast valt de achtergrond weg. De alert krijgt dan een rand.`}),`
`]}),`
`,y.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(r.p,{children:`De alert volgt de breedte van zijn container. Het icoon blijft naast de inhoud, tekst loopt door op de volgende regel en een lang woord of adres breekt af. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsxs(r.p,{children:[`De alert gebruikt deze tokens. De lijst komt uit de CSS van het component. De tokens `,y.jsx(r.code,{children:`--utrecht-alert-margin-block-start`}),` en `,y.jsx(r.code,{children:`--utrecht-alert-margin-block-end`}),` gebruikt hij niet, want de ruimte eromheen geeft de layout. Ook `,y.jsx(r.code,{children:`--utrecht-alert-message-row-gap`}),` en `,y.jsx(r.code,{children:`--utrecht-alert-icon-warning-color`}),` gebruikt hij niet.`]}),`
`,y.jsx(t,{of:g,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_alert(){return(init_alert=e((()=>{y=o(),c(),r(),v()})))()}init_alert();export{MDXContent as default};