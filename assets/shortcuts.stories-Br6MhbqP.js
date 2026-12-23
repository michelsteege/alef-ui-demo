import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{Et as o,F as s,P as c,Qt as l,rn as ee,x as te}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as ne,f as re,p as u}from"./demo-ZXca7VzM.js";import{n as ie,t as d}from"./link-CjSPAf7y.js";import{n as f,t as p}from"./paragraph-Bq8iBLg0.js";import{n as ae,t as m}from"./stack-DZzzM-NK.js";import{n as oe,t as h}from"./button-DSy3ZWRm.js";import{n as se,o as ce,r as le,s as ue}from"./menu-CBogzXKj.js";import{a as g,c as _,i as de,n as v,o as et,r as tt,s as nt}from"./shortcut-CtFQGlSF.js";import{n as rt,t as y}from"./dialog-A1cOCBKK.js";import{n as it,t as at}from"./textbox-B7CdPVMS.js";import{o as ot,t as st}from"./table-CXHKwuXC.js";import{n as ct,t as b}from"./row-CCly525W.js";import{n as lt,t as x}from"./tooltip-Bm1G5yVX.js";var ut=t({ClickTest:()=>G,DialogTest:()=>q,ErrorsTest:()=>Z,InMenu:()=>L,InText:()=>z,Names:()=>B,Narrow:()=>U,Practice:()=>H,Standard:()=>F,TextFieldTest:()=>J,TextTest:()=>Q,UnusableTest:()=>K,WithTooltip:()=>I,WithoutButton:()=>R,__namedExportsOrder:()=>$,default:()=>P}),S,C,w,T,E,D,O,k,A,j,press,mod,prevented,M,state,run,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_shortcuts_stories(){return(init_shortcuts_stories=e((()=>{r(),ee(),te(),a(),re(),oe(),rt(),ie(),ue(),f(),ct(),ae(),ot(),it(),lt(),nt(),tt(),n(),{expect:S,fireEvent:C,spyOn:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O=class DemoNewMessage{keys=_(`alt+shift+n`);count=o(0);constructor(){g(`alt+shift+n`,()=>this.count.update(e=>e+1))}static ctorParameters=()=>[]},O=l([s({selector:`alef-demo-new-message`,imports:[p],changeDetection:c.OnPush,template:`<p alef-paragraph>Druk op {{ keys }} voor een nieuw bericht.</p>
    <p alef-paragraph role="status">Nieuwe berichten: {{ count() }}</p>`})],O),k=class DemoNames{text=_(`mod+shift+delete`,{delete:`Verwijderen`,shift:`Hoofdletter`})},k=l([s({selector:`alef-demo-names`,imports:[h,p,b,v,m,x],providers:[de({delete:`Verwijderen`,shift:`Hoofdletter`})],changeDetection:c.OnPush,template:`<alef-stack>
    <alef-row>
      <button alef-button type="button" alef-shortcut="mod+shift+delete" alef-tooltip="Wissen">
        Wissen
      </button>
    </alef-row>
    <p alef-paragraph>De toetsen heten hier {{ text }}.</p>
  </alef-stack>`})],k),A=et()===`mac`,j=A?`Meta`:`Control`,press=async e=>{await T.keyboard(e)},mod=e=>press(`{${j}>}${e}{/${j}}`),prevented=(e,t)=>!C.keyDown(e,{[A?`metaKey`:`ctrlKey`]:!0,key:`s`,code:`KeyS`,...t}),M=`<p alef-paragraph role="status">Gedaan: {{ state.last }} ({{ state.count }})</p>`,state=()=>({state:{last:`niets`,count:0}}),run=e=>`(click)="state.last = '${e}'; state.count = state.count + 1"`,N=[`mod+s`,`mod+shift+s`,`alt+shift+n`,`mod+enter`,`delete`],P={title:`Hulpmiddelen/Sneltoetsen`,decorators:[i({imports:[h,k,O,y,d,se,le,ce,p,b,v,m,st,at,x]})],parameters:{controls:{disable:!0},...u(`
      <button alef-button type="button" alef-shortcut="mod+s" (click)="save()">Opslaan</button>
    `)}},F={name:`Op een knop`,render:()=>({props:{...state(),keys:_(`mod+s`)},template:`<alef-stack>
      <p alef-paragraph>Druk op {{ keys }} om op te slaan.</p>
      <alef-row>
        <button alef-button type="button" alef-shortcut="mod+s" ${run(`opslaan`)}>Opslaan</button>
      </alef-row>
      ${M}
    </alef-stack>`})},I={name:`Met tooltip`,parameters:{...u(`
      <button alef-button type="button" alef-shortcut="mod+shift+e" alef-tooltip="Exporteren">Exporteren</button>
    `)},render:()=>({props:state(),template:`<alef-stack>
      <div style="padding-block-start: 3rem">
        <button alef-button type="button" alef-shortcut="mod+shift+e" alef-tooltip="Exporteren" ${run(`exporteren`)}>Exporteren</button>
      </div>
      ${M}
    </alef-stack>`})},L={name:`In een menu`,parameters:{...u(`
      <button alef-button type="button" [alef-menu-trigger]="acties">Acties</button>
      <alef-menu #acties label="Acties">
        <button alef-menu-item alef-shortcut="alt+shift+d" (click)="download()">Downloaden</button>
        <button alef-menu-item alef-shortcut="f2" (click)="rename()">Naam wijzigen</button>
      </alef-menu>
    `)},render:()=>({props:state(),template:`<alef-stack>
      <alef-row>
        <button alef-button appearance="secondary" type="button" [alef-menu-trigger]="acties">Acties</button>
      </alef-row>
      <alef-menu #acties label="Acties">
        <button alef-menu-item alef-shortcut="alt+shift+d" ${run(`downloaden`)}>Downloaden</button>
        <button alef-menu-item alef-shortcut="f2" ${run(`naam wijzigen`)}>Naam wijzigen</button>
      </alef-menu>
      ${M}
    </alef-stack>`})},R={name:`Zonder knop`,parameters:{...u(`
      // In de component-class:
      constructor() {
        shortcut('alt+shift+n', () => this.newMessage());
      }
    `)},render:()=>({template:`<alef-demo-new-message />`})},z={name:`Toetsen tonen in een tekst`,parameters:{...u(`
      // In de component-class:
      protected readonly keys = shortcutText('mod+s');

      // In de template:
      <p alef-paragraph>Druk op {{ keys }} om op te slaan.</p>
    `)},render:()=>({props:{keys:_(`mod+s`)},template:`<alef-stack>
      <p alef-paragraph>Druk op {{ keys }} om op te slaan.</p>
      <table alef-table>
        <caption>Dezelfde sneltoets op Windows, Linux en Mac</caption>
        <thead>
          <tr>
            <th scope="col">In de code</th>
            <th scope="col">Windows en Linux</th>
            <th scope="col">Mac</th>
          </tr>
        </thead>
        <tbody>
          ${N.map(e=>`<tr><th scope="row">${e}</th><td>${_(e,{},`other`)}</td><td>${_(e,{},`mac`)}</td></tr>`).join(``)}
        </tbody>
      </table>
    </alef-stack>`})},B={name:`Andere namen`,parameters:{...u(`
      // Bij het starten van de app:
      bootstrapApplication(App, {
        providers: [provideShortcutNames({ delete: 'Verwijderen', shift: 'Hoofdletter' })],
      });
    `)},render:()=>({template:`<alef-demo-names />`})},V=[{keys:`mod+enter`,action:`Versturen`},{keys:`mod+shift+b`,action:`Bijlage toevoegen`}],H={name:`In de praktijk`,parameters:{...u(`
      <button alef-button type="button" alef-shortcut="mod+enter" alef-tooltip="Versturen" (click)="send()">Versturen</button>

      <!-- Een hulppagina of Dialog met de lijst, uit dezelfde gegevens als de knoppen. -->
      <ul>
        @for (item of shortcuts; track item.keys) {
          <li>{{ item.action }}: {{ shortcutText(item.keys) }}</li>
        }
      </ul>
    `)},render:()=>({props:{...state(),help:{open:!1}},template:`<alef-stack>
      <alef-row>
        <button alef-button type="button" alef-shortcut="mod+enter" alef-tooltip="Versturen" ${run(`versturen`)}>Versturen</button>
        <button alef-button appearance="secondary" type="button" alef-shortcut="mod+shift+b" ${run(`bijlage toevoegen`)}>Bijlage toevoegen</button>
        <button alef-button appearance="subtle" type="button" (click)="help.open = true">Sneltoetsen</button>
      </alef-row>
      ${M}
      <alef-dialog heading="Sneltoetsen" closeLabel="Sluiten" [(open)]="help.open">
        <ul>${V.map(({keys:e,action:t})=>`<li>${t}: ${_(e)}</li>`).join(``)}</ul>
      </alef-dialog>
    </alef-stack>`})},U={name:`Smal`,parameters:{...u(`
      <button alef-button type="button" alef-shortcut="mod+shift+f" (click)="filter()">Aanslagen filteren</button>
    `)},render:()=>({props:state(),template:ne(`<alef-stack>
        <p alef-paragraph>Filter met ${_(`mod+shift+f`)}.</p>
        <alef-row>
          <button alef-button type="button" alef-shortcut="mod+shift+f" ${run(`filteren`)}>Aanslagen filteren</button>
        </alef-row>
        ${M}
      </alef-stack>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await S(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},W=[`!dev`,`!autodocs`],G={name:`Test: knop, link en herhaling`,tags:W,render:()=>({props:{...state(),keys:{value:`mod+s`}},template:`<alef-stack>
      <button alef-button type="button" [alef-shortcut]="keys.value" ${run(`opslaan`)}>Opslaan</button>
      <a alef-link href="#hulp" alef-shortcut="alt+shift+h" (click)="$event.preventDefault(); state.last = 'hulp'; state.count = state.count + 1">Hulp</a>
      <button alef-button type="button" (click)="keys.value = 'mod+shift+y'">Andere toets</button>
      <button alef-button type="button" (click)="keys.value = ''">Geen toets</button>
      ${M}
    </alef-stack>`}),play:async({canvasElement:e})=>{let t=D(e),n=t.getByRole(`status`),r=t.getByRole(`button`,{name:`Opslaan`}),i=A?`Meta`:`Control`;await S(r).toHaveAttribute(`aria-keyshortcuts`,`${i}+S`),await mod(`s`),await E(()=>S(n).toHaveTextContent(`opslaan (1)`)),await press(`{Alt>}{Shift>}h{/Shift}{/Alt}`),await E(()=>S(n).toHaveTextContent(`hulp (2)`)),await S(prevented(e,{repeat:!0})).toBe(!0),await S(prevented(e,{isComposing:!0})).toBe(!1),await S(prevented(e,{key:``})).toBe(!1),A||await S(prevented(e,{modifierAltGraph:!0})).toBe(!1);let handled=e=>e.preventDefault(),{ownerDocument:a}=e;a.addEventListener(`keydown`,handled,{capture:!0}),await mod(`s`),a.removeEventListener(`keydown`,handled,{capture:!0}),await S(n).toHaveTextContent(`hulp (2)`),await T.click(t.getByRole(`button`,{name:`Andere toets`})),await E(()=>S(r).toHaveAttribute(`aria-keyshortcuts`,`${i}+Shift+Y`)),await S(prevented(e,{})).toBe(!1),await press(`{${j}>}{Shift>}y{/Shift}{/${j}}`),await E(()=>S(n).toHaveTextContent(`opslaan (3)`)),await T.click(t.getByRole(`button`,{name:`Geen toets`})),await E(()=>S(r).not.toHaveAttribute(`aria-keyshortcuts`)),await S(prevented(e,{key:`Y`,code:`KeyY`,shiftKey:!0})).toBe(!1)}},K={name:`Test: uit, verborgen, inert en menu`,tags:W,render:()=>({props:state(),template:`<alef-stack>
      <button alef-button type="button" disabled alef-shortcut="alt+1" ${run(`uit`)}>Uit</button>
      <button alef-button type="button" aria-disabled="true" alef-shortcut="alt+2" ${run(`aria uit`)}>Aria uit</button>
      <div hidden><button type="button" alef-shortcut="alt+3" ${run(`verborgen`)}>Verborgen</button></div>
      <div style="visibility: hidden"><button type="button" alef-shortcut="alt+4" ${run(`onzichtbaar`)}>Onzichtbaar</button></div>
      <div inert><button alef-button type="button" alef-shortcut="alt+5" ${run(`inert`)}>Inert</button></div>
      <div style="display: contents">
        <alef-menu #acties label="Acties">
          <button alef-menu-item alef-shortcut="alt+6" ${run(`menu`)}>Kan wel</button>
          <button alef-menu-item alef-shortcut="alt+7" disabled ${run(`menu uit`)}>Uit</button>
          <button alef-menu-item alef-shortcut="alt+8" style="display: none" ${run(`menu verborgen`)}>Verborgen</button>
        </alef-menu>
      </div>
      <div hidden>
        <alef-menu #weg label="Weg">
          <button alef-menu-item alef-shortcut="alt+9" ${run(`menu in verborgen deel`)}>Weg</button>
        </alef-menu>
      </div>
      ${M}
    </alef-stack>`}),play:async({canvasElement:e})=>{let t=D(e).getByRole(`status`);for(let e of[`1`,`2`,`3`,`4`,`5`,`7`,`8`,`9`])await press(`{Alt>}${e}{/Alt}`);await S(t).toHaveTextContent(`niets (0)`),await press(`{Alt>}6{/Alt}`),await E(()=>S(t).toHaveTextContent(`menu (1)`))}},q={name:`Test: Dialog`,tags:W,render:()=>({props:{...state(),dialog:{open:!1}},template:`<alef-stack>
      <button alef-button type="button" alef-shortcut="mod+s" ${run(`pagina`)}>Pagina</button>
      <button alef-button type="button" (click)="dialog.open = true">Openen</button>
      <alef-dialog heading="Gegevens" closeLabel="Sluiten" [(open)]="dialog.open">
        <button alef-button type="button" alef-shortcut="mod+shift+y" ${run(`dialog`)}>In de dialog</button>
        <alef-demo-new-message />
      </alef-dialog>
      ${M}
    </alef-stack>`}),play:async({canvasElement:e})=>{let t=D(e),n=t.getByText(/^Gedaan/),inDialog=()=>press(`{${j}>}{Shift>}y{/Shift}{/${j}}`),messages=()=>t.getByText(/^Nieuwe berichten/);await inDialog(),await press(`{Alt>}{Shift>}n{/Shift}{/Alt}`),await S(n).toHaveTextContent(`niets (0)`),await S(messages()).toHaveTextContent(`Nieuwe berichten: 0`),await T.click(t.getByRole(`button`,{name:`Openen`})),await E(()=>S(t.getByRole(`dialog`)).toBeVisible()),await mod(`s`),await S(n).toHaveTextContent(`niets (0)`),await inDialog(),await E(()=>S(n).toHaveTextContent(`dialog (1)`)),await press(`{Alt>}{Shift>}n{/Shift}{/Alt}`),await E(()=>S(messages()).toHaveTextContent(`Nieuwe berichten: 1`)),await T.click(t.getByRole(`button`,{name:`Sluiten`})),await E(()=>S(t.queryByRole(`dialog`)).toBeNull()),await mod(`s`),await E(()=>S(n).toHaveTextContent(`pagina (2)`))}},J={name:`Test: typen in een veld`,tags:W,render:()=>({props:state(),template:`<alef-stack>
      <input alef-textbox type="text" aria-label="Kenmerk" />
      <div contenteditable="true" role="textbox" aria-label="Toelichting">tekst</div>
      <button alef-button type="button" alef-shortcut="mod+s" ${run(`opslaan`)}>Opslaan</button>
      <button alef-button type="button" alef-shortcut="delete" ${run(`wissen`)}>Wissen</button>
      ${M}
    </alef-stack>`}),play:async({canvasElement:e})=>{let t=D(e),n=t.getByRole(`status`),r=0;for(let e of[`Kenmerk`,`Toelichting`])t.getByRole(`textbox`,{name:e}).focus(),await press(`{Delete}`),await S(n).toHaveTextContent(`(${r})`),await mod(`s`),r++,await E(()=>S(n).toHaveTextContent(`opslaan (${r})`));t.getByRole(`button`,{name:`Opslaan`}).focus(),await press(`{Delete}`),await E(()=>S(n).toHaveTextContent(`wissen (3)`))}},Y={run:0},X=class DemoTemporary{constructor(){g(`alt+shift+t`,()=>Y.run++)}static ctorParameters=()=>[]},X=l([s({selector:`alef-demo-temporary`,changeDetection:c.OnPush,template:`Actief`})],X),Z={name:`Test: dubbel, fout en opruimen`,tags:W,decorators:[i({imports:[X]})],render:()=>({props:{...state(),view:{all:!1}},template:`<alef-stack>
      <button alef-button type="button" (click)="view.all = !view.all">Wisselen</button>
      @if (view.all) {
        <button alef-button type="button" alef-shortcut="alt+shift+x" ${run(`eerste`)}>Eerste</button>
        <button alef-button type="button" alef-shortcut="alt+shift+x" ${run(`tweede`)}>Tweede</button>
        <button alef-button type="button" alef-shortcut="x" ${run(`fout`)}>Fout</button>
        <alef-demo-temporary />
      }
      ${M}
    </alef-stack>`}),play:async({canvasElement:e})=>{let t=D(e),n=t.getByRole(`status`),r=t.getByRole(`button`,{name:`Wisselen`}),i=w(console,`error`).mockImplementation(()=>void 0),temporary=()=>press(`{Alt>}{Shift>}t{/Shift}{/Alt}`),twice=()=>press(`{Alt>}{Shift>}x{/Shift}{/Alt}`);Y={run:0};try{await T.click(r),await t.findByText(`Actief`),await E(()=>S(i).toHaveBeenCalledTimes(1)),await S(i.mock.calls[0][0]).toContain(`"x" kan niet`),await S(t.getByRole(`button`,{name:`Fout`})).not.toHaveAttribute(`aria-keyshortcuts`),i.mockClear(),await twice(),await twice(),await E(()=>S(n).toHaveTextContent(`tweede (2)`)),await S(i).toHaveBeenCalledTimes(1),await S(i.mock.calls[0][0]).toContain(`meer dan één keer`),await temporary(),await S(Y.run).toBe(1),await T.click(r),await E(()=>S(t.queryByText(`Actief`)).toBeNull()),await twice(),await temporary(),await S(Y.run).toBe(1),await S(n).toHaveTextContent(`tweede (2)`)}finally{i.mockRestore()}}},Q={name:`Test: tekst in ballon en menu`,tags:W,render:()=>({template:`<alef-stack>
      <div style="padding-block-start: 3rem">
        <button alef-button type="button" alef-shortcut="alt+shift+y" alef-tooltip="Opslaan">Opslaan</button>
      </div>
      <alef-demo-names />
      <button alef-button type="button" [alef-menu-trigger]="acties">Acties</button>
      <alef-menu #acties label="Acties">
        <button alef-menu-item alef-shortcut="f4">Sluiten</button>
      </alef-menu>
    </alef-stack>`}),play:async({canvasElement:e})=>{let t=D(e),n=e.ownerDocument,r=t.getByRole(`button`,{name:`Opslaan`}),balloon=()=>n.querySelector(`.alef-tooltip`);await T.tab(),await S(r).toHaveFocus(),await E(()=>S(balloon()).toHaveTextContent(`Opslaan (${_(`alt+shift+y`)})`)),await S(r).toHaveAccessibleDescription(`Opslaan`),await press(`{Escape}`),await T.tab(),await E(()=>S(balloon()).toHaveTextContent(`Verwijderen`)),await press(`{Escape}`),await T.click(t.getByRole(`button`,{name:`Acties`}));let i=await t.findByRole(`menuitem`,{name:`Sluiten`});await S(i).toHaveTextContent(`F4`),await S(i).toHaveAttribute(`aria-keyshortcuts`,`F4`),await press(`{Escape}`)}},$=[`Standard`,`WithTooltip`,`InMenu`,`WithoutButton`,`InText`,`Names`,`Practice`,`Narrow`,`ClickTest`,`UnusableTest`,`DialogTest`,`TextFieldTest`,`ErrorsTest`,`TextTest`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Op een knop',
  render: () => ({
    props: { ...state(), keys: shortcutText('mod+s') },
    template: \`<alef-stack>
      <p alef-paragraph>Druk op {{ keys }} om op te slaan.</p>
      <alef-row>
        <button alef-button type="button" alef-shortcut="mod+s" \${run('opslaan')}>Opslaan</button>
      </alef-row>
      \${status}
    </alef-stack>\`,
  }),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Met tooltip',
  parameters: {
    ...usage(\`
      <button alef-button type="button" alef-shortcut="mod+shift+e" alef-tooltip="Exporteren">Exporteren</button>
    \`),
  },
  render: () => ({
    props: state(),
    template: \`<alef-stack>
      <div style="padding-block-start: 3rem">
        <button alef-button type="button" alef-shortcut="mod+shift+e" alef-tooltip="Exporteren" \${run('exporteren')}>Exporteren</button>
      </div>
      \${status}
    </alef-stack>\`,
  }),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'In een menu',
  parameters: {
    ...usage(\`
      <button alef-button type="button" [alef-menu-trigger]="acties">Acties</button>
      <alef-menu #acties label="Acties">
        <button alef-menu-item alef-shortcut="alt+shift+d" (click)="download()">Downloaden</button>
        <button alef-menu-item alef-shortcut="f2" (click)="rename()">Naam wijzigen</button>
      </alef-menu>
    \`),
  },
  render: () => ({
    props: state(),
    template: \`<alef-stack>
      <alef-row>
        <button alef-button appearance="secondary" type="button" [alef-menu-trigger]="acties">Acties</button>
      </alef-row>
      <alef-menu #acties label="Acties">
        <button alef-menu-item alef-shortcut="alt+shift+d" \${run('downloaden')}>Downloaden</button>
        <button alef-menu-item alef-shortcut="f2" \${run('naam wijzigen')}>Naam wijzigen</button>
      </alef-menu>
      \${status}
    </alef-stack>\`,
  }),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Zonder knop',
  parameters: {
    ...usage(\`
      // In de component-class:
      constructor() {
        shortcut('alt+shift+n', () => this.newMessage());
      }
    \`),
  },
  render: () => ({ template: \`<alef-demo-new-message />\` }),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Toetsen tonen in een tekst',
  parameters: {
    ...usage(\`
      // In de component-class:
      protected readonly keys = shortcutText('mod+s');

      // In de template:
      <p alef-paragraph>Druk op {{ keys }} om op te slaan.</p>
    \`),
  },
  render: () => ({
    props: { keys: shortcutText('mod+s') },
    template: \`<alef-stack>
      <p alef-paragraph>Druk op {{ keys }} om op te slaan.</p>
      <table alef-table>
        <caption>Dezelfde sneltoets op Windows, Linux en Mac</caption>
        <thead>
          <tr>
            <th scope="col">In de code</th>
            <th scope="col">Windows en Linux</th>
            <th scope="col">Mac</th>
          </tr>
        </thead>
        <tbody>
          \${examples
            .map(
              (keys) =>
                \`<tr><th scope="row">\${keys}</th><td>\${shortcutText(keys, {}, 'other')}</td><td>\${shortcutText(keys, {}, 'mac')}</td></tr>\`,
            )
            .join('')}
        </tbody>
      </table>
    </alef-stack>\`,
  }),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Andere namen',
  parameters: {
    ...usage(\`
      // Bij het starten van de app:
      bootstrapApplication(App, {
        providers: [provideShortcutNames({ delete: 'Verwijderen', shift: 'Hoofdletter' })],
      });
    \`),
  },
  render: () => ({ template: \`<alef-demo-names />\` }),
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    ...usage(\`
      <button alef-button type="button" alef-shortcut="mod+enter" alef-tooltip="Versturen" (click)="send()">Versturen</button>

      <!-- Een hulppagina of Dialog met de lijst, uit dezelfde gegevens als de knoppen. -->
      <ul>
        @for (item of shortcuts; track item.keys) {
          <li>{{ item.action }}: {{ shortcutText(item.keys) }}</li>
        }
      </ul>
    \`),
  },
  render: () => ({
    props: { ...state(), help: { open: false } },
    template: \`<alef-stack>
      <alef-row>
        <button alef-button type="button" alef-shortcut="mod+enter" alef-tooltip="Versturen" \${run('versturen')}>Versturen</button>
        <button alef-button appearance="secondary" type="button" alef-shortcut="mod+shift+b" \${run('bijlage toevoegen')}>Bijlage toevoegen</button>
        <button alef-button appearance="subtle" type="button" (click)="help.open = true">Sneltoetsen</button>
      </alef-row>
      \${status}
      <alef-dialog heading="Sneltoetsen" closeLabel="Sluiten" [(open)]="help.open">
        <ul>\${list.map(({ keys, action }) => \`<li>\${action}: \${shortcutText(keys)}</li>\`).join('')}</ul>
      </alef-dialog>
    </alef-stack>\`,
  }),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    ...usage(\`
      <button alef-button type="button" alef-shortcut="mod+shift+f" (click)="filter()">Aanslagen filteren</button>
    \`),
  },
  render: () => ({
    props: state(),
    template: demoFrame(
      \`<alef-stack>
        <p alef-paragraph>Filter met \${shortcutText('mod+shift+f')}.</p>
        <alef-row>
          <button alef-button type="button" alef-shortcut="mod+shift+f" \${run('filteren')}>Aanslagen filteren</button>
        </alef-row>
        \${status}
      </alef-stack>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
  },
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Test: knop, link en herhaling',
  tags: hidden,
  render: () => ({
    props: { ...state(), keys: { value: 'mod+s' } },
    template: \`<alef-stack>
      <button alef-button type="button" [alef-shortcut]="keys.value" \${run('opslaan')}>Opslaan</button>
      <a alef-link href="#hulp" alef-shortcut="alt+shift+h" (click)="$event.preventDefault(); state.last = 'hulp'; state.count = state.count + 1">Hulp</a>
      <button alef-button type="button" (click)="keys.value = 'mod+shift+y'">Andere toets</button>
      <button alef-button type="button" (click)="keys.value = ''">Geen toets</button>
      \${status}
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const result = canvas.getByRole('status');
    const button = canvas.getByRole('button', { name: 'Opslaan' });
    const aria = mac ? 'Meta' : 'Control';

    await expect(button).toHaveAttribute('aria-keyshortcuts', \`\${aria}+S\`);
    await mod('s');
    await waitFor(() => expect(result).toHaveTextContent('opslaan (1)'));

    await press('{Alt>}{Shift>}h{/Shift}{/Alt}');
    await waitFor(() => expect(result).toHaveTextContent('hulp (2)'));

    // Een ingehouden toets werkt een keer, en de browser krijgt hem ook daarna niet.
    await expect(prevented(canvasElement, { repeat: true })).toBe(true);
    // AltGr, een IME en een toets die al afgehandeld is, doen niets.
    await expect(prevented(canvasElement, { isComposing: true })).toBe(false);
    await expect(prevented(canvasElement, { key: '' })).toBe(false);
    if (!mac) await expect(prevented(canvasElement, { modifierAltGraph: true })).toBe(false);

    const handled = (event: Event): void => event.preventDefault();

    const { ownerDocument } = canvasElement;

    ownerDocument.addEventListener('keydown', handled, { capture: true });
    await mod('s');
    ownerDocument.removeEventListener('keydown', handled, { capture: true });
    await expect(result).toHaveTextContent('hulp (2)');

    // Een andere toets: de oude doet niets meer.
    await userEvent.click(canvas.getByRole('button', { name: 'Andere toets' }));
    await waitFor(() => expect(button).toHaveAttribute('aria-keyshortcuts', \`\${aria}+Shift+Y\`));
    await expect(prevented(canvasElement, {})).toBe(false);
    await press(\`{\${MOD}>}{Shift>}y{/Shift}{/\${MOD}}\`);
    await waitFor(() => expect(result).toHaveTextContent('opslaan (3)'));

    await userEvent.click(canvas.getByRole('button', { name: 'Geen toets' }));
    await waitFor(() => expect(button).not.toHaveAttribute('aria-keyshortcuts'));
    await expect(prevented(canvasElement, { key: 'Y', code: 'KeyY', shiftKey: true })).toBe(false);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Test: uit, verborgen, inert en menu',
  tags: hidden,
  render: () => ({
    props: state(),
    template: \`<alef-stack>
      <button alef-button type="button" disabled alef-shortcut="alt+1" \${run('uit')}>Uit</button>
      <button alef-button type="button" aria-disabled="true" alef-shortcut="alt+2" \${run('aria uit')}>Aria uit</button>
      <div hidden><button type="button" alef-shortcut="alt+3" \${run('verborgen')}>Verborgen</button></div>
      <div style="visibility: hidden"><button type="button" alef-shortcut="alt+4" \${run('onzichtbaar')}>Onzichtbaar</button></div>
      <div inert><button alef-button type="button" alef-shortcut="alt+5" \${run('inert')}>Inert</button></div>
      <div style="display: contents">
        <alef-menu #acties label="Acties">
          <button alef-menu-item alef-shortcut="alt+6" \${run('menu')}>Kan wel</button>
          <button alef-menu-item alef-shortcut="alt+7" disabled \${run('menu uit')}>Uit</button>
          <button alef-menu-item alef-shortcut="alt+8" style="display: none" \${run('menu verborgen')}>Verborgen</button>
        </alef-menu>
      </div>
      <div hidden>
        <alef-menu #weg label="Weg">
          <button alef-menu-item alef-shortcut="alt+9" \${run('menu in verborgen deel')}>Weg</button>
        </alef-menu>
      </div>
      \${status}
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const result = within(canvasElement).getByRole('status');

    for (const digit of ['1', '2', '3', '4', '5', '7', '8', '9']) {
      await press(\`{Alt>}\${digit}{/Alt}\`);
    }

    await expect(result).toHaveTextContent('niets (0)');

    // Het menu is dicht, de toets werkt toch.
    await press('{Alt>}6{/Alt}');
    await waitFor(() => expect(result).toHaveTextContent('menu (1)'));
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Test: Dialog',
  tags: hidden,
  render: () => ({
    props: { ...state(), dialog: { open: false } },
    template: \`<alef-stack>
      <button alef-button type="button" alef-shortcut="mod+s" \${run('pagina')}>Pagina</button>
      <button alef-button type="button" (click)="dialog.open = true">Openen</button>
      <alef-dialog heading="Gegevens" closeLabel="Sluiten" [(open)]="dialog.open">
        <button alef-button type="button" alef-shortcut="mod+shift+y" \${run('dialog')}>In de dialog</button>
        <alef-demo-new-message />
      </alef-dialog>
      \${status}
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const result = canvas.getByText(/^Gedaan/);
    const inDialog = (): Promise<void> => press(\`{\${MOD}>}{Shift>}y{/Shift}{/\${MOD}}\`);
    const messages = (): HTMLElement => canvas.getByText(/^Nieuwe berichten/);

    // Dicht: niets uit de dialog werkt, ook \`shortcut()\` niet.
    await inDialog();
    await press('{Alt>}{Shift>}n{/Shift}{/Alt}');
    await expect(result).toHaveTextContent('niets (0)');
    await expect(messages()).toHaveTextContent('Nieuwe berichten: 0');

    await userEvent.click(canvas.getByRole('button', { name: 'Openen' }));
    await waitFor(() => expect(canvas.getByRole('dialog')).toBeVisible());

    await mod('s');
    await expect(result).toHaveTextContent('niets (0)');
    await inDialog();
    await waitFor(() => expect(result).toHaveTextContent('dialog (1)'));
    await press('{Alt>}{Shift>}n{/Shift}{/Alt}');
    await waitFor(() => expect(messages()).toHaveTextContent('Nieuwe berichten: 1'));

    await userEvent.click(canvas.getByRole('button', { name: 'Sluiten' }));
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await mod('s');
    await waitFor(() => expect(result).toHaveTextContent('pagina (2)'));
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Test: typen in een veld',
  tags: hidden,
  render: () => ({
    props: state(),
    template: \`<alef-stack>
      <input alef-textbox type="text" aria-label="Kenmerk" />
      <div contenteditable="true" role="textbox" aria-label="Toelichting">tekst</div>
      <button alef-button type="button" alef-shortcut="mod+s" \${run('opslaan')}>Opslaan</button>
      <button alef-button type="button" alef-shortcut="delete" \${run('wissen')}>Wissen</button>
      \${status}
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const result = canvas.getByRole('status');
    let count = 0;

    for (const name of ['Kenmerk', 'Toelichting']) {
      const field = canvas.getByRole('textbox', { name });

      field.focus();
      await press('{Delete}');
      await expect(result).toHaveTextContent(\`(\${count})\`);
      await mod('s');
      count++;
      await waitFor(() => expect(result).toHaveTextContent(\`opslaan (\${count})\`));
    }

    canvas.getByRole('button', { name: 'Opslaan' }).focus();
    await press('{Delete}');
    await waitFor(() => expect(result).toHaveTextContent('wissen (3)'));
  },
}`,...J.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Test: dubbel, fout en opruimen',
  tags: hidden,
  decorators: [moduleMetadata({ imports: [DemoTemporary] })],
  render: () => ({
    props: { ...state(), view: { all: false } },
    template: \`<alef-stack>
      <button alef-button type="button" (click)="view.all = !view.all">Wisselen</button>
      @if (view.all) {
        <button alef-button type="button" alef-shortcut="alt+shift+x" \${run('eerste')}>Eerste</button>
        <button alef-button type="button" alef-shortcut="alt+shift+x" \${run('tweede')}>Tweede</button>
        <button alef-button type="button" alef-shortcut="x" \${run('fout')}>Fout</button>
        <alef-demo-temporary />
      }
      \${status}
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const result = canvas.getByRole('status');
    const toggle = canvas.getByRole('button', { name: 'Wisselen' });
    const error = spyOn(console, 'error').mockImplementation(() => undefined);
    const temporary = (): Promise<void> => press('{Alt>}{Shift>}t{/Shift}{/Alt}');
    const twice = (): Promise<void> => press('{Alt>}{Shift>}x{/Shift}{/Alt}');

    service = { run: 0 };

    try {
      await userEvent.click(toggle);
      await canvas.findByText('Actief');
      await waitFor(() => expect(error).toHaveBeenCalledTimes(1));
      await expect(error.mock.calls[0][0]).toContain('"x" kan niet');
      await expect(canvas.getByRole('button', { name: 'Fout' })).not.toHaveAttribute(
        'aria-keyshortcuts',
      );
      error.mockClear();

      await twice();
      await twice();
      await waitFor(() => expect(result).toHaveTextContent('tweede (2)'));
      await expect(error).toHaveBeenCalledTimes(1);
      await expect(error.mock.calls[0][0]).toContain('meer dan één keer');

      await temporary();
      await expect(service.run).toBe(1);

      // Weg van de pagina: beide toetsen doen niets meer.
      await userEvent.click(toggle);
      await waitFor(() => expect(canvas.queryByText('Actief')).toBeNull());
      await twice();
      await temporary();
      await expect(service.run).toBe(1);
      await expect(result).toHaveTextContent('tweede (2)');
    } finally {
      error.mockRestore();
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Test: tekst in ballon en menu',
  tags: hidden,
  render: () => ({
    template: \`<alef-stack>
      <div style="padding-block-start: 3rem">
        <button alef-button type="button" alef-shortcut="alt+shift+y" alef-tooltip="Opslaan">Opslaan</button>
      </div>
      <alef-demo-names />
      <button alef-button type="button" [alef-menu-trigger]="acties">Acties</button>
      <alef-menu #acties label="Acties">
        <button alef-menu-item alef-shortcut="f4">Sluiten</button>
      </alef-menu>
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const document = canvasElement.ownerDocument;
    const save = canvas.getByRole('button', { name: 'Opslaan' });
    const balloon = (): HTMLElement | null => document.querySelector('.alef-tooltip');

    await userEvent.tab();
    await expect(save).toHaveFocus();
    await waitFor(() =>
      expect(balloon()).toHaveTextContent(\`Opslaan (\${shortcutText('alt+shift+y')})\`),
    );
    // De beschrijving herhaalt de toetsen niet: die staan in aria-keyshortcuts.
    await expect(save).toHaveAccessibleDescription('Opslaan');
    await press('{Escape}');

    await userEvent.tab();
    await waitFor(() => expect(balloon()).toHaveTextContent('Verwijderen'));
    await press('{Escape}');

    await userEvent.click(canvas.getByRole('button', { name: 'Acties' }));

    const item = await canvas.findByRole('menuitem', { name: 'Sluiten' });

    await expect(item).toHaveTextContent('F4');
    await expect(item).toHaveAttribute('aria-keyshortcuts', 'F4');
    await press('{Escape}');
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{H as a,R as c,U as i,init_shortcuts_stories as l,z as n,F as o,B as r,I as s,L as t,ut as u};