import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,p as s}from"./demo-ZXca7VzM.js";import{n as c,t as l}from"./heading-COH_HhEI.js";import{n as u,t as d}from"./link-CjSPAf7y.js";import{n as f,t as p}from"./paragraph-Bq8iBLg0.js";import{n as m,t as h}from"./stack-DZzzM-NK.js";import{n as g,t as _}from"./button-DSy3ZWRm.js";import{n as v,t as y}from"./form-label-BshPkDXZ.js";import{n as b,t as x}from"./select-DBdb6GW7.js";import{n as S,t as C}from"./textbox-B7CdPVMS.js";import{n as w,t as T}from"./status-badge-2YigRQm8.js";import{n as E,t as D}from"./checkbox-CSHBOXeo.js";import{n as O,t as k}from"./unordered-list-DuTQc6Y-.js";import{n as A,t as j}from"./radio-button-DRgYDtm2.js";import{n as M,t as N}from"./number-badge-BvPSFrz7.js";import{n as P,t as F}from"./ordered-list-CBILtnLe.js";var I=t({Form:()=>W,Together:()=>U,__namedExportsOrder:()=>G,default:()=>H}),L,R,z,B,V,H,U,W,G;function init_atoms_stories(){return(init_atoms_stories=e((()=>{r(),a(),o(),g(),E(),v(),c(),u(),M(),P(),f(),A(),b(),m(),w(),S(),O(),n(),{expect:L,userEvent:R,within:z}=__STORYBOOK_MODULE_TEST__,B=`
  <form>
    <alef-stack gap="lg">
      <alef-stack gap="xs">
        <label alef-form-label for="naam">Naam</label>
        <input alef-textbox id="naam" name="naam" autocomplete="name" />
      </alef-stack>
      <alef-stack gap="xs">
        <label alef-form-label for="provincie">Provincie</label>
        <select alef-select id="provincie" name="provincie">
          <option value="">Kies een provincie</option>
          <option value="utrecht">Utrecht</option>
          <option value="zeeland">Zeeland</option>
        </select>
      </alef-stack>
      <fieldset>
        <legend>Hoe wilt u bericht ontvangen?</legend>
        <alef-stack gap="xs">
          <div style="display: flex; align-items: center">
            <input type="radio" alef-radio-button id="post" name="contact" value="post" />
            <label alef-form-label type="radio" for="post">Per post</label>
          </div>
          <div style="display: flex; align-items: center">
            <input type="radio" alef-radio-button id="mail" name="contact" value="mail" />
            <label alef-form-label type="radio" for="mail">Per e-mail</label>
          </div>
        </alef-stack>
      </fieldset>
      <div style="display: flex; align-items: center">
        <input type="checkbox" alef-checkbox id="akkoord" name="akkoord" />
        <label alef-form-label type="checkbox" for="akkoord">Ik ga akkoord met de voorwaarden</label>
      </div>
      <div><button alef-button type="submit">Versturen</button></div>
    </alef-stack>
  </form>
`,V=`
  <alef-stack gap="md">
    <h2 alef-heading>Uw aangifte</h2>
    <p alef-paragraph>
      Controleer uw gegevens. <a alef-link href="/hulp">Lees hoe het werkt</a>.
    </p>
    <ul alef-unordered-list>
      <li>Inkomsten</li>
      <li>Aftrekposten</li>
      <li>Berichten <alef-number-badge [value]="3" label="3 nieuwe berichten" /></li>
    </ul>
    <p alef-paragraph><alef-status-badge status="warning">Actie nodig</alef-status-badge></p>
  </alef-stack>
`,H={title:`Atoms/Voorbeeld`,tags:[`!dev`],decorators:[i({imports:[_,D,y,l,d,N,F,p,j,x,h,T,C,k]})]},U={name:`Atoms samen`,parameters:{controls:{disable:!0},...s(V)},render:()=>({template:V}),play:async({canvasElement:e})=>{await L(e.querySelector(`h2`)).toBeTruthy(),await L(e.querySelector(`p a[href="/hulp"]`)).toBeTruthy(),await L(e.querySelectorAll(`ul li`)).toHaveLength(3),await L(e.querySelector(`alef-status-badge`)).toBeTruthy()}},W={name:`Formulier`,parameters:{controls:{disable:!0},...s(B)},render:()=>({template:B}),play:async({canvasElement:e})=>{let t=z(e),n=t.getByRole(`textbox`,{name:`Naam`}),r=t.getByRole(`combobox`,{name:`Provincie`}),i=t.getByRole(`group`,{name:`Hoe wilt u bericht ontvangen?`}),a=t.getByRole(`radio`,{name:`Per post`}),o=t.getByRole(`radio`,{name:`Per e-mail`}),s=t.getByRole(`checkbox`,{name:`Ik ga akkoord met de voorwaarden`}),c=t.getByRole(`button`,{name:`Versturen`});await L(i.tagName).toBe(`FIELDSET`);let l=[n,r,a,s,c];document.activeElement?.blur();for(let e of l)await R.tab(),await L(e).toHaveFocus();await R.click(o),await L(o).toBeChecked(),await L(a).not.toBeChecked()}},G=[`Together`,`Form`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Atoms samen',
  parameters: {
    controls: { disable: true },
    ...usage(example),
  },
  render: () => ({ template: example }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('h2')).toBeTruthy();
    await expect(canvasElement.querySelector('p a[href="/hulp"]')).toBeTruthy();
    await expect(canvasElement.querySelectorAll('ul li')).toHaveLength(3);
    await expect(canvasElement.querySelector('alef-status-badge')).toBeTruthy();
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Formulier',
  parameters: {
    controls: { disable: true },
    ...usage(formExample),
  },
  render: () => ({ template: formExample }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const name = canvas.getByRole('textbox', { name: 'Naam' });
    const province = canvas.getByRole('combobox', { name: 'Provincie' });
    const group = canvas.getByRole('group', { name: 'Hoe wilt u bericht ontvangen?' });
    const post = canvas.getByRole('radio', { name: 'Per post' });
    const mail = canvas.getByRole('radio', { name: 'Per e-mail' });
    const agree = canvas.getByRole('checkbox', { name: 'Ik ga akkoord met de voorwaarden' });
    const submit = canvas.getByRole('button', { name: 'Versturen' });

    await expect(group.tagName).toBe('FIELDSET');

    // Tab loopt door de velden in de volgorde van de DOM. Van een radiogroep is er één tabstop.
    const order = [name, province, post, agree, submit];

    (document.activeElement as HTMLElement | null)?.blur();
    for (const field of order) {
      await userEvent.tab();
      await expect(field).toHaveFocus();
    }

    await userEvent.click(mail);
    await expect(mail).toBeChecked();
    await expect(post).not.toBeChecked();
  },
}`,...W.parameters?.docs?.source}}}})))()}export{init_atoms_stories as i,U as n,I as r,W as t};