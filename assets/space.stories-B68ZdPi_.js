import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{n as t,t as n}from"./runtime-CkPBUXtT.js";import{f as r,p as i}from"./demo-ZXca7VzM.js";import{_ as a,f as o,g as s,p as c,s as l}from"./token-table-Da4cu57c.js";var u,d,f,p,scaleOf,lightPx,expectAscending,m,h,g,_,v,y,b,x,S,C;function init_space_stories(){return(init_space_stories=e((()=>{n(),l(),r(),a(),t(),{expect:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Tokens/Afstand en maat`,tags:[`autodocs`],parameters:{docs:{description:{component:"Afstand tussen dingen en de maat van dingen. Alle trappen schuiven mee met `--alef-space` en blijven dus oplopen. De balk in de tabel stopt aan de rand van de cel: de echte maat staat in de kolommen Licht en Donker."}}}},scaleOf=e=>c(`--basis-space-${e}-`,[`--basis-space-${e}-min-`,`--basis-space-${e}-max-`]),lightPx=(e,t)=>{let n=f(e).getByRole(`button`,{name:`Kopieer ${t}`}).closest(`tr`);return parseFloat(f(n).getAllByRole(`cell`)[3].textContent??``)},expectAscending=async(e,t)=>{await d(()=>u(t.every(({name:t})=>!isNaN(lightPx(e,t)))).toBe(!0));let n=t.map(({name:t})=>lightPx(e,t));n.slice(1).forEach((e,t)=>u(e).toBeGreaterThan(n[t]))},m={name:`Afstand, inline`,parameters:{docs:{description:{story:"De ruimte in de schrijfrichting: tussen woorden, knoppen en vakjes naast elkaar, en de inspringing van een vlak. In een Nederlandse pagina is dat horizontaal. Gebruik deze trappen met `padding-inline`, `margin-inline` en `gap` in een rij."},...i(`
      .alef-voorbeeld {
        padding-inline: var(--basis-space-inline-md);
      }
    `).docs}},render:()=>s(o(scaleOf(`inline`),{caption:`Afstand in de inline-richting`}))},h={name:`Afstand, block`,parameters:{docs:{description:{story:"De ruimte loodrecht op de schrijfrichting: tussen alinea's, secties en gestapelde elementen. In een Nederlandse pagina is dat verticaal. Gebruik deze trappen met `padding-block`, `margin-block` en `gap` in een stapel."},...i(`
      .alef-voorbeeld {
        margin-block-end: var(--basis-space-block-lg);
      }
    `).docs}},render:()=>s(o(scaleOf(`block`),{caption:`Afstand in de block-richting`}))},g={name:`Afstand, rij`,parameters:{docs:{description:{story:"De ruimte tussen de rijen van een raster (`row-gap`)."},...i(`
      .alef-voorbeeld {
        row-gap: var(--basis-space-row-md);
      }
    `).docs}},render:()=>s(o(scaleOf(`row`),{caption:`Afstand tussen rijen`}))},_={name:`Afstand, kolom`,parameters:{docs:{description:{story:"De ruimte tussen de kolommen van een raster (`column-gap`). Niet te verwarren met de kolombreedte hieronder: dat is `--alef-column-*`."},...i(`
      .alef-voorbeeld {
        column-gap: var(--basis-space-column-md);
      }
    `).docs}},render:()=>s(o(scaleOf(`column`),{caption:`Afstand tussen kolommen`}))},v={name:`Afstand, tekst`,parameters:{docs:{description:{story:`Kleine afstanden binnen en rond tekst, zoals de ruimte in een label of een code-fragment. Ze schuiven mee met de lettergrootte.`},...i(`
      .alef-voorbeeld {
        padding: var(--basis-space-text-xs) var(--basis-space-text-sm);
      }
    `).docs}},render:()=>s(o(c(`--basis-space-text-`),{caption:`Afstand rond tekst`}))},y={name:`Afstand, fluid-grenzen`,parameters:{docs:{description:{story:"De kleinste (`min`) en grootste (`max`) waarde van elke trap. In een fluid thema loopt de afstand tussen die twee mee met de breedte van het scherm. Een component gebruikt de gewone trap hierboven, niet deze grenzen."},...i(`
      /* Gebruik de gewone trap. Het thema kiest zelf tussen min en max. */
      .alef-voorbeeld {
        padding-inline: var(--basis-space-inline-md);
      }
    `).docs}},render:()=>s(o(c(`--basis-space-`).filter(e=>/-(min|max)-/.test(e.name)),{caption:`Grenzen voor fluid afstand`,scroll:!0}))},b={name:`Maat`,parameters:{docs:{description:{story:"De maat-trap voor vaste afmetingen, zoals iconen en bedieningselementen. De trappen `sm` tot `2xl` lopen op."},...i(`
      .alef-voorbeeld {
        inline-size: var(--basis-size-md);
        block-size: var(--basis-size-md);
      }
    `).docs}},render:()=>s(o(c(`--basis-size-`),{caption:`Maten`})),play:async({canvasElement:e})=>{await expectAscending(e,[`sm`,`md`,`lg`,`xl`,`2xl`].map(e=>c(`--basis-size-${e}`)[0]))}},x={name:`Kolombreedte`,parameters:{docs:{description:{story:`De minimale kolombreedte van Grid, voor inhoud zoals kaarten. Niet te verwarren met de afstand tussen kolommen hierboven.`},...i(`
      .alef-voorbeeld {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(var(--alef-column-md), 1fr));
      }
    `).docs}},render:()=>s(o(c(`--alef-column-`),{caption:`Kolombreedtes`})),play:async({canvasElement:e})=>{await expectAscending(e,[`sm`,`md`,`lg`,`xl`,`2xl`].map(e=>c(`--alef-column-${e}`)[0]))}},S={name:`Raakgrootte`,parameters:{docs:{description:{story:`Een bedieningselement is minstens deze maat, in beide richtingen.`},...i(`
      button {
        min-inline-size: var(--basis-pointer-target-min-inline-size);
        min-block-size: var(--basis-pointer-target-min-block-size);
      }
    `).docs}},render:()=>s(o(c(`--basis-pointer-target-`),{caption:`Minimale raakgrootte`}))},C=[`Space`,`SpaceBlock`,`SpaceRow`,`SpaceColumn`,`SpaceText`,`SpaceBounds`,`Size`,`Column`,`TargetSize`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Afstand, inline',
  parameters: {
    docs: {
      description: {
        story:
          'De ruimte in de schrijfrichting: tussen woorden, knoppen en vakjes naast elkaar, en de inspringing van een vlak. In een Nederlandse pagina is dat horizontaal. Gebruik deze trappen met \`padding-inline\`, \`margin-inline\` en \`gap\` in een rij.',
      },
      ...usage(\`
      .alef-voorbeeld {
        padding-inline: var(--basis-space-inline-md);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(tokenTable(scaleOf('inline'), { caption: 'Afstand in de inline-richting' })),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Afstand, block',
  parameters: {
    docs: {
      description: {
        story:
          "De ruimte loodrecht op de schrijfrichting: tussen alinea's, secties en gestapelde elementen. In een Nederlandse pagina is dat verticaal. Gebruik deze trappen met \`padding-block\`, \`margin-block\` en \`gap\` in een stapel.",
      },
      ...usage(\`
      .alef-voorbeeld {
        margin-block-end: var(--basis-space-block-lg);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(tokenTable(scaleOf('block'), { caption: 'Afstand in de block-richting' })),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Afstand, rij',
  parameters: {
    docs: {
      description: {
        story: 'De ruimte tussen de rijen van een raster (\`row-gap\`).',
      },
      ...usage(\`
      .alef-voorbeeld {
        row-gap: var(--basis-space-row-md);
      }
    \`).docs,
    },
  },
  render: () => htmlStory(tokenTable(scaleOf('row'), { caption: 'Afstand tussen rijen' })),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Afstand, kolom',
  parameters: {
    docs: {
      description: {
        story:
          'De ruimte tussen de kolommen van een raster (\`column-gap\`). Niet te verwarren met de kolombreedte hieronder: dat is \`--alef-column-*\`.',
      },
      ...usage(\`
      .alef-voorbeeld {
        column-gap: var(--basis-space-column-md);
      }
    \`).docs,
    },
  },
  render: () => htmlStory(tokenTable(scaleOf('column'), { caption: 'Afstand tussen kolommen' })),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Afstand, tekst',
  parameters: {
    docs: {
      description: {
        story:
          'Kleine afstanden binnen en rond tekst, zoals de ruimte in een label of een code-fragment. Ze schuiven mee met de lettergrootte.',
      },
      ...usage(\`
      .alef-voorbeeld {
        padding: var(--basis-space-text-xs) var(--basis-space-text-sm);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(
      tokenTable(tokensWithPrefix('--basis-space-text-'), {
        caption: 'Afstand rond tekst',
      }),
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Afstand, fluid-grenzen',
  parameters: {
    docs: {
      description: {
        story:
          'De kleinste (\`min\`) en grootste (\`max\`) waarde van elke trap. In een fluid thema loopt de afstand tussen die twee mee met de breedte van het scherm. Een component gebruikt de gewone trap hierboven, niet deze grenzen.',
      },
      ...usage(\`
      /* Gebruik de gewone trap. Het thema kiest zelf tussen min en max. */
      .alef-voorbeeld {
        padding-inline: var(--basis-space-inline-md);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(
      tokenTable(
        tokensWithPrefix('--basis-space-').filter((token) => /-(min|max)-/.test(token.name)),
        { caption: 'Grenzen voor fluid afstand', scroll: true },
      ),
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Maat',
  parameters: {
    docs: {
      description: {
        story:
          'De maat-trap voor vaste afmetingen, zoals iconen en bedieningselementen. De trappen \`sm\` tot \`2xl\` lopen op.',
      },
      ...usage(\`
      .alef-voorbeeld {
        inline-size: var(--basis-size-md);
        block-size: var(--basis-size-md);
      }
    \`).docs,
    },
  },
  render: () => htmlStory(tokenTable(tokensWithPrefix('--basis-size-'), { caption: 'Maten' })),
  play: async ({ canvasElement }) => {
    await expectAscending(
      canvasElement,
      ['sm', 'md', 'lg', 'xl', '2xl'].map((step) => tokensWithPrefix(\`--basis-size-\${step}\`)[0]),
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Kolombreedte',
  parameters: {
    docs: {
      description: {
        story:
          'De minimale kolombreedte van Grid, voor inhoud zoals kaarten. Niet te verwarren met de afstand tussen kolommen hierboven.',
      },
      ...usage(\`
      .alef-voorbeeld {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(var(--alef-column-md), 1fr));
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(tokenTable(tokensWithPrefix('--alef-column-'), { caption: 'Kolombreedtes' })),
  play: async ({ canvasElement }) => {
    await expectAscending(
      canvasElement,
      ['sm', 'md', 'lg', 'xl', '2xl'].map((step) => tokensWithPrefix(\`--alef-column-\${step}\`)[0]),
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Raakgrootte',
  parameters: {
    docs: {
      description: {
        story: 'Een bedieningselement is minstens deze maat, in beide richtingen.',
      },
      ...usage(\`
      button {
        min-inline-size: var(--basis-pointer-target-min-inline-size);
        min-block-size: var(--basis-pointer-target-min-block-size);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(
      tokenTable(tokensWithPrefix('--basis-pointer-target-'), {
        caption: 'Minimale raakgrootte',
      }),
    ),
}`,...S.parameters?.docs?.source}}}})))()}init_space_stories();export{x as Column,b as Size,m as Space,h as SpaceBlock,y as SpaceBounds,_ as SpaceColumn,g as SpaceRow,v as SpaceText,S as TargetSize,C as __namedExportsOrder,p as default};