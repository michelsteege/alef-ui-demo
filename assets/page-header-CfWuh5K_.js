import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _}from"./page-header.stories-CYNTuV3Y.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(a,{of:f}),`
`,v.jsx(i,{}),`
`,v.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,v.jsxs(r.p,{children:[`De page header is de bovenkant van een pagina: een logo met daarnaast bijvoorbeeld de navigatie, en een dunne lijn over de volle breedte. De inhoud is begrensd op de paginabreedte en lijnt uit met `,v.jsx(r.a,{href:`?path=/docs/layout-container--docs`,children:`Container`}),` en de `,v.jsx(r.a,{href:`?path=/docs/organisms-page-footer--docs`,children:`Page footer`}),`.`]}),`
`,v.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,v.jsx(r.pre,{children:v.jsx(r.code,{className:`language-ts`,children:`import { PageHeader } from 'alef-ui/page-header';
import { NavigationBar, NavigationLink } from 'alef-ui/navigation-bar';
`})}),`
`,v.jsx(r.pre,{children:v.jsx(r.code,{className:`language-html`,children:`<header alef-page-header>
  <a alef-page-header-logo href="/">
    <img src="logo.svg" alt="Naam van de dienst, naar de startpagina" />
  </a>
  <nav alef-navigation-bar aria-label="Hoofdmenu">...</nav>
</header>
`})}),`
`,v.jsxs(r.p,{children:[`De bibliotheek levert geen logo. De app zet op de plek `,v.jsx(r.code,{children:`alef-page-header-logo`}),` een `,v.jsx(r.code,{children:`<a>`}),` met daarin een `,v.jsx(r.code,{children:`<img alt>`}),` of een svg. De naam van de link zegt waar hij heen gaat: de `,v.jsx(r.code,{children:`alt`}),` van de afbeelding, of `,v.jsx(r.code,{children:`role="img"`}),` met `,v.jsx(r.code,{children:`aria-label`}),` op de svg. Alles zonder dat attribuut komt naast het logo, of eronder als er geen plaats is.`]}),`
`,v.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsx(r.li,{children:`Bovenaan elke pagina van een dienst.`}),`
`,v.jsxs(r.li,{children:[`Samen met de `,v.jsx(r.a,{href:`?path=/docs/templates-shell--docs`,children:`Shell`}),`: `,v.jsx(r.code,{children:`<header alef-page-header alef-shell-header>`}),`.`]}),`
`]}),`
`,v.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[`Voor de kop van een sectie of een kaart: gebruik een `,v.jsx(r.a,{href:`?path=/docs/atoms-heading--docs`,children:`Heading`}),`.`]}),`
`,v.jsxs(r.li,{children:[`Voor alleen een rij links: gebruik de `,v.jsx(r.a,{href:`?path=/docs/molecules-navigation-bar--docs`,children:`Navigation bar`}),`.`]}),`
`]}),`
`,v.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,v.jsx(t,{of:l}),`
`,v.jsx(n,{of:l}),`
`,v.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,v.jsx(r.h3,{id:`logo-in-het-midden`,children:`Logo in het midden`}),`
`,v.jsxs(r.p,{children:[`Met `,v.jsx(r.code,{children:`logoAlign="center"`}),` staat het logo in het midden. Standaard is `,v.jsx(r.code,{children:`start`}),`.`]}),`
`,v.jsx(t,{of:_}),`
`,v.jsx(r.h3,{id:`alleen-logo`,children:`Alleen logo`}),`
`,v.jsx(r.p,{children:`Zonder navigatie blijft de lijn onderaan staan.`}),`
`,v.jsx(t,{of:p}),`
`,v.jsx(r.h3,{id:`in-beeld-blijven`,children:`In beeld blijven`}),`
`,v.jsxs(r.p,{children:[v.jsx(r.code,{children:`sticky`}),` houdt de header in beeld als de pagina scrolt. Standaard is `,v.jsx(r.code,{children:`none`}),`.`]}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`scroll-up`}),`: de header gaat weg bij omlaag scrollen en komt terug bij omhoog scrollen. Dit past bij de meeste pagina's: tijdens het lezen is er meer ruimte, en het menu is dichtbij.`]}),`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`always`}),`: de header blijft altijd staan. Neemt hij meer dan een derde van de hoogte in, zoals bij sterk inzoomen, dan gedraagt hij zich als `,v.jsx(r.code,{children:`scroll-up`}),`.`]}),`
`]}),`
`,v.jsx(r.p,{children:`De header zet zelf twee waarden, dus de app hoeft daar niets voor te doen:`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`--alef-sticky-offset`}),`, op het element met `,v.jsx(r.code,{children:`rhc-theme`}),` eromheen. Een sticky Sidebar, Table of contents of tabelkop schuift daarmee onder de header mee.`]}),`
`,v.jsxs(r.li,{children:[v.jsx(r.code,{children:`scroll-padding-top`}),`, op de pagina. Een link naar een kop komt daardoor niet achter de header uit.`]}),`
`]}),`
`,v.jsx(t,{of:m}),`
`,v.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,v.jsx(r.p,{children:`De header in een shell, met de inhoud in een container.`}),`
`,v.jsx(t,{of:d}),`
`,v.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,v.jsxs(r.ul,{children:[`
`,v.jsxs(r.li,{children:[`Een `,v.jsx(r.code,{children:`<header>`}),` is alleen het landmark `,v.jsx(r.code,{children:`banner`}),` als hij niet in een `,v.jsx(r.code,{children:`article`}),`, `,v.jsx(r.code,{children:`aside`}),`, `,v.jsx(r.code,{children:`main`}),`, `,v.jsx(r.code,{children:`nav`}),` of `,v.jsx(r.code,{children:`section`}),` staat. Zet hem dus direct in de pagina of in de shell, en gebruik er een per pagina. De voorbeelden op deze pagina staan in een `,v.jsx(r.code,{children:`section`}),`, behalve dat in de shell.`]}),`
`,v.jsx(r.li,{children:`Zet de skiplink voor de header.`}),`
`,v.jsxs(r.li,{children:[`Met `,v.jsx(r.code,{children:`sticky`}),` komt een verborgen header terug zodra de focus erin komt. Hij blijft staan zolang de focus met het toetsenbord erin zit of een menu open is. Wie om minder beweging vraagt, ziet hem zonder animatie komen en gaan.`]}),`
`,v.jsx(r.li,{children:`De volgorde van Tab is de volgorde in de DOM: eerst het logo, dan de navigatie.`}),`
`]}),`
`,v.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,v.jsx(r.p,{children:`Is er geen plaats naast het logo, dan staat de navigatie eronder. Bij 320 px en bij 200% zoom schaalt een breed logo mee en lopen de links van de navigatie door op de volgende regel.`}),`
`,v.jsx(t,{of:h}),`
`,v.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,v.jsxs(r.p,{children:[`Een `,v.jsx(r.code,{children:`<nav>`}),` die direct in de header staat, loopt tot de rand van de binnenruimte, zodat de tekst van de eerste link op een smal scherm onder het logo begint. De header zet `,v.jsx(r.code,{children:`--rhc-navigation-bar-border-block-end-width`}),` op 0, zodat er niet twee lijnen onder elkaar staan. De header heeft geen eigen marge.`]}),`
`,v.jsx(t,{of:g,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var v;function init_page_header(){return(init_page_header=e((()=>{v=o(),c(),r(),u()})))()}init_page_header();export{MDXContent as default};