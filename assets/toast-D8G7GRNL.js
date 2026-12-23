import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,f as n,h as r,m as i,p as a}from"./iframe-D7y_odCd.js";import{s as o}from"./chunk-242VQQM5-Dk2mp705.js";import{i as s,r as c}from"./react-BAJuVmwN.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./toast.stories-DbPh3yFM.js";function _createMdxContent(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...s(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(a,{of:v}),`
`,y.jsx(i,{}),`
`,y.jsx(r.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,y.jsxs(r.p,{children:[`Een toast is een korte melding onder in het venster, zoals "Uw keuze is opgeslagen". De melding verdwijnt na een tijdje vanzelf en houdt het werk niet tegen. De app voegt meldingen toe met de service `,y.jsx(r.code,{children:`Toasts`}),`; `,y.jsx(r.code,{children:`alef-toast-region`}),` toont ze.`]}),`
`,y.jsx(r.h2,{id:`gebruik`,children:`Gebruik`}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`import { ToastRegion, Toasts } from 'alef-ui/toast';
`})}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-html`,children:`<!-- Eén keer, onder in de app. -->
<alef-toast-region label="Meldingen" closeLabel="Sluiten" />
`})}),`
`,y.jsx(r.pre,{children:y.jsx(r.code,{className:`language-ts`,children:`private readonly toasts = inject(Toasts);

this.toasts.show({ text: 'Uw keuze is opgeslagen.', status: 'positive' });
`})}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[y.jsx(r.code,{children:`show(toast)`}),` geeft een id terug, voor `,y.jsx(r.code,{children:`dismiss(id)`}),`. `,y.jsx(r.code,{children:`clear()`}),` haalt alles weg.`]}),`
`,y.jsxs(r.li,{children:[`Een toast heeft `,y.jsx(r.code,{children:`text`}),`, en als u wilt `,y.jsx(r.code,{children:`status`}),`, `,y.jsx(r.code,{children:`action`}),` (`,y.jsx(r.code,{children:`label`}),` en `,y.jsx(r.code,{children:`run`}),`) en `,y.jsx(r.code,{children:`duration`}),` in milliseconden.`]}),`
`,y.jsxs(r.li,{children:[`Zet de region één keer in de app. Twee regions met dezelfde `,y.jsx(r.code,{children:`Toasts`}),` tonen elke melding twee keer. Daarom heeft elk voorbeeld op deze pagina een eigen `,y.jsx(r.code,{children:`Toasts`}),`, met `,y.jsx(r.code,{children:`providers: [Toasts]`}),`.`]}),`
`]}),`
`,y.jsx(r.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsx(r.li,{children:`Om kort te bevestigen dat iets gelukt is, zoals opslaan of verzenden.`}),`
`,y.jsx(r.li,{children:`Voor een handeling die u ongedaan kunt maken, zoals "Zet terug" na verwijderen.`}),`
`]}),`
`,y.jsx(r.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`Voor een fout: een fout mag niet vanzelf verdwijnen. Gebruik Alert. Daarom is er geen status `,y.jsx(r.code,{children:`negative`}),`.`]}),`
`,y.jsx(r.li,{children:`Voor informatie die de bezoeker nodig heeft om verder te gaan, of later wil teruglezen: gebruik Alert in de pagina.`}),`
`,y.jsx(r.li,{children:`Voor een vraag die eerst een antwoord nodig heeft: gebruik Dialog.`}),`
`,y.jsx(r.li,{children:`Voor een fout bij een veld: gebruik Form field of Error summary.`}),`
`]}),`
`,y.jsx(r.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,y.jsx(t,{of:m}),`
`,y.jsx(n,{of:m}),`
`,y.jsx(r.h2,{id:`opties`,children:`Opties`}),`
`,y.jsx(r.h3,{id:`soorten`,children:`Soorten`}),`
`,y.jsxs(r.p,{children:[y.jsx(r.code,{children:`status`}),` is `,y.jsx(r.code,{children:`informative`}),` (de standaard), `,y.jsx(r.code,{children:`positive`}),` of `,y.jsx(r.code,{children:`warning`}),`. Het icoon en de kleur worden niet voorgelezen, dus de tekst zelf moet duidelijk zijn, zoals "Let op:".`]}),`
`,y.jsx(t,{of:u}),`
`,y.jsx(r.h3,{id:`met-actie`,children:`Met actie`}),`
`,y.jsxs(r.p,{children:[`Een melding met `,y.jsx(r.code,{children:`action`}),` verdwijnt niet vanzelf, ook niet met `,y.jsx(r.code,{children:`duration`}),`. Na een klik op de actie sluit de melding. De naam van de actieknop wordt niet voorgelezen bij de melding. Is de actie belangrijk, noem hem dan in de tekst.`]}),`
`,y.jsx(t,{of:_}),`
`,y.jsx(r.h3,{id:`meer-tegelijk`,children:`Meer tegelijk`}),`
`,y.jsx(r.p,{children:`Er staan hoogstens drie meldingen. De rest wacht; hun tijd begint als ze verschijnen. De nieuwste staat boven, zodat de meldingen die er al staan niet opschuiven. Is de tekst gelijk aan die van de laatst toegevoegde melding, dan vervangt de nieuwe die, begint de tijd opnieuw en wordt de tekst opnieuw voorgelezen.`}),`
`,y.jsx(t,{of:l}),`
`,y.jsx(r.h3,{id:`hoe-lang`,children:`Hoe lang`}),`
`,y.jsxs(r.p,{children:[`Zonder `,y.jsx(r.code,{children:`duration`}),` staat een melding 6 seconden, of 80 ms per teken als dat langer is. Met `,y.jsx(r.code,{children:`duration: Infinity`}),` blijft hij staan. De tijd van alle meldingen staat stil als de aanwijzer op een melding staat, als de focus in een melding staat en als het tabblad niet zichtbaar is. Daarna loopt de resterende tijd door.`]}),`
`,y.jsx(r.h3,{id:`in-een-dialog`,children:`In een Dialog`}),`
`,y.jsxs(r.p,{children:[`Achter een open modale Dialog is alles inert: niet te bedienen en niet voorgelezen. De region verhuist daarom naar het bovenste open modale `,y.jsx(r.code,{children:`<dialog>`}),`, zodra dat opengaat, en weer terug als het sluit. Escape op een melding sluit alleen de melding. Sluit het venster, dan blijven de meldingen staan.`]}),`
`,y.jsx(t,{of:p}),`
`,y.jsx(r.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,y.jsx(r.p,{children:`Een schakelaar die meteen opslaat.`}),`
`,y.jsx(t,{of:d}),`
`,y.jsx(r.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,y.jsxs(r.ul,{children:[`
`,y.jsxs(r.li,{children:[`De region is een `,y.jsx(r.code,{children:`section`}),` met de naam uit `,y.jsx(r.code,{children:`label`}),`, met daarin altijd een `,y.jsx(r.code,{children:`role="status"`}),` met `,y.jsx(r.code,{children:`aria-live="polite"`}),`. De tekst komt er kort na het verschijnen in. De knoppen staan erbuiten, dus die worden niet mee voorgelezen.`]}),`
`,y.jsx(r.li,{children:`De tekst staat daardoor twee keer in de pagina: een keer onzichtbaar om voor te lezen en een keer in beeld. Wie met een schermlezer door de region bladert, komt hem twee keer tegen.`}),`
`,y.jsx(r.li,{children:`De toast neemt nooit zelf de focus. Sluit iemand een melding met het toetsenbord, dan gaat de focus naar de volgende melding (anders de vorige), en na de laatste terug naar waar hij vandaan kwam, als dat element er nog is.`}),`
`,y.jsx(r.li,{children:`Escape met de focus in een melding sluit die melding.`}),`
`,y.jsxs(r.li,{children:[`Elke melding heeft een sluitknop. De knoppen zijn met de tekst van de melding beschreven (`,y.jsx(r.code,{children:`aria-describedby`}),`).`]}),`
`,y.jsx(r.li,{children:`Een melding zonder actie verdwijnt na een tijd (WCAG 2.2.1). Gebruik dat alleen voor een bevestiging die de bezoeker ook mag missen. Alles wat nodig is, hoort in de pagina.`}),`
`,y.jsx(r.li,{children:`De meldingen staan achteraan in de tabvolgorde van de plek waar de region staat. Met het toetsenbord is een actie dus niet snel te bereiken. Bied dezelfde handeling ook in de pagina aan.`}),`
`,y.jsx(r.li,{children:`Het verplaatsen naar een Dialog is getest in Chromium. Of elke schermlezer een melding in een venster voorleest, is niet getest.`}),`
`,y.jsxs(r.li,{children:[`Een venster dat niet modaal is, of een overlay zonder `,y.jsx(r.code,{children:`<dialog>`}),`, herkent de region niet.`]}),`
`]}),`
`,y.jsx(r.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,y.jsx(r.p,{children:`Op een smal scherm vult de melding de breedte, op een breed scherm staat hij onderaan aan de eindkant. Lange tekst loopt door en lange woorden breken af; de knoppen gaan onder de tekst staan als ze niet passen. Passen de meldingen niet in de hoogte, dan schuift de lijst. De meldingen liggen over de pagina en kunnen iets bedekken (WCAG 2.4.11); alleen de meldingen zelf houden een klik tegen.`}),`
`,y.jsx(t,{of:h}),`
`,y.jsx(r.p,{children:`De beweging (vervagen en 8 px omhoog bij het verschijnen, vervagen en dichtschuiven bij het verdwijnen) is er alleen zonder voorkeur voor minder beweging.`}),`
`,y.jsx(r.h2,{id:`tokens`,children:`Tokens`}),`
`,y.jsx(r.p,{children:`De toast gebruikt deze tokens. De kleuren en de randen van het blok komen van Alert, de knoppen van Button.`}),`
`,y.jsx(t,{of:g,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...s(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var y;function init_toast(){return(init_toast=e((()=>{y=o(),c(),r(),f()})))()}init_toast();export{MDXContent as default};