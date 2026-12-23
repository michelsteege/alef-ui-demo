import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./container.stories-Cyb9lE2B.js";function _createMdxContent(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return g.jsxs(g.Fragment,{children:[g.jsx(a,{of:f}),`
`,g.jsx(i,{}),`
`,g.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,g.jsxs(r.p,{children:[`Container begrenst de inhoud op de maximale paginabreedte, `,g.jsx(r.code,{children:`--basis-page-max-inline-size`}),` (84rem), en centreert die. Rondom de inhoud zit binnenruimte. De standaard, `,g.jsx(r.code,{children:`page`}),`, lijnt uit met de page header en footer en wordt kleiner op een smal scherm. De aanroeper levert de inhoud.`]}),`
`,g.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,g.jsx(r.pre,{children:g.jsx(r.code,{className:`language-ts`,children:`import { Container } from 'alef-ui/container';
`})}),`
`,g.jsx(r.pre,{children:g.jsx(r.code,{className:`language-html`,children:`<alef-container>
  <p>Inhoud van de pagina.</p>
</alef-container>
`})}),`
`,g.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,g.jsxs(r.ul,{children:[`
`,g.jsx(r.li,{children:`Een pagina of sectie mag op een brede scherm niet over de hele breedte lopen.`}),`
`,g.jsx(r.li,{children:`De inhoud moet gecentreerd staan met vaste binnenruimte aan de zijkanten.`}),`
`,g.jsx(r.li,{children:`Je zet de container in main van een shell, rond de inhoud van de pagina.`}),`
`]}),`
`,g.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,g.jsxs(r.ul,{children:[`
`,g.jsx(r.li,{children:`Niet om het menu en de zijbalk van een shell: zet de container in main, rond de inhoud.`}),`
`,g.jsxs(r.li,{children:[`Je wilt alleen ruimte tussen blokken onder elkaar: gebruik `,g.jsx(r.a,{href:`?path=/docs/layout-stack--docs`,children:`Stack`}),`.`]}),`
`,g.jsxs(r.li,{children:[`Je wilt blokken naast elkaar of in kolommen: gebruik `,g.jsx(r.a,{href:`?path=/docs/layout-row--docs`,children:`Row`}),` of `,g.jsx(r.a,{href:`?path=/docs/layout-grid--docs`,children:`Grid`}),`, eventueel binnen de container.`]}),`
`]}),`
`,g.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,g.jsx(r.p,{children:`Het vlak met streeppatroon is de pagina. Het vakje stelt de inhoud voor. De ruimte tussen vlak en vakje is de binnenruimte van de container.`}),`
`,g.jsx(t,{of:l}),`
`,g.jsx(n,{of:l}),`
`,g.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,g.jsx(r.h3,{id:`maximale-breedte`,children:`Maximale breedte`}),`
`,g.jsxs(r.p,{children:[`De grens is `,g.jsx(r.code,{children:`--basis-page-max-inline-size`}),`, 84rem. Dat is breder dan dit voorbeeld, daarom staat de grens hier op 24rem. Zo zie je dat de container niet breder wordt dan de grens en in het midden van het vlak blijft staan.`]}),`
`,g.jsx(t,{of:h}),`
`,g.jsx(r.h3,{id:`ruimte`,children:`Ruimte`}),`
`,g.jsxs(r.p,{children:[g.jsx(r.code,{children:`padding`}),` kiest de binnenruimte rondom de inhoud: `,g.jsx(r.code,{children:`page`}),` (de standaard), of een trap van `,g.jsx(r.code,{children:`2xs`}),` tot `,g.jsx(r.code,{children:`6xl`}),`, voor blok en inline dezelfde. Het bijschrift boven elk voorbeeld noemt de waarde.`]}),`
`,g.jsx(t,{of:p}),`
`,g.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,g.jsx(r.p,{children:`Een paginakop en een alinea in een container.`}),`
`,g.jsx(t,{of:u}),`
`,g.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,g.jsxs(r.ul,{children:[`
`,g.jsx(r.li,{children:`De leesvolgorde is de volgorde in de DOM. Container verandert die niet.`}),`
`,g.jsxs(r.li,{children:[`Layout verandert geen semantiek. Container zet geen rol en is geen landmark. Gebruik zelf `,g.jsx(r.code,{children:`main`}),`, `,g.jsx(r.code,{children:`section`}),` of `,g.jsx(r.code,{children:`article`}),` waar dat past.`]}),`
`,g.jsx(r.li,{children:`Houd de regels leesbaar: de maximale breedte voorkomt dat tekstregels op een breed scherm te lang worden.`}),`
`]}),`
`,g.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,g.jsx(r.p,{children:`Bij 320 px en bij 200% zoom vult de container het vlak. De maximale breedte maakt hem nooit breder dan het vlak, de tekst wikkelt en er komt geen horizontale scrollbalk.`}),`
`,g.jsx(t,{of:d}),`
`,g.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,g.jsxs(r.ul,{children:[`
`,g.jsxs(r.li,{children:[g.jsx(r.code,{children:`--basis-page-max-inline-size`}),` voor de maximale breedte.`]}),`
`,g.jsxs(r.li,{children:[g.jsx(r.code,{children:`--alef-page-padding-block`}),` en `,g.jsx(r.code,{children:`--alef-page-padding-inline`}),` voor `,g.jsx(r.code,{children:`page`}),`.`]}),`
`,g.jsxs(r.li,{children:[g.jsx(r.code,{children:`--basis-space-block-2xs`}),` tot en met `,g.jsx(r.code,{children:`--basis-space-block-6xl`}),` voor de binnenruimte boven en onder.`]}),`
`,g.jsxs(r.li,{children:[g.jsx(r.code,{children:`--basis-space-inline-2xs`}),` tot en met `,g.jsx(r.code,{children:`--basis-space-inline-6xl`}),` voor de binnenruimte links en rechts.`]}),`
`]})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?g.jsx(t,{...e,children:g.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var g;function init_container(){return(init_container=e((()=>{g=o(),c(),r(),m()})))()}init_container();export{MDXContent as default};