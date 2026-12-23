import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import{Et as u,x as d}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as f,f as p,i as m,p as h,r as ee}from"./demo-ZXca7VzM.js";import{_ as g,g as _,i as v,r as y,s as b}from"./token-table-Da4cu57c.js";import{n as x,t as S}from"./paragraph-Bq8iBLg0.js";import{n as C,t as w}from"./stack-DZzzM-NK.js";import{n as te,t as T}from"./components-D4I6Wdly.js";import{n as E,t as D}from"./button-DSy3ZWRm.js";import{n as O,t as k}from"./file-input-DFGYO-A-.js";import{n as A,t as j}from"./form-label-BshPkDXZ.js";import{n as M,t as N}from"./unordered-list-DuTQc6Y-.js";import{n as P,t as F}from"./file-input-FaH2pz6M.js";var I=t({Disabled:()=>Y,Dragging:()=>K,Dropzone:()=>G,Focus:()=>q,Invalid:()=>J,Multiple:()=>W,Narrow:()=>Z,Practice:()=>X,Standard:()=>U,Tokens:()=>Q,__namedExportsOrder:()=>$,default:()=>H}),L,R,z,B,V,rootOf,tokenValue,resolveColor,fieldOf,file,textContrast,uploadField,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_file_input_stories(){return(init_file_input_stories=e((()=>{s(),d(),l(),i(),a(),p(),g(),b(),E(),A(),x(),C(),M(),O(),P(),te(),o(),{expect:L,userEvent:R,waitFor:z,within:B}=__STORYBOOK_MODULE_TEST__,V=T.components.find(({name:e})=>e===`file-input`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolveColor=(e,t)=>{let n=e.ownerDocument.createElement(`span`);rootOf(e).append(n),n.style.color=`var(${t})`;let r=getComputedStyle(n).color;return n.remove(),r},fieldOf=e=>e.querySelector(`input[alef-file-input]`),file=(e,t=`application/pdf`)=>new File([`x`],e,{type:t}),textContrast=e=>{let t=getComputedStyle(e).backgroundColor;return n(r(getComputedStyle(e).color),r(t))},uploadField=(e,t,n,r)=>ee(`<label alef-form-label for="${e}">${t}</label>`,`<input type="file" alef-file-input id="${e}" name="${e}" aria-describedby="${e}-uitleg" ${r} />`,{hint:`<p alef-paragraph id="${e}-uitleg" style="margin: 0">${n}</p>`}),H={title:`Atoms/File input`,component:k,decorators:[c({imports:[k,j,S,D,w,N]})],parameters:{...h(`
      <label alef-form-label for="bewijs">Bewijsstuk</label>
      <p alef-paragraph id="bewijs-uitleg">Een PDF-bestand van maximaal 10 MB.</p>
      <input type="file" alef-file-input id="bewijs" name="bewijs" accept=".pdf"
        aria-describedby="bewijs-uitleg" />
    `)},argTypes:{dropzone:{description:`Toont het veld als een groot vlak met een stippelrand, om bestanden op te slepen.`,control:`boolean`}},args:{dropzone:!1},render:e=>({props:e,template:uploadField(`bewijs`,`Bewijsstuk`,`Een PDF-bestand van maximaal 10 MB.`,`accept=".pdf" [dropzone]="dropzone"`)})},U={name:`Standaard`,play:async({canvasElement:e})=>{let t=B(e).getByLabelText(`Bewijsstuk`);await L(t).toHaveAccessibleDescription(`Een PDF-bestand van maximaal 10 MB.`),await L(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textbox-border-color`)),await L(t.getBoundingClientRect().height).toBeGreaterThanOrEqual(24),await L(getComputedStyle(t,`::file-selector-button`).color).toBe(resolveColor(e,`--nl-button-secondary-color`)),await L(textContrast(t)).toBeGreaterThanOrEqual(4.5);let n=0;t.addEventListener(`change`,()=>n++),await R.upload(t,file(`jaaropgave.pdf`)),await L(t.files?.[0]?.name).toBe(`jaaropgave.pdf`),await L(n).toBe(1);let r=t.getBoundingClientRect().width;await R.upload(t,file(`${`jaaropgave-van-uw-werkgever-`.repeat(8)}.pdf`)),await L(t.getBoundingClientRect().width).toBe(r)}},W={name:`Meerdere bestanden`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="fotos">Foto's van de schade</label>
      <p alef-paragraph id="fotos-uitleg">JPG of PNG, maximaal 5 MB per foto.</p>
      <input type="file" alef-file-input id="fotos" name="fotos" multiple
        accept="image/jpeg,image/png" aria-describedby="fotos-uitleg" />
    `)},render:()=>({template:uploadField(`fotos`,`Foto's van de schade`,`JPG of PNG, maximaal 5 MB per foto.`,`multiple accept="image/jpeg,image/png"`)}),play:async({canvasElement:e})=>{let t=B(e).getByLabelText(`Foto's van de schade`);await R.upload(t,[file(`voor.jpg`,`image/jpeg`),file(`zij.png`,`image/png`)]),await L(t.files).toHaveLength(2)}},G={name:`Sleepvlak`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="bijlagen">Bijlagen</label>
      <p alef-paragraph id="bijlagen-uitleg">Kies bestanden of sleep ze op het vlak. PDF, maximaal 10 MB per bestand.</p>
      <input type="file" alef-file-input dropzone id="bijlagen" name="bijlagen" multiple
        accept=".pdf" aria-describedby="bijlagen-uitleg" />
    `)},render:()=>({template:uploadField(`bijlagen`,`Bijlagen`,`Kies bestanden of sleep ze op het vlak. PDF, maximaal 10 MB per bestand.`,`dropzone multiple accept=".pdf"`)}),play:async({canvasElement:e})=>{let t=B(e).getByLabelText(`Bijlagen`);await L(getComputedStyle(t).borderTopStyle).toBe(`dashed`),await L(t.getBoundingClientRect().height).toBeGreaterThan(100),await R.upload(t,file(`factuur.pdf`)),await L(t.files).toHaveLength(1)}},K={name:`Slepen boven het vlak (test)`,tags:[`!dev`,`!autodocs`],render:G.render,play:async({canvasElement:e})=>{let t=fieldOf(e),n=new DataTransfer,r=new DataTransfer;n.items.add(file(`factuur.pdf`)),r.setData(`text/plain`,`alleen tekst`);let drag=(e,n,r)=>t.dispatchEvent(new DragEvent(e,{bubbles:!0,cancelable:!0,dataTransfer:n,relatedTarget:r})),over=()=>t.classList.contains(`alef-file-input--over`);await L(drag(`dragenter`,r)).toBe(!0),await L(over()).toBe(!1),await L(drag(`dragenter`,n)).toBe(!0),await L(drag(`dragover`,n)).toBe(!0),await z(()=>L(over()).toBe(!0)),await L(getComputedStyle(t).borderTopStyle).toBe(`solid`),await L(textContrast(t)).toBeGreaterThanOrEqual(4.5),drag(`dragleave`,n,t),await L(over()).toBe(!0),drag(`dragleave`,n,e),await z(()=>L(over()).toBe(!1)),drag(`dragenter`,n),await L(drag(`drop`,n)).toBe(!0),await z(()=>L(over()).toBe(!1)),t.disabled=!0,drag(`dragenter`,n),await L(over()).toBe(!1),t.disabled=!1}},q={name:`Met focus (test)`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=fieldOf(e);await R.tab(),await L(t).toHaveFocus(),await L(getComputedStyle(t).outlineStyle).not.toBe(`none`),await L(getComputedStyle(t,`::file-selector-button`).backgroundColor).toBe(resolveColor(e,`--basis-focus-background-color`))}},J={name:`Ongeldig`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="bewijs">Bewijsstuk</label>
      <p alef-paragraph id="bewijs-fout">Kies een PDF-bestand van maximaal 10 MB.</p>
      <input type="file" alef-file-input id="bewijs" name="bewijs" accept=".pdf"
        aria-invalid="true" aria-describedby="bewijs-fout" />
    `)},render:()=>({template:uploadField(`bewijs`,`Bewijsstuk`,`Kies een PDF-bestand van maximaal 10 MB.`,`accept=".pdf" aria-invalid="true"`)}),play:async({canvasElement:e})=>{let t=B(e).getByLabelText(`Bewijsstuk`);await L(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textbox-invalid-border-color`)),await L(textContrast(t)).toBeGreaterThanOrEqual(4.5),t.removeAttribute(`aria-invalid`),await L(getComputedStyle(t).borderTopColor).toBe(resolveColor(e,`--utrecht-textbox-border-color`)),t.setAttribute(`aria-invalid`,`true`)}},Y={name:`Uitgeschakeld`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="bewijs">Bewijsstuk</label>
      <input type="file" alef-file-input id="bewijs" name="bewijs" disabled />
    `)},render:()=>({template:m(uploadField(`bewijs`,`Bewijsstuk`,`U kunt na het versturen niets meer toevoegen.`,`disabled`),uploadField(`bijlagen`,`Bijlagen`,`Ook slepen kan niet meer.`,`dropzone disabled`))}),play:async({canvasElement:e})=>{let t=B(e).getByLabelText(`Bewijsstuk`);await L(t).toBeDisabled(),await L(getComputedStyle(t).backgroundColor).toBe(resolveColor(e,`--utrecht-textbox-disabled-background-color`)),await R.tab(),await L(t).not.toHaveFocus()}},X={name:`In de praktijk`,parameters:{controls:{disable:!0},...h(`
      <!-- In het component:
        readonly files = signal<File[]>([]);

        add(event: Event) {
          const field = event.target as HTMLInputElement;
          this.files.update((files) => [...files, ...Array.from(field.files ?? [])]);
          field.value = '';
        }

        remove(file: File) {
          this.files.update((files) => files.filter((other) => other !== file));
        }
      -->
      <label alef-form-label for="bewijs">Bewijsstukken</label>
      <p alef-paragraph id="bewijs-uitleg">PDF of JPG, maximaal 10 MB per bestand.</p>
      <input type="file" alef-file-input id="bewijs" multiple accept=".pdf,image/jpeg"
        aria-describedby="bewijs-uitleg" (change)="add($event)" />

      <ul alef-unordered-list aria-label="Gekozen bestanden">
        @for (file of files(); track file) {
          <li>
            {{ file.name }}
            <button alef-button appearance="subtle" type="button"
              [attr.aria-label]="'Verwijder ' + file.name" (click)="remove(file)">Verwijder</button>
          </li>
        }
      </ul>
    `)},render:()=>{let e=u([]);return{props:{files:e,add:t=>{let n=t.target;e.update(e=>[...e,...Array.from(n.files??[])]),n.value=``},remove:t=>e.update(e=>e.filter(e=>e!==t))},template:`<alef-stack gap="md">${uploadField(`bewijs`,`Bewijsstukken`,`PDF of JPG, maximaal 10 MB per bestand.`,`multiple accept=".pdf,image/jpeg" (change)="add($event)"`)}
        <ul alef-unordered-list aria-label="Gekozen bestanden">
          @for (file of files(); track file) {
            <li>
              {{ file.name }}
              <button alef-button appearance="subtle" type="button"
                [attr.aria-label]="'Verwijder ' + file.name" (click)="remove(file)">Verwijder</button>
            </li>
          }
        </ul></alef-stack>`}},play:async({canvasElement:e})=>{let t=B(e),n=t.getByLabelText(`Bewijsstukken`);await R.upload(n,file(`factuur.pdf`)),await R.upload(n,file(`jaaropgave.pdf`)),await z(()=>L(t.getAllByRole(`listitem`)).toHaveLength(2)),await L(n.value).toBe(``),await R.click(t.getByRole(`button`,{name:`Verwijder factuur.pdf`})),await z(()=>L(t.getAllByRole(`listitem`)).toHaveLength(1))}},Z={name:`Smal`,parameters:{controls:{disable:!0},...h(`
      <label alef-form-label for="bewijs">Bewijsstuk</label>
      <input type="file" alef-file-input id="bewijs" name="bewijs" />

      <label alef-form-label for="bijlagen">Bijlagen</label>
      <input type="file" alef-file-input dropzone id="bijlagen" name="bijlagen" multiple />
    `)},render:()=>({template:f(m(uploadField(`bewijs`,`Bewijsstuk`,`Een PDF-bestand van maximaal 10 MB.`,``),uploadField(`bijlagen`,`Bijlagen`,`PDF, maximaal 10 MB per bestand.`,`dropzone multiple`)),{inlineSize:`320px`,caption:`320px breed`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.querySelectorAll(`input[alef-file-input]`);await R.upload(n[0],file(`${`een-heel-lange-bestandsnaam-`.repeat(6)}.pdf`));for(let e of n)await L(e.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right);await L(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>_(y(F,{caption:`Tokens die de CSS van de bestandskiezer gebruikt`,tokenPrefix:V,referencedSummary:`Andere tokens die de bestandskiezer gebruikt`})),play:async({canvasElement:e})=>{let t=v(F);await L(t.length).toBeGreaterThan(0);for(let n of t)await L(tokenValue(e,n.name),n.name).not.toBe(``)}},$=[`Standard`,`Multiple`,`Dropzone`,`Dragging`,`Focus`,`Invalid`,`Disabled`,`Practice`,`Narrow`,`Tokens`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Bewijsstuk') as HTMLInputElement;

    await expect(field).toHaveAccessibleDescription('Een PDF-bestand van maximaal 10 MB.');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-border-color'),
    );
    await expect(field.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    await expect(getComputedStyle(field, '::file-selector-button').color).toBe(
      resolveColor(canvasElement, '--nl-button-secondary-color'),
    );
    await expect(textContrast(field)).toBeGreaterThanOrEqual(4.5);

    let changes = 0;

    field.addEventListener('change', () => changes++);
    await userEvent.upload(field, file('jaaropgave.pdf'));
    await expect(field.files?.[0]?.name).toBe('jaaropgave.pdf');
    await expect(changes).toBe(1);

    // Een lange naam maakt het veld niet breder.
    const width = field.getBoundingClientRect().width;

    await userEvent.upload(field, file(\`\${'jaaropgave-van-uw-werkgever-'.repeat(8)}.pdf\`));
    await expect(field.getBoundingClientRect().width).toBe(width);
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Meerdere bestanden',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="fotos">Foto's van de schade</label>
      <p alef-paragraph id="fotos-uitleg">JPG of PNG, maximaal 5 MB per foto.</p>
      <input type="file" alef-file-input id="fotos" name="fotos" multiple
        accept="image/jpeg,image/png" aria-describedby="fotos-uitleg" />
    \`),
  },
  render: () => ({
    template: uploadField(
      'fotos',
      "Foto's van de schade",
      'JPG of PNG, maximaal 5 MB per foto.',
      'multiple accept="image/jpeg,image/png"',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText("Foto's van de schade") as HTMLInputElement;

    await userEvent.upload(field, [file('voor.jpg', 'image/jpeg'), file('zij.png', 'image/png')]);
    await expect(field.files).toHaveLength(2);
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Sleepvlak',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="bijlagen">Bijlagen</label>
      <p alef-paragraph id="bijlagen-uitleg">Kies bestanden of sleep ze op het vlak. PDF, maximaal 10 MB per bestand.</p>
      <input type="file" alef-file-input dropzone id="bijlagen" name="bijlagen" multiple
        accept=".pdf" aria-describedby="bijlagen-uitleg" />
    \`),
  },
  render: () => ({
    template: uploadField(
      'bijlagen',
      'Bijlagen',
      'Kies bestanden of sleep ze op het vlak. PDF, maximaal 10 MB per bestand.',
      'dropzone multiple accept=".pdf"',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Bijlagen') as HTMLInputElement;

    await expect(getComputedStyle(field).borderTopStyle).toBe('dashed');
    await expect(field.getBoundingClientRect().height).toBeGreaterThan(100);
    await userEvent.upload(field, file('factuur.pdf'));
    await expect(field.files).toHaveLength(1);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Slepen boven het vlak (test)',
  tags: ['!dev', '!autodocs'],
  render: Dropzone.render,
  play: async ({ canvasElement }) => {
    const field = fieldOf(canvasElement);
    const files = new DataTransfer();
    const text = new DataTransfer();

    files.items.add(file('factuur.pdf'));
    text.setData('text/plain', 'alleen tekst');

    // \`dispatchEvent\` geeft false als een handler \`preventDefault\` aanroept.
    const drag = (type: string, dataTransfer: DataTransfer, relatedTarget?: EventTarget): boolean =>
      field.dispatchEvent(
        new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer, relatedTarget }),
      );
    const over = (): boolean => field.classList.contains('alef-file-input--over');

    await expect(drag('dragenter', text)).toBe(true);
    await expect(over()).toBe(false);

    await expect(drag('dragenter', files)).toBe(true);
    await expect(drag('dragover', files)).toBe(true);
    await waitFor(() => expect(over()).toBe(true));
    await expect(getComputedStyle(field).borderTopStyle).toBe('solid');
    await expect(textContrast(field)).toBeGreaterThanOrEqual(4.5);

    // Naar de knop binnen het veld: de stand blijft.
    drag('dragleave', files, field);
    await expect(over()).toBe(true);

    drag('dragleave', files, canvasElement);
    await waitFor(() => expect(over()).toBe(false));

    drag('dragenter', files);
    await expect(drag('drop', files)).toBe(true);
    await waitFor(() => expect(over()).toBe(false));

    field.disabled = true;
    drag('dragenter', files);
    await expect(over()).toBe(false);
    field.disabled = false;
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Met focus (test)',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const field = fieldOf(canvasElement);

    await userEvent.tab();
    await expect(field).toHaveFocus();
    await expect(getComputedStyle(field).outlineStyle).not.toBe('none');
    await expect(getComputedStyle(field, '::file-selector-button').backgroundColor).toBe(
      resolveColor(canvasElement, '--basis-focus-background-color'),
    );
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Ongeldig',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="bewijs">Bewijsstuk</label>
      <p alef-paragraph id="bewijs-fout">Kies een PDF-bestand van maximaal 10 MB.</p>
      <input type="file" alef-file-input id="bewijs" name="bewijs" accept=".pdf"
        aria-invalid="true" aria-describedby="bewijs-fout" />
    \`),
  },
  render: () => ({
    template: uploadField(
      'bewijs',
      'Bewijsstuk',
      'Kies een PDF-bestand van maximaal 10 MB.',
      'accept=".pdf" aria-invalid="true"',
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Bewijsstuk');

    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-invalid-border-color'),
    );
    await expect(textContrast(field)).toBeGreaterThanOrEqual(4.5);
    field.removeAttribute('aria-invalid');
    await expect(getComputedStyle(field).borderTopColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-border-color'),
    );
    field.setAttribute('aria-invalid', 'true');
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="bewijs">Bewijsstuk</label>
      <input type="file" alef-file-input id="bewijs" name="bewijs" disabled />
    \`),
  },
  render: () => ({
    template: demoFields(
      uploadField(
        'bewijs',
        'Bewijsstuk',
        'U kunt na het versturen niets meer toevoegen.',
        'disabled',
      ),
      uploadField('bijlagen', 'Bijlagen', 'Ook slepen kan niet meer.', 'dropzone disabled'),
    ),
  }),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Bewijsstuk');

    await expect(field).toBeDisabled();
    await expect(getComputedStyle(field).backgroundColor).toBe(
      resolveColor(canvasElement, '--utrecht-textbox-disabled-background-color'),
    );
    await userEvent.tab();
    await expect(field).not.toHaveFocus();
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <!-- In het component:
        readonly files = signal<File[]>([]);

        add(event: Event) {
          const field = event.target as HTMLInputElement;
          this.files.update((files) => [...files, ...Array.from(field.files ?? [])]);
          field.value = '';
        }

        remove(file: File) {
          this.files.update((files) => files.filter((other) => other !== file));
        }
      -->
      <label alef-form-label for="bewijs">Bewijsstukken</label>
      <p alef-paragraph id="bewijs-uitleg">PDF of JPG, maximaal 10 MB per bestand.</p>
      <input type="file" alef-file-input id="bewijs" multiple accept=".pdf,image/jpeg"
        aria-describedby="bewijs-uitleg" (change)="add($event)" />

      <ul alef-unordered-list aria-label="Gekozen bestanden">
        @for (file of files(); track file) {
          <li>
            {{ file.name }}
            <button alef-button appearance="subtle" type="button"
              [attr.aria-label]="'Verwijder ' + file.name" (click)="remove(file)">Verwijder</button>
          </li>
        }
      </ul>
    \`),
  },
  render: () => {
    const files = signal<File[]>([]);

    return {
      props: {
        files,
        add: (event: Event) => {
          const field = event.target as HTMLInputElement;

          files.update((current) => [...current, ...Array.from(field.files ?? [])]);
          field.value = '';
        },
        remove: (removed: File) => files.update((current) => current.filter((f) => f !== removed)),
      },
      template: \`<alef-stack gap="md">\${uploadField(
        'bewijs',
        'Bewijsstukken',
        'PDF of JPG, maximaal 10 MB per bestand.',
        'multiple accept=".pdf,image/jpeg" (change)="add($event)"',
      )}
        <ul alef-unordered-list aria-label="Gekozen bestanden">
          @for (file of files(); track file) {
            <li>
              {{ file.name }}
              <button alef-button appearance="subtle" type="button"
                [attr.aria-label]="'Verwijder ' + file.name" (click)="remove(file)">Verwijder</button>
            </li>
          }
        </ul></alef-stack>\`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByLabelText('Bewijsstukken') as HTMLInputElement;

    await userEvent.upload(field, file('factuur.pdf'));
    await userEvent.upload(field, file('jaaropgave.pdf'));

    // Een nieuwe keuze komt erbij, omdat de app de lijst bijhoudt.
    await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(2));
    await expect(field.value).toBe('');

    await userEvent.click(canvas.getByRole('button', { name: 'Verwijder factuur.pdf' }));
    await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(1));
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="bewijs">Bewijsstuk</label>
      <input type="file" alef-file-input id="bewijs" name="bewijs" />

      <label alef-form-label for="bijlagen">Bijlagen</label>
      <input type="file" alef-file-input dropzone id="bijlagen" name="bijlagen" multiple />
    \`),
  },
  render: () => ({
    template: demoFrame(
      demoFields(
        uploadField('bewijs', 'Bewijsstuk', 'Een PDF-bestand van maximaal 10 MB.', ''),
        uploadField(
          'bijlagen',
          'Bijlagen',
          'PDF, maximaal 10 MB per bestand.',
          'dropzone multiple',
        ),
      ),
      { inlineSize: '320px', caption: '320px breed' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const fields = box.querySelectorAll<HTMLInputElement>('input[alef-file-input]');

    await userEvent.upload(fields[0], file(\`\${'een-heel-lange-bestandsnaam-'.repeat(6)}.pdf\`));

    for (const field of fields) {
      await expect(field.getBoundingClientRect().right).toBeLessThanOrEqual(
        box.getBoundingClientRect().right,
      );
    }

    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(fileInputCss, {
        caption: 'Tokens die de CSS van de bestandskiezer gebruikt',
        tokenPrefix,
        referencedSummary: 'Andere tokens die de bestandskiezer gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(fileInputCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{Z as a,Q as c,W as i,I as l,G as n,X as o,J as r,U as s,Y as t,init_file_input_stories as u};