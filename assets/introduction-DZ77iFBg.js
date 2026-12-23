import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{h as t,m as n,p as r}from"./iframe-D7y_odCd.js";import{s as i}from"./chunk-242VQQM5-Dk2mp705.js";import{i as a,r as o}from"./react-BAJuVmwN.js";function _createMdxContent(e){let t={code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return s.jsxs(s.Fragment,{children:[s.jsx(r,{title:`Tokens/Introductie`}),`
`,s.jsx(n,{children:`Introductie`}),`
`,s.jsxs(t.p,{children:[`Het standaardthema is `,s.jsx(t.code,{children:`rhc-theme`}),`. De applicatie laadt de token-CSS één keer en zet die class op een ouder-element. Componenten verwijzen naar variabelen en bevatten zelf geen kleur, lettertype of maat.`]}),`
`,s.jsx(t.h2,{id:`de-lagen`,children:`De lagen`}),`
`,s.jsx(t.p,{children:`Een token hoort bij één laag. De keten loopt van component naar basis naar rhc.`}),`
`,s.jsxs(t.ol,{children:[`
`,s.jsxs(t.li,{children:[s.jsx(t.strong,{children:`rhc`}),` (`,s.jsx(t.code,{children:`--rhc-*`}),`): de ruwe waarden van de Rijkshuisstijl, zoals `,s.jsx(t.code,{children:`--rhc-color-lintblauw-500`}),`. Een component kiest hier niet rechtstreeks uit.`]}),`
`,s.jsxs(t.li,{children:[s.jsx(t.strong,{children:`basis`}),` (`,s.jsx(t.code,{children:`--basis-*`}),`): de semantische laag, zoals `,s.jsx(t.code,{children:`--basis-color-action-1-bg-default`}),`. Een component zonder eigen token gebruikt deze laag.`]}),`
`,s.jsxs(t.li,{children:[s.jsx(t.strong,{children:`component`}),` (`,s.jsx(t.code,{children:`--nl-button-*`}),` en dergelijke): de tokens van één component. Ze verwijzen naar basis-tokens.`]}),`
`,s.jsxs(t.li,{children:[s.jsx(t.strong,{children:`alef`}),` (`,s.jsx(t.code,{children:`--alef-*`}),`): de basiswaarden waar afstand, lettergrootte, radius en schaduw een veelvoud van zijn. Een app zet die waarden zelf, in CSS op het element met `,s.jsx(t.code,{children:`rhc-theme`}),`.`]}),`
`]}),`
`,s.jsx(t.h2,{id:`waar-vind-je-wat`,children:`Waar vind je wat`}),`
`,s.jsxs(t.ul,{children:[`
`,s.jsxs(t.li,{children:[s.jsx(t.strong,{children:`Kleur`}),`: de hoofdkleuren van het thema, de rollen (ook op donkere vlakken), het contrast per rol en het palet, in licht en donker.`]}),`
`,s.jsxs(t.li,{children:[s.jsx(t.strong,{children:`Typografie`}),`: lettertype, grootte, regelafstand en gewicht.`]}),`
`,s.jsxs(t.li,{children:[s.jsx(t.strong,{children:`Afstand en maat`}),`: alle afstandsschalen, de maten, de kolombreedtes en de raakgrootte.`]}),`
`,s.jsxs(t.li,{children:[s.jsx(t.strong,{children:`Radius en schaduw`}),`: hoeken, randdikte en schaduwen.`]}),`
`,s.jsxs(t.li,{children:[s.jsx(t.strong,{children:`Alle tokens`}),`: alle tokens uit `,s.jsx(t.code,{children:`tokens.json`}),`, met een filter op laag.`]}),`
`]}),`
`,s.jsx(t.p,{children:`Elke tabel toont het voorbeeld, de naam (met een knop om hem te kopiëren), waar het token naar verwijst en de waarde in licht en donker. De waarden zijn gemeten in de browser.`}),`
`,s.jsxs(t.p,{children:[`Agents en tools lezen `,s.jsx(t.code,{children:`tokens.json`}),` in plaats van CSS. De uitleg staat in `,s.jsx(t.code,{children:`docs/tokens.md`}),`.`]})]})}function MDXContent(e={}){let{wrapper:t}={...a(),...e.components};return t?s.jsx(t,{...e,children:s.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var s;function init_introduction(){return(init_introduction=e((()=>{s=i(),o(),t()})))()}init_introduction();export{MDXContent as default};