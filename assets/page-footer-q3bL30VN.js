import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./page-footer.stories-BzxFul4y.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return g.jsxs(g.Fragment,{children:[g.jsx(i,{of:l}),`
`,g.jsx(r,{}),`
`,g.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,g.jsxs(n.p,{children:[`De page footer is de onderkant van een pagina: kolommen met links, en een onderste regel met links zoals Privacy en Toegankelijkheid. De footer is licht, met de `,g.jsx(n.code,{children:`compact`}),`-tokens van het thema, en niet de donkere variant. Dat past bij de stijl van belastingdienst.nl.`]}),`
`,g.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,g.jsx(n.pre,{children:g.jsx(n.code,{className:`language-ts`,children:`import { PageFooter } from 'alef-ui/page-footer';
import { Heading } from 'alef-ui/heading';
import { Link } from 'alef-ui/link';
`})}),`
`,g.jsx(n.pre,{children:g.jsx(n.code,{className:`language-html`,children:`<footer alef-page-footer>
  <section alef-page-footer-column>
    <h2 alef-heading appearance="level-4">Contact</h2>
    <ul alef-page-footer-links role="list">
      <li><a alef-link href="/bellen">Bel ons</a></li>
    </ul>
  </section>
  <div alef-page-footer-bottom>
    <ul alef-page-footer-links role="list">
      <li><a alef-link href="/privacy">Privacy</a></li>
      <li><a alef-link href="/toegankelijkheid">Toegankelijkheid</a></li>
    </ul>
  </div>
</footer>
`})}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsxs(n.li,{children:[g.jsx(n.code,{children:`alef-page-footer-column`}),` is een kolom: een kop met een lijst.`]}),`
`,g.jsxs(n.li,{children:[g.jsx(n.code,{children:`alef-page-footer-column="end"`}),` zet de laatste kolom rechts, op de lijn van de inhoud. Op een smal scherm staat hij gewoon onder de andere.`]}),`
`,g.jsxs(n.li,{children:[g.jsx(n.code,{children:`alef-page-footer-bottom`}),` is de onderste regel, met een dunne lijn erboven als er kolommen zijn.`]}),`
`,g.jsxs(n.li,{children:[g.jsx(n.code,{children:`alef-page-footer-links`}),` is een lijst links zonder opsommingstekens. In een kolom staan ze onder elkaar, in de onderste regel naast elkaar.`]}),`
`]}),`
`,g.jsx(n.p,{children:`Andere inhoud direct in de footer wordt niet getoond.`}),`
`,g.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsx(n.li,{children:`Onderaan elke pagina van een dienst.`}),`
`,g.jsxs(n.li,{children:[`Samen met de `,g.jsx(n.a,{href:`?path=/docs/templates-shell--docs`,children:`Shell`}),`: `,g.jsx(n.code,{children:`<footer alef-page-footer alef-shell-footer>`}),`.`]}),`
`]}),`
`,g.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsxs(n.li,{children:[`Voor het hoofdmenu: gebruik de `,g.jsx(n.a,{href:`?path=/docs/molecules-navigation-bar--docs`,children:`Navigation bar`}),`.`]}),`
`,g.jsxs(n.li,{children:[`Voor een gewone lijst in de inhoud: gebruik de `,g.jsx(n.a,{href:`?path=/docs/atoms-unordered-list--docs`,children:`Unordered list`}),`.`]}),`
`]}),`
`,g.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,g.jsx(t,{of:p}),`
`,g.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,g.jsx(n.h3,{id:`zonder-onderste-regel`,children:`Zonder onderste regel`}),`
`,g.jsx(t,{of:c}),`
`,g.jsx(n.h3,{id:`zonder-kolommen`,children:`Zonder kolommen`}),`
`,g.jsx(n.p,{children:`Er staat dan geen lijn en geen lege ruimte boven de regel.`}),`
`,g.jsx(t,{of:f}),`
`,g.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,g.jsx(n.p,{children:`Een hele pagina in een shell, met header, navigatie, inhoud en footer.`}),`
`,g.jsx(t,{of:d}),`
`,g.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsxs(n.li,{children:[`Een `,g.jsx(n.code,{children:`<footer>`}),` is alleen het landmark `,g.jsx(n.code,{children:`contentinfo`}),` als hij niet in een `,g.jsx(n.code,{children:`article`}),`, `,g.jsx(n.code,{children:`aside`}),`, `,g.jsx(n.code,{children:`main`}),`, `,g.jsx(n.code,{children:`nav`}),` of `,g.jsx(n.code,{children:`section`}),` staat. Gebruik er een per pagina. De voorbeelden op deze pagina staan in een `,g.jsx(n.code,{children:`section`}),`, behalve dat in de shell.`]}),`
`,g.jsxs(n.li,{children:[`Zet `,g.jsx(n.code,{children:`role="list"`}),` op elke lijst met `,g.jsx(n.code,{children:`alef-page-footer-links`}),`. Safari haalt met VoiceOver de lijstbetekenis weg bij een lijst zonder opsommingstekens.`]}),`
`,g.jsx(n.li,{children:`Kies het niveau van de koppen dat in de pagina past.`}),`
`,g.jsx(n.li,{children:`De links in de lijsten hebben geen streep. Ze staan los in een lijst, niet in lopende tekst. Bij hover komt de streep terug.`}),`
`,g.jsx(n.li,{children:`Elke link in een lijst is minstens 48 px hoog.`}),`
`]}),`
`,g.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,g.jsx(n.p,{children:`De kolommen vouwen om: er staan er zoveel naast elkaar als passen. Bij 320 px en bij 200% zoom staat alles onder elkaar en breekt een lang woord af.`}),`
`,g.jsx(t,{of:h}),`
`,g.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,g.jsxs(n.p,{children:[`Van de tokens van de bron gebruikt de footer niet: de donkere kleuren (`,g.jsx(n.code,{children:`--rhc-page-footer-background-color`}),` en `,g.jsx(n.code,{children:`--rhc-page-footer-color`}),`), de `,g.jsx(n.code,{children:`primary`}),`-maten en de tokens voor tagline en identiteit. De footer heeft geen eigen marge.`]}),`
`,g.jsx(t,{of:u,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?g.jsx(t,{...e,children:g.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var g;function init_page_footer(){return(init_page_footer=e((()=>{g=a(),s(),n(),m()})))()}init_page_footer();export{MDXContent as default};