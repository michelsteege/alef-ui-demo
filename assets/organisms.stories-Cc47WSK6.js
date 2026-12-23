import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{D as o,Et as s,F as ee,Qt as te,k as c,p as ne,rn as re,x as ie}from"./angular-platform-BIeuJyZU.js";import{a as ae,i as l,n as oe,r as se,t as u}from"./forms-Ctu9vDTo.js";import{f as ce,p as d}from"./demo-ZXca7VzM.js";import{n as f,t as p}from"./heading-COH_HhEI.js";import{n as m,t as h}from"./link-CjSPAf7y.js";import{n as g,t as _}from"./paragraph-Bq8iBLg0.js";import{n as v,t as y}from"./stack-DZzzM-NK.js";import{n as b,t as x}from"./accordion-BH68GzL3.js";import{n as S,t as C}from"./button-DSy3ZWRm.js";import{n as w,t as T}from"./alert-NSPPcStF.js";import{n as E,t as D}from"./dialog-A1cOCBKK.js";import{n as O,t as k}from"./form-field-CdrJggi4.js";import{n as A,t as j}from"./form-label-BshPkDXZ.js";import{n as M,t as N}from"./textbox-B7CdPVMS.js";import{n as P,t as F}from"./status-badge-2YigRQm8.js";import{n as I,o as L,r as R,t as le}from"./table-CXHKwuXC.js";import{n as z,t as B}from"./error-summary-D9CKmrjO.js";import{n as V,t as H}from"./container-CLfOvpxE.js";import{n as U,t as W}from"./fieldset-DmAeP8TQ.js";import{n as ue,t as de}from"./radio-button-DRgYDtm2.js";import{a as et,i as tt,n as nt,r as rt,t as it}from"./navigation-bar-BPqu69y9.js";import{n as at,t as ot}from"./shell-Coo8pv7d.js";import{n as st,t as ct}from"./skip-link-PtKwpj3N.js";import{n as lt,t as G}from"./page-footer-CxAXKVjK.js";var ut=t({Page:()=>Q,__namedExportsOrder:()=>$,default:()=>Z}),K,q,J,Y,X,Z,Q,$;function init_organisms_stories(){return(init_organisms_stories=e((()=>{r(),re(),ae(),ie(),a(),ce(),b(),w(),S(),V(),E(),z(),U(),O(),A(),f(),m(),rt(),lt(),et(),g(),ue(),at(),st(),v(),P(),L(),M(),n(),{expect:K,userEvent:q,waitFor:J,within:Y}=__STORYBOOK_MODULE_TEST__,X=class ExamplePage{form=new oe({email:new u(``,[l.required,l.email]),parts:new u(``,l.required)});errors=s([]);sent=s(!1);help=s(!1);messages=c(()=>new Map(this.errors().map(({fieldId:e,message:t})=>[e,t])));summary=o(B);errorOf(e){return this.messages().get(e)}submit(){let e=[];this.form.controls.email.invalid&&e.push({fieldId:`email`,message:`Vul een e-mailadres in, zoals naam@voorbeeld.nl`}),this.form.controls.parts.invalid&&e.push({fieldId:`drie-delen`,message:`Kies in hoeveel delen u wilt betalen`}),this.errors.set(e),this.sent.set(e.length===0),e.length&&setTimeout(()=>this.summary()?.focus())}static propDecorators={summary:[{type:ne,args:[B,{isSignal:!0}]}]}},X=te([ee({selector:`alef-demo-example-page`,standalone:!0,imports:[x,T,C,H,D,B,W,k,j,p,h,it,nt,G,tt,_,de,se,ot,ct,y,F,le,I,R,N],template:`
    <alef-shell>
      <a alef-skip-link href="#inhoud">Naar de inhoud</a>
      <header alef-page-header alef-shell-header>
        <a alef-page-header-logo href="#start">
          <svg
            role="img"
            aria-label="Voorbeelddienst, naar de startpagina"
            viewBox="0 0 196 48"
            width="196"
            height="48"
          >
            <rect width="48" height="48" fill="currentColor" />
            <text x="60" y="31" font-size="22" fill="currentColor">Voorbeeld</text>
          </svg>
        </a>
        <nav alef-navigation-bar aria-label="Hoofdmenu" menuLabel="Menu">
          <ul>
            <li><a alef-navigation-link href="#start">Start</a></li>
            <li><a alef-navigation-link href="#betalen" aria-current="page">Betalen</a></li>
            <li><a alef-navigation-link href="#berichten">Berichten</a></li>
          </ul>
          <ul>
            <li><a alef-navigation-link href="#uitloggen">Uitloggen</a></li>
          </ul>
        </nav>
      </header>
      <main alef-shell-main id="inhoud" tabindex="-1">
        <alef-container>
          <alef-stack gap="2xl">
            <h1 alef-heading>Betalen</h1>

            <alef-table-container label="Uw aanslagen">
              <table alef-table>
                <caption>
                  Uw aanslagen
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Jaar</th>
                    <th scope="col">Soort belasting</th>
                    <th scope="col" alef-table-cell align="end">Bedrag</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">2025</th>
                    <td>Inkomstenbelasting</td>
                    <td alef-table-cell align="end">€&nbsp;312,50</td>
                    <td><alef-status-badge status="warning">Nog te betalen</alef-status-badge></td>
                  </tr>
                  <tr>
                    <th scope="row">2024</th>
                    <td>Inkomstenbelasting</td>
                    <td alef-table-cell align="end">€&nbsp;1.284,00</td>
                    <td><alef-status-badge status="positive">Betaald</alef-status-badge></td>
                  </tr>
                </tbody>
              </table>
            </alef-table-container>

            @if (sent()) {
              <alef-alert status="positive" role="status">
                <h2 alef-heading appearance="level-4">Uw aanvraag is ontvangen</h2>
                <p alef-paragraph>U krijgt binnen vijf werkdagen bericht.</p>
              </alef-alert>
            } @else {
              <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
                <alef-stack gap="lg">
                  <h2 alef-heading>Betaling in delen aanvragen</h2>
                  <div>
                    <button alef-button appearance="secondary" (click)="help.set(true)">
                      Hoe werkt betalen in delen?
                    </button>
                  </div>
                  <alef-error-summary [errors]="errors()">
                    <h3 alef-heading appearance="level-4">Controleer uw antwoorden</h3>
                  </alef-error-summary>
                  <alef-form-field label="E-mailadres" [error]="errorOf('email')">
                    <input
                      alef-textbox
                      id="email"
                      type="email"
                      autocomplete="email"
                      formControlName="email"
                    />
                  </alef-form-field>
                  <alef-fieldset
                    legend="In hoeveel delen wilt u betalen?"
                    [error]="errorOf('drie-delen')"
                  >
                    <div style="display: flex; align-items: center">
                      <input
                        type="radio"
                        alef-radio-button
                        id="drie-delen"
                        value="3"
                        formControlName="parts"
                      />
                      <label alef-form-label type="radio" for="drie-delen">In 3 delen</label>
                    </div>
                    <div style="display: flex; align-items: center">
                      <input
                        type="radio"
                        alef-radio-button
                        id="zes-delen"
                        value="6"
                        formControlName="parts"
                      />
                      <label alef-form-label type="radio" for="zes-delen">In 6 delen</label>
                    </div>
                  </alef-fieldset>
                  <div><button alef-button type="submit">Aanvraag versturen</button></div>
                </alef-stack>
              </form>
            }
          </alef-stack>
        </alef-container>
      </main>
      <footer alef-page-footer alef-shell-footer>
        <section alef-page-footer-column>
          <h2 alef-heading appearance="level-4">Contact</h2>
          <ul alef-page-footer-links role="list">
            <li><a alef-link href="#bellen">Bel ons</a></li>
            <li><a alef-link href="#afspraak">Maak een afspraak</a></li>
          </ul>
        </section>
        <section alef-page-footer-column>
          <h2 alef-heading appearance="level-4">Over deze site</h2>
          <ul alef-page-footer-links role="list">
            <li><a alef-link href="#help">Help</a></li>
            <li><a alef-link href="#sitemap">Sitemap</a></li>
          </ul>
        </section>
        <div alef-page-footer-bottom>
          <ul alef-page-footer-links role="list">
            <li><a alef-link href="#privacy">Privacy</a></li>
            <li><a alef-link href="#toegankelijkheid">Toegankelijkheid</a></li>
          </ul>
        </div>
      </footer>
    </alef-shell>
    <alef-dialog
      [(open)]="help"
      heading="Betalen in delen"
      closeLabel="Sluiten"
      placement="end"
      closeOnBackdrop
    >
      <details alef-accordion open>
        <summary>Wanneer kan het?</summary>
        <p alef-paragraph>Als u de aanslag niet in één keer kunt betalen.</p>
      </details>
      <details alef-accordion>
        <summary>Wat kost het?</summary>
        <p alef-paragraph>U betaalt rente over het bedrag dat nog openstaat.</p>
      </details>
    </alef-dialog>
  `})],X),Z={title:`Organisms/Voorbeeld`,tags:[`!dev`],decorators:[i({imports:[X]})],parameters:{layout:`fullscreen`,controls:{disable:!0}}},Q={name:`Een hele pagina`,parameters:{...d(`
      <alef-shell>
        <a alef-skip-link href="#inhoud">Naar de inhoud</a>
        <header alef-page-header alef-shell-header>
          <a alef-page-header-logo href="/">…</a>
          <nav alef-navigation-bar aria-label="Hoofdmenu">…</nav>
        </header>
        <main alef-shell-main id="inhoud" tabindex="-1">
          <alef-container>
            <alef-stack gap="2xl">
              <h1 alef-heading>Betalen</h1>
              <alef-table-container label="Uw aanslagen">
                <table alef-table>…</table>
              </alef-table-container>
              <form>
                <alef-error-summary [errors]="errors()">
                  <h3 alef-heading appearance="level-4">Controleer uw antwoorden</h3>
                </alef-error-summary>
                …
              </form>
            </alef-stack>
          </alef-container>
        </main>
        <footer alef-page-footer alef-shell-footer>…</footer>
      </alef-shell>
    `)},render:()=>({template:`<alef-demo-example-page />`}),play:async({canvasElement:e})=>{let t=Y(e),n=t.getByRole(`button`,{name:`Aanvraag versturen`});await q.click(n);let r=await t.findByRole(`group`,{name:`Controleer uw antwoorden`});await J(()=>K(r).toHaveFocus()),await K(Y(r).getAllByRole(`link`)).toHaveLength(2),await q.click(Y(r).getByRole(`link`,{name:/Kies in hoeveel delen/})),await K(t.getByRole(`radio`,{name:`In 3 delen`})).toHaveFocus(),await q.click(Y(r).getByRole(`link`,{name:/Vul een e-mailadres in/}));let i=t.getByRole(`textbox`,{name:`E-mailadres`});await K(i).toHaveFocus(),await K(i).toHaveAttribute(`aria-invalid`,`true`);let a=t.getByRole(`button`,{name:`Hoe werkt betalen in delen?`});await q.click(a);let o=await t.findByRole(`dialog`,{name:`Betalen in delen`});await q.click(Y(o).getByRole(`button`,{name:`Sluiten`})),await J(()=>K(o).not.toBeVisible()),await K(a).toHaveFocus()}},$=[`Page`],Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Een hele pagina',
  parameters: {
    ...usage(\`
      <alef-shell>
        <a alef-skip-link href="#inhoud">Naar de inhoud</a>
        <header alef-page-header alef-shell-header>
          <a alef-page-header-logo href="/">…</a>
          <nav alef-navigation-bar aria-label="Hoofdmenu">…</nav>
        </header>
        <main alef-shell-main id="inhoud" tabindex="-1">
          <alef-container>
            <alef-stack gap="2xl">
              <h1 alef-heading>Betalen</h1>
              <alef-table-container label="Uw aanslagen">
                <table alef-table>…</table>
              </alef-table-container>
              <form>
                <alef-error-summary [errors]="errors()">
                  <h3 alef-heading appearance="level-4">Controleer uw antwoorden</h3>
                </alef-error-summary>
                …
              </form>
            </alef-stack>
          </alef-container>
        </main>
        <footer alef-page-footer alef-shell-footer>…</footer>
      </alef-shell>
    \`),
  },
  render: () => ({ template: '<alef-demo-example-page />' }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const submit = canvas.getByRole('button', { name: 'Aanvraag versturen' });

    // Leeg versturen: de samenvatting krijgt de focus en noemt beide fouten.
    await userEvent.click(submit);

    const summary = await canvas.findByRole('group', { name: 'Controleer uw antwoorden' });

    await waitFor(() => expect(summary).toHaveFocus());
    await expect(within(summary).getAllByRole('link')).toHaveLength(2);

    // Een link zet de focus op het veld, bij een groep op de eerste optie.
    await userEvent.click(within(summary).getByRole('link', { name: /Kies in hoeveel delen/ }));
    await expect(canvas.getByRole('radio', { name: 'In 3 delen' })).toHaveFocus();
    await userEvent.click(within(summary).getByRole('link', { name: /Vul een e-mailadres in/ }));

    const email = canvas.getByRole('textbox', { name: 'E-mailadres' });

    await expect(email).toHaveFocus();
    await expect(email).toHaveAttribute('aria-invalid', 'true');

    // De uitleg opent in een paneel, en na sluiten staat de focus weer op de knop.
    const help = canvas.getByRole('button', { name: 'Hoe werkt betalen in delen?' });

    await userEvent.click(help);

    const panel = await canvas.findByRole('dialog', { name: 'Betalen in delen' });

    await userEvent.click(within(panel).getByRole('button', { name: 'Sluiten' }));
    await waitFor(() => expect(panel).not.toBeVisible());
    await expect(help).toHaveFocus();
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{init_organisms_stories as n,ut as r,Q as t};