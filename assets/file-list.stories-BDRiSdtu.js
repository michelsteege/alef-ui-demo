import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{Et as o,V as s,x as c}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as l,f as ee,p as u}from"./demo-ZXca7VzM.js";import{_ as te,g as ne,i as re,r as ie,s as d}from"./token-table-Da4cu57c.js";import{n as f,t as p}from"./heading-COH_HhEI.js";import{n as m,t as h}from"./stack-DZzzM-NK.js";import{n as g,t as _}from"./components-D4I6Wdly.js";import{o as v,r as y,t as b}from"./card-Wfql_8dY.js";import{n as x,t as S}from"./form-field-CdrJggi4.js";import{n as C,t as w}from"./file-input-DFGYO-A-.js";import{n as ae,t as T}from"./file-list-DUc0DXhv.js";import{n as oe,t as E}from"./file-list--7snXkeD.js";var D=t({Errors:()=>V,InCard:()=>Y,LateRemoval:()=>q,MotionTest:()=>J,Narrow:()=>Z,Practice:()=>G,PracticeFlow:()=>K,Standard:()=>z,Tokens:()=>Q,Uploading:()=>B,WithoutRemove:()=>H,__namedExportsOrder:()=>$,default:()=>R}),O,k,A,j,M,N,rootOf,P,F,I,listStory,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_file_list_stories(){return(init_file_list_stories=e((()=>{r(),c(),a(),ee(),te(),d(),v(),C(),x(),f(),m(),ae(),oe(),g(),n(),{expect:O,fn:k,userEvent:A,waitFor:j,within:M}=__STORYBOOK_MODULE_TEST__,N=_.components.find(({name:e})=>e===`file-list`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),P=[{id:`jaaropgave`,name:`jaaropgave.pdf`,size:12e5},{id:`hypotheek`,name:`overzicht-hypotheek.pdf`,size:345e3},{id:`foto`,name:`foto-schade.jpg`,size:248e4}],F=[{id:`jaaropgave`,name:`jaaropgave.pdf`,size:12e5,status:`Verstuurd`},{id:`hypotheek`,name:`overzicht-hypotheek.pdf`,size:345e3,progress:60,status:`Bezig met versturen`},{id:`foto`,name:`foto-schade.jpg`,size:248e4,progress:0,status:`Wacht`}],I=[{id:`jaaropgave`,name:`jaaropgave.pdf`,size:12e5,status:`Verstuurd`},{id:`scan`,name:`scan-van-de-aanslag.pdf`,size:143e5,error:`Dit bestand is groter dan 10 MB. Kies een kleiner bestand.`}],listStory=(e,t)=>()=>{let n=o(e);return{props:{files:n,remove:e=>n.update(t=>t.filter(t=>t!==e))},template:t}},L=`<alef-file-list label="Gekozen bestanden" [files]="files()"
  removeLabel="Verwijder" (remove)="remove($event)" />`,R={title:`Molecules/File list`,component:T,decorators:[i({imports:[T,w,S,b,y,p,h],providers:[{provide:s,useValue:`nl`}]})],parameters:{...u(`
      <alef-file-list label="Gekozen bestanden" [files]="files()"
        removeLabel="Verwijder" (remove)="remove($event)" />
    `)},argTypes:{label:{description:`De toegankelijke naam van de lijst.`,control:`text`},files:{description:`De bestanden. De app houdt de lijst bij.`,control:`object`},removeLabel:{description:`Het werkwoord van de verwijderknop. Leeg is geen knop.`,control:`text`},remove:{description:`De bezoeker wil dit bestand weg.`},allRemoved:{description:`Het laatste bestand is weg en de focus heeft een andere plek nodig.`}},args:{label:`Gekozen bestanden`,files:P,removeLabel:`Verwijder`,remove:k(),allRemoved:k()},render:e=>({props:e,template:`<alef-file-list [label]="label" [files]="files" [removeLabel]="removeLabel"
      (remove)="remove($event)" (allRemoved)="allRemoved()" />`})},z={name:`Standaard`,play:async({canvasElement:e,args:t})=>{let n=M(e),r=n.getByRole(`list`,{name:`Gekozen bestanden`});await O(r.tagName).toBe(`UL`),await O(M(r).getAllByRole(`listitem`)).toHaveLength(3),await O(r).toHaveTextContent(/1,2\sMB/),await O(r).toHaveTextContent(/345\skB/);let i=n.getByRole(`button`,{name:`Verwijder jaaropgave.pdf`});await O(i.getBoundingClientRect().height).toBeGreaterThanOrEqual(24),await O(i.getBoundingClientRect().width).toBeGreaterThanOrEqual(24),await A.click(i),await O(t.remove).toHaveBeenCalledWith(P[0])}},B={name:`Bezig met versturen`,parameters:{controls:{disable:!0},...u(`
      <!-- files: [{ id: 'a', name: 'jaaropgave.pdf', size: 1200000, progress: 60,
        status: 'Bezig met versturen' }] -->
      <alef-file-list label="Bijlagen" [files]="files()" removeLabel="Annuleer"
        (remove)="cancel($event)" />
    `)},render:listStory(F,`<alef-file-list label="Bijlagen" [files]="files()" removeLabel="Annuleer"
      (remove)="remove($event)" />`),play:async({canvasElement:e})=>{let t=M(e),n=t.getByRole(`progressbar`,{name:`overzicht-hypotheek.pdf`});await O(n).toHaveAttribute(`value`,`60`),await O(t.getAllByRole(`progressbar`)).toHaveLength(2)}},V={name:`Met fouten`,parameters:{controls:{disable:!0},...u(`
      <!-- files: [{ id: 'b', name: 'scan.pdf', size: 14300000,
        error: 'Dit bestand is groter dan 10 MB. Kies een kleiner bestand.' }] -->
      <alef-file-list label="Gekozen bestanden" [files]="files()"
        removeLabel="Verwijder" (remove)="remove($event)" />
    `)},render:listStory(I,L),play:async({canvasElement:e})=>{let[t,n]=M(e).getAllByRole(`listitem`);await O(n).toHaveTextContent(`groter dan 10 MB`),await O(n.querySelector(`alef-icon`)).not.toBeNull(),await O(parseFloat(getComputedStyle(n).borderInlineStartWidth)).toBeGreaterThan(parseFloat(getComputedStyle(t).borderInlineStartWidth)),await O(getComputedStyle(n).borderTopColor).not.toBe(getComputedStyle(t).borderTopColor)}},H={name:`Zonder verwijderen`,parameters:{controls:{disable:!0},...u(`<alef-file-list label="Verstuurde bestanden" [files]="files()" />`)},render:()=>({props:{files:P.map(e=>({...e,status:`Verstuurd`}))},template:`<alef-file-list label="Verstuurde bestanden" [files]="files" />`}),play:async({canvasElement:e})=>{let t=M(e);await O(t.getAllByRole(`listitem`)).toHaveLength(3),await O(t.queryByRole(`button`)).toBeNull()}},U=1e7,W=`
  <alef-stack gap="md">
    <alef-form-field label="Bewijsstukken" hint="PDF of JPG, maximaal 10 MB per bestand.">
      <input alef-file-input type="file" multiple dropzone accept=".pdf,image/jpeg"
        (change)="add($event)" />
    </alef-form-field>
    <alef-file-list label="Gekozen bestanden" [files]="files()" removeLabel="Verwijder"
      (remove)="remove($event)" (allRemoved)="focusField()" />
  </alef-stack>`,G={name:`In de praktijk`,parameters:{controls:{disable:!0},...u(`
      <!-- In het component:
        readonly files = signal<AlefFileItem[]>([]);
        readonly field = viewChild.required('field', { read: ElementRef<HTMLInputElement> });

        focusField() {
          this.field().nativeElement.focus();
        }

        add(event: Event) {
          const field = event.target as HTMLInputElement;
          const added = Array.from(field.files ?? [], (file) => ({
            id: crypto.randomUUID(),
            name: file.name,
            size: file.size,
            error: file.size > 10_000_000 ? 'Dit bestand is groter dan 10 MB.' : undefined,
          }));
          this.files.update((files) => [...files, ...added]);
          field.value = '';
        }

        remove(file: AlefFileItem) {
          this.files.update((files) => files.filter((other) => other !== file));
        }
      -->
      <alef-form-field label="Bewijsstukken" hint="PDF of JPG, maximaal 10 MB per bestand.">
        <input #field alef-file-input type="file" multiple dropzone accept=".pdf,image/jpeg"
          (change)="add($event)" />
      </alef-form-field>
      <alef-file-list label="Gekozen bestanden" [files]="files()" removeLabel="Verwijder"
        (remove)="remove($event)" (allRemoved)="focusField()" />
    `)},render:()=>{let e=o([]),t=0,n;return{props:{files:e,focusField:()=>n?.focus(),add:r=>{let i=r.target,a=Array.from(i.files??[],e=>({id:`bewijs-${++t}`,name:e.name,size:e.size,error:e.size>U?`Dit bestand is groter dan 10 MB. Kies een kleiner bestand.`:void 0}));n=i,e.update(e=>[...e,...a]),i.value=``},remove:t=>e.update(e=>e.filter(e=>e!==t))},template:W}}},K={name:`Toevoegen, verwijderen en focus (test)`,tags:[`!dev`,`!autodocs`],render:G.render,play:async({canvasElement:e})=>{let t=M(e),n=e.querySelector(`input[type=file]`),pdf=(e,t=1e3)=>new File([new Uint8Array(t)],e,{type:`application/pdf`}),button=e=>t.getByRole(`button`,{name:`Verwijder ${e}`});await O(t.queryByRole(`list`)).toBeNull(),await O(getComputedStyle(e.querySelector(`alef-file-list`)).display).toBe(`none`),await A.upload(n,[pdf(`een.pdf`),pdf(`twee.pdf`)]),await A.upload(n,[pdf(`groot.pdf`,11e6),pdf(`vier.pdf`)]),await j(()=>O(t.getAllByRole(`listitem`)).toHaveLength(4)),await O(t.getAllByRole(`listitem`)[2]).toHaveTextContent(`groter dan 10 MB`),button(`twee.pdf`).focus(),await A.keyboard(`{Enter}`),await j(()=>O(button(`groot.pdf`)).toHaveFocus()),await A.click(button(`groot.pdf`)),await j(()=>O(button(`vier.pdf`)).toHaveFocus()),await A.keyboard(`{Enter}`),await j(()=>O(button(`een.pdf`)).toHaveFocus()),await A.keyboard(`{Enter}`),await j(()=>O(n).toHaveFocus()),await O(t.queryByRole(`list`)).toBeNull()}},q={name:`Later verwijderen (test)`,tags:[`!dev`,`!autodocs`],render:()=>{let e=o(P),t=[];return{props:{files:e,remove:e=>t.push(e),confirm:()=>e.update(e=>e.filter(e=>!t.includes(e))),drop:()=>e.update(e=>e.slice(1))},template:`${L}
        <button type="button" data-confirm (click)="confirm()">Bevestig</button>
        <button type="button" data-drop (click)="drop()">Haal weg</button>`}},play:async({canvasElement:e})=>{let t=M(e),button=e=>t.getByRole(`button`,{name:`Verwijder ${e}`}),n=e.querySelector(`[data-confirm]`);await A.click(button(`jaaropgave.pdf`)),await A.click(n),await j(()=>O(t.getAllByRole(`listitem`)).toHaveLength(2)),await O(n).toHaveFocus(),button(`overzicht-hypotheek.pdf`).focus(),e.querySelector(`[data-drop]`).click(),await j(()=>O(button(`foto-schade.jpg`)).toHaveFocus())}},J={name:`Beweging (test)`,tags:[`!dev`,`!autodocs`],render:()=>{let e=o(P.slice(0,2));return{props:{files:e,add:()=>e.update(e=>[...e,P[2]]),remove:t=>e.update(e=>e.filter(e=>e!==t))},template:`${L}<button type="button" data-add (click)="add()">Voeg toe</button>`}},play:async({canvasElement:e})=>{let t=e.querySelector(`alef-file-list`),running=()=>t.querySelector(`ul`).getAnimations({subtree:!0}),items=()=>M(t).getAllByRole(`listitem`);await O(running()).toHaveLength(0),e.querySelector(`[data-add]`).click(),await j(()=>O(items()).toHaveLength(3)),await O(items()[2].getAnimations()).toHaveLength(1),await O(items()[0].getAnimations()).toHaveLength(0),await Promise.all(running().map(e=>e.finished)),await A.click(M(items()[0]).getByRole(`button`)),await j(()=>O(items()).toHaveLength(2)),await O(running()).toHaveLength(0)}},Y={name:`In een Card`,parameters:{controls:{disable:!0},...u(`
      <section alef-card appearance="filled">
        <header alef-card-header><h3 alef-heading appearance="level-4">Uw bijlagen</h3></header>
        <alef-file-list label="Bijlagen bij uw bezwaar" [files]="files()"
          removeLabel="Verwijder" (remove)="remove($event)" />
      </section>
    `)},render:listStory([...F.slice(0,2),I[1]],`<section alef-card appearance="filled">
      <header alef-card-header><h3 alef-heading appearance="level-4">Uw bijlagen</h3></header>
      <alef-file-list label="Bijlagen bij uw bezwaar" [files]="files()"
        removeLabel="Verwijder" (remove)="remove($event)" />
    </section>`)},X=`jaaropgave-van-uw-werkgever-${`2025-definitief-`.repeat(5)}versie.pdf`,Z={name:`Smal`,parameters:{controls:{disable:!0},...u(`
      <alef-file-list label="Gekozen bestanden" [files]="files()"
        removeLabel="Verwijder" (remove)="remove($event)" />
    `)},render:listStory([{id:`lang`,name:X,size:512,status:`Verstuurd`},F[1],I[1]],l(L,{inlineSize:`320px`,caption:`320px breed`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.getBoundingClientRect().right;await O(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of t.querySelectorAll(`li, progress, button`))await O(e.getBoundingClientRect().right).toBeLessThanOrEqual(n);let r=M(t).getByText(X);await O(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth);for(let e of M(t).getAllByRole(`button`))await O(e.getBoundingClientRect().width).toBeGreaterThanOrEqual(24)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>ne(ie(E,{caption:`Tokens die de CSS van de bestandenlijst gebruikt`,tokenPrefix:N,referencedSummary:`Andere tokens die de bestandenlijst gebruikt`})),play:async({canvasElement:e})=>{let t=re(E);await O(t.length).toBeGreaterThan(0);for(let n of t)await O(getComputedStyle(rootOf(e)).getPropertyValue(n.name).trim(),n.name).not.toBe(``)}},$=[`Standard`,`Uploading`,`Errors`,`WithoutRemove`,`Practice`,`PracticeFlow`,`LateRemoval`,`MotionTest`,`InCard`,`Narrow`,`Tokens`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('list', { name: 'Gekozen bestanden' });

    await expect(list.tagName).toBe('UL');
    await expect(within(list).getAllByRole('listitem')).toHaveLength(3);
    // De taal van de app: een komma in het Nederlands.
    await expect(list).toHaveTextContent(/1,2\\sMB/);
    await expect(list).toHaveTextContent(/345\\skB/);

    const button = canvas.getByRole('button', { name: 'Verwijder jaaropgave.pdf' });

    await expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    await expect(button.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
    await userEvent.click(button);
    await expect(args.remove).toHaveBeenCalledWith(chosen[0]);
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Bezig met versturen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <!-- files: [{ id: 'a', name: 'jaaropgave.pdf', size: 1200000, progress: 60,
        status: 'Bezig met versturen' }] -->
      <alef-file-list label="Bijlagen" [files]="files()" removeLabel="Annuleer"
        (remove)="cancel($event)" />
    \`),
  },
  render: listStory(
    sending,
    \`<alef-file-list label="Bijlagen" [files]="files()" removeLabel="Annuleer"
      (remove)="remove($event)" />\`,
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole('progressbar', { name: 'overzicht-hypotheek.pdf' });

    await expect(bar).toHaveAttribute('value', '60');
    // Ook 0 is bezig; zonder \`progress\` is er geen balk.
    await expect(canvas.getAllByRole('progressbar')).toHaveLength(2);
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Met fouten',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <!-- files: [{ id: 'b', name: 'scan.pdf', size: 14300000,
        error: 'Dit bestand is groter dan 10 MB. Kies een kleiner bestand.' }] -->
      <alef-file-list label="Gekozen bestanden" [files]="files()"
        removeLabel="Verwijder" (remove)="remove($event)" />
    \`),
  },
  render: listStory(failed, basicTemplate),
  play: async ({ canvasElement }) => {
    const [fine, wrong] = within(canvasElement).getAllByRole('listitem');

    await expect(wrong).toHaveTextContent('groter dan 10 MB');
    // Niet alleen kleur: een icoon en een dikkere lijn aan het begin.
    await expect(wrong.querySelector('alef-icon')).not.toBeNull();
    await expect(parseFloat(getComputedStyle(wrong).borderInlineStartWidth)).toBeGreaterThan(
      parseFloat(getComputedStyle(fine).borderInlineStartWidth),
    );
    await expect(getComputedStyle(wrong).borderTopColor).not.toBe(
      getComputedStyle(fine).borderTopColor,
    );
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Zonder verwijderen',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-file-list label="Verstuurde bestanden" [files]="files()" />\`),
  },
  render: () => ({
    props: { files: chosen.map((file) => ({ ...file, status: 'Verstuurd' })) },
    template: \`<alef-file-list label="Verstuurde bestanden" [files]="files" />\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getAllByRole('listitem')).toHaveLength(3);
    await expect(canvas.queryByRole('button')).toBeNull();
  },
}`,...H.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <!-- In het component:
        readonly files = signal<AlefFileItem[]>([]);
        readonly field = viewChild.required('field', { read: ElementRef<HTMLInputElement> });

        focusField() {
          this.field().nativeElement.focus();
        }

        add(event: Event) {
          const field = event.target as HTMLInputElement;
          const added = Array.from(field.files ?? [], (file) => ({
            id: crypto.randomUUID(),
            name: file.name,
            size: file.size,
            error: file.size > 10_000_000 ? 'Dit bestand is groter dan 10 MB.' : undefined,
          }));
          this.files.update((files) => [...files, ...added]);
          field.value = '';
        }

        remove(file: AlefFileItem) {
          this.files.update((files) => files.filter((other) => other !== file));
        }
      -->
      <alef-form-field label="Bewijsstukken" hint="PDF of JPG, maximaal 10 MB per bestand.">
        <input #field alef-file-input type="file" multiple dropzone accept=".pdf,image/jpeg"
          (change)="add($event)" />
      </alef-form-field>
      <alef-file-list label="Gekozen bestanden" [files]="files()" removeLabel="Verwijder"
        (remove)="remove($event)" (allRemoved)="focusField()" />
    \`),
  },
  render: () => {
    const files = signal<AlefFileItem[]>([]);
    let count = 0;
    let input: HTMLInputElement | undefined;

    return {
      props: {
        files,
        focusField: () => input?.focus(),
        add: (event: Event) => {
          const field = event.target as HTMLInputElement;
          const added = Array.from(field.files ?? [], (file) => ({
            id: \`bewijs-\${++count}\`,
            name: file.name,
            size: file.size,
            error:
              file.size > MAX_SIZE
                ? 'Dit bestand is groter dan 10 MB. Kies een kleiner bestand.'
                : undefined,
          }));

          input = field;
          files.update((current) => [...current, ...added]);
          field.value = '';
        },
        remove: (removed: AlefFileItem) =>
          files.update((current) => current.filter((file) => file !== removed)),
      },
      template: practiceTemplate,
    };
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Toevoegen, verwijderen en focus (test)',
  tags: ['!dev', '!autodocs'],
  render: Practice.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvasElement.querySelector('input[type=file]') as HTMLInputElement;
    const pdf = (name: string, bytes = 1000): File =>
      new File([new Uint8Array(bytes)], name, { type: 'application/pdf' });
    const button = (name: string) => canvas.getByRole('button', { name: \`Verwijder \${name}\` });

    // Een lege lijst neemt geen plek in en heeft geen \`ul\`.
    await expect(canvas.queryByRole('list')).toBeNull();
    await expect(getComputedStyle(canvasElement.querySelector('alef-file-list')!).display).toBe(
      'none',
    );

    await userEvent.upload(field, [pdf('een.pdf'), pdf('twee.pdf')]);
    await userEvent.upload(field, [pdf('groot.pdf', 11_000_000), pdf('vier.pdf')]);
    await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(4));
    await expect(canvas.getAllByRole('listitem')[2]).toHaveTextContent('groter dan 10 MB');

    // Met het toetsenbord: de volgende.
    button('twee.pdf').focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(button('groot.pdf')).toHaveFocus());

    // Met de muis: ook de volgende.
    await userEvent.click(button('groot.pdf'));
    await waitFor(() => expect(button('vier.pdf')).toHaveFocus());

    // De laatste in de rij: de vorige.
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(button('een.pdf')).toHaveFocus());

    // Niets over: de app zet de focus op het veld.
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(field).toHaveFocus());
    await expect(canvas.queryByRole('list')).toBeNull();
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Later verwijderen (test)',
  tags: ['!dev', '!autodocs'],
  render: () => {
    const files = signal(chosen);
    const requested: AlefFileItem[] = [];

    return {
      props: {
        files,
        remove: (file: AlefFileItem) => requested.push(file),
        // De app haalt het bestand pas later weg, zoals na een antwoord van de server.
        confirm: () =>
          files.update((current) => current.filter((file) => !requested.includes(file))),
        drop: () => files.update((current) => current.slice(1)),
      },
      template: \`\${basicTemplate}
        <button type="button" data-confirm (click)="confirm()">Bevestig</button>
        <button type="button" data-drop (click)="drop()">Haal weg</button>\`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = (name: string) => canvas.getByRole('button', { name: \`Verwijder \${name}\` });
    const confirm = canvasElement.querySelector('[data-confirm]') as HTMLButtonElement;

    // Heeft de bezoeker de focus ergens anders gezet, dan blijft die daar.
    await userEvent.click(button('jaaropgave.pdf'));
    await userEvent.click(confirm);
    await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(2));
    await expect(confirm).toHaveFocus();

    // Valt een bestand met de focus weg zonder klik, dan gaat de focus naar het volgende.
    button('overzicht-hypotheek.pdf').focus();
    (canvasElement.querySelector('[data-drop]') as HTMLButtonElement).click();
    await waitFor(() => expect(button('foto-schade.jpg')).toHaveFocus());
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Beweging (test)',
  tags: ['!dev', '!autodocs'],
  render: () => {
    const files = signal(chosen.slice(0, 2));

    return {
      props: {
        files,
        add: () => files.update((current) => [...current, chosen[2]]),
        remove: (removed: AlefFileItem) =>
          files.update((current) => current.filter((file) => file !== removed)),
      },
      template: \`\${basicTemplate}<button type="button" data-add (click)="add()">Voeg toe</button>\`,
    };
  },
  play: async ({ canvasElement }) => {
    const list = canvasElement.querySelector<HTMLElement>('alef-file-list')!;
    const running = () => list.querySelector('ul')!.getAnimations({ subtree: true });
    const items = () => within(list).getAllByRole('listitem');

    // De eerste lijst staat er meteen.
    await expect(running()).toHaveLength(0);
    canvasElement.querySelector<HTMLButtonElement>('[data-add]')!.click();
    await waitFor(() => expect(items()).toHaveLength(3));
    await expect(items()[2].getAnimations()).toHaveLength(1);
    await expect(items()[0].getAnimations()).toHaveLength(0);
    await Promise.all(running().map((animation) => animation.finished));

    // Verwijderen beweegt niet.
    await userEvent.click(within(items()[0]).getByRole('button'));
    await waitFor(() => expect(items()).toHaveLength(2));
    await expect(running()).toHaveLength(0);
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In een Card',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <section alef-card appearance="filled">
        <header alef-card-header><h3 alef-heading appearance="level-4">Uw bijlagen</h3></header>
        <alef-file-list label="Bijlagen bij uw bezwaar" [files]="files()"
          removeLabel="Verwijder" (remove)="remove($event)" />
      </section>
    \`),
  },
  render: listStory(
    [...sending.slice(0, 2), failed[1]],
    \`<section alef-card appearance="filled">
      <header alef-card-header><h3 alef-heading appearance="level-4">Uw bijlagen</h3></header>
      <alef-file-list label="Bijlagen bij uw bezwaar" [files]="files()"
        removeLabel="Verwijder" (remove)="remove($event)" />
    </section>\`,
  ),
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-file-list label="Gekozen bestanden" [files]="files()"
        removeLabel="Verwijder" (remove)="remove($event)" />
    \`),
  },
  render: listStory(
    [{ id: 'lang', name: longName, size: 512, status: 'Verstuurd' }, sending[1], failed[1]],
    demoFrame(basicTemplate, { inlineSize: '320px', caption: '320px breed' }),
  ),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const right = box.getBoundingClientRect().right;

    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);

    for (const element of box.querySelectorAll('li, progress, button')) {
      await expect(element.getBoundingClientRect().right).toBeLessThanOrEqual(right);
    }

    // De naam breekt af en staat er helemaal.
    const name = within(box).getByText(longName);

    await expect(name.scrollWidth).toBeLessThanOrEqual(name.clientWidth);

    for (const button of within(box).getAllByRole('button')) {
      await expect(button.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(fileListCss, {
        caption: 'Tokens die de CSS van de bestandenlijst gebruikt',
        tokenPrefix,
        referencedSummary: 'Andere tokens die de bestandenlijst gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(fileListCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(
        getComputedStyle(rootOf(canvasElement)).getPropertyValue(token.name).trim(),
        token.name,
      ).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{z as a,H as c,G as i,D as l,Y as n,Q as o,Z as r,B as s,V as t,init_file_list_stories as u};