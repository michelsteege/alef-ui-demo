import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{n as t,t as n}from"./runtime-CkPBUXtT.js";import{f as r,p as i}from"./demo-ZXca7VzM.js";import{_ as a,f as o,g as s,p as c,s as l}from"./token-table-Da4cu57c.js";var u,d,f,p,m,h,g,_;function init_typography_stories(){return(init_typography_stories=e((()=>{n(),l(),r(),a(),t(),{expect:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Tokens/Typografie`,tags:[`autodocs`],parameters:{docs:{description:{component:"Lettertype, grootte, regelafstand en gewicht uit de basis-tokens. De voorbeelden gebruiken het thema. De lettergroottes schuiven mee met `--alef-font`."}}}},m={name:`Lettertype`,parameters:{docs:{description:{story:`Sans voor lopende tekst en koppen. Monospace voor code, zoals een tokennaam.`},...i(`
      body {
        font-family: var(--basis-text-font-family-default);
      }
      code {
        font-family: var(--basis-text-font-family-monospace);
      }
    `).docs}},render:()=>s(o([...c(`--basis-text-font-family-`),...c(`--basis-heading-`)],{caption:`Lettertypen en kopstijl`}))},h={name:`Grootte`,parameters:{docs:{description:{story:`De lettergroottes van sm tot 4xl. Bij elke grootte hoort een regelafstand met dezelfde stap.`},...i(`
      p {
        font-size: var(--basis-text-font-size-md);
        line-height: var(--basis-text-line-height-md);
      }
    `).docs}},render:()=>s(o(c(`--basis-text-font-size-`),{caption:`Lettergroottes`})+o(c(`--basis-text-line-height-`),{caption:`Regelafstanden`})),play:async({canvasElement:e})=>{let t=f(e).getByRole(`button`,{name:`Kopieer --basis-text-font-size-md`}).closest(`tr`);await d(()=>u(f(t).getAllByRole(`cell`)[3]).toHaveTextContent(/px$/))}},g={name:`Gewicht`,parameters:{docs:{description:{story:`Het gewicht van gewone en vette tekst.`},...i(`
      strong {
        font-weight: var(--basis-text-font-weight-bold);
      }
    `).docs}},render:()=>s(o(c(`--basis-text-font-weight-`),{caption:`Lettergewichten`}))},_=[`Typeface`,`Size`,`Weight`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Lettertype',
  parameters: {
    docs: {
      description: {
        story: 'Sans voor lopende tekst en koppen. Monospace voor code, zoals een tokennaam.',
      },
      ...usage(\`
      body {
        font-family: var(--basis-text-font-family-default);
      }
      code {
        font-family: var(--basis-text-font-family-monospace);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(
      tokenTable(
        [...tokensWithPrefix('--basis-text-font-family-'), ...tokensWithPrefix('--basis-heading-')],
        { caption: 'Lettertypen en kopstijl' },
      ),
    ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Grootte',
  parameters: {
    docs: {
      description: {
        story:
          'De lettergroottes van sm tot 4xl. Bij elke grootte hoort een regelafstand met dezelfde stap.',
      },
      ...usage(\`
      p {
        font-size: var(--basis-text-font-size-md);
        line-height: var(--basis-text-line-height-md);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(
      tokenTable(tokensWithPrefix('--basis-text-font-size-'), {
        caption: 'Lettergroottes',
      }) +
        tokenTable(tokensWithPrefix('--basis-text-line-height-'), {
          caption: 'Regelafstanden',
        }),
    ),
  play: async ({ canvasElement }) => {
    const row = within(canvasElement)
      .getByRole('button', { name: 'Kopieer --basis-text-font-size-md' })
      .closest('tr')!;

    await waitFor(() => expect(within(row).getAllByRole('cell')[3]).toHaveTextContent(/px$/));
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Gewicht',
  parameters: {
    docs: {
      description: {
        story: 'Het gewicht van gewone en vette tekst.',
      },
      ...usage(\`
      strong {
        font-weight: var(--basis-text-font-weight-bold);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(
      tokenTable(tokensWithPrefix('--basis-text-font-weight-'), {
        caption: 'Lettergewichten',
      }),
    ),
}`,...g.parameters?.docs?.source}}}})))()}init_typography_stories();export{h as Size,m as Typeface,g as Weight,_ as __namedExportsOrder,p as default};