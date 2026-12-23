import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,i as u,l as d,n as f,o as p,r as m,s as h,t as g}from"./color.stories-B68psA6-.js";function _createMdxContent(e){let n={code:`code`,h2:`h2`,p:`p`,strong:`strong`,...o(),...e.components};return _.jsxs(_.Fragment,{children:[_.jsx(i,{of:l}),`
`,_.jsx(r,{}),`
`,_.jsxs(n.p,{children:[`Kleur loopt in drie lagen: `,_.jsx(n.strong,{children:`palet`}),` → `,_.jsx(n.strong,{children:`rollen`}),` → `,_.jsx(n.strong,{children:`component`}),`. Het palet zijn de ruwe kleuren van de Rijkshuisstijl (`,_.jsx(n.code,{children:`--rhc-color-*`}),`). Een rol geeft zo'n kleur een betekenis (`,_.jsx(n.code,{children:`--basis-color-<rol>-*`}),`). Een component gebruikt alleen rollen, nooit het palet. Daarom zie je dezelfde kleur vaak meerdere keren: als paletkleur en als een of meer rollen.`]}),`
`,_.jsx(n.p,{children:`Elke waarde is gemeten in de browser, in licht en in donker. Met de knop naast een tokennaam zet je die naam op het klembord.`}),`
`,_.jsx(n.h2,{id:`hoofdkleuren`,children:`Hoofdkleuren`}),`
`,_.jsx(n.p,{children:`De kleuren die het thema uitmaken, met het token dat een component ervoor gebruikt.`}),`
`,_.jsx(t,{of:u,sourceState:`none`}),`
`,_.jsx(n.h2,{id:`rollen`,children:`Rollen`}),`
`,_.jsxs(n.p,{children:[`Een rol is een betekenis, zoals Actie of Waarschuwing, met een achtergrond (`,_.jsx(n.code,{children:`bg`}),`), een rand (`,_.jsx(n.code,{children:`border`}),`) en een tekstkleur (`,_.jsx(n.code,{children:`color`}),`) in vijf stappen. Rollen bestaan apart, ook als ze in dit thema dezelfde kleuren hebben: zo kan een ander thema ze wel onderscheiden. Kies de rol op betekenis, niet op de kleur die je nu ziet.`]}),`
`,_.jsx(t,{of:p,sourceState:`none`}),`
`,_.jsx(n.h2,{id:`rollen-op-donkere-vlakken-inverse`,children:`Rollen op donkere vlakken (inverse)`}),`
`,_.jsx(n.p,{children:`Elke rol heeft een inverse variant, voor een donker vlak in een licht thema of andersom, zoals een donkere balk of voettekst. Gebruik tekst, rand en achtergrond uit dezelfde inverse rol.`}),`
`,_.jsx(t,{of:m}),`
`,_.jsx(n.h2,{id:`contrast`,children:`Contrast`}),`
`,_.jsxs(n.p,{children:[`Per rol staan twee paren: `,_.jsx(n.code,{children:`color-document`}),` op `,_.jsx(n.code,{children:`bg-document`}),`, en `,_.jsx(n.code,{children:`color-default`}),` op `,_.jsx(n.code,{children:`bg-default`}),`. De verhouding volgt de WCAG 2.x-formule. Gewone tekst heeft minstens 4,5:1 nodig. Staat er "onvoldoende", gebruik dat paar dan niet voor tekst.`]}),`
`,_.jsx(t,{of:g,sourceState:`none`}),`
`,_.jsx(n.h2,{id:`focus`,children:`Focus`}),`
`,_.jsx(n.p,{children:`Component-tokens voor focus zijn in dit thema leeg. Een component gebruikt daarom deze basis-tokens voor de focusring.`}),`
`,_.jsx(t,{of:f}),`
`,_.jsx(n.h2,{id:`licht-en-donker`,children:`Licht en donker`}),`
`,_.jsx(n.p,{children:`Elk blok kiest zijn eigen schema, ook binnen een pagina met een andere keuze. Een blok zonder keuze volgt het blok erboven.`}),`
`,_.jsx(t,{of:h}),`
`,_.jsx(n.h2,{id:`palet`,children:`Palet`}),`
`,_.jsxs(n.p,{children:[`Een component gebruikt nooit direct een paletkleur, maar een rol. Het palet is de bron achter de rollen: de families zijn de kleuren van de Rijkshuisstijl, per stap. Wit, zwart en transparent staan bij de basiskleuren. Welke families gebruikt worden, rekent deze pagina uit `,_.jsx(n.code,{children:`tokens.json`}),` uit.`]}),`
`,_.jsx(t,{of:c,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?_.jsx(t,{...e,children:_.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var _;function init_color(){return(init_color=e((()=>{_=a(),s(),n(),d()})))()}init_color();export{MDXContent as default};