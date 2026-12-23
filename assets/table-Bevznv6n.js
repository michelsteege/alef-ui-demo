import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{d as t,h as n,m as r,p as i}from"./iframe-D7y_odCd.js";import{s as a}from"./chunk-242VQQM5-Dk2mp705.js";import{i as o,r as s}from"./react-BAJuVmwN.js";import{a as c,c as l,d as u,f as d,g as f,h as p,i as m,l as h,m as g,n as _,o as v,p as y,r as b,s as x,t as S,u as C}from"./table.stories-DRJqQ848.js";function _createMdxContent(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return w.jsxs(w.Fragment,{children:[w.jsx(i,{of:f}),`
`,w.jsx(r,{}),`
`,w.jsx(n.h2,{id:`wat-het-doet`,children:`Wat het doet`}),`
`,w.jsxs(n.p,{children:[`Een tabel toont gegevens in rijen en kolommen. Het versterkt een echte `,w.jsx(n.code,{children:`<table>`}),`: de app schrijft zelf de `,w.jsx(n.code,{children:`caption`}),`, `,w.jsx(n.code,{children:`thead`}),`, `,w.jsx(n.code,{children:`tbody`}),`, `,w.jsx(n.code,{children:`tfoot`}),`, `,w.jsx(n.code,{children:`tr`}),`, `,w.jsx(n.code,{children:`th`}),` en `,w.jsx(n.code,{children:`td`}),`, en de tabel zorgt voor de typografie, de ruimte en de lijnen. Een container eromheen laat een te brede tabel schuiven. Op verzoek licht de rij onder de muis op, is een kolomkop een knop om te sorteren en toont een rij dat hij gekozen is.`]}),`
`,w.jsx(n.h2,{id:`gebruik`,children:`Gebruik`}),`
`,w.jsx(n.pre,{children:w.jsx(n.code,{className:`language-ts`,children:`import { Table, TableCell, TableContainer, TableRow, TableSort } from 'alef-ui/table';
`})}),`
`,w.jsx(n.pre,{children:w.jsx(n.code,{className:`language-html`,children:`<alef-table-container label="Uw aanslagen">
  <table alef-table>
    <caption>
      Uw aanslagen
    </caption>
    <thead>
      <tr>
        <th scope="col">Jaar</th>
        <th scope="col" alef-table-cell align="end">Bedrag</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">2025</th>
        <td alef-table-cell align="end">€&nbsp;96,00</td>
      </tr>
    </tbody>
  </table>
</alef-table-container>
`})}),`
`,w.jsxs(n.p,{children:[`Zet elke rij in een `,w.jsx(n.code,{children:`thead`}),`, `,w.jsx(n.code,{children:`tbody`}),` of `,w.jsx(n.code,{children:`tfoot`}),`. Alleen rijen daarin krijgen de stijl. Een tabel in een cel krijgt de stijl niet vanzelf.`]}),`
`,w.jsxs(n.p,{children:[`De tabel en de container hebben geen eigen marge: de ruimte eromheen geeft de layout, zoals een Stack. De tabel sorteert, filtert en pagineert zelf niet: dat doet de app. Kies je rijen, dan komt de checkbox uit `,w.jsx(n.code,{children:`alef-ui/checkbox`}),`.`]}),`
`,w.jsxs(n.p,{children:[w.jsx(n.code,{children:`TableSort`}),` hoort bij `,w.jsx(n.code,{children:`button[alef-table-sort]`}),` en `,w.jsx(n.code,{children:`TableRow`}),` bij `,w.jsx(n.code,{children:`tr[alef-table-row]`}),`. Importeer ze als je ze gebruikt.`]}),`
`,w.jsx(n.h2,{id:`wanneer-gebruik-je-het`,children:`Wanneer gebruik je het`}),`
`,w.jsxs(n.ul,{children:[`
`,w.jsx(n.li,{children:`Voor gegevens die je per rij en per kolom wilt vergelijken, zoals aanslagen per jaar.`}),`
`,w.jsx(n.li,{children:`Voor bedragen met een totaal.`}),`
`]}),`
`,w.jsx(n.h2,{id:`wanneer-niet`,children:`Wanneer niet`}),`
`,w.jsxs(n.ul,{children:[`
`,w.jsx(n.li,{children:`Voor de opmaak van een pagina: gebruik Grid.`}),`
`,w.jsx(n.li,{children:`Voor één rij gegevens: gebruik een alinea of een lijst, zoals Unordered list.`}),`
`]}),`
`,w.jsx(n.h2,{id:`voorbeeld`,children:`Voorbeeld`}),`
`,w.jsx(t,{of:C}),`
`,w.jsx(n.h2,{id:`opties`,children:`Opties`}),`
`,w.jsx(n.h3,{id:`bedragen`,children:`Bedragen`}),`
`,w.jsxs(n.p,{children:[`Met `,w.jsx(n.code,{children:`align="end"`}),` op `,w.jsx(n.code,{children:`th[alef-table-cell]`}),` of `,w.jsx(n.code,{children:`td[alef-table-cell]`}),` lijnt een cel uit aan de eindkant, met cijfers van gelijke breedte. Gebruik het voor bedragen en aantallen, ook op de kop van die kolom. De standaard is `,w.jsx(n.code,{children:`start`}),`. Zet tussen het euroteken en het bedrag een vaste spatie (`,w.jsx(n.code,{children:`&nbsp;`}),`), dan breekt het daar niet af.`]}),`
`,w.jsx(t,{of:S}),`
`,w.jsx(n.h3,{id:`met-status`,children:`Met status`}),`
`,w.jsxs(n.p,{children:[`Cellen mogen andere componenten bevatten, zoals een Status badge en een Link. Een woord in de inhoud van een cel breekt niet af om de kolom smaller te maken. Geef elke rij een kop met `,w.jsx(n.code,{children:`th scope="row"`}),`.`]}),`
`,w.jsx(t,{of:g}),`
`,w.jsx(n.h3,{id:`met-groepen`,children:`Met groepen`}),`
`,w.jsxs(n.p,{children:[`Zet elke groep rijen in een eigen `,w.jsx(n.code,{children:`tbody`}),`, met als eerste rij een `,w.jsx(n.code,{children:`th`}),` met `,w.jsx(n.code,{children:`scope="rowgroup"`}),` en een `,w.jsx(n.code,{children:`colspan`}),` over alle kolommen. De groepskop krijgt vanzelf een achtergrond.`]}),`
`,w.jsx(t,{of:b}),`
`,w.jsx(n.h3,{id:`compact`,children:`Compact`}),`
`,w.jsxs(n.p,{children:[`Met `,w.jsx(n.code,{children:`density="compact"`}),` staan de rijen dichter op elkaar en is de titel zo groot als de tekst. Gebruik dit voor een lange tabel die iemand achter een bureau leest. Staan er meer knoppen in een rij, houd dan genoeg ruimte om te klikken.`]}),`
`,w.jsx(t,{of:_}),`
`,w.jsx(n.h3,{id:`vaste-kop`,children:`Vaste kop`}),`
`,w.jsxs(n.p,{children:[`Met `,w.jsx(n.code,{children:`stickyHeader`}),` blijft de `,w.jsx(n.code,{children:`thead`}),` in beeld terwijl de rijen schuiven. Heeft de app een vaste balk bovenaan, zet dan de hoogte daarvan in `,w.jsx(n.code,{children:`--alef-sticky-offset`}),`, bijvoorbeeld op `,w.jsx(n.code,{children:`body`}),`. De kop komt daar dan onder.`]}),`
`,w.jsxs(n.p,{children:[`Is de tabel te breed voor zijn plek, dan krijgt de container een eigen hoogte en schuift de tabel daarbinnen in beide richtingen. De kop heeft de achtergrond van de pagina. Staat er om de tabel een element met `,w.jsx(n.code,{children:`overflow: hidden`}),` of `,w.jsx(n.code,{children:`auto`}),`, dan plakt de kop daarin en niet aan de pagina.`]}),`
`,w.jsx(t,{of:u}),`
`,w.jsx(n.h3,{id:`breed`,children:`Breed`}),`
`,w.jsxs(n.p,{children:[`Is de tabel breder dan de plek, dan schuift alleen de container. Dan, en alleen dan, krijgt hij `,w.jsx(n.code,{children:`tabindex="0"`}),`, `,w.jsx(n.code,{children:`role="region"`}),` en `,w.jsx(n.code,{children:`aria-label`}),` met de tekst van `,w.jsx(n.code,{children:`label`}),`. Met het toetsenbord bereik je het gebied met Tab en schuif je met de pijltjestoetsen.`]}),`
`,w.jsx(t,{of:y}),`
`,w.jsx(n.h3,{id:`rijen-onder-elkaar-op-een-smal-scherm`,children:`Rijen onder elkaar op een smal scherm`}),`
`,w.jsxs(n.p,{children:[`Met `,w.jsx(n.code,{children:`stackNarrow`}),` wordt elke rij in een smalle container een blok met de cellen onder elkaar, zodat niemand opzij hoeft te schuiven. Zet `,w.jsx(n.code,{children:`data-label`}),` met de naam van de kolom op elke cel die een naam nodig heeft. Een eerste cel zonder `,w.jsx(n.code,{children:`data-label`}),`, met een checkbox, staat naast de rest. Knoppen om te sorteren of alles te kiezen blijven boven de rijen staan. De tabel heeft hiervoor een `,w.jsx(n.code,{children:`alef-table-container`}),` nodig.`]}),`
`,w.jsx(n.p,{children:`Gebruik dit voor een lijst met dingen, zoals uitleningen. Vergelijkt iemand getallen tussen rijen, laat de tabel dan schuiven.`}),`
`,w.jsx(t,{of:h}),`
`,w.jsx(n.h3,{id:`zonder-zichtbare-titel`,children:`Zonder zichtbare titel`}),`
`,w.jsxs(n.p,{children:[`Staat er vlak boven de tabel al een kop met dezelfde tekst, zet dan `,w.jsx(n.code,{children:`hideCaption`}),`. De `,w.jsx(n.code,{children:`caption`}),` is dan alleen nog voor een schermlezer.`]}),`
`,w.jsx(n.h3,{id:`met-hover`,children:`Met hover`}),`
`,w.jsxs(n.p,{children:[`Met `,w.jsx(n.code,{children:`hoverable`}),` op de tabel krijgt de rij onder de muis in `,w.jsx(n.code,{children:`tbody`}),` een andere achtergrond. Het is alleen een hulp om een rij te volgen. De rij is daarmee `,w.jsx(n.strong,{children:`niet`}),` klikbaar en de muisaanwijzer verandert niet. Moet een gebruiker vanuit een rij ergens heen, zet dan een gewone link in een cel, met een tekst die zegt waar hij heen gaat (`,w.jsx(n.code,{children:`Bekijk aanslag 2025`}),`). Zet geen `,w.jsx(n.code,{children:`click`}),` op de `,w.jsx(n.code,{children:`tr`}),`: met het toetsenbord en een schermlezer is die niet te bereiken. Een tabel in een cel erft de hover niet.`]}),`
`,w.jsx(t,{of:m}),`
`,w.jsx(n.h3,{id:`sorteren`,children:`Sorteren`}),`
`,w.jsxs(n.p,{children:[w.jsx(n.code,{children:`sort`}),` op `,w.jsx(n.code,{children:`th[alef-table-cell]`}),` zegt de stand van de kolom: `,w.jsx(n.code,{children:`ascending`}),`, `,w.jsx(n.code,{children:`descending`}),` of `,w.jsx(n.code,{children:`none`}),` (type `,w.jsx(n.code,{children:`AlefTableSort`}),`). Zonder waarde is de kolom niet sorteerbaar. De tabel zet bij `,w.jsx(n.code,{children:`ascending`}),` en `,w.jsx(n.code,{children:`descending`}),` `,w.jsx(n.code,{children:`aria-sort`}),`, bij `,w.jsx(n.code,{children:`none`}),` niet. Zet in de kop een `,w.jsx(n.code,{children:`button[alef-table-sort]`}),`. Die toont de stand met een pijl: omhoog, omlaag, of beide als er niet op gesorteerd is. Bij `,w.jsx(n.code,{children:`align="end"`}),` staat de pijl voor de tekst, zodat kop en cijfers op één lijn blijven. De pijl is in elke stand even breed, dus de kolom verspringt niet.`]}),`
`,w.jsxs(n.p,{children:[`De tabel sorteert niet. De app sorteert de rijen, bijvoorbeeld met `,w.jsx(n.code,{children:`Intl.Collator('nl')`}),` voor tekst en met een rekensom voor getallen, en geeft de nieuwe stand terug aan `,w.jsx(n.code,{children:`sort`}),`. Gebruik `,w.jsx(n.code,{children:`track`}),` met een vaste sleutel per rij.`]}),`
`,w.jsx(t,{of:l}),`
`,w.jsx(n.h3,{id:`rijen-kiezen`,children:`Rijen kiezen`}),`
`,w.jsxs(n.p,{children:[`Met `,w.jsx(n.code,{children:`selected`}),` op `,w.jsx(n.code,{children:`tr[alef-table-row]`}),` krijgt een rij de kleur van een keuze en een streep aan de beginkant. De app zet de checkbox in de rij en houdt de keuze bij. Geef elke checkbox een eigen naam, zoals `,w.jsx(n.code,{children:`Kies aanslag 2025`}),`. De checkbox in de kop krijgt `,w.jsx(n.code,{children:`alef-check-all`}),` uit `,w.jsx(n.code,{children:`alef-ui/checkbox`}),`: die kiest alles, en toont een streepje als een deel gekozen is. Toon het aantal in een element met `,w.jsx(n.code,{children:`role="status"`}),` dat er al staat voordat er iets gekozen is.`]}),`
`,w.jsx(t,{of:x}),`
`,w.jsx(n.h2,{id:`in-de-praktijk`,children:`In de praktijk`}),`
`,w.jsx(n.p,{children:`Een overzicht van aanslagen met sorteren, kiezen, hover, een actie voor de gekozen rijen en een link per rij. De gegevens zijn verzonnen.`}),`
`,w.jsx(t,{of:v}),`
`,w.jsx(n.h2,{id:`toegankelijkheid`,children:`Toegankelijkheid`}),`
`,w.jsxs(n.ul,{children:[`
`,w.jsxs(n.li,{children:[`Geef elke tabel een `,w.jsx(n.code,{children:`caption`}),`. Die is de naam van de tabel: een schermlezer noemt hem en toont hem in de lijst met tabellen. Zonder caption weet de lezer niet waar de gegevens over gaan.`]}),`
`,w.jsxs(n.li,{children:[`Zet `,w.jsx(n.code,{children:`scope="col"`}),`, `,w.jsx(n.code,{children:`scope="row"`}),` of `,w.jsx(n.code,{children:`scope="rowgroup"`}),` op elke `,w.jsx(n.code,{children:`th`}),`. Dan leest een schermlezer bij elke cel de juiste kop voor. De tabel voegt `,w.jsx(n.code,{children:`scope`}),` niet zelf toe.`]}),`
`,w.jsxs(n.li,{children:[w.jsx(n.code,{children:`label`}),` op de container is verplicht. De tekst van de caption past meestal. Gebruik per pagina een eigen label voor elke tabel die kan schuiven.`]}),`
`,w.jsx(n.li,{children:`De focusring van de container is alleen een rand, zonder de gele achtergrond en de focuskleur voor tekst: die zouden de hele tabel kleuren.`}),`
`,w.jsxs(n.li,{children:[`De sorteerknop is een gewone knop: bereikbaar met Tab, te bedienen met Enter en spatie. Zijn naam is de tekst van de kop, de stand komt uit `,w.jsx(n.code,{children:`aria-sort`}),` op de kop. De pijl is versiering.`]}),`
`,w.jsxs(n.li,{children:[`Na het sorteren blijft de focus op de knop. Sorteert de app zelf in de browser, meld dan niets extra. Komen de rijen van een server, meld dan in een `,w.jsx(n.code,{children:`role="status"`}),` dat de nieuwe rijen er zijn.`]}),`
`,w.jsxs(n.li,{children:[`Een gekozen rij heeft geen `,w.jsx(n.code,{children:`aria-selected`}),`: dat mag niet in een gewone tabel. De checkbox vertelt de stand. Zonder checkbox of een ander element dat de stand noemt, mist een schermlezer de keuze.`]}),`
`,w.jsx(n.li,{children:`De streep bij een gekozen rij zorgt dat de keuze niet alleen aan kleur te zien is, ook bij Windows Hoog contrast. De hover valt daar weg; het is alleen een leeshulp.`}),`
`,w.jsxs(n.li,{children:[`De kleurovergang van de hover staat uit bij `,w.jsx(n.code,{children:`prefers-reduced-motion: reduce`}),`.`]}),`
`,w.jsxs(n.li,{children:[`Met `,w.jsx(n.code,{children:`stackNarrow`}),` zet de tabel de rollen `,w.jsx(n.code,{children:`table`}),`, `,w.jsx(n.code,{children:`row`}),`, `,w.jsx(n.code,{children:`cell`}),` en zo verder zelf op de elementen. Sommige browsers vergeten die als cellen onder elkaar staan. Een schermlezer leest dus op elk scherm dezelfde tabel.`]}),`
`,w.jsx(n.li,{children:`Verberg geen kolommen op een smal scherm: dan missen gebruikers gegevens.`}),`
`]}),`
`,w.jsx(n.h2,{id:`smal-en-zoom`,children:`Smal en zoom`}),`
`,w.jsx(n.p,{children:`Bij 320 px en bij 200% zoom schuift een tabel die niet past binnen de container. De pagina zelf schuift niet. De caption schuift mee en is zo breed als de tabel. Zonder container duwt een brede tabel de pagina breder.`}),`
`,w.jsx(n.p,{children:`De container toont geen schaduw aan de rand waar meer te zien is. De knoppen en de regel onder de tabel vouwen om binnen de plek.`}),`
`,w.jsx(t,{of:c}),`
`,w.jsx(n.h2,{id:`tokens`,children:`Tokens`}),`
`,w.jsxs(n.p,{children:[`De tabel gebruikt deze tokens. De lijst komt uit de CSS van het component. De schaduw-tokens `,w.jsx(n.code,{children:`--utrecht-table-container-box-inline-start-shadow-*`}),` en `,w.jsx(n.code,{children:`--utrecht-table-container-box-inline-end-shadow-*`}),` gebruikt hij niet.`]}),`
`,w.jsx(t,{of:d,sourceState:`none`})]})}function MDXContent(e={}){let{wrapper:t}={...o(),...e.components};return t?w.jsx(t,{...e,children:w.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var w;function init_table(){return(init_table=e((()=>{w=a(),s(),n(),p()})))()}init_table();export{MDXContent as default};