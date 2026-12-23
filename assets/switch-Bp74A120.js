import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./switch.stories-CVBSvrZJ.js";function _createMdxContent(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return g.jsxs(g.Fragment,{children:[g.jsx(i,{of:l}),`
`,g.jsx(r,{}),`
`,g.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,g.jsxs(n.p,{children:[`Een switch zet een instelling aan of uit, en dat werkt meteen. Het component versterkt een native `,g.jsx(n.code,{children:`input type="checkbox"`}),` met de vorm van een schakelaar en de rol `,g.jsx(n.code,{children:`switch`}),`. De schuif beweegt kort mee.`]}),`
`,g.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,g.jsx(n.pre,{children:g.jsx(n.code,{className:`language-ts`,children:`import { FormLabel } from 'alef-ui/form-label';
import { Switch } from 'alef-ui/switch';
`})}),`
`,g.jsx(n.pre,{children:g.jsx(n.code,{className:`language-html`,children:`<input type="checkbox" alef-switch id="berichten" [checked]="on()" (change)="save($event)" />
<label alef-form-label type="checkbox" for="berichten">Bericht per e-mail</label>
`})}),`
`,g.jsxs(n.p,{children:[`Koppel altijd een label met `,g.jsx(n.code,{children:`for`}),`. De ruimte tot het label zit op de switch zelf, net als bij Checkbox.`]}),`
`,g.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsx(n.li,{children:`Voor een instelling die meteen werkt, zonder knop om op te slaan.`}),`
`,g.jsx(n.li,{children:`Voor iets dat duidelijk aan of uit staat, zoals een herinnering.`}),`
`]}),`
`,g.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsxs(n.li,{children:[`In een formulier dat de bezoeker verstuurt: gebruik `,g.jsx(n.a,{href:`?path=/docs/atoms-checkbox--docs`,children:`Checkbox`}),`.`]}),`
`,g.jsx(n.li,{children:`Voor akkoord gaan met voorwaarden: gebruik Checkbox.`}),`
`,g.jsxs(n.li,{children:[`Voor een keuze tussen twee dingen die geen aan en uit zijn, zoals maand of jaar: gebruik `,g.jsx(n.a,{href:`?path=/docs/atoms-radio-button--docs`,children:`Radio button`}),`.`]}),`
`]}),`
`,g.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,g.jsx(t,{of:p}),`
`,g.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,g.jsx(n.h3,{id:`aan-uit-en-uitgeschakeld`,children:`Aan, uit en uitgeschakeld`}),`
`,g.jsxs(n.p,{children:[`De stand komt van `,g.jsx(n.code,{children:`checked`}),` en `,g.jsx(n.code,{children:`disabled`}),`. Aan en uit verschillen in de plaats van de schuif en in de vulling, dus niet alleen in kleur.`]}),`
`,g.jsx(t,{of:u}),`
`,g.jsx(n.h3,{id:`met-angular-forms`,children:`Met Angular forms`}),`
`,g.jsxs(n.p,{children:[`De switch werkt met `,g.jsx(n.code,{children:`[formControl]`}),` en `,g.jsx(n.code,{children:`ngModel`}),` zonder extra code, omdat het een gewoon `,g.jsx(n.code,{children:`input`}),` is.`]}),`
`,g.jsx(t,{of:f}),`
`,g.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,g.jsxs(n.p,{children:[`De app slaat elke wijziging meteen op en meldt dat in een `,g.jsx(n.code,{children:`role="status"`}),`. Mislukt het opslaan, zet de switch dan terug en leg uit wat er misging.`]}),`
`,g.jsx(t,{of:d}),`
`,g.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,g.jsxs(n.ul,{children:[`
`,g.jsxs(n.li,{children:[`Een schermlezer leest de naam van het label, de rol schakelaar en de stand. Het label `,g.jsx(n.strong,{children:`wisselt niet mee`}),`: "Bericht per e-mail" en niet "Bericht aan" of "Bericht uit".`]}),`
`,g.jsx(n.li,{children:`Spatie wisselt de stand. Enter doet dat niet, net als bij een checkbox.`}),`
`,g.jsx(n.li,{children:`De rand, de vulling en de schuif halen minstens 3:1. Dat meet een test.`}),`
`,g.jsx(n.li,{children:`Bij "verminderde beweging" verspringt de schuif zonder animatie.`}),`
`,g.jsx(n.li,{children:`In Windows Hoog contrast gebruikt de switch systeemkleuren.`}),`
`]}),`
`,g.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,g.jsx(n.p,{children:`De switch houdt zijn vorm. Een lang label loopt ernaast over meer regels.`}),`
`,g.jsx(t,{of:h}),`
`,g.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,g.jsx(n.p,{children:`Het thema heeft geen eigen tokens voor een switch. Hij gebruikt die van de checkbox, zodat beide dezelfde kleuren houden.`}),`
`,g.jsx(t,{of:c,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?g.jsx(t,{...e,children:g.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var g;function init_switch(){return(init_switch=e((()=>{g=a(),s(),n(),m()})))()}init_switch();export{MDXContent as default};