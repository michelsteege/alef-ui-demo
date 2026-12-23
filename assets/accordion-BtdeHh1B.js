import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,d as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./accordion.stories-DO1WYhf8.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(i,{of:v}),`
`,y.jsx(r,{}),`
`,y.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsxs(n.p,{children:[`Een accordion is een titel die je open en dicht klapt, met de inhoud eronder. Hij versterkt één echte `,y.jsx(n.code,{children:`<details>`}),`. De app levert de `,y.jsx(n.code,{children:`<summary>`}),` en de inhoud van het paneel.`]}),`
`,y.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(n.pre,{children:y.jsx(n.code,{className:`language-ts`,children:`import { Accordion } from 'alef-ui/accordion';
`})}),`
`,y.jsx(n.pre,{children:y.jsx(n.code,{className:`language-html`,children:`<details alef-accordion>
  <summary><h3 alef-heading appearance="level-4">Wanneer moet ik aangifte doen?</h3></summary>
  <p alef-paragraph>Vóór 1 mei.</p>
</details>
`})}),`
`,y.jsxs(n.p,{children:[`De `,y.jsx(n.code,{children:`<summary>`}),` komt als eerste. Alles daarna staat in het paneel. Een kop in de summary is niet verplicht. Kies het niveau (`,y.jsx(n.code,{children:`h2`}),`, `,y.jsx(n.code,{children:`h3`}),`) dat in de pagina past, en het uiterlijk met `,y.jsx(n.code,{children:`appearance`}),`.`]}),`
`,y.jsxs(n.p,{children:[`Open en dicht werken zoals bij elke `,y.jsx(n.code,{children:`<details>`}),`: met het attribuut `,y.jsx(n.code,{children:`open`}),` begint hij open, en na elke wissel komt het event `,y.jsx(n.code,{children:`toggle`}),`.`]}),`
`,y.jsx(n.pre,{children:y.jsx(n.code,{className:`language-html`,children:`<details alef-accordion [open]="isOpen" (toggle)="isOpen = $any($event.target).open">…</details>
`})}),`
`,y.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(n.ul,{children:[`
`,y.jsx(n.li,{children:`Voor uitleg die alleen een deel van de bezoekers nodig heeft, zoals veelgestelde vragen.`}),`
`,y.jsx(n.li,{children:`Voor extra informatie die de pagina anders te lang maakt, terwijl de titels samen een overzicht geven.`}),`
`]}),`
`,y.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(n.ul,{children:[`
`,y.jsx(n.li,{children:`Voor een foutmelding: gebruik Form field, Fieldset of de Error summary. Een fout moet zichtbaar zijn.`}),`
`,y.jsx(n.li,{children:`Voor stappen of voorwaarden die iedereen moet lezen: zet ze gewoon in de pagina.`}),`
`,y.jsxs(n.li,{children:[`Voor een menu: gebruik de `,y.jsx(n.a,{href:`?path=/docs/molecules-navigation-bar--docs`,children:`Navigation bar`}),`.`]}),`
`,y.jsx(n.li,{children:`Voor een venster boven de pagina: gebruik de Dialog.`}),`
`]}),`
`,y.jsxs(n.p,{children:[`Zet niets onmisbaars in een dichte accordion. Wie de titel niet opent, ziet de inhoud niet. Zoeken op de pagina (Ctrl+F) vindt niet in elke browser tekst in een dichte `,y.jsx(n.code,{children:`<details>`}),`.`]}),`
`,y.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:g}),`
`,y.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(n.h3,{id:`vooraf-open`,children:`Vooraf open`}),`
`,y.jsxs(n.p,{children:[`Met `,y.jsx(n.code,{children:`open`}),` staat het paneel al open als de pagina laadt.`]}),`
`,y.jsx(t,{of:c}),`
`,y.jsx(n.h3,{id:`met-kop`,children:`Met kop`}),`
`,y.jsx(n.p,{children:`Een kop in de summary zet de titel in de koppenstructuur. Hij krijgt de kleur van de summary en geen eigen marge.`}),`
`,y.jsx(t,{of:f}),`
`,y.jsx(n.h3,{id:`meerdere-onder-elkaar`,children:`Meerdere onder elkaar`}),`
`,y.jsxs(n.p,{children:[`Meerdere accordions zijn gewoon meerdere elementen. Zet ze direct onder elkaar, bijvoorbeeld samen in een `,y.jsx(n.code,{children:`<div>`}),`: dan staat er één lijn tussen. In een Stack met een `,y.jsx(n.code,{children:`gap`}),` blijven het losse blokken.`]}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(n.h3,{id:`eén-tegelijk-open`,children:`Eén tegelijk open`}),`
`,y.jsxs(n.p,{children:[`Geef elementen hetzelfde `,y.jsx(n.code,{children:`name`}),`-attribuut en de browser houdt er hooguit één open. Doe dit alleen als het echt helpt: de bezoeker kan dan niet twee antwoorden vergelijken, en wat hij aan het lezen was klapt ongevraagd dicht, waardoor de pagina verschuift. Een browser die `,y.jsx(n.code,{children:`name`}),` niet kent, laat er gewoon meer tegelijk open.`]}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(n.h3,{id:`links-in-het-paneel`,children:`Links in het paneel`}),`
`,y.jsx(n.p,{children:`Links en velden in een dicht paneel zijn niet bereikbaar met Tab. In een open paneel komen ze direct na de summary.`}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsx(t,{of:m}),`
`,y.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(n.ul,{children:[`
`,y.jsxs(n.li,{children:[`De summary is native: hij krijgt de focus met Tab, opent met Enter en Spatie, en een schermlezer zegt of hij open of dicht is. Het component voegt geen rollen of `,y.jsx(n.code,{children:`aria`}),`-attributen toe.`]}),`
`,y.jsx(n.li,{children:`Niet elke schermlezer houdt een kop in een summary in de koppenlijst: de summary werkt als knop, en sommige combinaties slaan de kop plat tot tekst. Test het met de schermlezers die u ondersteunt, en reken niet op de kop als enige weg naar de inhoud.`}),`
`,y.jsx(n.li,{children:`Zet geen link, knop of veld in de summary. Klikbare dingen in elkaar werken niet met toetsenbord en schermlezer.`}),`
`,y.jsx(n.li,{children:`Het pijltje is versiering en wordt met CSS getekend. Het wijst omlaag als het paneel dicht is en omhoog als het open is, en blijft zichtbaar in Windows Hoog contrast.`}),`
`,y.jsxs(n.li,{children:[`Openen en dichtgaan duurt 150 ms. Een browser zonder `,y.jsx(n.code,{children:`::details-content`}),` en `,y.jsx(n.code,{children:`interpolate-size`}),` doet het direct. Bij verminderde beweging (`,y.jsx(n.code,{children:`prefers-reduced-motion`}),`) ook, en draait het pijltje zonder beweging.`]}),`
`,y.jsx(n.li,{children:`Het klikvlak is de hele breedte en minstens 48 px hoog.`}),`
`]}),`
`,y.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(n.p,{children:`Bij 320 px en bij 200% zoom loopt de titel door op de volgende regel en breekt een lang woord af. Het pijltje houdt zijn maat en het klikvlak groeit mee.`}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsxs(n.p,{children:[`Van de tokens van de bron gebruikt de accordion niet: de marges (`,y.jsx(n.code,{children:`--utrecht-accordion-margin-block-start`}),` en `,y.jsx(n.code,{children:`-end`}),`, `,y.jsx(n.code,{children:`--utrecht-accordion-section-margin-block-start`}),` en `,y.jsx(n.code,{children:`-end`}),`) en `,y.jsx(n.code,{children:`--utrecht-accordion-row-gap`}),`, want de ruimte eromheen geeft de layout. De randen van de knop en het paneel (`,y.jsx(n.code,{children:`--utrecht-accordion-button-border-*`}),` en `,y.jsx(n.code,{children:`--utrecht-accordion-panel-border-*`}),`) gebruikt hij niet: die zijn doorzichtig en zouden in Windows Hoog contrast een tweede lijn geven. De `,y.jsx(n.code,{children:`--utrecht-accordion-button-focus-visible-*`}),`-tokens gebruikt hij niet, want de focus volgt de tokens `,y.jsx(n.code,{children:`--basis-focus-*`}),`.`]}),`
`,y.jsx(t,{of:l,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_accordion(){return(init_accordion=e((()=>{y=a(),s(),n(),u()})))()}init_accordion();export{MDXContent as default};