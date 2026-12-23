import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,p as s}from"./demo-ZXca7VzM.js";import{n as c,t as l}from"./stack-DZzzM-NK.js";import{n as u,t as d}from"./button-DSy3ZWRm.js";import{n as f,t as p}from"./form-field-CdrJggi4.js";import{n as m,t as h}from"./form-label-BshPkDXZ.js";import{n as g,t as _}from"./select-DBdb6GW7.js";import{n as v,t as y}from"./textbox-B7CdPVMS.js";import{n as b,t as x}from"./checkbox-CSHBOXeo.js";import{n as S,t as C}from"./fieldset-DmAeP8TQ.js";import{n as w,t as T}from"./radio-button-DRgYDtm2.js";var E=t({Form:()=>j,__namedExportsOrder:()=>M,default:()=>A}),D,O,k,A,j,M;function init_molecules_stories(){return(init_molecules_stories=e((()=>{r(),a(),o(),u(),b(),S(),f(),m(),w(),g(),c(),v(),n(),{expect:D,within:O}=__STORYBOOK_MODULE_TEST__,k=`
  <form>
    <alef-stack gap="lg">
      <alef-form-field label="E-mailadres" hint="We sturen de bevestiging naar dit adres.">
        <input alef-textbox type="email" name="email" autocomplete="email" />
      </alef-form-field>
      <alef-form-field label="Provincie">
        <select alef-select name="provincie">
          <option value="">Kies een provincie</option>
          <option value="utrecht">Utrecht</option>
          <option value="zeeland">Zeeland</option>
        </select>
      </alef-form-field>
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?">
        <div style="display: flex; align-items: center">
          <input type="radio" alef-radio-button id="post" name="contact" value="post" />
          <label alef-form-label type="radio" for="post">Per post</label>
        </div>
        <div style="display: flex; align-items: center">
          <input type="radio" alef-radio-button id="mail" name="contact" value="mail" />
          <label alef-form-label type="radio" for="mail">Per e-mail</label>
        </div>
      </alef-fieldset>
      <alef-fieldset legend="Voorwaarden" error="U moet akkoord gaan met de voorwaarden.">
        <div style="display: flex; align-items: center">
          <input type="checkbox" alef-checkbox id="akkoord" name="akkoord" />
          <label alef-form-label type="checkbox" for="akkoord">Ik ga akkoord met de voorwaarden</label>
        </div>
      </alef-fieldset>
      <div><button alef-button type="submit">Versturen</button></div>
    </alef-stack>
  </form>
`,A={title:`Molecules/Voorbeeld`,tags:[`!dev`],decorators:[i({imports:[d,x,C,p,h,T,_,l,y]})]},j={name:`Formulier`,parameters:{controls:{disable:!0},...s(k)},render:()=>({template:k}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByRole(`textbox`,{name:`E-mailadres`}),r=t.getByRole(`group`,{name:`Hoe wilt u bericht ontvangen?`}),i=t.getByRole(`group`,{name:`Voorwaarden`});await D(n).toHaveAccessibleDescription(`We sturen de bevestiging naar dit adres.`),await D(t.getByRole(`combobox`,{name:`Provincie`})).toBeInTheDocument(),await D(r.tagName).toBe(`FIELDSET`),await D(i).toHaveAccessibleDescription(`U moet akkoord gaan met de voorwaarden.`),await D(t.getByRole(`checkbox`,{name:`Ik ga akkoord met de voorwaarden`})).toHaveAttribute(`aria-invalid`,`true`),await D(t.getByRole(`radio`,{name:`Per post`})).not.toHaveAttribute(`aria-invalid`)}},M=[`Form`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Formulier',
  parameters: {
    controls: { disable: true },
    ...usage(formExample),
  },
  render: () => ({ template: formExample }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const email = canvas.getByRole('textbox', { name: 'E-mailadres' });
    const group = canvas.getByRole('group', { name: 'Hoe wilt u bericht ontvangen?' });
    const terms = canvas.getByRole('group', { name: 'Voorwaarden' });

    await expect(email).toHaveAccessibleDescription('We sturen de bevestiging naar dit adres.');
    await expect(canvas.getByRole('combobox', { name: 'Provincie' })).toBeInTheDocument();
    await expect(group.tagName).toBe('FIELDSET');
    await expect(terms).toHaveAccessibleDescription('U moet akkoord gaan met de voorwaarden.');
    await expect(
      canvas.getByRole('checkbox', { name: 'Ik ga akkoord met de voorwaarden' }),
    ).toHaveAttribute('aria-invalid', 'true');
    await expect(canvas.getByRole('radio', { name: 'Per post' })).not.toHaveAttribute(
      'aria-invalid',
    );
  },
}`,...j.parameters?.docs?.source}}}})))()}export{init_molecules_stories as n,E as r,j as t};