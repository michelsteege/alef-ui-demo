import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{n as t,t as n}from"./runtime-CkPBUXtT.js";import{f as r,p as i}from"./demo-ZXca7VzM.js";import{_ as a,f as o,g as s,p as c,s as l}from"./token-table-Da4cu57c.js";var u,d,f,p,m,h,g,_;function init_radius_stories(){return(init_radius_stories=e((()=>{n(),l(),r(),a(),t(),{expect:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Tokens/Radius en schaduw`,tags:[`autodocs`],parameters:{docs:{description:{component:"Hoekmaat, randdikte en schaduw uit de basis-tokens. De hoeken schuiven mee met `--alef-radius`, de schaduwen met `--alef-shadow`."}}}},m={parameters:{docs:{description:{story:"De hoekmaten van het thema, van geen hoek (`none`) tot helemaal rond (`round`)."},...i(`
      .alef-voorbeeld {
        border-radius: var(--basis-border-radius-md);
      }
    `).docs}},render:()=>s(o(c(`--basis-border-radius-`),{caption:`Hoekmaten`})),play:async({canvasElement:e})=>{let t=f(e).getByRole(`button`,{name:`Kopieer --basis-border-radius-sm`}).closest(`tr`);await d(()=>u(f(t).getAllByRole(`cell`)[3]).toHaveTextContent(/px$/))}},h={name:`Randdikte`,parameters:{docs:{description:{story:`De dikte van een rand, van geen rand tot een dikke rand.`},...i(`
      .alef-voorbeeld {
        border: var(--basis-border-width-sm) solid var(--basis-color-default-border-default);
      }
    `).docs}},render:()=>s(o(c(`--basis-border-width-`),{caption:`Randdiktes`}))},g={name:`Schaduw`,parameters:{docs:{description:{story:`Geen schaduw, en een kleine, middelgrote en grote schaduw.`},...i(`
      .alef-voorbeeld {
        box-shadow: var(--basis-box-shadow-sm);
      }
    `).docs}},render:()=>s(o(c(`--basis-box-shadow-`),{caption:`Schaduwen`}))},_=[`Radius`,`BorderWidth`,`Shadow`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'De hoekmaten van het thema, van geen hoek (\`none\`) tot helemaal rond (\`round\`).',
      },
      ...usage(\`
      .alef-voorbeeld {
        border-radius: var(--basis-border-radius-md);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(
      tokenTable(tokensWithPrefix('--basis-border-radius-'), {
        caption: 'Hoekmaten',
      }),
    ),
  play: async ({ canvasElement }) => {
    const row = within(canvasElement)
      .getByRole('button', { name: 'Kopieer --basis-border-radius-sm' })
      .closest('tr')!;

    await waitFor(() => expect(within(row).getAllByRole('cell')[3]).toHaveTextContent(/px$/));
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Randdikte',
  parameters: {
    docs: {
      description: {
        story: 'De dikte van een rand, van geen rand tot een dikke rand.',
      },
      ...usage(\`
      .alef-voorbeeld {
        border: var(--basis-border-width-sm) solid var(--basis-color-default-border-default);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(
      tokenTable(tokensWithPrefix('--basis-border-width-'), {
        caption: 'Randdiktes',
      }),
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Schaduw',
  parameters: {
    docs: {
      description: {
        story: 'Geen schaduw, en een kleine, middelgrote en grote schaduw.',
      },
      ...usage(\`
      .alef-voorbeeld {
        box-shadow: var(--basis-box-shadow-sm);
      }
    \`).docs,
    },
  },
  render: () =>
    htmlStory(
      tokenTable(tokensWithPrefix('--basis-box-shadow-'), {
        caption: 'Schaduwen',
      }),
    ),
}`,...g.parameters?.docs?.source}}}})))()}init_radius_stories();export{h as BorderWidth,m as Radius,g as Shadow,_ as __namedExportsOrder,p as default};