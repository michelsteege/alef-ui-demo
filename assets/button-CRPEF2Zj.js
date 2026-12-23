import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,d,f,h as p,i as m,l as h,m as g,n as _,o as v,p as y,r as b,s as x,t as S,u as C}from"./button.stories-YOeOj_X7.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return w.jsxs(w.Fragment,{children:[w.jsx(a,{of:g}),`
`,w.jsx(i,{}),`
`,w.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,w.jsxs(r.p,{children:[`Een knop voert een actie uit. De aanroeper levert het label via de inhoud van het element. Het component versterkt een native `,w.jsx(r.code,{children:`button`}),`, dus rol, focus en toetsenbord komen van de browser.`]}),`
`,w.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,w.jsx(r.pre,{children:w.jsx(r.code,{className:`language-ts`,children:`import { Button } from 'alef-ui/button';
`})}),`
`,w.jsx(r.pre,{children:w.jsx(r.code,{className:`language-html`,children:`<button alef-button appearance="primary">Doorgaan</button>
`})}),`
`,w.jsx(r.p,{children:`Met een icoon:`}),`
`,w.jsx(r.pre,{children:w.jsx(r.code,{className:`language-ts`,children:`import { Icon } from 'alef-ui/icon';
`})}),`
`,w.jsx(r.pre,{children:w.jsx(r.code,{className:`language-html`,children:`<button alef-button iconOnly aria-label="Sluiten">
  <alef-icon name="close" />
</button>
`})}),`
`,w.jsxs(r.p,{children:[`De knop heeft standaard `,w.jsx(r.code,{children:`type="button"`}),` en verstuurt een formulier dus niet. Zet je zelf `,w.jsx(r.code,{children:`type="submit"`}),` of `,w.jsx(r.code,{children:`type="reset"`}),` op het element, dan houdt de knop dat type. Alleen de knop die het formulier moet versturen krijgt `,w.jsx(r.code,{children:`type="submit"`}),`.`]}),`
`,w.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,w.jsxs(r.ul,{children:[`
`,w.jsx(r.li,{children:`Voor een actie op de pagina: iets versturen, opslaan, openen of bevestigen.`}),`
`,w.jsx(r.li,{children:`Primary voor de belangrijkste actie op een plek, secondary voor een alternatief naast die actie, subtle voor een actie met weinig nadruk, zoals annuleren.`}),`
`]}),`
`,w.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,w.jsxs(r.ul,{children:[`
`,w.jsxs(r.li,{children:[`Voor navigatie naar een andere pagina: gebruik een gewone link (`,w.jsx(r.code,{children:`a`}),` met `,w.jsx(r.code,{children:`href`}),`).`]}),`
`,w.jsx(r.li,{children:`Twee primary-knoppen naast elkaar: kies de ene hoofdactie en maak de andere secondary of subtle.`}),`
`]}),`
`,w.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,w.jsx(t,{of:h}),`
`,w.jsx(n,{of:h}),`
`,w.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,w.jsx(r.h3,{id:`secundair`,children:`Secundair`}),`
`,w.jsx(r.p,{children:`Een alternatief naast de hoofdactie.`}),`
`,w.jsx(t,{of:C}),`
`,w.jsx(r.h3,{id:`subtiel`,children:`Subtiel`}),`
`,w.jsx(r.p,{children:`Een actie met weinig nadruk, zoals annuleren.`}),`
`,w.jsx(t,{of:d}),`
`,w.jsx(r.h3,{id:`uitgeschakeld`,children:`Uitgeschakeld`}),`
`,w.jsxs(r.p,{children:[`De native `,w.jsx(r.code,{children:`disabled`}),`-toestand. De knop krijgt geen focus en activeert niet. Lees bij Toegankelijkheid wanneer je dit liever niet gebruikt.`]}),`
`,w.jsx(t,{of:_}),`
`,w.jsx(r.h3,{id:`met-icoon`,children:`Met icoon`}),`
`,w.jsxs(r.p,{children:[`Zet een `,w.jsx(r.code,{children:`alef-icon`}),` (of een `,w.jsx(r.code,{children:`svg`}),` of `,w.jsx(r.code,{children:`img`}),`) direct in de knop, voor of na de tekst. Het icoon is versiering: de tekst is de naam. Alleen een knop met een icoon wordt een flexvak. Heeft zo'n knop naast het icoon tekst met elementen erin, zoals `,w.jsx(r.code,{children:`<strong>`}),`, zet die tekst dan in één `,w.jsx(r.code,{children:`<span>`}),`.`]}),`
`,w.jsx(t,{of:y}),`
`,w.jsx(r.h3,{id:`alleen-icoon`,children:`Alleen icoon`}),`
`,w.jsxs(r.p,{children:[`Met `,w.jsx(r.code,{children:`iconOnly`}),` is de knop vierkant en minstens zo groot als een aanwijsdoel. Geef de knop een `,w.jsx(r.code,{children:`aria-label`}),`. Ontbreekt de naam, dan meldt de knop dat in ontwikkelmodus met `,w.jsx(r.code,{children:`console.error`}),`. Die controle kijkt naar `,w.jsx(r.code,{children:`aria-label`}),`, `,w.jsx(r.code,{children:`aria-labelledby`}),` en een icoon of afbeelding met een naam. Gebruik dit alleen voor een icoon dat iedereen kent, zoals sluiten.`]}),`
`,w.jsx(t,{of:m}),`
`,w.jsx(r.h3,{id:`volle-breedte`,children:`Volle breedte`}),`
`,w.jsxs(r.p,{children:[`Met `,w.jsx(r.code,{children:`block`}),` is de knop zo breed als het vlak waar hij in staat. Dat is handig in een smalle kaart, een zijpaneel of een kort formulier op een telefoon. Gebruik het niet in een breed vlak: een knop over de hele pagina is lastig als knop te herkennen.`]}),`
`,w.jsx(t,{of:S}),`
`,w.jsx(r.h3,{id:`aan-en-uit`,children:`Aan en uit`}),`
`,w.jsxs(r.p,{children:[`Voor een stand die aan of uit is, zet de app `,w.jsx(r.code,{children:`aria-pressed`}),` op de knop. De tekst `,w.jsx(r.strong,{children:`wisselt niet mee`}),`: een schermlezer leest "Toon bedragen, ingedrukt". Wisselt de tekst ook, dan is niet te weten of hij de stand of de actie noemt.`]}),`
`,w.jsxs(r.p,{children:[`Uit en aan verschillen in vulling en rand, niet alleen in kleurtoon. Primary wordt bij aan doorzichtig met een rand, en ziet er dan uit als een secondary knop die uit is. Kies voor een aan-uitknop daarom `,w.jsx(r.strong,{children:`secondary`}),` of `,w.jsx(r.strong,{children:`subtle`}),`. In Windows Hoog contrast krijgt een knop die aan is de kleuren van een selectie.`]}),`
`,w.jsx(t,{of:x}),`
`,w.jsx(r.p,{children:`In licht en donker haalt de tekst van een knop die aan is minstens 4,5:1, ook bij hover en active.`}),`
`,w.jsx(t,{of:u}),`
`,w.jsx(r.h3,{id:`open-en-dicht`,children:`Open en dicht`}),`
`,w.jsxs(r.p,{children:[`Voor iets dat open- of dichtgaat, zet de app `,w.jsx(r.code,{children:`aria-expanded`}),` op de knop en `,w.jsx(r.code,{children:`aria-controls`}),` met het id van het blok. Het blok verbergt de app met `,w.jsx(r.code,{children:`hidden`}),`. Een chevron laat de stand zien.`]}),`
`,w.jsxs(r.p,{children:[`Gebruik `,w.jsx(r.strong,{children:`nooit`}),` `,w.jsx(r.code,{children:`aria-pressed`}),` en `,w.jsx(r.code,{children:`aria-expanded`}),` samen: een knop zet iets aan, of hij opent iets.`]}),`
`,w.jsx(t,{of:b}),`
`,w.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,w.jsxs(r.p,{children:[`Een formulier met een versturen-knop en een annuleren-knop naast elkaar. Alleen de eerste heeft `,w.jsx(r.code,{children:`type="submit"`}),`. Annuleren houdt het standaardtype `,w.jsx(r.code,{children:`button`}),`.`]}),`
`,w.jsx(t,{of:v}),`
`,w.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,w.jsxs(r.ul,{children:[`
`,w.jsxs(r.li,{children:[`Het element is een native `,w.jsx(r.code,{children:`button`}),` met de rol button. Enter en Spatie activeren de knop als de focus erop staat.`]}),`
`,w.jsxs(r.li,{children:[`De toegankelijke naam is de tekst in de knop. Zet altijd een label in de inhoud, of bij `,w.jsx(r.code,{children:`iconOnly`}),` een `,w.jsx(r.code,{children:`aria-label`}),`.`]}),`
`,w.jsxs(r.li,{children:[w.jsx(r.code,{children:`aria-pressed`}),` en `,w.jsx(r.code,{children:`aria-expanded`}),` zet de app, en zij houdt ze bij. De knop wisselt zelf niets.`]}),`
`,w.jsx(r.li,{children:`De focusring komt uit de focus-tokens en houdt contrast in licht en in donker.`}),`
`,w.jsxs(r.li,{children:[`Een native `,w.jsx(r.code,{children:`disabled`}),` knop krijgt geen focus met Tab en geeft geen uitleg. Een toetsenbord- of schermlezergebruiker merkt niet dat de knop er is en leest niet waarom hij niet werkt. De richtlijnen van NL Design System en GOV.UK raden daarom aan om de knop, waar het kan, actief te laten. Controleer bij het versturen wat ontbreekt en leg dat uit, bijvoorbeeld met een foutmelding bij het veld dat ontbreekt. Gebruik `,w.jsx(r.code,{children:`disabled`}),` alleen als de actie echt niet bestaat in deze situatie.`]}),`
`]}),`
`,w.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,w.jsxs(r.p,{children:[`Een lang label wikkelt over meer regels in de knop. De knop wordt niet breder dan zijn omgeving en houdt minstens de minimale maat van een aanwijsdoel (`,w.jsx(r.code,{children:`--basis-pointer-target-min-block-size`}),` en `,w.jsx(r.code,{children:`--basis-pointer-target-min-inline-size`}),`). Bij 320 px en bij 200% zoom loopt er niets over en komt er geen horizontale scrollbalk.`]}),`
`,w.jsx(t,{of:l}),`
`,w.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,w.jsx(r.p,{children:`De knop gebruikt deze tokens. De lijst komt uit de CSS van de knop. Zet zo'n variabele op een ouder of op de knop om die eigenschap te wijzigen.`}),`
`,w.jsx(t,{of:f,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?w.jsx(t,{...e,children:w.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var w;function init_button(){return(init_button=e((()=>{w=o(),c(),r(),p()})))()}init_button();export{MDXContent as default};