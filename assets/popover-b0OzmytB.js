import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./popover.stories-DRH_fvtC.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(i,{of:d}),`
`,m.jsx(r,{}),`
`,m.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,m.jsx(n.p,{children:`Een popover is een klein paneel bij een knop, met vrije inhoud zoals uitleg of een lijst met links. De rest van de pagina blijft bruikbaar.`}),`
`,m.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,m.jsx(n.pre,{children:m.jsx(n.code,{className:`language-ts`,children:`import { Popover, PopoverTrigger } from 'alef-ui/popover';
`})}),`
`,m.jsx(n.pre,{children:m.jsx(n.code,{className:`language-html`,children:`<button alef-button appearance="secondary" type="button" [alef-popover-trigger]="uitleg">
  Uitleg
</button>
<alef-popover #uitleg label="Uitleg">
  <p alef-paragraph>U kunt een boek twee keer verlengen.</p>
</alef-popover>
`})}),`
`,m.jsxs(n.p,{children:[`Zet het paneel direct na de knop. Dan gaat Tab na de inhoud verder met wat na de knop komt. `,m.jsx(n.code,{children:`close()`}),` op het paneel sluit het vanuit de app.`]}),`
`,m.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsx(n.li,{children:`Voor extra informatie bij één onderdeel, die niet altijd in beeld hoeft.`}),`
`]}),`
`,m.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Voor een lijst acties: gebruik `,m.jsx(n.a,{href:`?path=/docs/molecules-menu--docs`,children:`Menu`}),`.`]}),`
`,m.jsxs(n.li,{children:[`Voor een paar woorden bij een knop: gebruik `,m.jsx(n.a,{href:`?path=/docs/atoms-tooltip--docs`,children:`Tooltip`}),`.`]}),`
`,m.jsxs(n.li,{children:[`Voor een taak die iemand moet afmaken: gebruik `,m.jsx(n.a,{href:`?path=/docs/organisms-dialog--docs`,children:`Dialog`}),`.`]}),`
`,m.jsx(n.li,{children:`Voor informatie die iedereen nodig heeft: zet die gewoon op de pagina.`}),`
`]}),`
`,m.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,m.jsx(t,{of:f}),`
`,m.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,m.jsx(n.p,{children:`Een knop met de bronnen bij een tekst.`}),`
`,m.jsx(t,{of:u}),`
`,m.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Het paneel heeft `,m.jsx(n.code,{children:`role="dialog"`}),` met de naam uit `,m.jsx(n.code,{children:`label`}),`. De knop meldt met `,m.jsx(n.code,{children:`aria-expanded`}),` of het open is.`]}),`
`,m.jsx(n.li,{children:`Bij openen gaat de focus naar het paneel, zodat een schermlezer het voorleest.`}),`
`,m.jsx(n.li,{children:`Escape en de knop sluiten het paneel. De focus gaat dan terug naar de knop. In een Dialog sluit Escape alleen het paneel.`}),`
`,m.jsx(n.li,{children:`Het paneel sluit ook als iemand ernaast klikt of met Tab verder gaat.`}),`
`,m.jsx(n.li,{children:`Heeft de knop alleen een icoon, geef hem dan een naam die zegt waarvan het de uitleg is, zoals "Bronnen van lezer".`}),`
`]}),`
`,m.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,m.jsx(n.p,{children:`Het paneel blijft binnen het venster en gaat naar de andere kant van de knop als daar meer ruimte is. Past de inhoud niet, dan schuift het paneel zelf. Schuift de pagina, dan gaat het paneel mee met de knop.`}),`
`,m.jsx(t,{of:p}),`
`,m.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,m.jsx(t,{of:l,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?m.jsx(t,{...e,children:m.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var m;function init_popover(){return(init_popover=e((()=>{m=a(),s(),n(),c()})))()}init_popover();export{MDXContent as default};