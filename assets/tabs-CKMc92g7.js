import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./tabs.stories-CUmfCDBS.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(a,{of:d}),`
`,b.jsx(i,{}),`
`,b.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,b.jsx(r.p,{children:`Tabs toont een rij tabbladen met daaronder de inhoud van één tabblad. De app geeft per tabblad de tekst en de inhoud. Het component regelt kiezen, toetsenbord en de koppeling tussen tabblad en paneel.`}),`
`,b.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-ts`,children:`import { AlefTabContent, AlefTabLabel, Tab, Tabs } from 'alef-ui/tabs';
`})}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-html`,children:`<alef-tabs label="Uw gegevens" [(selected)]="tab">
  <alef-tab value="adres" label="Adres">…</alef-tab>
  <alef-tab value="rekening" label="Rekening" disabled>…</alef-tab>
</alef-tabs>
`})}),`
`,b.jsxs(r.p,{children:[b.jsx(r.code,{children:`label`}),` op `,b.jsx(r.code,{children:`alef-tabs`}),` is de naam van de lijst. Elk `,b.jsx(r.code,{children:`alef-tab`}),` heeft een `,b.jsx(r.code,{children:`value`}),`, uniek binnen deze Tabs, en een `,b.jsx(r.code,{children:`label`}),`. Zet de `,b.jsx(r.code,{children:`alef-tab`}),`-elementen direct in `,b.jsx(r.code,{children:`alef-tabs`}),` (in een `,b.jsx(r.code,{children:`@for`}),` of `,b.jsx(r.code,{children:`@if`}),` mag): andere inhoud wordt niet getoond.`]}),`
`,b.jsxs(r.p,{children:[b.jsx(r.code,{children:`selected`}),` is de `,b.jsx(r.code,{children:`value`}),` van het gekozen tabblad. Is hij leeg, onbekend of van een uitgeschakeld tabblad, dan is het eerste bruikbare tabblad te zien. Het component verandert de waarde dan niet: dat gebeurt pas als iemand zelf een tabblad kiest. Verdwijnt het getoonde tabblad of wordt het uitgeschakeld terwijl `,b.jsx(r.code,{children:`selected`}),` gelijk blijft, dan neemt het volgende het over, en anders het vorige.`]}),`
`,b.jsxs(r.p,{children:[`Gewone inhoud staat altijd in de pagina en is verborgen met `,b.jsx(r.code,{children:`hidden`}),`. Ingevulde velden houden zo hun waarde. Een verplicht leeg veld in een verborgen tabblad kan het versturen van een formulier tegenhouden zonder dat de browser de melding kan tonen: controleer dan zelf en kies het tabblad met de fout.`]}),`
`,b.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Voor een paar gelijkwaardige groepen over hetzelfde onderwerp, waarvan iemand er meestal maar één nodig heeft.`}),`
`,b.jsx(r.li,{children:`Als de namen van de tabbladen kort zijn en samen een overzicht geven.`}),`
`]}),`
`,b.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsxs(r.li,{children:[`Voor navigatie tussen pagina's: gebruik de `,b.jsx(r.a,{href:`?path=/docs/molecules-navigation-bar--docs`,children:`Navigation bar`}),`.`]}),`
`,b.jsx(r.li,{children:`Voor stappen die in een volgorde moeten: maak per stap een pagina.`}),`
`,b.jsx(r.li,{children:`Voor inhoud die mensen willen vergelijken of allemaal moeten lezen: zet hem gewoon onder elkaar.`}),`
`,b.jsxs(r.li,{children:[`Voor veelgestelde vragen: gebruik de `,b.jsx(r.a,{href:`?path=/docs/molecules-accordion--docs`,children:`Accordion`}),`.`]}),`
`]}),`
`,b.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,b.jsx(t,{of:u}),`
`,b.jsx(n,{of:u}),`
`,b.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,b.jsx(r.h3,{id:`handmatig-kiezen`,children:`Handmatig kiezen`}),`
`,b.jsxs(r.p,{children:[`Met `,b.jsx(r.code,{children:`activation="manual"`}),` verplaatsen de pijltjes alleen de focus, en kiest Enter of spatie. Gebruik dit als het tonen van een tabblad traag is, bijvoorbeeld omdat er gegevens worden opgehaald.`]}),`
`,b.jsx(t,{of:f}),`
`,b.jsx(r.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,b.jsxs(r.p,{children:[`Een tabblad met `,b.jsx(r.code,{children:`disabled`}),` is niet te kiezen en de pijltjes slaan het over. Leg elders uit waarom het niet kan.`]}),`
`,b.jsx(t,{of:v}),`
`,b.jsx(r.h3,{id:`met-icoon-en-badge`,children:`Met icoon en badge`}),`
`,b.jsxs(r.p,{children:[`Een `,b.jsx(r.code,{children:`<ng-template alef-tab-label>`}),` komt na de tekst van het tabblad. De tekst uit de template hoort bij de naam van het tabblad. Zet er niets in dat je kunt bedienen.`]}),`
`,b.jsx(t,{of:m}),`
`,b.jsx(r.h3,{id:`pas-laden-bij-openen`,children:`Pas laden bij openen`}),`
`,b.jsxs(r.p,{children:[`De inhoud van een `,b.jsx(r.code,{children:`<ng-template alef-tab-content>`}),` wordt gemaakt als het tabblad voor het eerst te zien is, en blijft daarna bestaan.`]}),`
`,b.jsx(t,{of:g}),`
`,b.jsx(r.h3,{id:`genest-van-rechts-naar-links`,children:`Genest, van rechts naar links`}),`
`,b.jsx(r.p,{children:`Tabs kan in een paneel van Tabs staan. Van rechts naar links wisselen de pijltjes links en rechts van richting.`}),`
`,b.jsx(t,{of:h}),`
`,b.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,b.jsx(r.p,{children:`Wat u in het veld typt, blijft staan als u van tabblad wisselt.`}),`
`,b.jsx(t,{of:_}),`
`,b.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsxs(r.li,{children:[`Het patroon is dat van WAI-ARIA: knoppen met `,b.jsx(r.code,{children:`role="tab"`}),` in een `,b.jsx(r.code,{children:`role="tablist"`}),`, elk met `,b.jsx(r.code,{children:`aria-selected`}),` en `,b.jsx(r.code,{children:`aria-controls`}),`, en panelen met `,b.jsx(r.code,{children:`role="tabpanel"`}),` en `,b.jsx(r.code,{children:`aria-labelledby`}),`.`]}),`
`,b.jsx(r.li,{children:`Tab brengt de focus op het gekozen tabblad. Pijl links en rechts gaan naar het vorige en volgende tabblad en beginnen aan het andere eind opnieuw. Home en End gaan naar het eerste en laatste. Uitgeschakelde tabbladen worden overgeslagen.`}),`
`,b.jsxs(r.li,{children:[`Het getoonde paneel krijgt zelf de focus met Tab (`,b.jsx(r.code,{children:`tabindex="0"`}),`), behalve als het eerste in het paneel te bedienen is, zoals een link of knop. Begint het met tekst, ook het label van een veld, dan is het paneel een tabstop.`]}),`
`,b.jsx(r.li,{children:`Verdwijnt het tabblad met de focus, dan gaat de focus naar zijn opvolger.`}),`
`,b.jsx(r.li,{children:`Het gekozen tabblad heeft een dikke lijn, een vlak en vette tekst, dus het hangt niet van kleur alleen af. De tekst verspringt niet bij het kiezen. In Windows Hoog contrast blijft de lijn zichtbaar.`}),`
`,b.jsx(r.li,{children:`Elk tabblad is minstens 48 bij 48 px.`}),`
`,b.jsx(r.li,{children:`Zoeken op de pagina (Ctrl+F) vindt geen tekst in een verborgen tabblad.`}),`
`,b.jsxs(r.li,{children:[`Bij het wisselen glijdt de lijn naar het gekozen tabblad en komt het paneel van die kant in beeld, in 150 ms. Staan de twee tabbladen op verschillende regels, dan glijdt de lijn niet. Bij verminderde beweging (`,b.jsx(r.code,{children:`prefers-reduced-motion`}),`) wisselt alles direct.`]}),`
`]}),`
`,b.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,b.jsx(r.p,{children:`Bij 320 px en bij 200% zoom lopen de tabbladen door op de volgende regel en breekt een lang woord af. De lijn onder het gekozen tabblad blijft bij dat tabblad.`}),`
`,b.jsx(t,{of:l}),`
`,b.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,b.jsx(r.p,{children:`Tabs heeft geen eigen tokens en gebruikt alleen basis-tokens. De ruimte eromheen geeft de layout.`}),`
`,b.jsx(t,{of:p,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var b;function init_tabs(){return(init_tabs=e((()=>{b=o(),c(),r(),y()})))()}init_tabs();export{MDXContent as default};