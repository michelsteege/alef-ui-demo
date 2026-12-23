import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./card.stories-9kiRdPVp.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(a,{of:f}),`
`,S.jsx(i,{}),`
`,S.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,S.jsx(r.p,{children:`Een card is een vlak voor één onderwerp, met een afbeelding, een header, inhoud en een footer. Alle delen zijn optioneel. De app levert de inhoud en kiest het element; de card zorgt voor het vlak, de ruimte en de volgorde.`}),`
`,S.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-ts`,children:`import { Card, CardFooter, CardHeader, CardLink, CardMedia } from 'alef-ui/card';
`})}),`
`,S.jsx(r.pre,{children:S.jsx(r.code,{className:`language-html`,children:`<article alef-card>
  <img alef-card-media src="/img/kantoor.svg" alt="" />
  <header alef-card-header><h3 alef-heading appearance="level-4">Aanslag 2025</h3></header>
  <p alef-paragraph>U moet € 312 betalen vóór 1 juli.</p>
  <footer alef-card-footer><a alef-link href="/aanslag/2025">Bekijk de aanslag</a></footer>
</article>
`})}),`
`,S.jsxs(r.p,{children:[`Zet `,S.jsx(r.code,{children:`alef-card`}),` op het element dat past: `,S.jsx(r.code,{children:`article`}),`, `,S.jsx(r.code,{children:`section`}),`, `,S.jsx(r.code,{children:`div`}),` of `,S.jsx(r.code,{children:`li`}),`. Importeer elk deel dat u gebruikt, anders krijgt het geen stijl. De delen zijn directe kinderen van de card: een deel in een eigen `,S.jsx(r.code,{children:`div`}),` komt bij de inhoud terecht. Wat geen media, header of footer is, is inhoud.`]}),`
`,S.jsx(r.p,{children:`De volgorde is altijd media, header, inhoud, footer, ook als de app ze anders schrijft. De card zet ze zo in de DOM, dus de leesvolgorde en de volgorde in beeld zijn gelijk.`}),`
`,S.jsxs(r.p,{children:[`Het eerste element in de header is de titel. Wat erna komt, zoals een knop of een Status badge, staat ernaast. Hoort er een ondertitel bij, zet titel en ondertitel dan samen in een `,S.jsx(r.code,{children:`div`}),`.`]}),`
`,S.jsx(r.p,{children:`De card heeft geen eigen marge: de ruimte eromheen geeft de layout, zoals een Stack of Grid.`}),`
`,S.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor een onderwerp dat bij elkaar hoort en los van de rest staat, zoals een aanslag of een manier om contact op te nemen.`}),`
`,S.jsx(r.li,{children:`Voor een overzicht van onderwerpen naast elkaar, in een Grid.`}),`
`,S.jsx(r.li,{children:`Als ingang naar een andere pagina, met een titel en een korte toelichting.`}),`
`]}),`
`,S.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsx(r.li,{children:`Voor elke alinea: gebruik gewone koppen en alinea's in een Stack. Staat alles in een kaart, dan valt niets meer op.`}),`
`,S.jsx(r.li,{children:`Voor een melding: gebruik Alert.`}),`
`,S.jsx(r.li,{children:`Voor rijen gegevens die u met elkaar vergelijkt: gebruik Table.`}),`
`]}),`
`,S.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,S.jsx(t,{of:m}),`
`,S.jsx(n,{of:m}),`
`,S.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,S.jsx(r.h3,{id:`uiterlijk`,children:`Uiterlijk`}),`
`,S.jsxs(r.p,{children:[`Met `,S.jsx(r.code,{children:`appearance`}),` kiest u `,S.jsx(r.code,{children:`outlined`}),` (de standaard, een dunne rand), `,S.jsx(r.code,{children:`filled`}),` (een licht vlak) of `,S.jsx(r.code,{children:`plain`}),` (geen rand en geen vlak).`]}),`
`,S.jsx(t,{of:b}),`
`,S.jsx(r.h3,{id:`afbeelding`,children:`Afbeelding`}),`
`,S.jsxs(r.p,{children:[`Zet `,S.jsx(r.code,{children:`alef-card-media`}),` op een `,S.jsx(r.code,{children:`img`}),`, `,S.jsx(r.code,{children:`picture`}),`, `,S.jsx(r.code,{children:`svg`}),`, `,S.jsx(r.code,{children:`video`}),` of `,S.jsx(r.code,{children:`figure`}),`. De afbeelding loopt tot aan de rand van de kaart. Geef een afbeelding die alleen versiert een lege `,S.jsx(r.code,{children:`alt`}),`.`]}),`
`,S.jsx(t,{of:d}),`
`,S.jsx(r.h3,{id:`afbeelding-ernaast`,children:`Afbeelding ernaast`}),`
`,S.jsxs(r.p,{children:[`Met `,S.jsx(r.code,{children:`mediaPosition="start"`}),` staat de afbeelding naast de inhoud. Past dat niet, dan staat hij erboven. De afbeelding wordt bijgesneden om het vlak te vullen, dus zet er geen tekst in die niet mag wegvallen.`]}),`
`,S.jsx(t,{of:g}),`
`,S.jsx(r.h3,{id:`klikbare-kaart`,children:`Klikbare kaart`}),`
`,S.jsxs(r.p,{children:[`Zet `,S.jsx(r.code,{children:`alef-card-link`}),` op de link in de titel. Het klikvlak van die link loopt over de hele kaart. Knoppen en andere links in de kaart blijven los klikbaar. Zet geen klikhandler op de kaart zelf.`]}),`
`,S.jsx(t,{of:h}),`
`,S.jsx(r.p,{children:`In een klikbare kaart kunt u geen tekst selecteren met de muis: het klikvlak ligt erover. Moet een bezoeker iets kunnen kopiëren, zoals een betalingskenmerk, maak de kaart dan niet klikbaar.`}),`
`,S.jsx(r.h3,{id:`in-een-grid`,children:`In een Grid`}),`
`,S.jsx(r.p,{children:`In een Grid zijn de kaarten in een rij even hoog en staan de footers op één lijn.`}),`
`,S.jsx(t,{of:l}),`
`,S.jsx(r.h3,{id:`in-een-dialog`,children:`In een Dialog`}),`
`,S.jsxs(r.p,{children:[`Gebruik in een dialoog of smal vlak `,S.jsx(r.code,{children:`padding="sm"`}),`.`]}),`
`,S.jsx(t,{of:p}),`
`,S.jsx(r.h3,{id:`een-deel-van-een-pagina`,children:`Een deel van een pagina`}),`
`,S.jsxs(r.p,{children:[`Met `,S.jsx(r.code,{children:`padding="lg"`}),` is een kaart een groot vlak: een tabel met zijn `,S.jsx(r.a,{href:`?path=/docs/molecules-filter-bar--docs`,children:`Filter bar`}),` en paginering, of een formulier. De ruimte wordt vanzelf kleiner op een smal scherm. Zo is te zien wat bij elkaar hoort.`]}),`
`,S.jsx(r.h3,{id:`compact-en-met-lijnen`,children:`Compact en met lijnen`}),`
`,S.jsxs(r.p,{children:[S.jsx(r.code,{children:`padding="sm"`}),` geeft minder ruimte. `,S.jsx(r.code,{children:`dividers`}),` zet een dunne lijn onder de header en boven de footer. Een lijn staat alleen tussen twee delen met inhoud.`]}),`
`,S.jsx(t,{of:v}),`
`,S.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,S.jsx(r.p,{children:`Een overzicht van aanslagen, elk met een status. De hele kaart opent de aanslag.`}),`
`,S.jsx(t,{of:u}),`
`,S.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,S.jsxs(r.ul,{children:[`
`,S.jsxs(r.li,{children:[`De card zet zelf geen `,S.jsx(r.code,{children:`role`}),`. Het element dat de app kiest, bepaalt de betekenis. Gebruik `,S.jsx(r.code,{children:`article`}),` voor iets dat op zichzelf staat, `,S.jsx(r.code,{children:`section`}),` met een kop voor een deel van de pagina, en `,S.jsx(r.code,{children:`li`}),` in een lijst met kaarten.`]}),`
`,S.jsxs(r.li,{children:[S.jsx(r.code,{children:`header`}),` en `,S.jsx(r.code,{children:`footer`}),` in een `,S.jsx(r.code,{children:`article`}),` of `,S.jsx(r.code,{children:`section`}),` zijn geen landmark. In een `,S.jsx(r.code,{children:`div`}),` of `,S.jsx(r.code,{children:`li`}),` die niet in zo'n element (of in `,S.jsx(r.code,{children:`main`}),`, `,S.jsx(r.code,{children:`aside`}),` of `,S.jsx(r.code,{children:`nav`}),`) staat, zijn het wel de landmarks van de pagina (`,S.jsx(r.code,{children:`banner`}),` en `,S.jsx(r.code,{children:`contentinfo`}),`), en dan staan er al snel meerdere. Gebruik daar `,S.jsx(r.code,{children:`<div alef-card-header>`}),` en `,S.jsx(r.code,{children:`<div alef-card-footer>`}),`. Een Dialog telt niet als zo'n element.`]}),`
`,S.jsxs(r.li,{children:[`Kies het niveau van de kop (`,S.jsx(r.code,{children:`h2`}),`, `,S.jsx(r.code,{children:`h3`}),`) dat in de pagina past, en het uiterlijk met `,S.jsx(r.code,{children:`appearance`}),` op de kop.`]}),`
`,S.jsx(r.li,{children:`De volgorde in beeld is de volgorde in de DOM.`}),`
`,S.jsx(r.li,{children:`Een klikbare kaart heeft één link, met de titel als naam. De inhoud van de kaart hoort niet bij die naam. Met het toetsenbord komt u eerst op de link en daarna op de andere knoppen.`}),`
`,S.jsx(r.li,{children:`Heeft de link de focus, dan staat de focusring om de hele kaart.`}),`
`,S.jsxs(r.li,{children:[`In Windows Hoog contrast vallen de vlakken weg. De rand van `,S.jsx(r.code,{children:`outlined`}),` en `,S.jsx(r.code,{children:`filled`}),` blijft zichtbaar.`]}),`
`]}),`
`,S.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,S.jsxs(r.p,{children:[`De card volgt de breedte van zijn container. Titel en acties vouwen om, knoppen en links in de footer ook, en een lang woord breekt af. Een afbeelding met `,S.jsx(r.code,{children:`mediaPosition="start"`}),` gaat boven de inhoud staan. Bij 320 px en bij 200% zoom loopt er niets over.`]}),`
`,S.jsx(t,{of:y}),`
`,S.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,S.jsxs(r.p,{children:[`De card gebruikt deze tokens. De lijst komt uit de CSS van het component. De `,S.jsx(r.code,{children:`--rhc-card-as-link-*`}),`, `,S.jsx(r.code,{children:`--rhc-card-horizontal-*`}),` en `,S.jsx(r.code,{children:`--rhc-card-full-bleed-*`}),` tokens gebruikt hij niet: de klikbare kaart en de afbeelding ernaast gebruiken de algemene tokens, en er is geen variant met tekst over de afbeelding. De tokens voor kop, ondertitel, icoon, metadata en link van de card gebruikt hij ook niet: die onderdelen zijn eigen componenten met hun eigen tokens. Verder ongebruikt: `,S.jsx(r.code,{children:`--rhc-card-inline-size`}),` (de layout bepaalt de breedte), `,S.jsx(r.code,{children:`--rhc-card-column-gap`}),` (te ruim voor acties naast elkaar), `,S.jsx(r.code,{children:`--rhc-card-focus-background-color`}),`, `,S.jsx(r.code,{children:`--rhc-card-focus-text-decoration`}),` en `,S.jsx(r.code,{children:`--rhc-card-active-text-decoration`}),` (de focus en de link zien eruit als elders), en de twee `,S.jsx(r.code,{children:`padding-*-end`}),` tokens: de card gebruikt de `,S.jsx(r.code,{children:`start`}),`-waarde aan beide kanten.`]}),`
`,S.jsx(t,{of:x,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var S;function init_card(){return(init_card=e((()=>{S=o(),c(),r(),_()})))()}init_card();export{MDXContent as default};