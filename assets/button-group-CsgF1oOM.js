import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./button-group.stories-BGksUDYS.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(a,{of:y}),`
`,b.jsx(i,{}),`
`,b.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,b.jsx(r.p,{children:`Een button group zet een aantal knoppen naast elkaar, met ruimte ertussen of aan elkaar. Het is alleen stijl op gewone knoppen: elke knop houdt zijn eigen Tab-stop en de app handelt de klik af.`}),`
`,b.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-ts`,children:`import { Button } from 'alef-ui/button';
import { ButtonGroup } from 'alef-ui/button-group';
`})}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-html`,children:`<div alef-button-group>
  <button alef-button type="submit">Versturen</button>
  <button alef-button appearance="secondary">Annuleren</button>
</div>
`})}),`
`,b.jsx(r.p,{children:`Zet de hoofdactie eerst. De knoppen zijn directe kinderen van de groep. De groep heeft geen eigen marge: de ruimte eromheen geeft de layout, zoals een Stack.`}),`
`,b.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Voor een paar acties die bij elkaar horen, zoals onder een formulier of onder in een kaart.`}),`
`,b.jsx(r.li,{children:`Aan elkaar: voor korte, verwante acties, of om een weergave te kiezen.`}),`
`,b.jsx(r.li,{children:`Voor een splitknop: een hoofdactie met een icoonknop die een Menu met verwante acties opent.`}),`
`]}),`
`,b.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Om in een formulier één van meer opties te kiezen: gebruik Radio button.`}),`
`,b.jsx(r.li,{children:`Om van inhoud te wisselen: gebruik Tabs.`}),`
`,b.jsx(r.li,{children:`Voor veel acties: gebruik Menu.`}),`
`,b.jsx(r.li,{children:`Voor knoppen onder elkaar: gebruik Stack.`}),`
`]}),`
`,b.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,b.jsx(t,{of:_}),`
`,b.jsx(n,{of:_}),`
`,b.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,b.jsx(r.h3,{id:`aan-elkaar`,children:`Aan elkaar`}),`
`,b.jsxs(r.p,{children:[`Met `,b.jsx(r.code,{children:`attached`}),` is er geen ruimte tussen de knoppen. Twee randen worden één lijn en alleen de buitenste hoeken zijn rond.`]}),`
`,b.jsxs(r.p,{children:[`Kies bij voorkeur `,b.jsx(r.strong,{children:`secondary`}),`. Tussen primaire knoppen staat een dunne lijn in de kleur van de tekst op de knop. Die lijn zet de groep via de tokens `,b.jsx(r.code,{children:`--nl-button-primary-…-border-color`}),`, dus een eigen waarde van de app voor die tokens geldt niet vanaf de tweede knop. Lopen primaire knoppen door op een volgende regel, dan is er tussen de regels geen lijn. Subtiele knoppen aan elkaar hebben geen lijnen.`]}),`
`,b.jsx(t,{of:v}),`
`,b.jsx(r.h3,{id:`aan-en-uit`,children:`Aan en uit`}),`
`,b.jsxs(r.p,{children:[`Voor een keuze die direct iets aan het scherm verandert, zoals de weergave, zet de app `,b.jsx(r.code,{children:`aria-pressed`}),` op elke knop en houdt zij die bij. Zet op de groep `,b.jsx(r.code,{children:`role="group"`}),` met een naam. Ontbreekt die bij knoppen aan elkaar met `,b.jsx(r.code,{children:`aria-pressed`}),`, dan meldt de groep dat in ontwikkelmodus met `,b.jsx(r.code,{children:`console.error`}),`. Gebruik secondary: bij primary is aan niet van uit te onderscheiden, zie Button.`]}),`
`,b.jsx(t,{of:u}),`
`,b.jsx(r.h3,{id:`met-iconen`,children:`Met iconen`}),`
`,b.jsxs(r.p,{children:[`Tekst, een icoon met tekst en `,b.jsx(r.code,{children:`iconOnly`}),` kunnen in één groep. Alle knoppen zijn even hoog. Een knop met alleen een icoon krijgt een `,b.jsx(r.code,{children:`aria-label`}),`.`]}),`
`,b.jsx(t,{of:m}),`
`,b.jsx(r.h3,{id:`splitknop-met-menu`,children:`Splitknop met Menu`}),`
`,b.jsxs(r.p,{children:[`De hoofdactie met een icoonknop die een Menu opent. Het `,b.jsx(r.code,{children:`alef-menu`}),` mag in de groep staan: het verandert de vorm niet.`]}),`
`,b.jsx(t,{of:h}),`
`,b.jsx(r.h3,{id:`in-een-card`,children:`In een Card`}),`
`,b.jsx(t,{of:g}),`
`,b.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,b.jsx(r.p,{children:`Onder een controle van gegevens: eerst de hoofdactie, dan de alternatieven.`}),`
`,b.jsx(t,{of:l}),`
`,b.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsxs(r.li,{children:[`De knoppen zijn gewone knoppen. Elke knop is met Tab te bereiken en werkt met Enter en Spatie. De groep voegt geen pijltjestoetsen toe, dus zet er geen `,b.jsx(r.code,{children:`role="toolbar"`}),` op.`]}),`
`,b.jsx(r.li,{children:`De leesvolgorde en de Tab-volgorde zijn de volgorde in de DOM.`}),`
`,b.jsxs(r.li,{children:[`De groep zet zelf geen `,b.jsx(r.code,{children:`role`}),`. Horen de knoppen alleen samen een betekenis te hebben, zoals "Weergave", zet dan `,b.jsx(r.code,{children:`role="group"`}),` met `,b.jsx(r.code,{children:`aria-label`}),` of `,b.jsx(r.code,{children:`aria-labelledby`}),`.`]}),`
`,b.jsxs(r.li,{children:[`De knop met focus, aanwijzer of `,b.jsx(r.code,{children:`aria-pressed="true"`}),` ligt boven zijn buren, zodat de focusring en de rand heel zijn.`]}),`
`,b.jsxs(r.li,{children:[`Verberg een knop met `,b.jsx(r.code,{children:`hidden`}),`. De hoeken kloppen dan ook. Verberg je een knop op een andere manier met CSS, dan telt hij voor de hoeken nog mee.`]}),`
`]}),`
`,b.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,b.jsxs(r.p,{children:[`Knoppen die niet op de regel passen, lopen door op de volgende. Een lang woord breekt af. Een knop met `,b.jsx(r.code,{children:`block`}),` vult een hele regel (in een groep los van elkaar). Aan elkaar delen ook de regels hun rand. De ronde hoeken blijven bij de eerste en de laatste knop. Bij 320 px en bij 200% zoom loopt er niets over.`]}),`
`,b.jsx(t,{of:f}),`
`,b.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,b.jsx(r.p,{children:`De groep gebruikt deze tokens. De lijst komt uit de CSS van het component. De knoppen zelf volgen de tokens van Button.`}),`
`,b.jsx(t,{of:p,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var b;function init_button_group(){return(init_button_group=e((()=>{b=o(),c(),r(),d()})))()}init_button_group();export{MDXContent as default};