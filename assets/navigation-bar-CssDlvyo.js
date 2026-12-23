import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,d as u,f as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./navigation-bar.stories-BwS081kN.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(i,{of:d}),`
`,b.jsx(r,{}),`
`,b.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,b.jsxs(n.p,{children:[`De navigatiebalk is een horizontale rij links naar de onderdelen van een site. Hij versterkt een echte `,b.jsx(n.code,{children:`<nav>`}),`. De app levert de lijst met links en de naam van de navigatie.`]}),`
`,b.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,b.jsx(n.pre,{children:b.jsx(n.code,{className:`language-ts`,children:`import { NavigationBar, NavigationLink } from 'alef-ui/navigation-bar';
`})}),`
`,b.jsx(n.pre,{children:b.jsx(n.code,{className:`language-html`,children:`<nav alef-navigation-bar aria-label="Hoofdmenu">
  <ul>
    <li><a alef-navigation-link href="/" aria-current="page">Start</a></li>
    <li><a alef-navigation-link href="/aangifte">Aangifte</a></li>
  </ul>
</nav>
`})}),`
`,b.jsxs(n.p,{children:[`De app zet `,b.jsx(n.code,{children:`aria-current="page"`}),` op de link van de huidige pagina. Met de Angular Router doet `,b.jsx(n.code,{children:`routerLinkActive`}),` dat:`]}),`
`,b.jsx(n.pre,{children:b.jsx(n.code,{className:`language-html`,children:`<a alef-navigation-link routerLink="/aangifte" routerLinkActive ariaCurrentWhenActive="page">
  Aangifte
</a>
`})}),`
`,b.jsxs(n.p,{children:[`Met `,b.jsx(n.code,{children:`menuLabel`}),` klapt een smalle balk in achter een knop met die tekst:`]}),`
`,b.jsx(n.pre,{children:b.jsx(n.code,{className:`language-html`,children:`<nav alef-navigation-bar aria-label="Hoofdmenu" menuLabel="Menu">…</nav>
`})}),`
`,b.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsxs(n.li,{children:[`Voor het hoofdmenu van een site of dienst, meestal in de `,b.jsx(n.a,{href:`?path=/docs/organisms-page-header--docs`,children:`Page header`}),`.`]}),`
`,b.jsx(n.li,{children:`Voor een klein aantal links naar onderdelen die op elke pagina terugkomen.`}),`
`]}),`
`,b.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsxs(n.li,{children:[`Voor een link in een tekst: gebruik de `,b.jsx(n.a,{href:`?path=/docs/atoms-link--docs`,children:`Link`}),`.`]}),`
`,b.jsxs(n.li,{children:[`Voor een actie, zoals opslaan of versturen: gebruik de `,b.jsx(n.a,{href:`?path=/docs/atoms-button--docs`,children:`Button`}),`.`]}),`
`,b.jsx(n.li,{children:`Voor een uitklapmenu met onderdelen per link (mega-menu), of voor een lijst met acties: dat levert de navigatiebalk niet.`}),`
`]}),`
`,b.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,b.jsx(t,{of:l}),`
`,b.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,b.jsx(n.h3,{id:`huidige-pagina`,children:`Huidige pagina`}),`
`,b.jsxs(n.p,{children:[`De link met `,b.jsx(n.code,{children:`aria-current="page"`}),` is vet en heeft een lijn eronder, dus je ziet hem niet alleen aan de kleur.`]}),`
`,b.jsx(t,{of:g}),`
`,b.jsx(n.h3,{id:`met-focus`,children:`Met focus`}),`
`,b.jsx(t,{of:f}),`
`,b.jsx(n.h3,{id:`met-groep-aan-het-einde`,children:`Met groep aan het einde`}),`
`,b.jsxs(n.p,{children:[`Een tweede `,b.jsx(n.code,{children:`<ul>`}),` in dezelfde `,b.jsx(n.code,{children:`<nav>`}),` staat aan het einde van de balk, bijvoorbeeld voor Inloggen. Past hij niet naast de eerste, dan komt hij op een eigen regel, ook aan het einde.`]}),`
`,b.jsx(t,{of:y}),`
`,b.jsx(n.h3,{id:`inklapbaar`,children:`Inklapbaar`}),`
`,b.jsxs(n.p,{children:[`Vul `,b.jsx(n.code,{children:`menuLabel`}),` en een smalle balk toont een knop met een icoon en die tekst. De knop toont of verbergt de lijsten eronder. Zonder `,b.jsx(n.code,{children:`menuLabel`}),` lopen de links door op de volgende regel, zoals hierboven.`]}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsx(n.li,{children:`Smal is de balk zelf smaller dan 40rem, niet het venster. Die grens staat vast in de CSS: een token kan niet in de voorwaarde van een container query.`}),`
`,b.jsx(n.li,{children:`Open staan de links onder elkaar over de volle breedte, de tweede lijst eronder. De huidige pagina is vet en heeft een lijn aan het begin. De inhoud onder de balk schuift naar beneden.`}),`
`,b.jsx(n.li,{children:`Escape sluit het menu en zet de focus op de knop. Een klik op een link sluit het ook, zodat het in een app met een router niet open blijft staan. Verplaatst de app zelf de focus na een paginawissel, dan wint die.`}),`
`,b.jsx(n.li,{children:`De knop komt pas als JavaScript draait. Bij server-side rendering en zonder JavaScript staan de links dus gewoon zichtbaar. Op een smal scherm klapt de balk daarom na het laden in, en schuift de inhoud eronder op.`}),`
`,b.jsxs(n.li,{children:[`Een inklapbare balk neemt de breedte van zijn omgeving en niet die van zijn links (`,b.jsx(n.code,{children:`container-type: inline-size`}),`). Zet hem in een blok, zoals de Page header, en niet zomaar als item in een Row: daar kan hij op breedte nul uitkomen.`]}),`
`]}),`
`,b.jsx(t,{of:v}),`
`,b.jsx(n.h3,{id:`inklapbaar-op-breed`,children:`Inklapbaar op breed`}),`
`,b.jsx(n.p,{children:`Is de balk 40rem of breder, dan is er geen knop en staan de links er altijd, ook als het menu eerder dicht was.`}),`
`,b.jsx(t,{of:m}),`
`,b.jsx(n.h3,{id:`inklapbaar-in-de-page-header`,children:`Inklapbaar in de page header`}),`
`,b.jsx(t,{of:c}),`
`,b.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,b.jsx(t,{of:_}),`
`,b.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsxs(n.li,{children:[`Geef elke `,b.jsx(n.code,{children:`<nav>`}),` een `,b.jsx(n.code,{children:`aria-label`}),`. Zo zijn meerdere navigaties op een pagina van elkaar te onderscheiden. Zet er niet het woord "navigatie" in: een schermlezer zegt dat al.`]}),`
`,b.jsxs(n.li,{children:[`De links staan in een lijst, zodat een schermlezer het aantal noemt. De lijst heeft geen opsommingstekens. Safari haalt met VoiceOver de lijstbetekenis weg bij een lijst zonder tekens, maar niet binnen een `,b.jsx(n.code,{children:`<nav>`}),`. `,b.jsx(n.code,{children:`role="list"`}),` is hier dus niet nodig.`]}),`
`,b.jsxs(n.li,{children:[`Het component zet zelf geen `,b.jsx(n.code,{children:`aria-current`}),`: alleen de app weet welke pagina open is.`]}),`
`,b.jsx(n.li,{children:`Elke link is minstens 48 px hoog.`}),`
`,b.jsx(n.li,{children:`De volgorde van Tab is de volgorde in de DOM.`}),`
`,b.jsxs(n.li,{children:[`De knop van een inklapbare balk is een `,b.jsx(n.code,{children:`<button>`}),` met `,b.jsx(n.code,{children:`aria-expanded`}),` en `,b.jsx(n.code,{children:`aria-controls`}),`. Het label wisselt niet: `,b.jsx(n.code,{children:`aria-expanded`}),` meldt de stand. Het menu is geen dialoog en heeft geen `,b.jsx(n.code,{children:`role="menu"`}),`: de pagina eromheen blijft bereikbaar en de links blijven gewone links.`]}),`
`,b.jsx(n.li,{children:`Verborgen links zitten niet in de tabvolgorde en niet in de toegankelijkheidsboom. Ze staan maar één keer in de pagina.`}),`
`,b.jsxs(n.li,{children:[`Bij het openen van het menu komen de links in 150 ms in beeld, sluiten is direct. Bij verminderde beweging (`,b.jsx(n.code,{children:`prefers-reduced-motion`}),`) staan ze er meteen.`]}),`
`]}),`
`,b.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,b.jsxs(n.p,{children:[`Bij 320 px en bij 200% zoom lopen de links door op de volgende regel. Een lang woord breekt af. De balk wordt hoger en er komt geen horizontale scrollbalk. Met `,b.jsx(n.code,{children:`menuLabel`}),` klapt de balk in, zie Inklapbaar.`]}),`
`,b.jsx(t,{of:h}),`
`,b.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,b.jsxs(n.p,{children:[`Van de tokens van de bron gebruikt de balk niet: de tokens voor het uitklapmenu (mega-menu), de knoppen, het identiteitsblok en de iconen. De menuknop is de `,b.jsx(n.a,{href:`?path=/docs/atoms-button--docs`,children:`Button`}),` in de uitvoering `,b.jsx(n.code,{children:`subtle`}),`. `,b.jsx(n.code,{children:`--rhc-navigation-bar-block-size`}),` is een minimale hoogte, zodat de links kunnen omvouwen. De balk heeft geen eigen marge.`]}),`
`,b.jsx(t,{of:p,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var b;function init_navigation_bar(){return(init_navigation_bar=e((()=>{b=a(),s(),n(),u()})))()}init_navigation_bar();export{MDXContent as default};