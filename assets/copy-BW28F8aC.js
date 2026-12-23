import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{i as c,n as l,r as u,t as d}from"./copy.stories-BMZDZ1YY.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(i,{of:u}),`
`,f.jsx(r,{}),`
`,f.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,f.jsxs(n.p,{children:[`Met `,f.jsx(n.code,{children:`alef-copy`}),` zet een knop een tekst op het klembord. Het is geen eigen component: u gebruikt de gewone `,f.jsx(n.a,{href:`?path=/docs/atoms-button--docs`,children:`Button`}),`, in elk uiterlijk.`]}),`
`,f.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,f.jsx(n.pre,{children:f.jsx(n.code,{className:`language-ts`,children:`import { Copy } from 'alef-ui/copy';
`})}),`
`,f.jsx(n.pre,{children:f.jsx(n.code,{className:`language-html`,children:`<button
  alef-button
  type="button"
  [alef-copy]="address"
  copiedText="Gekopieerd"
  failedText="Kopiëren is niet gelukt"
>
  Kopieer adres
</button>
`})}),`
`,f.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsx(n.li,{children:`Bij een technische waarde die iemand ergens anders nodig heeft, zoals een adres of een systeemnaam.`}),`
`]}),`
`,f.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsx(n.li,{children:`Bij gewone tekst, of bij elke waarde in een lange lijst. Dan wordt de pagina onrustig, en het zijn veel stappen met Tab.`}),`
`]}),`
`,f.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,f.jsxs(n.p,{children:[f.jsx(n.code,{children:`#copy="alefCopy"`}),` geeft toegang tot `,f.jsx(n.code,{children:`copy.state()`}),`: `,f.jsx(n.code,{children:`idle`}),`, `,f.jsx(n.code,{children:`copied`}),` of `,f.jsx(n.code,{children:`failed`}),`. Na twee seconden is het weer `,f.jsx(n.code,{children:`idle`}),`. Laat daarmee zien wat er gebeurd is.`]}),`
`,f.jsx(t,{of:l}),`
`,f.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,f.jsx(n.h3,{id:`alleen-een-icoon`,children:`Alleen een icoon`}),`
`,f.jsxs(n.p,{children:[`De knop heeft dan een naam nodig die zegt wat hij kopieert. Dat kan met een `,f.jsx(n.a,{href:`?path=/docs/atoms-tooltip--docs`,children:`Tooltip`}),`. De iconen `,f.jsx(n.code,{children:`copy`}),` en `,f.jsx(n.code,{children:`check`}),` zitten in Icon.`]}),`
`,f.jsx(t,{of:d}),`
`,f.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsxs(n.li,{children:[`Een schermlezer hoort `,f.jsx(n.code,{children:`copiedText`}),` of `,f.jsx(n.code,{children:`failedText`}),`. Die teksten zijn verplicht.`]}),`
`,f.jsx(n.li,{children:`Laat het resultaat ook zien, met een ander icoon of een andere tekst.`}),`
`,f.jsx(n.li,{children:`De focus blijft op de knop.`}),`
`,f.jsxs(n.li,{children:[`De browser staat kopiëren alleen toe op een pagina met https, of op localhost. Anders is de stand `,f.jsx(n.code,{children:`failed`}),`. Zorg dat iemand de tekst dan zelf kan selecteren.`]}),`
`]}),`
`,f.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,f.jsx(n.p,{children:`Het hulpmiddel heeft geen eigen uiterlijk. De knop volgt de regels van Button.`}),`
`,f.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,f.jsx(n.p,{children:`Er is geen CSS en er zijn geen eigen tokens.`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var f;function init_copy(){return(init_copy=e((()=>{f=a(),s(),n(),c()})))()}init_copy();export{MDXContent as default};