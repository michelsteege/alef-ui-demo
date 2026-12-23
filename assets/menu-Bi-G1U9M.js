import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,r as _,s as v,t as y,u as b}from"./menu.stories-CMDeluCs.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return x.jsxs(x.Fragment,{children:[x.jsx(a,{of:f}),`
`,x.jsx(i,{}),`
`,x.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,x.jsx(r.p,{children:`Menu toont een lijst acties bovenop de pagina, onder een knop of als contextmenu. De app geeft de tekst en de acties. Het component regelt openen en sluiten, de plek, het toetsenbord en de focus.`}),`
`,x.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,x.jsx(r.pre,{children:x.jsx(r.code,{className:`language-ts`,children:`import {
  ContextMenu,
  Menu,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from 'alef-ui/menu';
`})}),`
`,x.jsx(r.pre,{children:x.jsx(r.code,{className:`language-html`,children:`<button alef-button [alef-menu-trigger]="acties">Acties</button>
<div [alef-context-menu]="acties" (contextOpen)="selected = $event.element">…</div>

<alef-menu #acties label="Acties">
  <button alef-menu-item (click)="rename()">Naam wijzigen</button>
  <button alef-menu-item [checked]="grid" (click)="grid = !grid">Raster tonen</button>
  <hr alef-menu-separator />
  <button alef-menu-item danger (click)="remove()">Verwijderen</button>
</alef-menu>
`})}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsxs(r.li,{children:[x.jsx(r.code,{children:`label`}),` op `,x.jsx(r.code,{children:`alef-menu`}),` is de naam van het menu.`]}),`
`,x.jsxs(r.li,{children:[`Een item is een `,x.jsx(r.code,{children:`button`}),`, of een `,x.jsx(r.code,{children:`a`}),` met `,x.jsx(r.code,{children:`href`}),` als de actie een link is.`]}),`
`,x.jsxs(r.li,{children:[x.jsx(r.code,{children:`checked`}),` maakt van een item een optie die aan of uit staat. Met `,x.jsx(r.code,{children:`radio`}),` erbij is het één keuze uit een groep; zet de groep in een `,x.jsx(r.code,{children:`<div role="group" aria-label="…">`}),`. De app houdt `,x.jsx(r.code,{children:`checked`}),` zelf bij.`]}),`
`,x.jsxs(r.li,{children:[x.jsx(r.code,{children:`disabled`}),` op een item: het is te focussen, maar doet niets.`]}),`
`,x.jsxs(r.li,{children:[x.jsx(r.code,{children:`danger`}),` op een item: voor verwijderen en wat niet terug te draaien is.`]}),`
`,x.jsxs(r.li,{children:[x.jsx(r.code,{children:`alef-menu-shortcut`}),` toont alleen de toetsen. De app vangt ze zelf af en zet `,x.jsx(r.code,{children:`aria-keyshortcuts`}),` op het item.`]}),`
`,x.jsx(r.li,{children:`Na een keuze sluit het menu, ook bij een optie.`}),`
`]}),`
`,x.jsxs(r.p,{children:[`Zet `,x.jsx(r.code,{children:`alef-menu`}),` in de template, niet in een `,x.jsx(r.code,{children:`table`}),` of `,x.jsx(r.code,{children:`tbody`}),`. Staat de opener in een Dialog, zet het menu dan ook in die Dialog: daarbuiten is het niet te bedienen.`]}),`
`,x.jsx(r.p,{children:`Er zijn in deze versie geen submenu's.`}),`
`,x.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsx(r.li,{children:`Voor meer acties over hetzelfde onderwerp dan er als knoppen passen.`}),`
`,x.jsx(r.li,{children:`Voor de acties van een regel in een tabel of lijst.`}),`
`,x.jsx(r.li,{children:`Als contextmenu in een werkscherm, als extra weg naar acties die ook elders staan.`}),`
`]}),`
`,x.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsxs(r.li,{children:[`Voor navigatie door de site: gebruik de `,x.jsx(r.a,{href:`?path=/docs/molecules-navigation-bar--docs`,children:`Navigation bar`}),`.`]}),`
`,x.jsxs(r.li,{children:[`Voor het kiezen van een waarde in een formulier: gebruik `,x.jsx(r.a,{href:`?path=/docs/atoms-select--docs`,children:`Select`}),`.`]}),`
`,x.jsxs(r.li,{children:[`Voor twee of drie acties: toon gewoon `,x.jsx(r.a,{href:`?path=/docs/atoms-button--docs`,children:`knoppen`}),`.`]}),`
`]}),`
`,x.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,x.jsx(t,{of:m}),`
`,x.jsx(n,{of:m}),`
`,x.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,x.jsx(r.h3,{id:`contextmenu`,children:`Contextmenu`}),`
`,x.jsxs(r.p,{children:[x.jsx(r.code,{children:`alef-context-menu`}),` opent het menu op de rechtermuisknop, op de plek van de muis, en met de contexttoets of Shift+F10 naast het element met de focus. `,x.jsx(r.code,{children:`contextOpen`}),` geeft het oorspronkelijke event (`,x.jsx(r.code,{children:`event`}),`) en het element (`,x.jsx(r.code,{children:`element`}),`), zodat de app weet waarop het menu slaat. Roept de app `,x.jsx(r.code,{children:`cancel()`}),` aan, dan blijft het menu dicht en verschijnt het menu van de browser.`]}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsx(r.li,{children:`Elke actie moet ook zonder contextmenu bereikbaar zijn: de iPhone kent het niet, en veel mensen ontdekken het niet.`}),`
`,x.jsx(r.li,{children:`In tekstvelden en op links blijft het menu van de browser.`}),`
`,x.jsx(r.li,{children:`Shift en de rechtermuisknop geven in sommige browsers altijd het menu van de browser.`}),`
`,x.jsx(r.li,{children:`Voor het toetsenbord moet in het vlak iets te focussen zijn.`}),`
`]}),`
`,x.jsx(t,{of:y}),`
`,x.jsx(r.h3,{id:`met-iconen-en-sneltekst`,children:`Met iconen en sneltekst`}),`
`,x.jsxs(r.p,{children:[`Zet een `,x.jsx(r.a,{href:`?path=/docs/atoms-icon--docs`,children:`Icon`}),` voor de tekst. Een item kan ook een link zijn.`]}),`
`,x.jsx(t,{of:_}),`
`,x.jsx(r.h3,{id:`sneltoets`,children:`Sneltoets`}),`
`,x.jsxs(r.p,{children:[`Met `,x.jsx(r.code,{children:`alef-shortcut`}),` uit `,x.jsx(r.code,{children:`alef-ui/shortcuts`}),` werkt een item ook met het toetsenbord, ook als het menu dicht is. Het item toont de toetsen zelf en krijgt `,x.jsx(r.code,{children:`aria-keyshortcuts`}),`. Zie `,x.jsx(r.a,{href:`?path=/docs/hulpmiddelen-sneltoetsen--docs`,children:`Sneltoetsen`}),`. `,x.jsx(r.code,{children:`alef-menu-shortcut`}),` is voor een toets die de app zelf afhandelt; zet nooit beide op één item.`]}),`
`,x.jsx(t,{of:l}),`
`,x.jsx(r.h3,{id:`aanvinken-en-kiezen`,children:`Aanvinken en kiezen`}),`
`,x.jsx(r.p,{children:`Een optie die aan staat heeft een vinkje, de keuze uit een groep een stip.`}),`
`,x.jsx(t,{of:v}),`
`,x.jsx(r.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,x.jsx(r.p,{children:`Een uitgeschakeld item blijft met de pijltjes te bereiken, zodat iedereen weet dat de actie bestaat. Leg elders uit waarom het niet kan.`}),`
`,x.jsx(t,{of:h}),`
`,x.jsx(r.h3,{id:`in-een-dialog`,children:`In een Dialog`}),`
`,x.jsx(r.p,{children:`Het menu ligt boven de Dialog. Escape sluit alleen het menu.`}),`
`,x.jsx(t,{of:p}),`
`,x.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,x.jsxs(r.p,{children:[`Elke regel heeft een knop Acties, en hetzelfde menu als contextmenu. De app onthoudt de regel bij `,x.jsx(r.code,{children:`contextOpen`}),` en bij de klik op de knop. De pijltjes openen het menu ook, dus onthoud de regel dan ook.`]}),`
`,x.jsx(t,{of:u}),`
`,x.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,x.jsxs(r.ul,{children:[`
`,x.jsxs(r.li,{children:[`Het patroon is dat van WAI-ARIA: `,x.jsx(r.code,{children:`role="menu"`}),` met `,x.jsx(r.code,{children:`menuitem`}),`, `,x.jsx(r.code,{children:`menuitemcheckbox`}),` en `,x.jsx(r.code,{children:`menuitemradio`}),`. De knop heeft `,x.jsx(r.code,{children:`aria-haspopup="menu"`}),`, `,x.jsx(r.code,{children:`aria-expanded`}),` en, als het menu open is, `,x.jsx(r.code,{children:`aria-controls`}),`.`]}),`
`,x.jsx(r.li,{children:`Enter, spatie, klik en pijl omlaag openen met de focus op het eerste item, pijl omhoog op het laatste.`}),`
`,x.jsx(r.li,{children:`In het menu gaan de pijlen rond, gaan Home en End naar het eerste en laatste item en springt een letter naar het item dat zo begint. Enter en spatie kiezen. Escape en Tab sluiten.`}),`
`,x.jsx(r.li,{children:`Na een keuze of Escape gaat de focus terug naar de opener, behalve als de actie de focus zelf verplaatst. Een klik erbuiten sluit ook.`}),`
`,x.jsx(r.li,{children:`Het menu sluit bij scrollen van de pagina, een andere venstergrootte en als het venster de focus verliest. Er is één menu tegelijk open.`}),`
`,x.jsx(r.li,{children:`De focus is te zien aan de focusring. Het vinkje en de stip zijn vormen, niet alleen een kleur. In Windows Hoog contrast blijven ze zichtbaar.`}),`
`,x.jsx(r.li,{children:`Elk item is minstens 48 px hoog.`}),`
`,x.jsxs(r.li,{children:[`Een item met `,x.jsx(r.code,{children:`hidden`}),` is niet te zien, en de toetsen slaan het over.`]}),`
`,x.jsxs(r.li,{children:[`Bij het openen komt het menu in 150 ms in beeld, vanaf de kant van zijn anker. Sluiten is direct. Bij verminderde beweging (`,x.jsx(r.code,{children:`prefers-reduced-motion`}),`) staat het er meteen.`]}),`
`]}),`
`,x.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,x.jsx(r.p,{children:`Het menu is nooit breder of hoger dan het venster. Lange tekst breekt af en een te lang menu schuift. Past het niet onder de knop, dan komt het erboven.`}),`
`,x.jsx(t,{of:g}),`
`,x.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,x.jsx(r.p,{children:`Menu gebruikt de tokens van de listbox, en basis-tokens voor de focus, de tekst en de ruimte. De tokens voor groepslabels van de listbox, met hun marges, gebruikt het niet. De binnenruimte van een item is kleiner dan die van de listbox, zodat het menu compact blijft. De ruimte tot de knop is vast.`}),`
`,x.jsx(t,{of:b,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?x.jsx(t,{...e,children:x.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var x;function init_menu(){return(init_menu=e((()=>{x=o(),c(),r(),d()})))()}init_menu();export{MDXContent as default};