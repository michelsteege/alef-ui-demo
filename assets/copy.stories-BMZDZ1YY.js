import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{f as o,p as s}from"./demo-ZXca7VzM.js";import{n as c,t as l}from"./button-DSy3ZWRm.js";import{n as u,t as d}from"./icon-Y-P_DgLd.js";import{n as f,t as p}from"./code-CcAL_E-f.js";import{n as m,t as h}from"./row-CCly525W.js";import{n as g,t as _}from"./tooltip-Bm1G5yVX.js";import{n as v,t as y}from"./copy-BfokP0h0.js";var b=t({CopyTest:()=>M,IconOnly:()=>j,Standard:()=>k,__namedExportsOrder:()=>N,default:()=>D}),x,S,C,w,T,E,D,O,k,A,j,withClipboard,M,N;function init_copy_stories(){return(init_copy_stories=e((()=>{r(),a(),o(),c(),f(),u(),m(),g(),v(),n(),{expect:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T=`https://voorbeeld.nl/schema/uitleen`,E=`copiedText="Gekopieerd" failedText="Kopiëren is niet gelukt"`,D={title:`Hulpmiddelen/Kopiëren`,decorators:[i({imports:[l,p,y,d,h,_]})],parameters:{controls:{disable:!0}}},O=`<button alef-button appearance="secondary" type="button" alef-copy="${T}" ${E} #copy="alefCopy">
  @switch (copy.state()) {
    @case ('copied') { <alef-icon name="check" /> Gekopieerd }
    @case ('failed') { <alef-icon name="close" /> Niet gelukt }
    @default { <alef-icon name="copy" /> Kopieer adres }
  }
</button>`,k={name:`Met tekst`,parameters:{...s(`
      <button alef-button appearance="secondary" type="button" [alef-copy]="address"
        copiedText="Gekopieerd" failedText="Kopiëren is niet gelukt" #copy="alefCopy">
        @switch (copy.state()) {
          @case ('copied') { <alef-icon name="check" /> Gekopieerd }
          @case ('failed') { <alef-icon name="close" /> Niet gelukt }
          @default { <alef-icon name="copy" /> Kopieer adres }
        }
      </button>
    `)},render:()=>({template:O})},A=`<alef-row gap="xs" align="center">
  <code alef-code>${T}</code>
  <button alef-button appearance="subtle" iconOnly type="button" alef-tooltip="Kopieer adres" tooltipAs="label" alef-copy="${T}" ${E} #copy="alefCopy">
    <alef-icon [name]="copy.state() === 'copied' ? 'check' : copy.state() === 'failed' ? 'close' : 'copy'" />
  </button>
</alef-row>`,j={name:`Alleen een icoon`,parameters:{...s(`
      <code alef-code>{{ address }}</code>
      <button alef-button appearance="subtle" iconOnly type="button" alef-tooltip="Kopieer adres" tooltipAs="label"
        [alef-copy]="address" copiedText="Gekopieerd" failedText="Kopiëren is niet gelukt" #copy="alefCopy">
        <alef-icon [name]="copy.state() === 'copied' ? 'check' : copy.state() === 'failed' ? 'close' : 'copy'" />
      </button>
    `)},render:()=>({template:A})},withClipboard=async(e,t)=>{Object.defineProperty(navigator,"clipboard",{configurable:!0,value:{writeText:e}});try{await t()}finally{Reflect.deleteProperty(navigator,`clipboard`)}},M={name:`Test: gelukt en niet gelukt`,tags:[`!dev`,`!autodocs`],render:()=>({template:O}),play:async({canvasElement:e})=>{let t=w(e).getByRole(`button`,{name:`Kopieer adres`}),n=w(e.ownerDocument.body),r=[];await withClipboard(async e=>void r.push(e),async()=>{await S.click(t),await C(()=>x(t).toHaveTextContent(`Gekopieerd`)),await x(r).toEqual([T]),await x(n.getByRole(`status`)).toHaveTextContent(`Gekopieerd`)}),await C(()=>x(t).toHaveTextContent(`Kopieer adres`),{timeout:4e3}),await x(n.getByRole(`status`)).toHaveTextContent(``),await withClipboard(()=>Promise.reject(Error(`Mag niet`)),async()=>{await S.click(t),await C(()=>x(t).toHaveTextContent(`Niet gelukt`)),await x(n.getByRole(`status`)).toHaveTextContent(`Kopiëren is niet gelukt`)})}},N=[`Standard`,`IconOnly`,`CopyTest`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Met tekst',
  parameters: {
    ...usage(\`
      <button alef-button appearance="secondary" type="button" [alef-copy]="address"
        copiedText="Gekopieerd" failedText="Kopiëren is niet gelukt" #copy="alefCopy">
        @switch (copy.state()) {
          @case ('copied') { <alef-icon name="check" /> Gekopieerd }
          @case ('failed') { <alef-icon name="close" /> Niet gelukt }
          @default { <alef-icon name="copy" /> Kopieer adres }
        }
      </button>
    \`),
  },
  render: () => ({ template: withText }),
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Alleen een icoon',
  parameters: {
    ...usage(\`
      <code alef-code>{{ address }}</code>
      <button alef-button appearance="subtle" iconOnly type="button" alef-tooltip="Kopieer adres" tooltipAs="label"
        [alef-copy]="address" copiedText="Gekopieerd" failedText="Kopiëren is niet gelukt" #copy="alefCopy">
        <alef-icon [name]="copy.state() === 'copied' ? 'check' : copy.state() === 'failed' ? 'close' : 'copy'" />
      </button>
    \`),
  },
  render: () => ({ template: iconOnly }),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Test: gelukt en niet gelukt',
  tags: ['!dev', '!autodocs'],
  render: () => ({ template: withText }),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Kopieer adres' });
    const page = within(canvasElement.ownerDocument.body);
    const written: string[] = [];

    await withClipboard(
      async (text) => void written.push(text),
      async () => {
        await userEvent.click(button);
        await waitFor(() => expect(button).toHaveTextContent('Gekopieerd'));
        await expect(written).toEqual([address]);
        await expect(page.getByRole('status')).toHaveTextContent('Gekopieerd');
      },
    );

    // Na een moment is alles weer zoals het was.
    await waitFor(() => expect(button).toHaveTextContent('Kopieer adres'), { timeout: 4000 });
    await expect(page.getByRole('status')).toHaveTextContent('');

    await withClipboard(
      () => Promise.reject(new Error('Mag niet')),
      async () => {
        await userEvent.click(button);
        await waitFor(() => expect(button).toHaveTextContent('Niet gelukt'));
        await expect(page.getByRole('status')).toHaveTextContent('Kopiëren is niet gelukt');
      },
    );
  },
}`,...M.parameters?.docs?.source}}}})))()}export{init_copy_stories as i,k as n,b as r,j as t};