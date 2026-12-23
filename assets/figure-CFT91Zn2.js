import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./figure.stories-DnmDONoZ.js";function _createMdxContent(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return g.jsxs(g.Fragment,{children:[g.jsx(i,{of:m}),`
`,g.jsx(r,{}),`
`,g.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,g.jsx(n.p,{children:`Figure zet een afbeelding, tabel of grafiek met een bijschrift bij elkaar. Het geeft het bijschrift de stijl van het thema en de ruimte ertussen.`}),`
`,g.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,g.jsx(n.pre,{children:g.jsx(n.code,{className:`language-ts`,children:`import { Figure, FigureCaption } from 'alef-ui/figure';
import { Image } from 'alef-ui/image';
`})}),`
`,g.jsx(n.pre,{children:g.jsx(n.code,{className:`language-html`,children:`<figure alef-figure>
  <img
    alef-image
    src="/kantoor.jpg"
    alt="Kantoorgebouw met de ingang in het midden"
    width="800"
    height="450"
  />
  <figcaption alef-figure-caption>
    De ingang zit aan de voorkant. Foto: naam van de maker.
  </figcaption>
</figure>
`})}),`
`,g.jsx(n.p,{children:`De app zet de inhoud erin. Figure importeert Image niet. Het bijschrift staat waar u het zet: onder of boven de inhoud. Het is de eerste of de laatste in de figure.`}),`
`,g.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsx(n.li,{children:`Voor een afbeelding, tabel of grafiek waar uitleg of een bronvermelding bij hoort.`}),`
`,g.jsx(n.li,{children:`Voor iets waar de tekst naar verwijst en dat als één geheel bij elkaar hoort.`}),`
`]}),`
`,g.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsx(n.li,{children:`Voor een afbeelding zonder bijschrift: gebruik alleen Image.`}),`
`,g.jsxs(n.li,{children:[`Voor een tabel die alleen een titel nodig heeft: gebruik de `,g.jsx(n.code,{children:`<caption>`}),` van Table.`]}),`
`,g.jsx(n.li,{children:`Voor een blok met kop, tekst en acties: gebruik Card.`}),`
`]}),`
`,g.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,g.jsx(t,{of:u}),`
`,g.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,g.jsx(n.h3,{id:`lang-bijschrift`,children:`Lang bijschrift`}),`
`,g.jsx(n.p,{children:`Een lang bijschrift loopt door op de volgende regel, ook een lang adres.`}),`
`,g.jsx(t,{of:h}),`
`,g.jsx(n.h3,{id:`met-een-tabel`,children:`Met een tabel`}),`
`,g.jsxs(n.p,{children:[`De tabel houdt zijn eigen `,g.jsx(n.code,{children:`<caption>`}),` als titel. Het bijschrift van de figure geeft de toelichting. Zet de tabel in een `,g.jsx(n.code,{children:`alef-table-container`}),`, dan scrolt een brede tabel binnen de figure.`]}),`
`,g.jsx(t,{of:f}),`
`,g.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,g.jsx(n.p,{children:`Een tekening van het kantoor bij de uitleg over langskomen.`}),`
`,g.jsx(t,{of:p}),`
`,g.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsxs(n.li,{children:[g.jsx(n.code,{children:`<figure>`}),` en `,g.jsx(n.code,{children:`<figcaption>`}),` horen voor de browser bij elkaar. Reken er niet op dat elke schermlezer het bijschrift als naam van de figure noemt: Chromium geeft de figure geen naam. Het bijschrift wordt wel in de leesvolgorde voorgelezen.`]}),`
`,g.jsxs(n.li,{children:[`Het bijschrift vervangt `,g.jsx(n.code,{children:`alt`}),` niet. `,g.jsx(n.code,{children:`alt`}),` zegt wat er op de afbeelding te zien is, voor wie hem niet ziet. Het bijschrift geeft context die iedereen leest, zoals waar, wanneer en van wie.`]}),`
`,g.jsx(n.li,{children:`Zeg niet twee keer hetzelfde. Een schermlezer leest dan de zin dubbel.`}),`
`,g.jsxs(n.li,{children:[`Zegt het bijschrift al alles wat de afbeelding zegt, dan mag `,g.jsx(n.code,{children:`alt=""`}),`.`]}),`
`]}),`
`,g.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,g.jsx(n.p,{children:`De figure volgt de breedte van zijn container. De afbeelding krimpt mee, het bijschrift loopt door op de volgende regel en een brede tabel scrolt in zijn eigen container. Bij 320 px en bij 200% zoom loopt er niets buiten het kader.`}),`
`,g.jsx(t,{of:d}),`
`,g.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,g.jsx(n.p,{children:`Figure gebruikt deze tokens. De lijst komt uit de CSS van het component.`}),`
`,g.jsx(t,{of:c,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?g.jsx(t,{...e,children:g.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var g;function init_figure(){return(init_figure=e((()=>{g=a(),s(),n(),l()})))()}init_figure();export{MDXContent as default};