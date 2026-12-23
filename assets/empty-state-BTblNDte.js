import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,i as u,l as d,n as f,o as p,r as m,s as h,t as g,u as _}from"./empty-state.stories-QNlZSZEs.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(i,{of:d}),`
`,v.jsx(r,{}),`
`,v.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,v.jsx(n.p,{children:`Een empty state vertelt dat er niets te tonen is, waarom, en wat de bezoeker nu kan doen. Hij heeft plekken voor een icoon, een kop, tekst en acties, gecentreerd in de ruimte die hij krijgt. Alle tekst komt van de app.`}),`
`,v.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,v.jsx(n.pre,{children:v.jsx(n.code,{className:`language-ts`,children:`import { EmptyState, EmptyStateActions, EmptyStateIcon } from 'alef-ui/empty-state';
`})}),`
`,v.jsx(n.pre,{children:v.jsx(n.code,{className:`language-html`,children:`<alef-empty-state>
  <span alef-empty-state-icon><svg>…</svg></span>
  <h2 alef-heading appearance="level-4">Geen aanslagen gevonden</h2>
  <p alef-paragraph>Er is geen aanslag die past bij uw zoekopdracht.</p>
  <div alef-empty-state-actions>
    <button alef-button type="button">Filters wissen</button>
  </div>
</alef-empty-state>
`})}),`
`,v.jsxs(n.p,{children:[`De volgorde ligt vast: icoon, kop en tekst, acties. Kies het niveau van de kop dat in de pagina past en het uiterlijk met `,v.jsx(n.code,{children:`appearance`}),`. Icoon en acties zijn niet verplicht.`]}),`
`,v.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsx(n.li,{children:`Nog niets: "U hebt nog geen berichten. Nieuwe berichten over uw belastingzaken verschijnen hier."`}),`
`,v.jsx(n.li,{children:`Niets gevonden: "Geen aanslagen gevonden. Controleer het jaar of wis de filters."`}),`
`,v.jsx(n.li,{children:`Geen toegang: "U hebt geen toegang tot dit dossier. Vraag de eigenaar om u te machtigen."`}),`
`]}),`
`,v.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[`Is er iets misgegaan, zoals gegevens die niet laden: gebruik een `,v.jsx(n.a,{href:`?path=/docs/molecules-alert--docs`,children:`Alert`}),`.`]}),`
`,v.jsxs(n.li,{children:[`Is de inhoud nog onderweg: gebruik `,v.jsx(n.a,{href:`?path=/docs/atoms-skeleton--docs`,children:`Skeleton`}),` of de `,v.jsx(n.a,{href:`?path=/docs/atoms-loading-indicator--docs`,children:`Loading indicator`}),`.`]}),`
`,v.jsx(n.li,{children:`Voor een lege waarde in een tabel of gegevenslijst: zet daar korte tekst.`}),`
`]}),`
`,v.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,v.jsx(t,{of:h}),`
`,v.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,v.jsx(n.h3,{id:`nog-niets`,children:`Nog niets`}),`
`,v.jsx(n.p,{children:`Zeg wat hier komt te staan.`}),`
`,v.jsx(t,{of:c}),`
`,v.jsx(n.h3,{id:`niets-gevonden`,children:`Niets gevonden`}),`
`,v.jsx(n.p,{children:`Zeg wat de bezoeker kan aanpassen en geef daar een actie voor.`}),`
`,v.jsx(t,{of:u}),`
`,v.jsx(n.h3,{id:`geen-toegang`,children:`Geen toegang`}),`
`,v.jsx(n.p,{children:`Zeg hoe de bezoeker wel toegang krijgt, en geef een weg terug.`}),`
`,v.jsx(t,{of:m}),`
`,v.jsx(n.h3,{id:`in-een-card`,children:`In een Card`}),`
`,v.jsx(n.p,{children:`In een smal vlak, onder de 30rem, is de ruimte binnenin kleiner.`}),`
`,v.jsx(t,{of:g}),`
`,v.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,v.jsx(n.p,{children:`Na een zoekopdracht. De statusregel met het aantal resultaten staat al in de pagina en meldt de uitkomst.`}),`
`,v.jsx(t,{of:p}),`
`,v.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[`De empty state zet geen `,v.jsx(n.code,{children:`role`}),` en is geen live region. Verschijnt hij na een actie, dan meldt de app de uitkomst in een `,v.jsx(n.code,{children:`role="status"`}),` dat al in de pagina staat.`]}),`
`,v.jsxs(n.li,{children:[`Het icoon is versiering en heeft `,v.jsx(n.code,{children:`aria-hidden="true"`}),`. De kop en de tekst zeggen wat er aan de hand is.`]}),`
`,v.jsx(n.li,{children:`De app kiest het kopniveau, zodat de koppen van de pagina blijven kloppen.`}),`
`]}),`
`,v.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,v.jsx(n.p,{children:`De empty state volgt de breedte van zijn container. Tekst loopt door, lange woorden breken af en de acties gaan onder elkaar. Bij 320 px en bij 200% zoom loopt er niets over.`}),`
`,v.jsx(t,{of:f}),`
`,v.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,v.jsx(t,{of:l,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var v;function init_empty_state(){return(init_empty_state=e((()=>{v=a(),s(),n(),_()})))()}init_empty_state();export{MDXContent as default};