import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./split-panel.stories-D3DWd_YI.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(a,{of:d}),`
`,b.jsx(i,{}),`
`,b.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,b.jsx(r.p,{children:`Een split panel zet twee vlakken naast elkaar of onder elkaar, met een rand die de gebruiker kan verschuiven. Eén vlak heeft een vaste maat, het andere vult de rest.`}),`
`,b.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-ts`,children:`import { SplitPanel } from 'alef-ui/split-panel';
`})}),`
`,b.jsx(r.pre,{children:b.jsx(r.code,{className:`language-html`,children:`<alef-split-panel label="Breedte van de verkenner" [(size)]="size" [min]="12" [max]="32">
  <div alef-split-start>…</div>
  <div alef-split-end>…</div>
</alef-split-panel>
`})}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsxs(r.li,{children:[b.jsx(r.code,{children:`label`}),` is verplicht: het is de naam van de rand. De app levert de tekst.`]}),`
`,b.jsxs(r.li,{children:[b.jsx(r.code,{children:`size`}),`, `,b.jsx(r.code,{children:`min`}),`, `,b.jsx(r.code,{children:`max`}),` en `,b.jsx(r.code,{children:`minOther`}),` zijn getallen in rem, zodat ze meegroeien met de tekstgrootte. De standaard is 16, 10, 40 en 20.`]}),`
`,b.jsxs(r.li,{children:[`De hoogte komt van de container. Geef die een hoogte, zoals `,b.jsx(r.code,{children:`block-size: 100dvh`}),` of een flexvlak. Zonder hoogte is een horizontaal panel zo hoog als zijn inhoud, en krijgt een verticaal panel een vaste hoogte (`,b.jsx(r.code,{children:`--alef-column-lg`}),`).`]}),`
`,b.jsx(r.li,{children:`De vlakken hebben geen marge, padding of achtergrond. Die geeft de inhoud zelf.`}),`
`,b.jsx(r.li,{children:`Het panel heeft geen eigen buitenmarge.`}),`
`]}),`
`,b.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Voor een werkscherm waarin de gebruiker zelf de ruimte verdeelt, zoals een verkenner naast een editor.`}),`
`,b.jsx(r.li,{children:`Voor een vlak onder het werk dat soms groter moet, zoals meldingen onder een editor.`}),`
`]}),`
`,b.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsx(r.li,{children:`Voor een paneel over de pagina heen: gebruik Dialog.`}),`
`,b.jsx(r.li,{children:`Voor een vaste pagina-indeling: gebruik Row, Grid of Shell.`}),`
`]}),`
`,b.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,b.jsx(t,{of:_}),`
`,b.jsx(n,{of:_}),`
`,b.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,b.jsx(r.h3,{id:`verticaal`,children:`Verticaal`}),`
`,b.jsxs(r.p,{children:[b.jsx(r.code,{children:`orientation="vertical"`}),` zet de vlakken onder elkaar.`]}),`
`,b.jsx(t,{of:p}),`
`,b.jsx(r.h3,{id:`vaste-maat-aan-het-einde`,children:`Vaste maat aan het einde`}),`
`,b.jsxs(r.p,{children:[b.jsx(r.code,{children:`primary="end"`}),` geeft het tweede vlak de vaste maat.`]}),`
`,b.jsx(t,{of:m}),`
`,b.jsx(r.h3,{id:`inklapbaar`,children:`Inklapbaar`}),`
`,b.jsxs(r.p,{children:[`Met `,b.jsx(r.code,{children:`collapsible`}),` sluit Enter het primaire vlak, of slepen voorbij de helft van `,b.jsx(r.code,{children:`min`}),`. De rand blijft staan en opent het vlak weer op de oude maat. `,b.jsx(r.code,{children:`[(collapsed)]`}),` houdt de app op de hoogte.`]}),`
`,b.jsx(t,{of:v}),`
`,b.jsx(r.h3,{id:`genest`,children:`Genest`}),`
`,b.jsx(r.p,{children:`Een vlak mag zelf een split panel zijn.`}),`
`,b.jsx(t,{of:f}),`
`,b.jsx(r.h3,{id:`rtl`,children:`Rtl`}),`
`,b.jsx(r.p,{children:`In een rechts-naar-links-pagina staan de vlakken gespiegeld, en wisselen de pijltjes en het slepen mee.`}),`
`,b.jsx(t,{of:h}),`
`,b.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,b.jsx(r.p,{children:`Een boom naast de tekst van een regel, met een knop van de app die de verkenner sluit.`}),`
`,b.jsx(t,{of:l}),`
`,b.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,b.jsxs(r.p,{children:[`De rand volgt het patroon window splitter van WAI-ARIA: `,b.jsx(r.code,{children:`role="separator"`}),`, met een waarde van 0 tot 100 binnen het bereik dat nu past. Een dicht vlak heeft de waarde 0.`]}),`
`,b.jsxs(r.p,{children:[`| Toets                 | Wat er gebeurt                                  |
| --------------------- | ----------------------------------------------- |
| Pijl links of rechts  | Verschuift de rand 1 rem (vlakken naast elkaar) |
| Pijl omhoog of omlaag | Verschuift de rand 1 rem (vlakken onder elkaar) |
| Shift met een pijl    | Verschuift de rand 4 rem                        |
| Home, End             | Kleinste en grootste maat                       |
| Enter                 | Sluit of opent het vlak, met `,b.jsx(r.code,{children:`collapsible`}),`      |
| Escape tijdens slepen | Zet de maat van voor het slepen terug           |`]}),`
`,b.jsxs(r.ul,{children:[`
`,b.jsxs(r.li,{children:[`Slepen hoeft niet (WCAG 2.5.7). Een klik op de rand, zonder te slepen, gaat door drie standen: de beginmaat, de grootste, de kleinste, en weer de beginmaat. De beginmaat is de eerste `,b.jsx(r.code,{children:`size`}),` die de app gaf. Is het vlak dicht, dan opent een klik het.`]}),`
`,b.jsx(r.li,{children:`De rand neemt een eigen strook van minstens 24 px. Hij ligt niet over de vlakken, en dus ook niet over een schuifbalk.`}),`
`,b.jsx(r.li,{children:`Stond de focus in een vlak dat dichtgaat, dan gaat hij naar de rand.`}),`
`,b.jsxs(r.li,{children:[`Schuift een vlak en heeft het niets om te focussen, dan krijgt het een tabstop. Geef dan een naam mee met `,b.jsx(r.code,{children:`startLabel`}),` of `,b.jsx(r.code,{children:`endLabel`}),`.`]}),`
`,b.jsx(r.li,{children:`De leesvolgorde is de volgorde in de DOM: eerst het startvlak, dan de rand, dan het eindvlak. Layout verandert geen semantiek.`}),`
`]}),`
`,b.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,b.jsxs(r.p,{children:[`Passen `,b.jsx(r.code,{children:`min`}),` en `,b.jsx(r.code,{children:`minOther`}),` niet naast elkaar, zoals bij 320 px of bij ver inzoomen, dan staan de vlakken onder elkaar, zonder rand. Beide vlakken zijn dan te zien, ook als `,b.jsx(r.code,{children:`collapsed`}),` aan staat, want er is geen rand om het vlak te openen. De waarden van de app veranderen niet: wordt het weer breder, dan komt alles terug. Dit geldt voor de breedte van het panel zelf, niet voor die van het venster.`]}),`
`,b.jsxs(r.p,{children:[`Onder elkaar gezette vlakken (`,b.jsx(r.code,{children:`vertical`}),`) die niet passen, delen de ruimte in de verhouding van `,b.jsx(r.code,{children:`min`}),` en `,b.jsx(r.code,{children:`minOther`}),`.`]}),`
`,b.jsx(t,{of:g}),`
`,b.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,b.jsx(t,{of:u,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var b;function init_split_panel(){return(init_split_panel=e((()=>{b=o(),c(),r(),y()})))()}init_split_panel();export{MDXContent as default};