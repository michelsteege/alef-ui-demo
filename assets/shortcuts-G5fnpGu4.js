import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,i as u,l as d,n as f,o as p,r as m,s as h,t as g,u as _}from"./shortcuts.stories-Br6MhbqP.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(i,{of:_}),`
`,v.jsx(r,{}),`
`,v.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,v.jsxs(n.p,{children:[`Met `,v.jsx(n.code,{children:`alef-shortcut`}),` krijgt een knop of link een sneltoets: de toetsen indrukken is hetzelfde als klikken. Tooltip en Menu tonen de toetsen erbij. Voor een actie zonder knop is er de functie `,v.jsx(n.code,{children:`shortcut()`}),`.`]}),`
`,v.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,v.jsx(n.pre,{children:v.jsx(n.code,{className:`language-ts`,children:`import { provideShortcutNames, Shortcut, shortcut, shortcutText } from 'alef-ui/shortcuts';
`})}),`
`,v.jsx(n.pre,{children:v.jsx(n.code,{className:`language-html`,children:`<button alef-button type="button" alef-shortcut="mod+s" (click)="save()">Opslaan</button>
`})}),`
`,v.jsxs(n.p,{children:[`Schrijf de toetsen met `,v.jsx(n.code,{children:`+`}),` ertussen:`]}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[v.jsx(n.code,{children:`mod`}),` is Ctrl, en Cmd op een Mac. Er is geen `,v.jsx(n.code,{children:`ctrl`}),` of `,v.jsx(n.code,{children:`meta`}),`.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.code,{children:`alt`}),` (Option op een Mac) en `,v.jsx(n.code,{children:`shift`}),`.`]}),`
`,v.jsxs(n.li,{children:[`Daarachter precies één toets: een letter, een cijfer, een van `,v.jsx(n.code,{children:`, . / ; [ ] \\ = -`}),`, `,v.jsx(n.code,{children:`f1`}),` tot en met `,v.jsx(n.code,{children:`f12`}),`, `,v.jsx(n.code,{children:`enter`}),`, `,v.jsx(n.code,{children:`space`}),`, `,v.jsx(n.code,{children:`delete`}),`, `,v.jsx(n.code,{children:`backspace`}),`, `,v.jsx(n.code,{children:`home`}),`, `,v.jsx(n.code,{children:`end`}),`, `,v.jsx(n.code,{children:`pageup`}),`, `,v.jsx(n.code,{children:`pagedown`}),`, `,v.jsx(n.code,{children:`arrowup`}),`, `,v.jsx(n.code,{children:`arrowdown`}),`, `,v.jsx(n.code,{children:`arrowleft`}),` of `,v.jsx(n.code,{children:`arrowright`}),`.`]}),`
`,v.jsxs(n.li,{children:[`Een toets heeft `,v.jsx(n.code,{children:`mod`}),` of `,v.jsx(n.code,{children:`alt`}),` nodig. Alleen een functietoets en `,v.jsx(n.code,{children:`delete`}),` werken ook zonder (WCAG 2.1.4).`]}),`
`]}),`
`,v.jsxs(n.p,{children:[`Kan de tekst niet, dan staat er in ontwikkeling een `,v.jsx(n.code,{children:`console.error`}),` en werkt de sneltoets niet. Een lege tekst betekent geen sneltoets. Komt dezelfde sneltoets twee keer voor, dan werkt de laatst toegevoegde, met een `,v.jsx(n.code,{children:`console.error`}),` bij het indrukken.`]}),`
`,v.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsx(n.li,{children:`Voor acties die iemand in een werkscherm vaak herhaalt, zoals opslaan of versturen.`}),`
`,v.jsx(n.li,{children:`Als extra weg. Elke actie moet ook zonder sneltoets te bereiken zijn, met een knop, link of menu (WCAG 2.1.1).`}),`
`]}),`
`,v.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsx(n.li,{children:`Voor de enige manier om iets te doen.`}),`
`,v.jsx(n.li,{children:`Voor toetsen die de browser of het systeem gebruikt. Ctrl+T, Ctrl+W en Ctrl+N (Cmd op een Mac) krijgt de pagina niet of niet altijd. Ook Ctrl+A, C, V, X, Z, F, P, R en L wilt u meestal niet overnemen, en Alt met een letter kan een menu van de browser zijn.`}),`
`,v.jsxs(n.li,{children:[`Voor een toets binnen één component, zoals de pijlen in een lijst: dat regelt het component zelf, bijvoorbeeld `,v.jsx(n.a,{href:`?path=/docs/molecules-menu--docs`,children:`Menu`}),`.`]}),`
`,v.jsxs(n.li,{children:[`Voor toetsen die de app al zelf afhandelt. Toon die in een menu met `,v.jsx(n.code,{children:`alef-menu-shortcut`}),`. Zet nooit beide op één item.`]}),`
`]}),`
`,v.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,v.jsx(t,{of:p}),`
`,v.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,v.jsx(n.h3,{id:`met-tooltip`,children:`Met tooltip`}),`
`,v.jsxs(n.p,{children:[`Staat op de knop ook `,v.jsx(n.code,{children:`alef-tooltip`}),`, dan toont de ballon de toetsen achter de tekst, zoals "Exporteren (Ctrl+Shift+E)".`]}),`
`,v.jsx(t,{of:h}),`
`,v.jsx(n.h3,{id:`in-een-menu`,children:`In een menu`}),`
`,v.jsxs(n.p,{children:[`Een menu-item toont de toetsen aan het einde van de regel. De sneltoets werkt ook als het menu dicht is, zolang de plek waar het menu staat zichtbaar is. Zet `,v.jsx(n.code,{children:`disabled`}),` op het item als de actie niet kan, of haal het weg met `,v.jsx(n.code,{children:`@if`}),`: een uitgeschakelde menuknop houdt de sneltoets niet tegen.`]}),`
`,v.jsx(t,{of:g}),`
`,v.jsx(n.h3,{id:`zonder-knop`,children:`Zonder knop`}),`
`,v.jsxs(n.p,{children:[`Roep `,v.jsx(n.code,{children:`shortcut()`}),` aan in een injection context, zoals de constructor van een component. De sneltoets stopt als het component verdwijnt. In een Dialog werkt hij alleen als het component ín de Dialog staat. Er is geen knop die uit of verborgen kan zijn: controleer in de functie zelf of de actie kan.`]}),`
`,v.jsx(t,{of:l}),`
`,v.jsx(n.h3,{id:`toetsen-tonen-in-een-tekst`,children:`Toetsen tonen in een tekst`}),`
`,v.jsxs(n.p,{children:[`Noemt u een sneltoets in een zin of op een hulppagina, gebruik dan `,v.jsx(n.code,{children:`shortcutText()`}),`. Die geeft alleen de tekst, en voert niets uit. Tooltip en Menu doen dit vanzelf.`]}),`
`,v.jsxs(n.p,{children:[`Een Mac heeft andere toetsen dan Windows. U schrijft de sneltoets één keer, zoals `,v.jsx(n.code,{children:`mod+s`}),`, en de bezoeker ziet de schrijfwijze van de eigen computer: "Ctrl+S", of "⌘S" op een Mac. De zin in het voorbeeld doet dat ook. De tabel zet beide naast elkaar om te vergelijken; in een app ziet iemand er maar één.`]}),`
`,v.jsx(t,{of:f}),`
`,v.jsx(n.h3,{id:`andere-namen`,children:`Andere namen`}),`
`,v.jsxs(n.p,{children:[`Met `,v.jsx(n.code,{children:`provideShortcutNames()`}),` krijgen toetsen een andere naam, bijvoorbeeld in een andere taal. Op een Mac staan `,v.jsx(n.code,{children:`ctrl`}),`, `,v.jsx(n.code,{children:`alt`}),` en `,v.jsx(n.code,{children:`shift`}),` er als teken, dus daar verandert alleen de naam van de laatste toets. `,v.jsx(n.code,{children:`shortcutText()`}),` kent deze namen niet vanzelf: geef ze mee als tweede argument.`]}),`
`,v.jsx(t,{of:m}),`
`,v.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,v.jsx(n.p,{children:`De app houdt de lijst met sneltoetsen zelf bij. Toon die op een hulppagina of in een Dialog, zodat mensen de toetsen kunnen vinden. De bibliotheek heeft daar geen component voor.`}),`
`,v.jsx(t,{of:c}),`
`,v.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[`De knop of link krijgt `,v.jsx(n.code,{children:`aria-keyshortcuts`}),`. Daarom staan de toetsen niet in de naam of beschrijving.`]}),`
`,v.jsxs(n.li,{children:[`Bij `,v.jsx(n.code,{children:`shortcut()`}),` is er geen element met `,v.jsx(n.code,{children:`aria-keyshortcuts`}),`. Noem de toets dan op de pagina.`]}),`
`,v.jsxs(n.li,{children:[`Een knop die `,v.jsx(n.code,{children:`disabled`}),`, `,v.jsx(n.code,{children:`aria-disabled="true"`}),`, verborgen of binnen `,v.jsx(n.code,{children:`inert`}),` is, doet niets. De browser houdt dan zijn eigen gedrag.`]}),`
`,v.jsx(n.li,{children:`Is er een modale Dialog open, dan werken alleen de sneltoetsen in die Dialog.`}),`
`,v.jsxs(n.li,{children:[`In een tekstveld werken sneltoetsen met `,v.jsx(n.code,{children:`mod`}),` of `,v.jsx(n.code,{children:`alt`}),` wel, en `,v.jsx(n.code,{children:`delete`}),` alleen niet. Een sneltoets gaat dan voor op wat de toetsen in het veld doen, zoals Ctrl+pijl om een woord te verspringen, of een teken dat met Option getypt wordt.`]}),`
`,v.jsx(n.li,{children:`Houdt iemand de toetsen ingedrukt, dan gebeurt de actie één keer.`}),`
`,v.jsx(n.li,{children:`Met AltGr typen doet niets, ook al lijkt dat op Ctrl+Alt.`}),`
`,v.jsxs(n.li,{children:[`Heeft een component de toets al afgehandeld (`,v.jsx(n.code,{children:`preventDefault`}),`), dan doet de sneltoets niets.`]}),`
`,v.jsx(n.li,{children:`Bij een toetsenbord zonder Latijnse letters telt de plek van de letter op het toetsenbord.`}),`
`,v.jsxs(n.li,{children:[v.jsx(n.code,{children:`delete`}),` is de toets Delete. Op een Mac-laptop is dat fn en de wistoets. Kies anders `,v.jsx(n.code,{children:`mod+backspace`}),` als tweede weg.`]}),`
`]}),`
`,v.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,v.jsx(n.p,{children:`Een sneltoets heeft geen eigen uiterlijk: de knop, ballon of het menu vouwt om zoals altijd. Op een aanraakscherm is er meestal geen toetsenbord, dus de knop blijft de gewone weg.`}),`
`,v.jsx(t,{of:u}),`
`,v.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,v.jsxs(n.p,{children:[`De sneltoetsen hebben geen CSS en dus geen eigen tokens. De ballon gebruikt die van `,v.jsx(n.a,{href:`?path=/docs/atoms-tooltip--docs`,children:`Tooltip`}),`, het menu die van `,v.jsx(n.a,{href:`?path=/docs/molecules-menu--docs`,children:`Menu`}),`.`]})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var v;function init_shortcuts(){return(init_shortcuts=e((()=>{v=a(),s(),n(),d()})))()}init_shortcuts();export{MDXContent as default};