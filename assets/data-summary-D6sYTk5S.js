import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./data-summary.stories-B_LCB9zH.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(a,{of:y}),`
`,b.jsx(i,{}),`
`,b.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,b.jsxs(r.p,{children:[`De data summary is een lijst van gegevens: een label met een of meer waarden, en eventueel een actie zoals "Wijzig". De app schrijft echte `,b.jsx(r.code,{children:`dl`}),`, `,b.jsx(r.code,{children:`dt`}),` en `,b.jsx(r.code,{children:`dd`}),` elementen. Het component zorgt voor de kolommen, de lijnen en de ruimte.`]}),`
`,b.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-ts`,children:`import { DataSummary, DataSummaryAction, DataSummaryItem } from 'alef-ui/data-summary';
import { Link } from 'alef-ui/link';
`})}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-html`,children:`<dl alef-data-summary>
  <div alef-data-summary-item>
    <dt>Rekeningnummer</dt>
    <dd>NL00 TEST 0123 4567 89</dd>
    <dd alef-data-summary-action>
      <a alef-link href="/wijzig" aria-label="Wijzig rekeningnummer">Wijzig</a>
    </dd>
  </div>
</dl>
`})}),`
`,b.jsxs(r.p,{children:[`Elke rij is een `,b.jsx(r.code,{children:`div`}),` met een `,b.jsx(r.code,{children:`dt`}),` en een of meer `,b.jsx(r.code,{children:`dd`}),` elementen. Zet de actie na de waarden.`]}),`
`,b.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Om gegevens te laten controleren voordat iemand iets verstuurt.`}),`
`,b.jsx(r.li,{children:`Om de gegevens van één persoon of zaak te tonen, zoals een aanslag of contactgegevens.`}),`
`]}),`
`,b.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Voor vergelijkbare rijen met dezelfde kolommen: gebruik Table.`}),`
`,b.jsx(r.li,{children:`Om gegevens in te vullen: gebruik Form field.`}),`
`,b.jsx(r.li,{children:`Voor een losse opsomming zonder labels: gebruik Unordered list.`}),`
`]}),`
`,b.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,b.jsx(t,{of:_}),`
`,b.jsx(n,{of:_}),`
`,b.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,b.jsx(r.h3,{id:`met-acties`,children:`Met acties`}),`
`,b.jsx(r.p,{children:`Heeft een rij een actie, dan krijgt de lijst een derde kolom. Een rij zonder actie blijft uitgelijnd. Zonder acties is er geen lege kolom.`}),`
`,b.jsx(t,{of:p}),`
`,b.jsx(r.h3,{id:`meer-waarden`,children:`Meer waarden`}),`
`,b.jsxs(r.p,{children:[`Een label mag meer waarden hebben, elk in een eigen `,b.jsx(r.code,{children:`dd`}),`.`]}),`
`,b.jsx(t,{of:g}),`
`,b.jsx(r.h3,{id:`onder-elkaar`,children:`Onder elkaar`}),`
`,b.jsxs(r.p,{children:[`Met `,b.jsx(r.code,{children:`layout="stacked"`}),` staan label, waarde en actie altijd onder elkaar.`]}),`
`,b.jsx(t,{of:h}),`
`,b.jsx(r.h3,{id:`compact`,children:`Compact`}),`
`,b.jsxs(r.p,{children:[`Met `,b.jsx(r.code,{children:`density="compact"`}),` zijn er geen lijnen en staan de rijen dicht op elkaar. De kolom met labels is zo breed als het langste label. Gebruik dit voor veel gegevens die iemand leest en niet controleert.`]}),`
`,b.jsx(t,{of:v}),`
`,b.jsx(r.h3,{id:`in-een-card`,children:`In een Card`}),`
`,b.jsx(r.p,{children:`De lijst volgt de breedte van de plek waar hij staat, ook in een Card.`}),`
`,b.jsx(t,{of:m}),`
`,b.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,b.jsx(r.p,{children:`Een controlepagina vóór het versturen.`}),`
`,b.jsx(t,{of:l}),`
`,b.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsxs(r.li,{children:[`Het component zet geen rollen. De betekenis komt van `,b.jsx(r.code,{children:`dl`}),`, `,b.jsx(r.code,{children:`dt`}),` en `,b.jsx(r.code,{children:`dd`}),`.`]}),`
`,b.jsx(r.li,{children:`De leesvolgorde is de volgorde in de DOM: label, waarden, actie. Ook naast elkaar blijft dat zo, als u de actie na de waarden zet.`}),`
`,b.jsx(r.li,{children:`Een schermlezer leest de actie als nog een waarde van het label.`}),`
`,b.jsxs(r.li,{children:[`De naam van elke actie moet uniek zijn. Geef de link een `,b.jsx(r.code,{children:`aria-label`}),` dat met de zichtbare tekst begint, zoals "Wijzig rekeningnummer" (WCAG 2.5.3).`]}),`
`,b.jsx(r.li,{children:`Een link als actie is minstens 24 bij 24 px.`}),`
`,b.jsx(r.li,{children:`De lijn onder een rij is versiering: de ruimte en het vette label scheiden de rijen ook. In donker is de lijn van het thema zwak zichtbaar.`}),`
`]}),`
`,b.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,b.jsx(r.p,{children:`Is de lijst smaller dan 36rem, dan staan label, waarde en actie onder elkaar. Het component kijkt naar zijn eigen breedte, niet naar die van het venster. Dat geldt dus ook bij 320 px en bij 200% zoom. Lange woorden en adressen breken af.`}),`
`,b.jsx(r.p,{children:`Omdat de lijst naar zijn eigen breedte kijkt, neemt hij de breedte van zijn container. In een container die zo breed wordt als de inhoud, geeft de layout hem een breedte.`}),`
`,b.jsx(t,{of:f}),`
`,b.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,b.jsxs(r.p,{children:[`De data summary gebruikt deze tokens. De lijst komt uit de CSS van het component. Het token `,b.jsx(r.code,{children:`--rhc-data-summary-item-action-padding-block-start`}),` gebruikt hij niet: onder elkaar staat de actie dicht onder de waarde.`]}),`
`,b.jsx(t,{of:u,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var b;function init_data_summary(){return(init_data_summary=e((()=>{b=o(),c(),r(),d()})))()}init_data_summary();export{MDXContent as default};