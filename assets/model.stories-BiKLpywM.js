import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n as ee,t as n}from"./runtime-CkPBUXtT.js";import{B as r,Et as i,F as a,Qt as o,S as s,k as te,rn as ne,x as re}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{f as ie,p as c}from"./demo-ZXca7VzM.js";import{n as ae,t as oe}from"./heading-COH_HhEI.js";import{n as l,t as u}from"./link-CjSPAf7y.js";import{n as d,t as f}from"./stack-DZzzM-NK.js";import{n as p,t as m}from"./button-DSy3ZWRm.js";import{n as h,t as g}from"./icon-Y-P_DgLd.js";import{n as _,t as v}from"./form-label-BshPkDXZ.js";import{o as y,r as b,t as x}from"./table-CXHKwuXC.js";import{n as S,t as C}from"./code-CcAL_E-f.js";import{n as w,t as T}from"./unordered-list-DuTQc6Y-.js";import{n as E,t as D}from"./row-CCly525W.js";import{i as O,r as se,t as k}from"./data-summary-DkPl64me.js";import{n as A,t as j}from"./switch-BIxiNSRB.js";import{n as M,t as N}from"./term-D7fEfIno.js";import{n as P,r as F,t as I}from"./popover-BE5S6510.js";import{n as L,t as R}from"./section-BIZN5NGv.js";import{n as z,t as B}from"./term-legend-BE-jwruA.js";var V=t({KindsTest:()=>Q,Mapping:()=>X,ObjectType:()=>Z,Service:()=>Y,__namedExportsOrder:()=>$,default:()=>J}),H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_model_stories(){return(init_model_stories=e((()=>{n(),ne(),re(),ie(),p(),S(),O(),_(),ae(),h(),l(),F(),E(),L(),d(),A(),y(),M(),z(),w(),ee(),{expect:H,userEvent:U,waitFor:W,within:G}=__STORYBOOK_MODULE_TEST__,K={Objecttype:1,Attribuut:2,Kenmerk:3,Rol:4},q=class DemoModel{screen=s.required();colors=K;kinds=i(!1);technique=[[`Project`,`bibliotheek`],[`Onderdeel`,`uitleen`],[`Versie`,`1.0.0`],[`Adres van het schema`,`https://voorbeeld.nl/schema/uitleen/versie-1`]];fields=[{name:`teBetalenBoete`,type:``,plain:`Bedrag`,count:`1`,term:`te betalen boete`,kind:`Attribuut`},{name:`inleverdatum`,type:``,plain:`Datum`,count:`1`,term:`inleverdatum`,kind:`Attribuut`},{name:`LezerUit`,type:`Lezer_uitvoer`,plain:``,count:`1`,term:`lezer`,kind:`Rol`},{name:`BoekUit`,type:`Boek_uitvoer`,plain:``,count:`0 of meer`,term:`boek`,kind:`Rol`},{name:`periode`,type:``,plain:`Tekst`,count:`0 of 1`,term:`uitleenperiode`,kind:`Tijdvak`}];groups=[{kind:`Kenmerk`,name:`Kenmerken`,rows:[[`verlengd`,``,`Kenmerk`],[`te laat`,``,`Kenmerk (bijvoeglijk)`]]},{kind:`Attribuut`,name:`Attributen`,rows:[[`inleverdatum`,`de`,`Datum in dagen`],[`aantal boeken`,`het`,`Geheel getal`],[`te betalen boete`,`de`,`Bedrag met 2 decimalen`]]}];legend=te(()=>(this.screen()===`mapping`?[`Attribuut`,`Rol`]:[`Objecttype`,`Kenmerk`,`Attribuut`]).map(e=>({kind:e,color:K[e]})));static propDecorators={screen:[{type:r,args:[{isSignal:!0,alias:`screen`,required:!0}]}]}},q=o([a({selector:`alef-demo-model`,imports:[m,C,k,se,v,oe,g,u,I,P,D,R,f,j,x,b,N,B,T],template:`
    <alef-stack gap="lg">
      @if (screen() !== 'service') {
        <alef-row gap="lg">
          <alef-term-legend label="Soorten" [items]="legend()" />
          <alef-row gap="sm">
            <input
              alef-switch
              type="checkbox"
              [id]="'soorten-' + screen()"
              [checked]="kinds()"
              (change)="kinds.set(!kinds())"
            />
            <label alef-form-label [for]="'soorten-' + screen()">Toon soorten</label>
          </alef-row>
        </alef-row>
      }

      @switch (screen()) {
        @case ('service') {
          <h2 alef-heading appearance="level-3">Service uitleen</h2>
          <section alef-section>
            <h3 alef-heading appearance="level-4">Techniek</h3>
            <dl alef-data-summary density="compact">
              @for (row of technique; track row[0]) {
                <div alef-data-summary-item>
                  <dt>{{ row[0] }}</dt>
                  <dd>
                    <code alef-code>{{ row[1] }}</code>
                  </dd>
                </div>
              }
            </dl>
          </section>
          <details alef-section open>
            <summary><h3 alef-heading appearance="level-4">Ingangen</h3></summary>
            <section alef-section>
              <h4 alef-heading appearance="level-5">Ingang boete</h4>
              <dl alef-data-summary density="compact">
                <div alef-data-summary-item>
                  <dt>Operatie</dt>
                  <dd><code alef-code>berekenBoete</code></dd>
                </div>
                <div alef-data-summary-item>
                  <dt>Parametersets</dt>
                  <dd>
                    <a alef-link href="#2025">Tarieven 2025</a>
                  </dd>
                  <dd>
                    <a alef-link href="#2026">Tarieven 2026</a>
                  </dd>
                </div>
                <div alef-data-summary-item>
                  <dt>Controle</dt>
                  <dd>Uit</dd>
                </div>
              </dl>
              <section alef-section>
                <h5 alef-heading appearance="level-5">Bericht</h5>
                <dl alef-data-summary density="compact">
                  <div alef-data-summary-item>
                    <dt>Type</dt>
                    <dd><code alef-code>Aanvraag</code></dd>
                  </div>
                </dl>
              </section>
            </section>
          </details>
        }
        @case ('mapping') {
          <h2 alef-heading appearance="level-3">
            Uitvoerbericht <code alef-code>Uitleen_uitvoer</code>
          </h2>
          <alef-table-container label="Velden van het bericht">
            <table alef-table density="compact">
              <caption>
                Velden van het bericht, zonder vaste volgorde
              </caption>
              <thead>
                <tr>
                  <th scope="col">Veld</th>
                  <th scope="col">Type</th>
                  <th scope="col">Aantal</th>
                  <th scope="col">Afbeelding van</th>
                </tr>
              </thead>
              <tbody>
                @for (field of fields; track field.name) {
                  <tr>
                    <th scope="row">
                      <code alef-code>{{ field.name }}</code>
                    </th>
                    <td>
                      @if (field.type) {
                        <code alef-code>{{ field.type }}</code>
                      } @else {
                        {{ field.plain }}
                      }
                    </td>
                    <td>{{ field.count }}</td>
                    <td>
                      <a alef-link href="#begrip"
                        ><span
                          alef-term
                          [kind]="field.kind"
                          [color]="colors[field.kind]"
                          [showKind]="kinds()"
                          >{{ field.term }}</span
                        ></a
                      >
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </alef-table-container>
        }
        @case ('object') {
          <alef-row gap="md">
            <h2 alef-heading appearance="level-3">
              <span alef-term kind="Objecttype" [color]="colors['Objecttype']" showKind
                >uitleen</span
              >
            </h2>
            <button
              alef-button
              appearance="secondary"
              type="button"
              [alef-popover-trigger]="sources"
            >
              Bronnen <alef-icon name="chevron-down" />
            </button>
            <alef-popover #sources label="Bronnen van uitleen">
              <ul alef-unordered-list>
                <li><a alef-link href="#reglement">Reglement, artikel 4</a></li>
                <li><a alef-link href="#tarieven">Tarieven, tabel 2</a></li>
              </ul>
            </alef-popover>
          </alef-row>
          <alef-table-container label="Onderdelen van uitleen">
            <table alef-table density="compact">
              <caption>
                Onderdelen van uitleen
              </caption>
              <thead>
                <tr>
                  <th scope="col">Naam</th>
                  <th scope="col">Lidwoord</th>
                  <th scope="col">Type</th>
                </tr>
              </thead>
              @for (group of groups; track group.kind) {
                <tbody>
                  <tr>
                    <th colspan="3" scope="rowgroup">{{ group.name }}</th>
                  </tr>
                  @for (row of group.rows; track row[0]) {
                    <tr>
                      <th scope="row">
                        <span
                          alef-term
                          [kind]="group.kind"
                          [color]="colors[group.kind]"
                          [showKind]="kinds()"
                          >{{ row[0] }}</span
                        >
                      </th>
                      <td>{{ row[1] }}</td>
                      <td>{{ row[2] }}</td>
                    </tr>
                  }
                </tbody>
              }
            </table>
          </alef-table-container>
        }
      }
    </alef-stack>
  `})],q),J={title:`Organisms/Model`,component:q,tags:[`!autodocs`],parameters:{controls:{disable:!0}}},Y={name:`Beschrijving`,args:{screen:`service`},parameters:{...c(`
      <details alef-section open>
        <summary><h3 alef-heading appearance="level-4">Ingangen</h3></summary>
        <dl alef-data-summary density="compact">
          <div alef-data-summary-item>
            <dt>Operatie</dt>
            <dd><code alef-code>berekenBoete</code></dd>
          </div>
        </dl>
      </details>
    `)}},X={name:`Koppeling`,args:{screen:`mapping`},parameters:{...c(`
      <td>
        <a alef-link [href]="field.url">
          <span alef-term [kind]="field.kind" [color]="colors[field.kind]" [showKind]="kinds()">{{ field.term }}</span>
        </a>
      </td>
    `)}},Z={name:`Begrip`,args:{screen:`object`},parameters:{...c(`
      <table alef-table density="compact">
        <caption>Onderdelen van uitleen</caption>
        <tbody>
          <tr><th colspan="3" scope="rowgroup">Attributen</th></tr>
          <tr>
            <th scope="row"><span alef-term kind="Attribuut" color="2">inleverdatum</span></th>
            <td>de</td>
            <td>Datum in dagen</td>
          </tr>
        </tbody>
      </table>
    `)}},Q={...X,name:`Test: soorten tonen`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=G(e);await H(t.getByRole(`link`,{name:`uitleenperiode Tijdvak`})).toBeVisible(),await H(t.getByRole(`link`,{name:`inleverdatum`})).toBeVisible(),await U.click(t.getByRole(`switch`,{name:`Toon soorten`})),await W(()=>H(t.getByRole(`link`,{name:`inleverdatum Attribuut`})).toBeVisible())}},$=[`Service`,`Mapping`,`ObjectType`,`KindsTest`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Beschrijving',
  args: { screen: 'service' },
  parameters: {
    ...usage(\`
      <details alef-section open>
        <summary><h3 alef-heading appearance="level-4">Ingangen</h3></summary>
        <dl alef-data-summary density="compact">
          <div alef-data-summary-item>
            <dt>Operatie</dt>
            <dd><code alef-code>berekenBoete</code></dd>
          </div>
        </dl>
      </details>
    \`),
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Koppeling',
  args: { screen: 'mapping' },
  parameters: {
    ...usage(\`
      <td>
        <a alef-link [href]="field.url">
          <span alef-term [kind]="field.kind" [color]="colors[field.kind]" [showKind]="kinds()">{{ field.term }}</span>
        </a>
      </td>
    \`),
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Begrip',
  args: { screen: 'object' },
  parameters: {
    ...usage(\`
      <table alef-table density="compact">
        <caption>Onderdelen van uitleen</caption>
        <tbody>
          <tr><th colspan="3" scope="rowgroup">Attributen</th></tr>
          <tr>
            <th scope="row"><span alef-term kind="Attribuut" color="2">inleverdatum</span></th>
            <td>de</td>
            <td>Datum in dagen</td>
          </tr>
        </tbody>
      </table>
    \`),
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  ...Mapping,
  name: 'Test: soorten tonen',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Een onbekende soort toont zijn naam altijd.
    await expect(canvas.getByRole('link', { name: 'uitleenperiode Tijdvak' })).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'inleverdatum' })).toBeVisible();
    await userEvent.click(canvas.getByRole('switch', { name: 'Toon soorten' }));
    await waitFor(() =>
      expect(canvas.getByRole('link', { name: 'inleverdatum Attribuut' })).toBeVisible(),
    );
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{V as a,init_model_stories as i,Z as n,Y as r,X as t};