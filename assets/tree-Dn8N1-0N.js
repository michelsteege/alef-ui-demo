import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./tree.stories-Bxxl8Dz8.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(a,{of:_}),`
`,S.jsx(i,{}),`
`,S.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,S.jsx(r.p,{children:`Een tree is een boom van takken en regels, zoals de verkenner van een code-editor. De gebruiker opent en sluit takken, kiest één regel en opent die. De app levert de knopen en alle tekst.`}),`
`,S.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-ts`,children:`import { AlefTreeIcon, AlefTreeMarker, Tree, type AlefTreeNode } from 'alef-ui/tree';
`})}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-html`,children:`<alef-tree
  label="Regels"
  [nodes]="nodes"
  [(selected)]="selected"
  [(expanded)]="expanded"
  loadingLabel="Laden"
  (activate)="open($event)"
  (loadChildren)="load($event)"
>
  <ng-template [alef-tree-icon]="nodes" let-node let-expanded="expanded">…</ng-template>
  <ng-template [alef-tree-marker]="nodes" let-node>…</ng-template>
</alef-tree>
`})}),`
`,S.jsxs(r.p,{children:[`Een knoop (`,S.jsx(r.code,{children:`AlefTreeNode`}),`) heeft een `,S.jsx(r.code,{children:`id`}),` die uniek is in de hele boom, een `,S.jsx(r.code,{children:`label`}),`, en eventueel `,S.jsx(r.code,{children:`children`}),` of `,S.jsx(r.code,{children:`hasChildren`}),`. Eigen velden mogen erbij: `,S.jsx(r.code,{children:`activate`}),` en `,S.jsx(r.code,{children:`loadChildren`}),` geven uw eigen type terug. Wilt u dat type ook bij `,S.jsx(r.code,{children:`let-node`}),` in een template, bind dan de knopen: `,S.jsx(r.code,{children:`[alef-tree-icon]="nodes"`}),`. Zonder binding (`,S.jsx(r.code,{children:`alef-tree-icon`}),`) is `,S.jsx(r.code,{children:`node`}),` een `,S.jsx(r.code,{children:`AlefTreeNode`}),`.`]}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`selected`}),` is de `,S.jsx(r.code,{children:`id`}),` van de gekozen regel, `,S.jsx(r.code,{children:`expanded`}),` een `,S.jsx(r.code,{children:`Set`}),` met de `,S.jsx(r.code,{children:`id`}),`'s van de open takken. De tree zet altijd een nieuwe `,S.jsx(r.code,{children:`Set`}),` en past de oude niet aan.`]}),`
`,S.jsx(r.p,{children:`De tree heeft geen eigen marge, rand of scrollbalk: die geeft de layout.`}),`
`,S.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor een verkenner met geneste onderdelen die de gebruiker kiest en opent, zoals regels in een editor.`}),`
`,S.jsx(r.li,{children:`Als de gebruiker veel met het toetsenbord door de structuur gaat.`}),`
`]}),`
`,S.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor navigatie door een site: gebruik de Navigation bar, of een lijst met links (Unordered list en Link).`}),`
`,S.jsx(r.li,{children:`Voor een inhoudsopgave: gebruik een lijst met links.`}),`
`,S.jsx(r.li,{children:`Voor blokken uitleg die open en dicht kunnen: gebruik de Accordion.`}),`
`,S.jsx(r.li,{children:`Voor gegevens in kolommen: gebruik de Table.`}),`
`,S.jsx(r.li,{children:`Is uw publiek vooral op een telefoon met een schermlezer, kies dan een lijst met links of de Accordion: de ondersteuning voor een tree is daar matig.`}),`
`]}),`
`,S.jsx(r.p,{children:`Meervoudige selectie, slepen, hernoemen en een contextmenu zitten er nog niet in.`}),`
`,S.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,S.jsx(t,{of:m}),`
`,S.jsx(n,{of:m}),`
`,S.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,S.jsx(r.h3,{id:`openen-met-een-klik-op-de-regel`,children:`Openen met een klik op de regel`}),`
`,S.jsxs(r.p,{children:[`Standaard klapt alleen het pijltje een tak open of dicht. Met `,S.jsx(r.code,{children:`toggleOnClick`}),` doet een klik op de hele regel dat ook, net als Enter. De regel wordt dan ook gekozen en `,S.jsx(r.code,{children:`activate`}),` vuurt. Zet het aan als een tak zelf niets te tonen heeft, zoals een map. Laat het uit als een tak ook inhoud heeft: anders klapt hij dicht terwijl de gebruiker hem wil lezen.`]}),`
`,S.jsx(t,{of:x}),`
`,S.jsx(r.h3,{id:`iconen-en-markering`,children:`Iconen en markering`}),`
`,S.jsxs(r.p,{children:[`Met `,S.jsx(r.code,{children:`alef-tree-icon`}),` zet u een icoon voor elke regel. Het is versiering en wordt niet voorgelezen. Met `,S.jsx(r.code,{children:`alef-tree-marker`}),` zet u een markering aan het einde van de regel. Heeft de markering een betekenis, geef haar dan leesbare tekst, zoals een Icon met `,S.jsx(r.code,{children:`label`}),`. Die tekst hoort bij de naam van de regel. Zet geen links, knoppen of velden in deze templates.`]}),`
`,S.jsx(t,{of:h}),`
`,S.jsx(r.h3,{id:`laden-bij-openen`,children:`Laden bij openen`}),`
`,S.jsxs(r.p,{children:[`Heeft een knoop `,S.jsx(r.code,{children:`hasChildren`}),` en nog geen `,S.jsx(r.code,{children:`children`}),`, dan vuurt `,S.jsx(r.code,{children:`loadChildren`}),` elke keer dat hij opengaat één keer. Zolang de kinderen ontbreken, staat `,S.jsx(r.code,{children:`loadingLabel`}),` in de regel en heeft de regel `,S.jsx(r.code,{children:`aria-busy="true"`}),`. Geef daarna nieuwe `,S.jsx(r.code,{children:`nodes`}),` met de kinderen. Een lege lijst maakt van de knoop een gewone regel. Lukt het laden niet, haal de `,S.jsx(r.code,{children:`id`}),` dan uit `,S.jsx(r.code,{children:`expanded`}),` en meld de fout buiten de boom.`]}),`
`,S.jsx(t,{of:p}),`
`,S.jsx(r.h3,{id:`toetsenbord`,children:`Toetsenbord`}),`
`,S.jsxs(r.p,{children:[`| Toets                 | Wat er gebeurt                                                                                        |
| --------------------- | ----------------------------------------------------------------------------------------------------- |
| Tab                   | De boom is één stap: de regel die het laatst de focus had, anders de gekozen regel, anders de eerste. |
| Pijl omlaag en omhoog | De volgende of vorige regel.                                                                          |
| Pijl rechts           | Een dichte tak gaat open; in een open tak naar het eerste kind.                                       |
| Pijl links            | Een open tak gaat dicht; anders naar de ouder.                                                        |
| Home en End           | De eerste of laatste regel.                                                                           |
| `,S.jsx(r.code,{children:`*`}),`                   | Opent alle takken op hetzelfde niveau onder dezelfde ouder.                                           |
| Letters               | Naar de volgende regel die zo begint. Letters kort na elkaar zoeken samen.                            |
| Spatie                | Kiest de regel.                                                                                       |
| Enter                 | Kiest en opent de regel (`,S.jsx(r.code,{children:`activate`}),`). Met `,S.jsx(r.code,{children:`toggleOnClick`}),` klapt een tak ook open of dicht.            |`]}),`
`,S.jsx(r.p,{children:`In een taal van rechts naar links wisselen pijl links en rechts. Toetsen met Ctrl, Alt of Meta zijn van de app en de browser.`}),`
`,S.jsx(t,{of:v}),`
`,S.jsx(r.h3,{id:`diep-en-lange-labels`,children:`Diep en lange labels`}),`
`,S.jsxs(r.p,{children:[`Elk niveau springt in. Bij een diepe boom stopt de inspringing op een deel van de breedte; het niveau staat dan nog wel in `,S.jsx(r.code,{children:`aria-level`}),`. Lange labels lopen door op de volgende regel en worden niet afgeknipt.`]}),`
`,S.jsx(t,{of:b}),`
`,S.jsx(r.h3,{id:`rechts-naar-links`,children:`Rechts naar links`}),`
`,S.jsx(t,{of:u}),`
`,S.jsx(r.h3,{id:`veel-items`,children:`Veel items`}),`
`,S.jsx(r.p,{children:`Alleen de zichtbare regels staan in de pagina. De tree virtualiseert niet: een open tak met duizenden regels zet ze allemaal in de pagina. Houd takken dicht of laad bij openen.`}),`
`,S.jsx(t,{of:l}),`
`,S.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,S.jsx(r.p,{children:`Een kleine regelverkenner: een regel openen toont hem ernaast.`}),`
`,S.jsx(t,{of:y}),`
`,S.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[`De tree volgt het patroon `,S.jsx(r.a,{href:`https://www.w3.org/WAI/ARIA/apg/patterns/treeview/`,rel:`nofollow`,children:`tree view van de WAI-ARIA APG`}),`, met enkele selectie. De focus staat los van de selectie.`]}),`
`,S.jsxs(r.li,{children:[`Elke regel is een `,S.jsx(r.code,{children:`treeitem`}),` met `,S.jsx(r.code,{children:`aria-level`}),`, `,S.jsx(r.code,{children:`aria-setsize`}),`, `,S.jsx(r.code,{children:`aria-posinset`}),` en `,S.jsx(r.code,{children:`aria-selected`}),`; een tak ook met `,S.jsx(r.code,{children:`aria-expanded`}),`.`]}),`
`,S.jsx(r.li,{children:`Verdwijnt de regel met de focus, door dichtklappen of door nieuwe gegevens, dan gaat de focus naar de dichtstbijzijnde zichtbare voorouder, anders naar een buur. De keuze verandert niet.`}),`
`,S.jsx(r.li,{children:`Het pijltje is geen knop, maar een klikvlak van 24 bij 24 px. Met het toetsenbord opent u met de pijltoetsen.`}),`
`,S.jsx(r.li,{children:`De gekozen regel heeft een gekleurd vlak en een balkje aan het begin, dus niet alleen kleur. In Windows Hoog contrast gebruikt hij de selectiekleuren van het systeem.`}),`
`,S.jsx(r.li,{children:`De ondersteuning van een tree door schermlezers op mobiel is matig. Test met de schermlezers die u ondersteunt. Een lege boom wordt niet als zodanig gemeld: zet daarvoor een zin in de pagina.`}),`
`]}),`
`,S.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,S.jsx(r.p,{children:`De tree volgt de breedte van zijn container. Bij 320 px en bij 200% zoom vouwen labels om, stopt de inspringing en loopt er niets over.`}),`
`,S.jsx(t,{of:g}),`
`,S.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,S.jsx(r.p,{children:`De lijst komt uit de CSS van het component.`}),`
`,S.jsx(t,{of:d,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var S;function init_tree(){return(init_tree=e((()=>{S=o(),c(),r(),f()})))()}init_tree();export{MDXContent as default};