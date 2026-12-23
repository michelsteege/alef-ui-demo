import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{n as t,t as n}from"./runtime-CkPBUXtT.js";import"./demo-BVlpWl9Z.js";import{a as r,f as i,l as a,o,t as s,u as c}from"./demo-ZXca7VzM.js";var l,u,flow,d,f,p;function init_demo_stories(){return(init_demo_stories=e((()=>{n(),i(),t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Storybook/Demo-kit`,tags:[`autodocs`],parameters:{docs:{description:{component:`Gedeelde helpers en stijl voor demo's in stories. Ze maken indeling zichtbaar: de vakjes, de ruimte ertussen en de rand van een smal vlak. Een nieuw demopatroon komt hier, niet in één story.`}}}},flow=e=>`<div style="display: flex; flex-wrap: wrap; gap: var(--basis-space-block-md)">${e}</div>`,d={name:`Overzicht`,parameters:{docs:{description:{story:"`demoItems` geeft effen vakjes, ook in drie maten. `demoSurface` legt een streeppatroon achter de vakjes, zodat de ruimte ertussen zichtbaar wordt. `demoFrame` zet de inhoud in een kader met gestippelde rand en een bijschrift, zodat je de grens van een smal vlak ziet. `demoScale` toont per stap van een schaal een voorbeeld met bijschrift. `demoCaption` is een los bijschrift."}}},render:()=>({template:a([`surface`,`sizes`,`frame`,`scale`],e=>{switch(e){case`surface`:return c(flow(o(4)));case`sizes`:return c(flow(o(6,{sizes:[`sm`,`md`,`lg`]})));case`frame`:return r(c(flow(o(3,{sizes:[`lg`]}))),{inlineSize:`20rem`,caption:`Vlak van 320 px`});case`scale`:return a([`sm`,`md`,`lg`],e=>c(flow(o(2,{label:()=>e}))),e=>`stap ${e}`)}},e=>({surface:`demoSurface met demoItems: de streep is de ruimte tussen de vakjes`,sizes:`demoItems met sizes: sm, md en lg wisselen af`,frame:`demoFrame: de rand toont de grens van het vlak`,scale:`demoScale: een voorbeeld per stap`})[e])}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__surface`),n=e.querySelector(`.alef-demo__item`);await l(t).not.toBeNull(),await l(n).not.toBeNull(),await l(getComputedStyle(n).backgroundColor).not.toBe(getComputedStyle(t).backgroundColor)}},f={name:`Los bijschrift`,parameters:{docs:{description:{story:"`demoCaption` is een los bijschrift in monospace."}}},render:()=>({template:s(`Een los bijschrift`)})},p=[`Overzicht`,`Bijschrift`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Overzicht',
  parameters: {
    docs: {
      description: {
        story:
          '\`demoItems\` geeft effen vakjes, ook in drie maten. \`demoSurface\` legt een streeppatroon achter de vakjes, zodat de ruimte ertussen zichtbaar wordt. ' +
          '\`demoFrame\` zet de inhoud in een kader met gestippelde rand en een bijschrift, zodat je de grens van een smal vlak ziet. ' +
          '\`demoScale\` toont per stap van een schaal een voorbeeld met bijschrift. \`demoCaption\` is een los bijschrift.',
      },
    },
  },
  render: () => ({
    template: demoScale(
      ['surface', 'sizes', 'frame', 'scale'] as const,
      (part) => {
        switch (part) {
          case 'surface':
            return demoSurface(flow(demoItems(4)));
          case 'sizes':
            return demoSurface(flow(demoItems(6, { sizes: ['sm', 'md', 'lg'] })));
          case 'frame':
            return demoFrame(demoSurface(flow(demoItems(3, { sizes: ['lg'] }))), {
              inlineSize: '20rem',
              caption: 'Vlak van 320 px',
            });
          case 'scale':
            return demoScale(
              ['sm', 'md', 'lg'] as const,
              (step) => demoSurface(flow(demoItems(2, { label: () => step }))),
              (step) => \`stap \${step}\`,
            );
        }
      },
      (part) =>
        ({
          surface: 'demoSurface met demoItems: de streep is de ruimte tussen de vakjes',
          sizes: 'demoItems met sizes: sm, md en lg wisselen af',
          frame: 'demoFrame: de rand toont de grens van het vlak',
          scale: 'demoScale: een voorbeeld per stap',
        })[part],
    ),
  }),
  play: async ({ canvasElement }) => {
    const surface = canvasElement.querySelector('.alef-demo__surface');
    const item = canvasElement.querySelector('.alef-demo__item');

    await expect(surface).not.toBeNull();
    await expect(item).not.toBeNull();
    await expect(getComputedStyle(item as Element).backgroundColor).not.toBe(
      getComputedStyle(surface as Element).backgroundColor,
    );
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Los bijschrift',
  parameters: {
    docs: { description: { story: '\`demoCaption\` is een los bijschrift in monospace.' } },
  },
  render: () => ({ template: demoCaption('Een los bijschrift') }),
}`,...f.parameters?.docs?.source}}}})))()}init_demo_stories();export{f as Bijschrift,d as Overzicht,p as __namedExportsOrder,u as default};