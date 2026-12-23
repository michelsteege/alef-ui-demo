import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./dialog.stories-BBiZjz7u.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(a,{of:y}),`
`,b.jsx(i,{}),`
`,b.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,b.jsx(r.p,{children:`Een dialog is een venster over de pagina heen, in het midden of als paneel aan de zijkant of onderaan. Zolang het open is, is de pagina erachter niet te gebruiken en schuift zij niet mee. Het venster heeft een titel, een sluitknop, inhoud van de app en eventueel een rij knoppen.`}),`
`,b.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-ts`,children:`import { Dialog } from 'alef-ui/dialog';
import { Button } from 'alef-ui/button';
`})}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-html`,children:`<button alef-button type="button" (click)="open = true">Aangifte versturen</button>

<alef-dialog [(open)]="open" heading="Aangifte versturen?" closeLabel="Sluiten">
  <p>Na het versturen kunt u de aangifte niet meer wijzigen.</p>
  <button alef-dialog-actions alef-button type="button" (click)="send()">Versturen</button>
</alef-dialog>
`})}),`
`,b.jsxs(r.p,{children:[`De app geeft de titel (`,b.jsx(r.code,{children:`heading`}),`) en de naam van de sluitknop (`,b.jsx(r.code,{children:`closeLabel`}),`). Zet op elke knop voor de rij onderaan het attribuut `,b.jsx(r.code,{children:`alef-dialog-actions`}),`, als direct kind van `,b.jsx(r.code,{children:`<alef-dialog>`}),`.`]}),`
`,b.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Een modal (in het midden): als de bezoeker eerst moet kiezen of bevestigen voordat hij verder kan, of voor een kort formulier.`}),`
`,b.jsxs(r.li,{children:[`Een zijpaneel (`,b.jsx(r.code,{children:`start`}),` of `,b.jsx(r.code,{children:`end`}),`): voor instellingen of filters die bij de pagina horen en meer hoogte nodig hebben.`]}),`
`,b.jsxs(r.li,{children:[`Een paneel onderaan (`,b.jsx(r.code,{children:`bottom`}),`): voor een paar keuzes, ook goed bereikbaar op een smal scherm.`]}),`
`]}),`
`,b.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Voor een melding: gebruik Alert. Die blokkeert niets.`}),`
`,b.jsx(r.li,{children:`Voor details naast een tabel waar iemand moet doorwerken: dit venster blokkeert de pagina. Een paneel dat de pagina bruikbaar laat, bestaat nog niet.`}),`
`,b.jsx(r.li,{children:`Voor een lange taak of een formulier met meer stappen: maak er een eigen pagina van.`}),`
`,b.jsx(r.li,{children:`Om tekst uit te klappen: gebruik Accordion.`}),`
`,b.jsx(r.li,{children:`Open niet vanuit een venster nog een venster. De bezoeker raakt dan de weg kwijt.`}),`
`]}),`
`,b.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,b.jsx(t,{of:u}),`
`,b.jsx(n,{of:u}),`
`,b.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,b.jsx(r.h3,{id:`plaats`,children:`Plaats`}),`
`,b.jsxs(r.p,{children:[`Met `,b.jsx(r.code,{children:`placement`}),` kies je `,b.jsx(r.code,{children:`center`}),` (de standaard), `,b.jsx(r.code,{children:`start`}),`, `,b.jsx(r.code,{children:`end`}),` of `,b.jsx(r.code,{children:`bottom`}),`. `,b.jsx(r.code,{children:`start`}),` en `,b.jsx(r.code,{children:`end`}),` volgen de leesrichting.`]}),`
`,b.jsx(t,{of:h}),`
`,b.jsx(r.h3,{id:`met-knoppen`,children:`Met knoppen`}),`
`,b.jsx(r.p,{children:`De rij onderaan vouwt om als er te weinig ruimte is. Zonder knoppen is er geen rij.`}),`
`,b.jsx(t,{of:v}),`
`,b.jsx(r.h3,{id:`formulier-erin`,children:`Formulier erin`}),`
`,b.jsxs(r.p,{children:[`Een knop onderaan verstuurt het formulier met het attribuut `,b.jsx(r.code,{children:`form`}),`. Sluiten via de achtergrond staat uit, zodat de invoer niet per ongeluk weg is. De inhoud blijft na sluiten bestaan: maak het formulier zelf leeg als dat nodig is.`]}),`
`,b.jsx(t,{of:g}),`
`,b.jsx(r.h3,{id:`sluit-via-achtergrond`,children:`Sluit via achtergrond`}),`
`,b.jsxs(r.p,{children:[`Met `,b.jsx(r.code,{children:`closeOnBackdrop`}),` sluit ook een klik op de achtergrond. Gebruik dit alleen als er niets verloren kan gaan.`]}),`
`,b.jsx(t,{of:m}),`
`,b.jsx(r.h3,{id:`lange-inhoud`,children:`Lange inhoud`}),`
`,b.jsx(r.p,{children:`De inhoud schuift binnen het venster. De titel, de sluitknop en de knoppen blijven staan.`}),`
`,b.jsx(t,{of:f}),`
`,b.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,b.jsx(r.p,{children:`Filters in een paneel aan het einde.`}),`
`,b.jsx(t,{of:_}),`
`,b.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsxs(r.li,{children:[`Het component gebruikt de `,b.jsx(r.code,{children:`<dialog>`}),` van de browser met `,b.jsx(r.code,{children:`showModal()`}),`. De focus blijft in het venster en de rest van de pagina is niet bereikbaar, ook niet voor een schermlezer.`]}),`
`,b.jsxs(r.li,{children:[`De titel is een `,b.jsx(r.code,{children:`h2`}),` en de naam van het venster.`]}),`
`,b.jsxs(r.li,{children:[`Bij het openen gaat de focus naar de sluitknop, het eerste onderdeel. Zo staat het venster aan het begin, ook bij lange inhoud. Zet `,b.jsx(r.code,{children:`autofocus`}),` op een eigen element als de focus ergens anders moet beginnen, zoals het eerste veld.`]}),`
`,b.jsxs(r.li,{children:[`Escape en de sluitknop sluiten het venster. `,b.jsx(r.code,{children:`open`}),` wordt dan `,b.jsx(r.code,{children:`false`}),`. Vraagt u om bevestiging voordat iets verloren gaat, doe dat dan in de inhoud: Escape houdt u niet tegen.`]}),`
`,b.jsx(r.li,{children:`Na het sluiten gaat de focus terug naar het element dat het venster opende. Safari en Firefox op macOS geven een knop geen focus bij een muisklik; dan is er niets om naar terug te gaan.`}),`
`,b.jsx(r.li,{children:`Past de inhoud niet, dan komt het schuivende deel in de tabvolgorde, zodat het met de pijltoetsen schuift.`}),`
`,b.jsx(r.li,{children:`Een paneel schuift in vanaf zijn kant, een modal vervaagt in en schuift iets omhoog. Bij het sluiten gaat dat sneller terug. Bij verminderde beweging en in een browser die dit niet kent, staat het venster er meteen. In Windows Hoog contrast heeft het venster een rand.`}),`
`]}),`
`,b.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,b.jsx(r.p,{children:`Bij 320 bij 400 px en bij 200% zoom past het venster in beeld. De inhoud schuift, de knoppen vouwen om. Is er zelfs voor titel en knoppen te weinig hoogte, dan schuift het hele venster.`}),`
`,b.jsx(t,{of:l}),`
`,b.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,b.jsxs(r.p,{children:[`De lijst komt uit de CSS van het component. De tokens `,b.jsx(r.code,{children:`--utrecht-drawer-max-inline-size`}),` en `,b.jsx(r.code,{children:`--utrecht-drawer-max-block-size`}),` gebruikt de dialog niet: die maten (16rem en 15rem) zijn te klein, hij gebruikt de trappen `,b.jsx(r.code,{children:`--alef-column-*`}),`. Ook `,b.jsx(r.code,{children:`--utrecht-drawer-z-index`}),` (een `,b.jsx(r.code,{children:`<dialog>`}),` ligt vanzelf bovenaan), `,b.jsx(r.code,{children:`--utrecht-drawer-border-width`}),` (die staat op nul, en in donker is een rand nodig) en `,b.jsx(r.code,{children:`--utrecht-backdrop-color`}),` gebruikt hij niet. De achtergrond is in donker even donker als in licht.`]}),`
`,b.jsx(t,{of:p,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var b;function init_dialog(){return(init_dialog=e((()=>{b=o(),c(),r(),d()})))()}init_dialog();export{MDXContent as default};