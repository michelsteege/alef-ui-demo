import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,i as l,n as u,r as d,t as f}from"./filter-bar.stories-CjjjN7Vf.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return p.jsxs(p.Fragment,{children:[p.jsx(i,{of:l}),`
`,p.jsx(r,{}),`
`,p.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,p.jsx(n.p,{children:`De filterbalk zet een zoekveld, filters en knoppen op één lijn, boven de tabel of lijst waar ze bij horen. De app levert de velden en filtert zelf.`}),`
`,p.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,p.jsx(n.pre,{children:p.jsx(n.code,{className:`language-ts`,children:`import { FilterBar } from 'alef-ui/filter-bar';
`})}),`
`,p.jsx(n.pre,{children:p.jsx(n.code,{className:`language-html`,children:`<form alef-filter-bar role="search" aria-label="Uitleningen">
  <alef-form-field label="Zoek op titel">
    <input alef-textbox type="search" />
  </alef-form-field>
  <div alef-filter-bar-actions>
    <button alef-button type="button" appearance="secondary">Wissen</button>
  </div>
</form>
`})}),`
`,p.jsxs(n.p,{children:[`Zet knoppen, een schakelaar of een link in `,p.jsx(n.code,{children:`alef-filter-bar-actions`}),`. Die staan aan het einde van de rij.`]}),`
`,p.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,p.jsxs(n.ul,{children:[`
`,p.jsxs(n.li,{children:[`Boven een tabel of lijst die de bezoeker doorzoekt of filtert. Zet ze samen in een `,p.jsx(n.a,{href:`?path=/docs/molecules-card--docs`,children:`Card`}),` met `,p.jsx(n.code,{children:`padding="lg"`}),`, dan is te zien wat bij elkaar hoort.`]}),`
`]}),`
`,p.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,p.jsxs(n.ul,{children:[`
`,p.jsxs(n.li,{children:[`Bij een formulier met gegevens: zet de velden onder elkaar in een `,p.jsx(n.a,{href:`?path=/docs/layout-stack--docs`,children:`Stack`}),`.`]}),`
`]}),`
`,p.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,p.jsx(t,{of:u}),`
`,p.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,p.jsxs(n.ul,{children:[`
`,p.jsxs(n.li,{children:[`De balk heeft zelf geen rol. Zoekt hij, gebruik dan `,p.jsx(n.code,{children:`<form role="search">`}),` met een naam.`]}),`
`,p.jsxs(n.li,{children:[`Elk veld houdt zijn zichtbare label. Meld het aantal resultaten in een element met `,p.jsx(n.code,{children:`role="status"`}),`.`]}),`
`]}),`
`,p.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,p.jsx(n.p,{children:`Passen de velden niet naast elkaar, dan lopen ze door op de volgende regel.`}),`
`,p.jsx(t,{of:f}),`
`,p.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,p.jsx(t,{of:d,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?p.jsx(t,{...e,children:p.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var p;function init_filter_bar(){return(init_filter_bar=e((()=>{p=a(),s(),n(),c()})))()}init_filter_bar();export{MDXContent as default};