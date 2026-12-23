import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{n as t,t as n}from"./runtime-CkPBUXtT.js";import{D as r,Et as i,F as a,L as o,Qt as s,p as c,rn as ee,x as te}from"./angular-platform-BIeuJyZU.js";import{n as ne,t as re}from"./heading-COH_HhEI.js";import{n as ie,t as ae}from"./paragraph-Bq8iBLg0.js";import{n as oe,t as se}from"./stack-DZzzM-NK.js";import{n as l,t as u}from"./button-DSy3ZWRm.js";import{a as ce,n as le,o as d,r as f,t as p}from"./card-Wfql_8dY.js";import{n as m,o as h,r as g,s as _,t as v}from"./menu-CBogzXKj.js";import{n as y,t as b}from"./icon-Y-P_DgLd.js";import{n as x,t as S}from"./dialog-A1cOCBKK.js";import{n as C,t as w}from"./form-field-CdrJggi4.js";import{n as T,t as E}from"./file-input-DFGYO-A-.js";import{n as D,t as O}from"./grid-CBrtVpuR.js";import{n as k,o as A,r as j,t as M}from"./table-CXHKwuXC.js";import{n as N,t as P}from"./tooltip-Bm1G5yVX.js";import{n as F,t as I}from"./image-D6hdmPZ-.js";import{n as L,t as R}from"./file-list-DUc0DXhv.js";import{n as z,t as B}from"./loading-indicator-DGMS_W6V.js";import{a as V,i as H,r as U}from"./tabs-Dup5yRzh.js";var W,G,K,q,J,Y,X,Z,Q,$;function init_combinations_stories(){return(init_combinations_stories=e((()=>{n(),ee(),te(),l(),d(),x(),T(),L(),C(),D(),ne(),y(),F(),z(),_(),ie(),oe(),A(),V(),N(),t(),{expect:W,userEvent:G,waitFor:K,within:q}=__STORYBOOK_MODULE_TEST__,J=`data:image/svg+xml,`+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#8fcae7"/><circle cx="320" cy="180" r="90" fill="#01689b"/></svg>`),Y=class DemoCombinations{picture=J;open=i(!1);files=i([]);input=r.required(`field`,{read:o});focusField(){this.input().nativeElement.focus()}add(){let e=Array.from(this.input().nativeElement.files??[]);this.files.set(e.map(({name:e,size:t})=>({id:e,name:e,size:t})))}remove(e){this.files.update(t=>t.filter(({id:t})=>t!==e.id))}static propDecorators={input:[{type:c,args:[`field`,{read:o,isSignal:!0}]}]}},Y=s([a({selector:`alef-demo-combinations`,standalone:!0,imports:[u,p,le,f,ce,v,S,E,R,w,O,re,b,I,B,m,g,h,ae,se,U,M,k,j,H,P],template:`
    <alef-tabs label="Uw gegevens">
      <alef-tab value="kaarten" label="Kaarten">
        <alef-grid>
          @for (name of ['Inkomen', 'Toeslagen']; track name) {
            <article alef-card>
              <img alef-image alef-card-media ratio="16/9" [src]="picture" alt="" />
              <header alef-card-header>
                <h3 alef-heading appearance="level-4">{{ name }}</h3>
              </header>
              <p alef-paragraph>Bijgewerkt op 3 maart.</p>
              <footer alef-card-footer>
                <button
                  alef-button
                  appearance="secondary"
                  type="button"
                  [alef-menu-trigger]="actions"
                >
                  Acties {{ name }}
                </button>
                <button
                  alef-button
                  appearance="subtle"
                  iconOnly
                  type="button"
                  [alef-tooltip]="'Verwijder ' + name"
                  tooltipAs="label"
                >
                  <alef-icon name="close" />
                </button>
              </footer>
            </article>
          }
          <article alef-card>
            <header alef-card-header>
              <h3 alef-heading appearance="level-4">Bezig</h3>
            </header>
            <alef-loading-indicator label="Gegevens laden" showLabel />
            <footer alef-card-footer>
              <button alef-button type="button">
                <alef-loading-indicator label="Bezig" size="sm" /> Opslaan
              </button>
            </footer>
          </article>
        </alef-grid>
      </alef-tab>
      <alef-tab value="tabel" label="Tabel">
        <alef-table-container label="Aanslagen">
          <table alef-table [alef-context-menu]="actions">
            <thead>
              <tr>
                <th alef-table-cell scope="col">Jaar</th>
                <th alef-table-cell scope="col">Actie</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td alef-table-cell>2025</td>
                <td alef-table-cell>
                  <button alef-button appearance="subtle" type="button">Bekijk 2025</button>
                </td>
              </tr>
            </tbody>
          </table>
        </alef-table-container>
      </alef-tab>
    </alef-tabs>
    <alef-menu #actions label="Acties">
      <button alef-menu-item (click)="open.set(true)">Bestand toevoegen</button>
      <button alef-menu-item danger>Verwijderen</button>
    </alef-menu>
    <alef-dialog [(open)]="open" heading="Bestanden toevoegen" closeLabel="Sluiten">
      <alef-stack gap="md">
        <alef-form-field label="Jaaropgave" hint="Een pdf van hooguit 10 MB.">
          <input #field type="file" alef-file-input dropzone multiple (change)="add()" />
        </alef-form-field>
        <alef-file-list
          label="Gekozen bestanden"
          [files]="files()"
          removeLabel="Verwijder"
          (remove)="remove($event)"
          (allRemoved)="focusField()"
        />
      </alef-stack>
    </alef-dialog>
  `})],Y),X={title:`Organisms/Combinaties`,component:Y,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}}},Z={name:`Combinaties`},Q={name:`Combinaties (test)`,play:async({canvasElement:e})=>{let t=q(e),n=Array.from(e.querySelectorAll(`.alef-card`)),r=n.slice(0,2).map(e=>e.querySelector(`footer`).getBoundingClientRect());n[0].offsetTop===n[1].offsetTop&&await W(Math.abs(r[0].bottom-r[1].bottom)).toBeLessThan(1),await W(n[0].querySelector(`img`).offsetWidth).toBeGreaterThan(n[0].clientWidth-2),await W(t.getByRole(`button`,{name:`Bezig Opslaan`})).toBeInTheDocument(),t.getByRole(`button`,{name:`Verwijder Inkomen`}),await G.click(t.getByRole(`tab`,{name:`Tabel`}));let i=t.getByRole(`button`,{name:`Bekijk 2025`});i.focus(),await G.keyboard(`{Shift>}{F10}{/Shift}`);let a=await t.findByRole(`menu`,{name:`Acties`});await W(a).toBeVisible(),await G.keyboard(`{Escape}`),await K(()=>W(i).toHaveFocus()),await G.click(t.getByRole(`tab`,{name:`Kaarten`}));let o=t.getByRole(`button`,{name:`Acties Inkomen`});await G.click(o),await G.click(await t.findByRole(`menuitem`,{name:`Bestand toevoegen`}));let s=e.querySelector(`dialog`);await K(()=>W(s.open).toBe(!0)),await Promise.all(s.getAnimations().map(e=>e.finished)),await W(s).toContainElement(document.activeElement);let c=q(s).getByLabelText(`Jaaropgave`);await W(c).toHaveAccessibleDescription(`Een pdf van hooguit 10 MB.`),await G.upload(c,new File([`inhoud`],`jaaropgave.pdf`)),await G.click(await q(s).findByRole(`button`,{name:`Verwijder jaaropgave.pdf`})),await K(()=>W(c).toHaveFocus()),await G.click(q(s).getByRole(`button`,{name:`Sluiten`})),await K(()=>W(s.open).toBe(!1)),await K(()=>W(o).toHaveFocus())}},$=[`Resting`,`Combined`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{ name: 'Combinaties' }`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Combinaties (test)',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cards = Array.from(canvasElement.querySelectorAll<HTMLElement>('.alef-card'));

    // Card met afbeelding in een Grid in een Tab.
    const footers = cards
      .slice(0, 2)
      .map((card) => card.querySelector('footer')!.getBoundingClientRect());

    if (cards[0].offsetTop === cards[1].offsetTop) {
      await expect(Math.abs(footers[0].bottom - footers[1].bottom)).toBeLessThan(1);
    }

    await expect(cards[0].querySelector('img')!.offsetWidth).toBeGreaterThan(
      cards[0].clientWidth - 2,
    );
    await expect(canvas.getByRole('button', { name: 'Bezig Opslaan' })).toBeInTheDocument();

    // Tooltip als naam van een knop in een Card.
    canvas.getByRole('button', { name: 'Verwijder Inkomen' });

    // Een contextmenu met het toetsenbord op een Table in een Tab.
    await userEvent.click(canvas.getByRole('tab', { name: 'Tabel' }));

    const inTable = canvas.getByRole('button', { name: 'Bekijk 2025' });

    inTable.focus();
    await userEvent.keyboard('{Shift>}{F10}{/Shift}');

    const menu = await canvas.findByRole('menu', { name: 'Acties' });

    await expect(menu).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(inTable).toHaveFocus());

    // Een menu in een Card opent een Dialog, met een bestandsveld in een Form field.
    await userEvent.click(canvas.getByRole('tab', { name: 'Kaarten' }));

    const trigger = canvas.getByRole('button', { name: 'Acties Inkomen' });

    await userEvent.click(trigger);
    await userEvent.click(await canvas.findByRole('menuitem', { name: 'Bestand toevoegen' }));

    const dialog = canvasElement.querySelector('dialog') as HTMLDialogElement;

    await waitFor(() => expect(dialog.open).toBe(true));
    await Promise.all(dialog.getAnimations().map((animation) => animation.finished));
    await expect(dialog).toContainElement(document.activeElement as HTMLElement);

    const field = within(dialog).getByLabelText('Jaaropgave');

    await expect(field).toHaveAccessibleDescription('Een pdf van hooguit 10 MB.');
    await userEvent.upload(field, new File(['inhoud'], 'jaaropgave.pdf'));
    await userEvent.click(
      await within(dialog).findByRole('button', { name: 'Verwijder jaaropgave.pdf' }),
    );
    await waitFor(() => expect(field).toHaveFocus());

    // Na het sluiten gaat de focus terug naar de knop van het menu.
    await userEvent.click(within(dialog).getByRole('button', { name: 'Sluiten' }));
    await waitFor(() => expect(dialog.open).toBe(false));
    await waitFor(() => expect(trigger).toHaveFocus());
  },
}`,...Q.parameters?.docs?.source}}}})))()}init_combinations_stories();export{Q as Combined,Z as Resting,$ as __namedExportsOrder,X as default};