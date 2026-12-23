import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./image.stories-BzIUXOHP.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(a,{of:f}),`
`,y.jsx(i,{}),`
`,y.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsxs(r.p,{children:[`Image versterkt de gewone `,y.jsx(r.code,{children:`<img>`}),`. De afbeelding wordt nooit breder dan zijn container en de hoogte volgt. U kunt een vaste verhouding en afgeronde hoeken kiezen.`]}),`
`,y.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`import { Image } from 'alef-ui/image';
`})}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<img alef-image src="/kantoor.jpg" alt="Het kantoor in Utrecht" width="800" height="600" />
`})}),`
`,y.jsxs(r.p,{children:[y.jsx(r.code,{children:`src`}),`, `,y.jsx(r.code,{children:`srcset`}),`, `,y.jsx(r.code,{children:`sizes`}),`, `,y.jsx(r.code,{children:`loading`}),`, `,y.jsx(r.code,{children:`decoding`}),`, `,y.jsx(r.code,{children:`width`}),` en `,y.jsx(r.code,{children:`height`}),` zijn de gewone attributen van HTML. Image verandert daar niets aan.`]}),`
`,y.jsxs(r.p,{children:[`Zet altijd `,y.jsx(r.code,{children:`width`}),` en `,y.jsx(r.code,{children:`height`}),` op de echte maten van het bestand, of kies een `,y.jsx(r.code,{children:`ratio`}),`. Dan houdt de browser de ruimte vrij en springt de pagina niet als de afbeelding binnenkomt. Met `,y.jsx(r.code,{children:`ratio`}),` en zonder `,y.jsx(r.code,{children:`width`}),` vult de afbeelding de breedte van zijn container.`]}),`
`,y.jsxs(r.p,{children:[`In een `,y.jsx(r.code,{children:`<picture>`}),` staat `,y.jsx(r.code,{children:`alef-image`}),` op de `,y.jsx(r.code,{children:`<img>`}),`:`]}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<picture>
  <source srcset="/kantoor.avif" type="image/avif" />
  <img alef-image src="/kantoor.jpg" alt="Het kantoor in Utrecht" width="800" height="600" />
</picture>
`})}),`
`,y.jsxs(r.p,{children:[`Geef de eerste grote afbeelding van een pagina geen `,y.jsx(r.code,{children:`loading="lazy"`}),`: dan komt hij later in beeld. Gebruik `,y.jsx(r.code,{children:`loading="lazy"`}),` voor afbeeldingen waarvoor de bezoeker eerst moet scrollen.`]}),`
`,y.jsx(r.h3,{id:`met-ngoptimizedimage`,children:`Met NgOptimizedImage`}),`
`,y.jsxs(r.p,{children:[y.jsx(r.code,{children:`ngSrc`}),` van Angular kan op hetzelfde element:`]}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<img alef-image ngSrc="/kantoor.jpg" alt="Het kantoor in Utrecht" width="800" height="600" />
`})}),`
`,y.jsxs(r.p,{children:[`Importeer dan ook `,y.jsx(r.code,{children:`NgOptimizedImage`}),` uit `,y.jsx(r.code,{children:`@angular/common`}),`. Twee dingen om te weten: NgOptimizedImage zet zelf `,y.jsx(r.code,{children:`loading="lazy"`}),`, dus geef de eerste grote afbeelding `,y.jsx(r.code,{children:`priority`}),`. En met een `,y.jsx(r.code,{children:`ratio`}),` die afwijkt van `,y.jsx(r.code,{children:`width`}),` en `,y.jsx(r.code,{children:`height`}),` waarschuwt Angular in ontwikkeling (`,y.jsx(r.code,{children:`NG02952`}),`), ook al vervormt het beeld niet.`]}),`
`,y.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Voor een afbeelding die bij de inhoud hoort, zoals een foto, een kaart of een uitleg in beeld.`}),`
`,y.jsxs(r.li,{children:[`Voor afbeeldingen in een raster die even hoog moeten zijn: kies voor alle dezelfde `,y.jsx(r.code,{children:`ratio`}),`.`]}),`
`]}),`
`,y.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Voor een pictogram: gebruik Icon.`}),`
`,y.jsx(r.li,{children:`Voor een afbeelding met een bijschrift: gebruik Image in een Figure.`}),`
`,y.jsx(r.li,{children:`Voor versiering die niets zegt: een achtergrond in CSS is dan genoeg.`}),`
`]}),`
`,y.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:g}),`
`,y.jsx(n,{of:g}),`
`,y.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(r.h3,{id:`verhoudingen`,children:`Verhoudingen`}),`
`,y.jsxs(r.p,{children:[y.jsx(r.code,{children:`ratio`}),` is `,y.jsx(r.code,{children:`16/9`}),`, `,y.jsx(r.code,{children:`4/3`}),`, `,y.jsx(r.code,{children:`3/2`}),` of `,y.jsx(r.code,{children:`1/1`}),`. Zonder `,y.jsx(r.code,{children:`ratio`}),` houdt de afbeelding zijn eigen verhouding.`]}),`
`,y.jsx(t,{of:l}),`
`,y.jsx(r.h3,{id:`passend-maken`,children:`Passend maken`}),`
`,y.jsxs(r.p,{children:[`Past het beeld niet in de verhouding, dan snijdt `,y.jsx(r.code,{children:`cover`}),` (de standaard) de randen af. `,y.jsx(r.code,{children:`contain`}),` toont het hele beeld, met een rustig vlak ernaast. Gebruik `,y.jsx(r.code,{children:`contain`}),` als er niets mag wegvallen, zoals bij een kaart of grafiek.`]}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(r.h3,{id:`afgerond`,children:`Afgerond`}),`
`,y.jsxs(r.p,{children:[y.jsx(r.code,{children:`rounded`}),` geeft de hoeken de afronding van het thema.`]}),`
`,y.jsx(t,{of:m}),`
`,y.jsx(r.h3,{id:`laadt-niet`,children:`Laadt niet`}),`
`,y.jsx(r.p,{children:`Laadt de afbeelding niet, dan staat de alt-tekst op een rustig vlak.`}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsx(r.p,{children:`Drie afbeeldingen met een andere eigen verhouding, in een Grid even groot.`}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`Elke afbeelding heeft een `,y.jsx(r.code,{children:`alt`}),`-attribuut. Ontbreekt het, dan meldt Image dat in ontwikkeling in de console.`]}),`
`,y.jsxs(r.li,{children:[`Zegt de afbeelding iets, beschrijf dan in `,y.jsx(r.code,{children:`alt`}),` wat de bezoeker moet weten, niet hoe het bestand heet. Begin niet met "afbeelding van".`]}),`
`,y.jsxs(r.li,{children:[`Geef een leeg `,y.jsx(r.code,{children:`alt=""`}),` als de afbeelding alleen versiering is, of als dezelfde informatie er al in tekst naast staat. Een schermlezer slaat hem dan over.`]}),`
`,y.jsxs(r.li,{children:[`Staat de afbeelding als enige in een link, dan is `,y.jsx(r.code,{children:`alt`}),` de naam van de link: beschrijf waar de link heen gaat.`]}),`
`,y.jsx(r.li,{children:`Zet geen tekst in een afbeelding. Die tekst schaalt niet mee, is niet te vertalen en wordt niet voorgelezen.`}),`
`,y.jsxs(r.li,{children:[`Een grafiek of schema heeft meer uitleg nodig dan `,y.jsx(r.code,{children:`alt`}),` kan dragen. Geef de gegevens ook in tekst of in een tabel.`]}),`
`]}),`
`,y.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(r.p,{children:`De afbeelding krimpt mee met zijn container en de hoogte volgt. Bij 320 px en bij 200% zoom loopt er niets buiten het kader. De alt-tekst van een afbeelding die niet laadt, breekt af op de volgende regel.`}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsxs(r.p,{children:[`Image gebruikt deze tokens. Het vlak is zichtbaar tijdens het laden en als de afbeelding niet laadt. Naast een beeld met `,y.jsx(r.code,{children:`contain`}),` blijft het staan.`]}),`
`,y.jsx(t,{of:u,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_image(){return(init_image=e((()=>{y=o(),c(),r(),v()})))()}init_image();export{MDXContent as default};