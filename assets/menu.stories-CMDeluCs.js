import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,i as r,n as i,o as a,r as o}from"./iframe-D7y_odCd.js";import{n as s,t as c}from"./runtime-CkPBUXtT.js";import{i as l,t as u}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as d,f,p}from"./demo-ZXca7VzM.js";import{_ as ee,g as te,i as ne,r as re,s as ie}from"./token-table-Da4cu57c.js";import{n as ae,t as oe}from"./link-CjSPAf7y.js";import{n as se,t as ce}from"./paragraph-Bq8iBLg0.js";import{n as le,t as ue}from"./stack-DZzzM-NK.js";import{n as de,t as et}from"./button-DSy3ZWRm.js";import{a as tt,i as nt,n as m,o as rt,r as it,s as at,t as ot}from"./menu-CBogzXKj.js";import{n as h,r as st}from"./shortcut-CtFQGlSF.js";import{n as ct,t as lt}from"./icon-Y-P_DgLd.js";import{n as ut,t as dt}from"./dialog-A1cOCBKK.js";import{n as en,t as tn}from"./textbox-B7CdPVMS.js";import{n as nn,o as rn,r as an,t as on}from"./table-CXHKwuXC.js";import{n as sn,t as cn}from"./row-CCly525W.js";import{n as g,t as ln}from"./menu-XtZcHO4A.js";var un=t({CleanupTest:()=>J,Context:()=>k,ContextTest:()=>A,Disabled:()=>z,DisabledTest:()=>B,HiddenTest:()=>Y,IconsAndShortcuts:()=>M,IconsTest:()=>N,InDialog:()=>H,InDialogTest:()=>U,Keys:()=>F,MotionTest:()=>X,Narrow:()=>Z,NarrowTest:()=>Q,Options:()=>I,OptionsTest:()=>L,Practice:()=>K,PracticeTest:()=>q,Standard:()=>E,StandardTest:()=>D,Tokens:()=>$,__namedExportsOrder:()=>tr,default:()=>T}),_,v,y,b,x,state,S,item,basicMenu,trigger,C,w,menuOf,itemsOf,isOpen,expectOpen,expectClosed,expectFocus,settled,rightClick,expectInWindow,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,dn,J,Y,X,er,Z,Q,$,tr;function init_menu_stories(){return(init_menu_stories=e((()=>{c(),u(),a(),o(),f(),ee(),ie(),de(),ut(),ct(),ae(),se(),sn(),st(),le(),rn(),en(),at(),ln(),s(),{expect:_,fireEvent:v,userEvent:y,waitFor:b,within:x}=__STORYBOOK_MODULE_TEST__,state=()=>({state:{last:`niets`,row:``}}),S=`<p alef-paragraph role="status">Gekozen: {{ state.last }}</p>`,item=(e,t=``,n=e)=>`<button alef-menu-item (click)="state.last = '${e}'" ${t}>${n}</button>`,basicMenu=(e=`Acties`)=>`
  <alef-menu #acties label="${e}">
    ${item(`Bekijken`)}
    ${item(`Downloaden`)}
    ${item(`Delen`)}
    <hr alef-menu-separator />
    ${item(`Verwijderen`,`danger`)}
  </alef-menu>
`,trigger=(e=`Acties`)=>`<button alef-button appearance="secondary" [alef-menu-trigger]="acties">
    ${e} <alef-icon name="chevron-down" size="sm" />
  </button>`,C=`
  <alef-stack gap="md">
    <div>${trigger()}</div>
    ${S}
  </alef-stack>
  ${basicMenu()}
`,w=`
  <button alef-button [alef-menu-trigger]="acties">Acties</button>

  <alef-menu #acties label="Acties">
    <button alef-menu-item (click)="view()">Bekijken</button>
    <button alef-menu-item (click)="download()">Downloaden</button>
    <hr alef-menu-separator />
    <button alef-menu-item danger (click)="remove()">Verwijderen</button>
  </alef-menu>
`,menuOf=e=>e.querySelector(`alef-menu`),itemsOf=e=>Array.from(e.querySelectorAll(`.alef-menu__item`)),isOpen=e=>getComputedStyle(e).display!==`none`,expectOpen=e=>b(()=>_(isOpen(e)).toBe(!0)),expectClosed=e=>b(()=>_(isOpen(e)).toBe(!1)),expectFocus=e=>b(()=>_(e).toHaveFocus()),settled=e=>Promise.all(e.getAnimations().map(e=>e.finished)),rightClick=e=>{let t=e.getBoundingClientRect();return v.contextMenu(e,{button:2,clientX:Math.round(t.left+t.width/2),clientY:Math.round(t.top+t.height/2)})},expectInWindow=async e=>{let t=e.getBoundingClientRect(),n=e.ownerDocument.documentElement;await _(t.left).toBeGreaterThanOrEqual(0),await _(t.top).toBeGreaterThanOrEqual(0),await _(t.right).toBeLessThanOrEqual(n.clientWidth),await _(t.bottom).toBeLessThanOrEqual(n.clientHeight)},T={title:`Molecules/Menu`,component:m,decorators:[l({imports:[et,ot,dt,lt,oe,m,it,nt,tt,rt,ce,cn,ue,on,nn,an,tn]})],parameters:{...p(w)},args:{label:`Acties`},argTypes:{label:{description:`De toegankelijke naam van het menu.`}},render:e=>({props:{...e,...state()},template:C.replace(`label="Acties"`,`[label]="label"`)})},E={name:`Standaard`},D={name:`Test: standaard`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=x(e),a=t.getByRole(`button`,{name:`Acties`}),o=menuOf(e),s=itemsOf(o),[c,l,u,d]=s,f=t.getByRole(`status`);await _(isOpen(o)).toBe(!1),await _(a).toHaveAttribute(`aria-haspopup`,`menu`),await _(a).toHaveAttribute(`aria-expanded`,`false`),await _(a).not.toHaveAttribute(`aria-controls`),await y.click(a),await expectOpen(o),await expectFocus(c),await _(t.getByRole(`menu`,{name:`Acties`})).toBe(o),await _(t.getAllByRole(`menuitem`)).toEqual(s),await _(a).toHaveAttribute(`aria-expanded`,`true`),await _(a).toHaveAttribute(`aria-controls`,o.id),await _(o.matches(`:popover-open`)).toBe(!0),await _(o.getBoundingClientRect().top).toBeGreaterThanOrEqual(a.getBoundingClientRect().bottom),await expectInWindow(o);for(let e of s)await _(e.tabIndex).toBe(-1),await _(e.getAttribute(`type`)).toBe(`button`),await _(e.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);await y.keyboard(`{ArrowDown}`),await expectFocus(l),await y.keyboard(`{End}`),await expectFocus(d),await y.keyboard(`{ArrowDown}`),await expectFocus(c),await y.keyboard(`{ArrowUp}`),await expectFocus(d),await y.keyboard(`{Home}`),await expectFocus(c),await _(getComputedStyle(c).outlineStyle).not.toBe(`none`),await y.keyboard(`de`),await expectFocus(u),await new Promise(e=>setTimeout(e,600)),await y.keyboard(`d`),await expectFocus(l),await y.keyboard(`d`),await expectFocus(u),await y.keyboard(`d`),await expectFocus(l),await y.keyboard(`{Escape}`),await expectClosed(o),await expectFocus(a),await _(a).toHaveAttribute(`aria-expanded`,`false`);for(let[e,t]of[[`{Enter}`,c],[` `,c],[`{ArrowDown}`,c],[`{ArrowUp}`,d]])await y.keyboard(e),await expectOpen(o),await expectFocus(t),await y.keyboard(`{Escape}`),await expectFocus(a);for(let[e,t,n]of[[`{Enter}`,l,`Downloaden`],[` `,u,`Delen`]])await y.keyboard(`{Enter}`),await expectFocus(c),t.focus(),await y.keyboard(e),await expectClosed(o),await expectFocus(a),await _(f).toHaveTextContent(n);await y.click(a),await expectFocus(c),await y.click(d),await expectClosed(o),await expectFocus(a),await _(f).toHaveTextContent(`Verwijderen`),await y.click(a),await expectOpen(o),await y.click(a),await expectClosed(o),await y.click(a),await expectFocus(c),await y.click(f),await expectClosed(o),await _(a).not.toHaveFocus(),await y.click(a),await expectFocus(c),await y.tab(),await expectClosed(o),await _(o.contains(document.activeElement)).toBe(!1);for(let[e,t]of[[document,`scroll`],[window,`resize`],[window,`blur`]])await y.click(a),await expectFocus(c),o.dispatchEvent(new Event(`scroll`)),await _(isOpen(o)).toBe(!0),e.dispatchEvent(new Event(t)),await expectClosed(o),await expectFocus(a);await y.keyboard(`{Enter}`),await expectFocus(c);let contrast=()=>n(i(getComputedStyle(d).color),i(getComputedStyle(d).backgroundColor===`rgba(0, 0, 0, 0)`?getComputedStyle(o).backgroundColor:getComputedStyle(d).backgroundColor));await _(contrast()).toBeGreaterThanOrEqual(r),d.focus({focusVisible:!1}),await _(d.matches(`:focus-visible`)).toBe(!1),await _(contrast()).toBeGreaterThanOrEqual(r),await y.keyboard(`{Escape}`),await expectFocus(a),await y.keyboard(`{Enter}`),await expectFocus(c)}},O=`
  <alef-stack gap="md">
    <div
      [alef-context-menu]="acties"
      (contextOpen)="state.row = $event.element.id; $event.element.closest('[data-own]') && $event.cancel()"
      data-testid="area"
    >
      <alef-stack gap="sm">
        <p alef-paragraph>Klik met de rechtermuisknop in dit vlak, of druk Shift+F10 op de knop.</p>
        <div><button alef-button appearance="secondary" id="aanslag">Aanslag 2025</button></div>
        <input alef-textbox aria-label="Notitie" />
        <p alef-paragraph><a alef-link href="#uitleg">Uitleg over de aanslag</a></p>
        <p alef-paragraph data-own>Hier houdt de app het menu tegen.</p>
      </alef-stack>
    </div>
    ${S}
  </alef-stack>
  ${basicMenu()}
`,k={name:`Contextmenu`,parameters:{controls:{disable:!0},...p(`
      <div [alef-context-menu]="acties" (contextOpen)="selected = $event.element">…</div>

      <alef-menu #acties label="Acties">
        <button alef-menu-item (click)="view()">Bekijken</button>
        <button alef-menu-item (click)="download()">Downloaden</button>
      </alef-menu>
    `)},render:()=>({props:state(),template:O})},A={...k,name:`Test: contextmenu`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=x(e),n=t.getByTestId(`area`),r=t.getByRole(`button`,{name:`Aanslag 2025`}),i=menuOf(e),[a]=itemsOf(i),o=e.querySelector(`[data-own]`);r.focus(),await _(await rightClick(r)).toBe(!1),await expectOpen(i),await expectFocus(a),await settled(i);let s=r.getBoundingClientRect();await _(i.getBoundingClientRect().left).toBeCloseTo(Math.round(s.left+s.width/2),0),await _(i.getBoundingClientRect().top).toBeCloseTo(Math.round(s.top+s.height/2),0),await _(await v.contextMenu(a)).toBe(!1),await y.keyboard(`{Escape}`),await expectClosed(i),await expectFocus(r);for(let e of[`{Shift>}{F10}{/Shift}`,`{ContextMenu}`])await y.keyboard(e),await expectOpen(i),await expectFocus(a),await settled(i),await _(i.getBoundingClientRect().left).toBeCloseTo(Math.max(s.left,8),0),await _(i.getBoundingClientRect().top).toBeGreaterThanOrEqual(s.bottom),await _(await v.contextMenu(a)).toBe(!1),await _(isOpen(i)).toBe(!0),await y.keyboard(`{Escape}`),await expectFocus(r);await _(await rightClick(t.getByRole(`textbox`))).toBe(!0),await _(await rightClick(t.getByRole(`link`))).toBe(!0),await _(isOpen(i)).toBe(!1),await _(await rightClick(o)).toBe(!0),await _(isOpen(i)).toBe(!1),await rightClick(r),await expectFocus(a),await v.pointerDown(n),await expectClosed(i),await rightClick(n),await expectOpen(i),await y.click(t.getByRole(`status`)),await expectClosed(i),await rightClick(n),await expectFocus(a)}},j=`
  <div>${trigger(`Bewerken`)}</div>
  <alef-menu #acties label="Bewerken">
    <button alef-menu-item aria-keyshortcuts="F2">
      <alef-icon><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z" /></svg></alef-icon>
      Naam wijzigen
      <alef-menu-shortcut>F2</alef-menu-shortcut>
    </button>
    <button alef-menu-item aria-keyshortcuts="Control+D">
      <alef-icon><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 8h12v12H8zM4 16V4h12" /></svg></alef-icon>
      Kopie maken
      <alef-menu-shortcut>Ctrl+D</alef-menu-shortcut>
    </button>
    <hr alef-menu-separator />
    <button alef-menu-item danger>
      <alef-icon name="close" />
      Verwijderen
      <alef-menu-shortcut>Del</alef-menu-shortcut>
    </button>
    <a alef-menu-item href="#hulp"><alef-icon name="menu" /> Hulp bij deze gegevens</a>
  </alef-menu>
`,M={name:`Met iconen en sneltekst`,parameters:{controls:{disable:!0},...p(`
      <alef-menu #acties label="Bewerken">
        <button alef-menu-item aria-keyshortcuts="F2">
          <alef-icon>…</alef-icon> Naam wijzigen
          <alef-menu-shortcut>F2</alef-menu-shortcut>
        </button>
        <hr alef-menu-separator />
        <a alef-menu-item href="/hulp">Hulp bij deze gegevens</a>
      </alef-menu>
    `)},render:()=>({template:j})},N={...M,name:`Test: iconen en links`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=x(e).getByRole(`button`,{name:`Bewerken`}),n=menuOf(e),[r,,,i]=itemsOf(n),a=0;i.addEventListener(`click`,e=>{e.preventDefault(),a+=1}),await y.click(t),await expectFocus(r),await _(i.tagName).toBe(`A`),await _(i).toHaveAttribute(`role`,`menuitem`),await _(i).not.toHaveAttribute(`type`),await _(getComputedStyle(i).textDecorationLine).toBe(`none`),await y.keyboard(`h`),await expectFocus(i),await new Promise(e=>setTimeout(e,600)),await y.keyboard(` `),await expectClosed(n),await _(a).toBe(1),await expectFocus(t),await y.keyboard(`{Enter}`),await expectFocus(r)}},P=`
  <alef-stack gap="md">
    <div>${trigger(`Weergave`)}</div>
    <p alef-paragraph role="status">
      Raster: {{ state.grid ? 'aan' : 'uit' }}. Sorteren op {{ state.sort }}.
    </p>
  </alef-stack>
  <alef-menu #acties label="Weergave">
    <button alef-menu-item [checked]="state.grid" (click)="state.grid = !state.grid">Raster tonen</button>
    <hr alef-menu-separator />
    <div role="group" aria-label="Sorteren">
      <button alef-menu-item radio [checked]="state.sort === 'datum'" (click)="state.sort = 'datum'">Op datum</button>
      <button alef-menu-item radio [checked]="state.sort === 'bedrag'" (click)="state.sort = 'bedrag'">Op bedrag</button>
    </div>
  </alef-menu>
`,F={name:`Sneltoets`,decorators:[l({imports:[h]})],parameters:{controls:{disable:!0},...p(`
      <button alef-button type="button" [alef-menu-trigger]="acties">Acties</button>
      <alef-menu #acties label="Acties">
        <button alef-menu-item alef-shortcut="alt+shift+d" (click)="download()">Downloaden</button>
        <button alef-menu-item alef-shortcut="f2" (click)="rename()">Naam wijzigen</button>
      </alef-menu>
    `)},render:()=>({props:state(),template:`
      <alef-stack>
        <alef-row>${trigger()}</alef-row>
        <alef-menu #acties label="Acties">
          ${item(`Downloaden`,`alef-shortcut="alt+shift+d"`)}
          ${item(`Naam wijzigen`,`alef-shortcut="f2"`)}
        </alef-menu>
        ${S}
      </alef-stack>
    `})},I={name:`Aanvinken en kiezen`,parameters:{controls:{disable:!0},...p(`
      <alef-menu #weergave label="Weergave">
        <button alef-menu-item [checked]="grid" (click)="grid = !grid">Raster tonen</button>
        <hr alef-menu-separator />
        <div role="group" aria-label="Sorteren">
          <button alef-menu-item radio [checked]="sort === 'date'" (click)="sort = 'date'">Op datum</button>
          <button alef-menu-item radio [checked]="sort === 'amount'" (click)="sort = 'amount'">Op bedrag</button>
        </div>
      </alef-menu>
    `)},render:()=>({props:{state:{grid:!0,sort:`datum`}},template:P})},L={...I,name:`Test: aanvinken`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`button`,{name:`Weergave`}),r=menuOf(e),[i,a,o]=itemsOf(r),mark=e=>getComputedStyle(e.querySelector(`.alef-menu__check`),`::before`).content;await y.click(n),await expectFocus(i),await _(t.getByRole(`menuitemcheckbox`,{name:`Raster tonen`})).toBe(i),await _(t.getAllByRole(`menuitemradio`)).toEqual([a,o]),await _(i).toHaveAttribute(`aria-checked`,`true`),await _(a).toHaveAttribute(`aria-checked`,`true`),await _(o).toHaveAttribute(`aria-checked`,`false`),await _(mark(i)).not.toBe(`none`),await _(mark(o)).toBe(`none`),await y.keyboard(` `),await expectClosed(r),await expectFocus(n),await b(()=>_(i).toHaveAttribute(`aria-checked`,`false`)),await y.click(n),await y.click(o),await b(()=>_(o).toHaveAttribute(`aria-checked`,`true`)),await _(a).toHaveAttribute(`aria-checked`,`false`),await y.click(n),await expectFocus(i)}},R=`
  <alef-stack gap="md">
    <div>${trigger()}</div>
    ${S}
  </alef-stack>
  <alef-menu #acties label="Acties">
    ${item(`Bekijken`)}
    ${item(`Wijzigen`,`disabled`)}
    <a alef-menu-item disabled href="#gesloten" (click)="state.last = 'Gesloten'">Bezwaar maken</a>
  </alef-menu>
`,z={name:`Uitgeschakeld`,parameters:{controls:{disable:!0},...p(`
      <alef-menu #acties label="Acties">
        <button alef-menu-item (click)="view()">Bekijken</button>
        <button alef-menu-item disabled>Wijzigen</button>
      </alef-menu>
    `)},render:()=>({props:state(),template:R})},B={...z,name:`Test: uitgeschakeld`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`button`,{name:`Acties`}),r=menuOf(e),[i,a,o]=itemsOf(r);await y.click(n),await expectFocus(i),await y.keyboard(`{ArrowDown}`),await expectFocus(a),await _(a).toHaveAttribute(`aria-disabled`,`true`),await _(a).not.toHaveAttribute(`disabled`);for(let e of[a,o])e.focus(),await y.keyboard(`{Enter}`),await y.keyboard(` `),await y.click(e),await _(isOpen(r)).toBe(!0);await _(t.getByRole(`status`)).toHaveTextContent(`niets`),await _(location.hash).not.toBe(`#gesloten`)}},V=`
  <button alef-button (click)="open = true">Gegevens openen</button>
  <alef-dialog [(open)]="open" heading="Uw gegevens" closeLabel="Sluiten">
    <alef-stack gap="md">
      <div>${trigger()}</div>
      ${S}
    </alef-stack>
    ${basicMenu()}
  </alef-dialog>
`,H={name:`In een Dialog`,parameters:{controls:{disable:!0},...p(`
      <alef-dialog [(open)]="open" heading="Uw gegevens" closeLabel="Sluiten">
        <button alef-button [alef-menu-trigger]="acties">Acties</button>
        <alef-menu #acties label="Acties">…</alef-menu>
      </alef-dialog>
    `)},render:()=>({props:{...state(),open:!1},template:V})},U={...H,name:`Test: in een dialog`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=x(e);await y.click(t.getByRole(`button`,{name:`Gegevens openen`}));let n=e.querySelector(`dialog`),r=await t.findByRole(`button`,{name:`Acties`}),i=menuOf(e),[a]=itemsOf(i);await y.click(r),await expectFocus(a),await expectInWindow(i);let o=a.getBoundingClientRect();await _(a.contains(document.elementFromPoint(o.left+o.width/2,o.top+o.height/2))).toBe(!0),await _(await v.keyDown(a,{key:`Escape`})).toBe(!1),await expectClosed(i),await expectFocus(r),await _(n.open).toBe(!0),await y.click(r),await expectFocus(a)}},W=[{id:`ib-2025`,name:`Inkomstenbelasting 2025`,amount:`€ 312 terug`},{id:`ib-2024`,name:`Inkomstenbelasting 2024`,amount:`€ 0`},{id:`mrb`,name:`Motorrijtuigenbelasting`,amount:`€ 46 betalen`}],G=`
  <alef-stack gap="md">
    <alef-table-container label="Uw aanslagen">
      <table alef-table>
        <caption>Uw aanslagen</caption>
        <thead>
          <tr><th scope="col">Aanslag</th><th scope="col" alef-table-cell align="end">Bedrag</th><th scope="col">Acties</th></tr>
        </thead>
        <tbody>
          @for (row of rows; track row.id) {
            <tr [alef-context-menu]="acties" (contextOpen)="state.row = row.name">
              <th scope="row">{{ row.name }}</th>
              <td alef-table-cell align="end">{{ row.amount }}</td>
              <td>
                <button alef-button appearance="subtle" [alef-menu-trigger]="acties"
                  [attr.aria-label]="'Acties voor ' + row.name" (click)="state.row = row.name"
                  (keydown.arrowdown)="state.row = row.name" (keydown.arrowup)="state.row = row.name">
                  Acties <alef-icon name="chevron-down" size="sm" />
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </alef-table-container>
    ${S}
  </alef-stack>
  <alef-menu #acties [label]="'Acties voor ' + state.row">
    <button alef-menu-item (click)="state.last = 'Bekijken: ' + state.row">Bekijken</button>
    <button alef-menu-item (click)="state.last = 'Downloaden: ' + state.row">Downloaden als pdf</button>
    <hr alef-menu-separator />
    <button alef-menu-item (click)="state.last = 'Bezwaar: ' + state.row">Bezwaar maken</button>
  </alef-menu>
`,K={name:`In de praktijk`,parameters:{controls:{disable:!0},...p(`
      <table alef-table>
        <tbody>
          @for (assessment of assessments; track assessment.id) {
            <tr [alef-context-menu]="actions" (contextOpen)="selected = assessment">
              <th scope="row">{{ assessment.name }}</th>
              <td>
                <button alef-button appearance="subtle" [alef-menu-trigger]="actions"
                  [attr.aria-label]="'Acties voor ' + assessment.name" (click)="selected = assessment"
                  (keydown.arrowdown)="selected = assessment" (keydown.arrowup)="selected = assessment">
                  Acties
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>

      <alef-menu #actions [label]="'Acties voor ' + selected?.name">
        <button alef-menu-item (click)="view(selected)">Bekijken</button>
      </alef-menu>
    `)},render:()=>({props:{...state(),rows:W},template:G})},q={...K,name:`Test: in de praktijk`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`button`,{name:`Acties voor Inkomstenbelasting 2024`}),r=t.getByRole(`button`,{name:`Acties voor Motorrijtuigenbelasting`}),i=menuOf(e),[a]=itemsOf(i),o=t.getByRole(`status`);await y.click(n),await expectFocus(a),await _(i).toHaveAccessibleName(`Acties voor Inkomstenbelasting 2024`),await _(r).toHaveAttribute(`aria-expanded`,`false`),await y.keyboard(`{Enter}`),await b(()=>_(o).toHaveTextContent(`Bekijken: Inkomstenbelasting 2024`)),await expectFocus(n),await rightClick(t.getByRole(`rowheader`,{name:`Motorrijtuigenbelasting`})),await expectFocus(a),await b(()=>_(i).toHaveAccessibleName(`Acties voor Motorrijtuigenbelasting`)),await y.click(a),await b(()=>_(o).toHaveTextContent(`Bekijken: Motorrijtuigenbelasting`)),r.focus(),await y.keyboard(`{Shift>}{F10}{/Shift}`),await expectFocus(a),await y.keyboard(`{Escape}`),await expectFocus(r),await y.keyboard(`{ArrowDown}`),await expectFocus(a)}},dn=`
  <button alef-button appearance="secondary" (keydown.delete)="state.gone = true">Blijft</button>
  @if (!state.gone) {
    <div [alef-context-menu]="acties">
      <button alef-button [alef-menu-trigger]="acties">Acties</button>
    </div>
  }
  <button alef-button appearance="secondary" [alef-menu-trigger]="ander">Ander</button>
  <alef-menu #acties label="Acties">
    <button alef-menu-item (click)="state.gone = true">Weghalen</button>
    <button alef-menu-item (click)="elsewhere.focus()">Verder gaan</button>
  </alef-menu>
  <alef-menu #ander label="Ander">
    @for (number of numbers; track number) {
      <button alef-menu-item>Jaar {{ number }}</button>
    }
  </alef-menu>
  <input #elsewhere aria-label="Elders" />
`,J={name:`Test: opruimen en focus`,tags:[`!dev`,`!autodocs`],render:()=>({props:{state:{gone:!1},numbers:Array.from({length:60},(e,t)=>1966+t)},template:dn}),play:async({canvasElement:e})=>{let t=x(e),[n,r]=Array.from(e.querySelectorAll(`alef-menu`)),[i,a]=itemsOf(n),o=t.getByRole(`button`,{name:`Acties`}),s=t.getByRole(`button`,{name:`Ander`});await y.click(o),await expectFocus(i),await y.click(a),await expectClosed(n),await expectFocus(t.getByRole(`textbox`,{name:`Elders`})),await y.click(o),await expectFocus(i),s.click(),await expectOpen(r),await expectClosed(n),await _(o).toHaveAttribute(`aria-expanded`,`false`),await expectFocus(itemsOf(r)[0]),await expectInWindow(r),await _(r.scrollHeight).toBeGreaterThan(r.clientHeight),await y.keyboard(`{End}`),await b(()=>_(r.scrollTop).toBeGreaterThan(0)),await _(isOpen(r)).toBe(!0),await y.keyboard(`{Escape}`),await expectFocus(s),await y.click(o),await expectFocus(i),await y.keyboard(`{Enter}`),await expectClosed(n),await b(()=>_(t.queryByRole(`button`,{name:`Acties`})).toBeNull()),window.dispatchEvent(new Event(`resize`)),await y.click(s),await expectOpen(r)}},Y={name:`Test: verborgen item`,tags:[`!dev`,`!autodocs`],decorators:[l({imports:[h]})],render:()=>({props:state(),template:`
      <div>${trigger()}</div>
      <alef-menu #acties label="Acties">
        ${item(`Archiveren`,`hidden`)}
        ${item(`Downloaden`,`alef-shortcut="alt+shift+d"`)}
        ${item(`Delen`,`hidden`)}
        ${item(`Verwijderen`)}
        ${item(`Herstellen`,`hidden`)}
      </alef-menu>
    `}),play:async({canvasElement:e})=>{let t=menuOf(e),[n,r,i,a,o]=itemsOf(t);await y.click(x(e).getByRole(`button`,{name:`Acties`})),await expectFocus(r);for(let e of[n,i,o])await _(e).not.toBeVisible();for(let[e,t]of[[`{ArrowDown}`,a],[`{ArrowDown}`,r],[`{ArrowUp}`,a],[`{Home}`,r],[`{End}`,a],[`d`,r]])await y.keyboard(e),await expectFocus(t);await settled(t);let s=r.querySelector(`.alef-menu__label`).getBoundingClientRect(),c=r.querySelector(`.alef-menu__shortcut`).getBoundingClientRect();await _(c.left-s.right).toBeGreaterThanOrEqual(16)}},X={name:`Test: beweging`,tags:[`!dev`,`!autodocs`],render:()=>({props:state(),template:C}),play:async({canvasElement:e})=>{let t=x(e).getByRole(`button`,{name:`Acties`}),n=menuOf(e);await _(n.getAnimations()).toHaveLength(0),await y.click(t),await b(()=>_(n.getAnimations()).toHaveLength(1)),await _(n).toHaveAttribute(`data-alef-side`,`block-end`),await settled(n),await y.keyboard(`{Escape}`),await expectClosed(n),await _(n.getAnimations()).toHaveLength(0)}},er=`
  <alef-row gap="sm">
    <button alef-button appearance="secondary" [alef-menu-trigger]="acties">Acties</button>
  </alef-row>
  <alef-menu #acties label="Acties">
    <button alef-menu-item>Jaaropgave inkomstenbelasting downloaden als pdf-bestand</button>
    <button alef-menu-item>
      Voorlopigeaanslaginkomstenbelasting wijzigen
      <alef-menu-shortcut>Ctrl+W</alef-menu-shortcut>
    </button>
  </alef-menu>
`,Z={name:`Smal`,parameters:{controls:{disable:!0},...p(w)},render:()=>({template:d(er,{inlineSize:`320px`,caption:`320 px breed`})})},Q={...Z,name:`Test: smal`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=menuOf(e),[r]=itemsOf(n);await y.click(x(e).getByRole(`button`,{name:`Acties`})),await expectFocus(r),await _(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await _(n.getBoundingClientRect().width).toBeLessThanOrEqual(320),await _(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth),await expectInWindow(n)}},$={name:`Tokens`,parameters:{controls:{disable:!0},...p(w)},render:()=>te(re(g,{caption:`Tokens van Menu`,tokenPrefix:`--utrecht-listbox-`})),play:async({canvasElement:e})=>{let t=getComputedStyle(e.querySelector(`.rhc-theme`)??e);for(let e of ne(g))await _(t.getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},tr=[`Standard`,`StandardTest`,`Context`,`ContextTest`,`IconsAndShortcuts`,`IconsTest`,`Keys`,`Options`,`OptionsTest`,`Disabled`,`DisabledTest`,`InDialog`,`InDialogTest`,`Practice`,`PracticeTest`,`CleanupTest`,`HiddenTest`,`MotionTest`,`Narrow`,`NarrowTest`,`Tokens`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ name: 'Standaard' }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Test: standaard',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Acties' });
    const menu = menuOf(canvasElement);
    const items = itemsOf(menu);
    const [view, download, share, remove] = items;
    const status = canvas.getByRole('status');

    await expect(isOpen(menu)).toBe(false);
    await expect(button).toHaveAttribute('aria-haspopup', 'menu');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).not.toHaveAttribute('aria-controls');

    // Klik opent met de focus op het eerste item.
    await userEvent.click(button);
    await expectOpen(menu);
    await expectFocus(view);
    await expect(canvas.getByRole('menu', { name: 'Acties' })).toBe(menu);
    await expect(canvas.getAllByRole('menuitem')).toEqual(items);
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(button).toHaveAttribute('aria-controls', menu.id);
    await expect(menu.matches(':popover-open')).toBe(true);
    await expect(menu.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      button.getBoundingClientRect().bottom,
    );
    await expectInWindow(menu);

    for (const element of items) {
      await expect(element.tabIndex).toBe(-1);
      await expect(element.getAttribute('type')).toBe('button');
      await expect(element.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }

    // Pijlen gaan rond, Home en End naar de uiteinden.
    await userEvent.keyboard('{ArrowDown}');
    await expectFocus(download);
    await userEvent.keyboard('{End}');
    await expectFocus(remove);
    await userEvent.keyboard('{ArrowDown}');
    await expectFocus(view);
    await userEvent.keyboard('{ArrowUp}');
    await expectFocus(remove);
    await userEvent.keyboard('{Home}');
    await expectFocus(view);
    await expect(getComputedStyle(view).outlineStyle).not.toBe('none');

    // Letters typen: een woord, en dezelfde letter loopt de treffers af.
    await userEvent.keyboard('de');
    await expectFocus(share);
    await new Promise((resolve) => setTimeout(resolve, 600));
    await userEvent.keyboard('d');
    await expectFocus(download);
    await userEvent.keyboard('d');
    await expectFocus(share);
    await userEvent.keyboard('d');
    await expectFocus(download);

    // Escape sluit, met de focus terug op de knop.
    await userEvent.keyboard('{Escape}');
    await expectClosed(menu);
    await expectFocus(button);
    await expect(button).toHaveAttribute('aria-expanded', 'false');

    // Enter, spatie en de pijlen openen.
    for (const [keys, focused] of [
      ['{Enter}', view],
      [' ', view],
      ['{ArrowDown}', view],
      ['{ArrowUp}', remove],
    ] as const) {
      await userEvent.keyboard(keys);
      await expectOpen(menu);
      await expectFocus(focused);
      await userEvent.keyboard('{Escape}');
      await expectFocus(button);
    }

    // Kiezen met Enter, spatie en klik: de actie loopt en de focus gaat terug.
    for (const [keys, element, name] of [
      ['{Enter}', download, 'Downloaden'],
      [' ', share, 'Delen'],
    ] as const) {
      await userEvent.keyboard('{Enter}');
      await expectFocus(view);
      element.focus();
      await userEvent.keyboard(keys);
      await expectClosed(menu);
      await expectFocus(button);
      await expect(status).toHaveTextContent(name);
    }

    await userEvent.click(button);
    await expectFocus(view);
    await userEvent.click(remove);
    await expectClosed(menu);
    await expectFocus(button);
    await expect(status).toHaveTextContent('Verwijderen');

    // Nog een klik op de knop sluit.
    await userEvent.click(button);
    await expectOpen(menu);
    await userEvent.click(button);
    await expectClosed(menu);

    // Klik erbuiten sluit, en de focus blijft niet op de knop hangen.
    await userEvent.click(button);
    await expectFocus(view);
    await userEvent.click(status);
    await expectClosed(menu);
    await expect(button).not.toHaveFocus();

    // Tab sluit en gaat verder vanaf de knop.
    await userEvent.click(button);
    await expectFocus(view);
    await userEvent.tab();
    await expectClosed(menu);
    await expect(menu.contains(document.activeElement)).toBe(false);

    // Venster: scrollen van de pagina, grootte en focus kwijt sluiten.
    for (const [target, type] of [
      [document, 'scroll'],
      [window, 'resize'],
      [window, 'blur'],
    ] as const) {
      await userEvent.click(button);
      await expectFocus(view);
      // Scrollen in het menu zelf sluit niet.
      menu.dispatchEvent(new Event('scroll'));
      await expect(isOpen(menu)).toBe(true);
      target.dispatchEvent(new Event(type));
      await expectClosed(menu);
      await expectFocus(button);
    }

    // Het contrast van het gevaarlijke item, in rust en met het vlak van focus en hover.
    // Axe ziet de staat met focus of hover niet, dus die meten we zelf.
    await userEvent.keyboard('{Enter}');
    await expectFocus(view);

    const contrast = () =>
      contrastRatio(
        cssColorToRgb(getComputedStyle(remove).color)!,
        cssColorToRgb(
          getComputedStyle(remove).backgroundColor === 'rgba(0, 0, 0, 0)'
            ? getComputedStyle(menu).backgroundColor
            : getComputedStyle(remove).backgroundColor,
        )!,
      );

    await expect(contrast()).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
    // Zonder focusring: dezelfde kleuren als met de muis erboven.
    remove.focus({ focusVisible: false } as FocusOptions);
    await expect(remove.matches(':focus-visible')).toBe(false);
    await expect(contrast()).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
    await userEvent.keyboard('{Escape}');
    await expectFocus(button);

    // Open laten, zodat axe het open menu controleert.
    await userEvent.keyboard('{Enter}');
    await expectFocus(view);
  },
}`,...D.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Contextmenu',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <div [alef-context-menu]="acties" (contextOpen)="selected = $event.element">…</div>

      <alef-menu #acties label="Acties">
        <button alef-menu-item (click)="view()">Bekijken</button>
        <button alef-menu-item (click)="download()">Downloaden</button>
      </alef-menu>
    \`),
  },
  render: () => ({ props: state(), template: contextArea }),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...Context,
  name: 'Test: contextmenu',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const area = canvas.getByTestId('area');
    const button = canvas.getByRole('button', { name: 'Aanslag 2025' });
    const menu = menuOf(canvasElement);
    const [view] = itemsOf(menu);
    const own = canvasElement.querySelector('[data-own]')!;

    // Rechtsklik: op de plek van de muis, met de focus op het eerste item.
    button.focus();
    await expect(await rightClick(button)).toBe(false);
    await expectOpen(menu);
    await expectFocus(view);
    await settled(menu);
    const box = button.getBoundingClientRect();

    await expect(menu.getBoundingClientRect().left).toBeCloseTo(
      Math.round(box.left + box.width / 2),
      0,
    );
    await expect(menu.getBoundingClientRect().top).toBeCloseTo(
      Math.round(box.top + box.height / 2),
      0,
    );
    // Op het menu zelf komt ook geen browsermenu.
    await expect(await fireEvent.contextMenu(view)).toBe(false);
    await userEvent.keyboard('{Escape}');
    await expectClosed(menu);
    await expectFocus(button);

    // Shift+F10 en de contexttoets: naast het element met de focus.
    for (const keys of ['{Shift>}{F10}{/Shift}', '{ContextMenu}']) {
      await userEvent.keyboard(keys);
      await expectOpen(menu);
      await expectFocus(view);
      await settled(menu);
      await expect(menu.getBoundingClientRect().left).toBeCloseTo(Math.max(box.left, 8), 0);
      await expect(menu.getBoundingClientRect().top).toBeGreaterThanOrEqual(box.bottom);
      // Het eigen event van de browser na de toets verandert niets.
      await expect(await fireEvent.contextMenu(view)).toBe(false);
      await expect(isOpen(menu)).toBe(true);
      await userEvent.keyboard('{Escape}');
      await expectFocus(button);
    }

    // In een tekstveld en op een link blijft het menu van de browser.
    await expect(await rightClick(canvas.getByRole('textbox'))).toBe(true);
    await expect(await rightClick(canvas.getByRole('link'))).toBe(true);
    await expect(isOpen(menu)).toBe(false);

    // De app houdt het tegen.
    await expect(await rightClick(own)).toBe(true);
    await expect(isOpen(menu)).toBe(false);

    // Een tweede rechtsklik verplaatst het menu; klik erbuiten sluit.
    await rightClick(button);
    await expectFocus(view);
    await fireEvent.pointerDown(area);
    await expectClosed(menu);
    await rightClick(area);
    await expectOpen(menu);
    await userEvent.click(canvas.getByRole('status'));
    await expectClosed(menu);

    await rightClick(area);
    await expectFocus(view);
  },
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Met iconen en sneltekst',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-menu #acties label="Bewerken">
        <button alef-menu-item aria-keyshortcuts="F2">
          <alef-icon>…</alef-icon> Naam wijzigen
          <alef-menu-shortcut>F2</alef-menu-shortcut>
        </button>
        <hr alef-menu-separator />
        <a alef-menu-item href="/hulp">Hulp bij deze gegevens</a>
      </alef-menu>
    \`),
  },
  render: () => ({ template: icons }),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...IconsAndShortcuts,
  name: 'Test: iconen en links',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Bewerken' });
    const menu = menuOf(canvasElement);
    const [rename, , , help] = itemsOf(menu);
    let clicks = 0;

    help.addEventListener('click', (event) => {
      event.preventDefault();
      clicks += 1;
    });

    await userEvent.click(button);
    await expectFocus(rename);
    await expect(help.tagName).toBe('A');
    await expect(help).toHaveAttribute('role', 'menuitem');
    await expect(help).not.toHaveAttribute('type');
    await expect(getComputedStyle(help).textDecorationLine).toBe('none');

    // Een link reageert ook op de spatie.
    await userEvent.keyboard('h');
    await expectFocus(help);
    // Kort na een letter hoort de spatie bij het zoekwoord.
    await new Promise((resolve) => setTimeout(resolve, 600));
    await userEvent.keyboard(' ');
    await expectClosed(menu);
    await expect(clicks).toBe(1);
    await expectFocus(button);

    await userEvent.keyboard('{Enter}');
    await expectFocus(rename);
  },
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Sneltoets',
  decorators: [moduleMetadata({ imports: [Shortcut] })],
  parameters: {
    controls: { disable: true },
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
    template: \`
      <alef-stack>
        <alef-row>\${trigger()}</alef-row>
        <alef-menu #acties label="Acties">
          \${item('Downloaden', 'alef-shortcut="alt+shift+d"')}
          \${item('Naam wijzigen', 'alef-shortcut="f2"')}
        </alef-menu>
        \${result}
      </alef-stack>
    \`,
  }),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Aanvinken en kiezen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-menu #weergave label="Weergave">
        <button alef-menu-item [checked]="grid" (click)="grid = !grid">Raster tonen</button>
        <hr alef-menu-separator />
        <div role="group" aria-label="Sorteren">
          <button alef-menu-item radio [checked]="sort === 'date'" (click)="sort = 'date'">Op datum</button>
          <button alef-menu-item radio [checked]="sort === 'amount'" (click)="sort = 'amount'">Op bedrag</button>
        </div>
      </alef-menu>
    \`),
  },
  render: () => ({ props: { state: { grid: true, sort: 'datum' } }, template: options }),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...Options,
  name: 'Test: aanvinken',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Weergave' });
    const menu = menuOf(canvasElement);
    const [grid, date, amount] = itemsOf(menu);
    const mark = (element: HTMLElement) =>
      getComputedStyle(element.querySelector('.alef-menu__check')!, '::before').content;

    await userEvent.click(button);
    await expectFocus(grid);
    await expect(canvas.getByRole('menuitemcheckbox', { name: 'Raster tonen' })).toBe(grid);
    await expect(canvas.getAllByRole('menuitemradio')).toEqual([date, amount]);
    await expect(grid).toHaveAttribute('aria-checked', 'true');
    await expect(date).toHaveAttribute('aria-checked', 'true');
    await expect(amount).toHaveAttribute('aria-checked', 'false');
    // Het vinkje is een vorm, niet alleen een kleur.
    await expect(mark(grid)).not.toBe('none');
    await expect(mark(amount)).toBe('none');

    await userEvent.keyboard(' ');
    await expectClosed(menu);
    await expectFocus(button);
    await waitFor(() => expect(grid).toHaveAttribute('aria-checked', 'false'));

    await userEvent.click(button);
    await userEvent.click(amount);
    await waitFor(() => expect(amount).toHaveAttribute('aria-checked', 'true'));
    await expect(date).toHaveAttribute('aria-checked', 'false');

    await userEvent.click(button);
    await expectFocus(grid);
  },
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Uitgeschakeld',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-menu #acties label="Acties">
        <button alef-menu-item (click)="view()">Bekijken</button>
        <button alef-menu-item disabled>Wijzigen</button>
      </alef-menu>
    \`),
  },
  render: () => ({ props: state(), template: disabled }),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...Disabled,
  name: 'Test: uitgeschakeld',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Acties' });
    const menu = menuOf(canvasElement);
    const [view, edit, object] = itemsOf(menu);

    await userEvent.click(button);
    await expectFocus(view);
    await userEvent.keyboard('{ArrowDown}');
    // Wel te focussen, niet te gebruiken.
    await expectFocus(edit);
    await expect(edit).toHaveAttribute('aria-disabled', 'true');
    await expect(edit).not.toHaveAttribute('disabled');

    for (const element of [edit, object]) {
      element.focus();
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      await userEvent.click(element);
      await expect(isOpen(menu)).toBe(true);
    }

    await expect(canvas.getByRole('status')).toHaveTextContent('niets');
    await expect(location.hash).not.toBe('#gesloten');
  },
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'In een Dialog',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-dialog [(open)]="open" heading="Uw gegevens" closeLabel="Sluiten">
        <button alef-button [alef-menu-trigger]="acties">Acties</button>
        <alef-menu #acties label="Acties">…</alef-menu>
      </alef-dialog>
    \`),
  },
  render: () => ({ props: { ...state(), open: false }, template: inDialog }),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...InDialog,
  name: 'Test: in een dialog',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Gegevens openen' }));

    const dialog = canvasElement.querySelector('dialog')!;
    const button = await canvas.findByRole('button', { name: 'Acties' });
    const menu = menuOf(canvasElement);
    const [view] = itemsOf(menu);

    await userEvent.click(button);
    await expectFocus(view);
    await expectInWindow(menu);
    // Het menu ligt boven de dialog en is te bedienen.
    const box = view.getBoundingClientRect();

    await expect(
      view.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)),
    ).toBe(true);

    // Escape is al verwerkt: de dialog sluit niet mee.
    await expect(await fireEvent.keyDown(view, { key: 'Escape' })).toBe(false);
    await expectClosed(menu);
    await expectFocus(button);
    await expect(dialog.open).toBe(true);

    await userEvent.click(button);
    await expectFocus(view);
  },
}`,...U.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <table alef-table>
        <tbody>
          @for (assessment of assessments; track assessment.id) {
            <tr [alef-context-menu]="actions" (contextOpen)="selected = assessment">
              <th scope="row">{{ assessment.name }}</th>
              <td>
                <button alef-button appearance="subtle" [alef-menu-trigger]="actions"
                  [attr.aria-label]="'Acties voor ' + assessment.name" (click)="selected = assessment"
                  (keydown.arrowdown)="selected = assessment" (keydown.arrowup)="selected = assessment">
                  Acties
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>

      <alef-menu #actions [label]="'Acties voor ' + selected?.name">
        <button alef-menu-item (click)="view(selected)">Bekijken</button>
      </alef-menu>
    \`),
  },
  render: () => ({ props: { ...state(), rows }, template: practice }),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...Practice,
  name: 'Test: in de praktijk',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const second = canvas.getByRole('button', { name: 'Acties voor Inkomstenbelasting 2024' });
    const third = canvas.getByRole('button', { name: 'Acties voor Motorrijtuigenbelasting' });
    const menu = menuOf(canvasElement);
    const [view] = itemsOf(menu);
    const status = canvas.getByRole('status');

    await userEvent.click(second);
    await expectFocus(view);
    await expect(menu).toHaveAccessibleName('Acties voor Inkomstenbelasting 2024');
    await expect(third).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(status).toHaveTextContent('Bekijken: Inkomstenbelasting 2024'));
    await expectFocus(second);

    // Hetzelfde menu als contextmenu van de regel.
    await rightClick(canvas.getByRole('rowheader', { name: 'Motorrijtuigenbelasting' }));
    await expectFocus(view);
    await waitFor(() => expect(menu).toHaveAccessibleName('Acties voor Motorrijtuigenbelasting'));
    await userEvent.click(view);
    await waitFor(() => expect(status).toHaveTextContent('Bekijken: Motorrijtuigenbelasting'));

    third.focus();
    await userEvent.keyboard('{Shift>}{F10}{/Shift}');
    await expectFocus(view);
    await userEvent.keyboard('{Escape}');
    await expectFocus(third);

    await userEvent.keyboard('{ArrowDown}');
    await expectFocus(view);
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Test: opruimen en focus',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    props: {
      state: { gone: false },
      numbers: Array.from({ length: 60 }, (_, index) => 1966 + index),
    },
    template: cleanup,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [menu, other] = Array.from(canvasElement.querySelectorAll<HTMLElement>('alef-menu'));
    const [remove, move] = itemsOf(menu);
    const button = canvas.getByRole('button', { name: 'Acties' });
    const otherButton = canvas.getByRole('button', { name: 'Ander' });

    // De actie verplaatst de focus zelf: die blijft daar.
    await userEvent.click(button);
    await expectFocus(remove);
    await userEvent.click(move);
    await expectClosed(menu);
    await expectFocus(canvas.getByRole('textbox', { name: 'Elders' }));

    // Eén menu tegelijk.
    await userEvent.click(button);
    await expectFocus(remove);
    otherButton.click();
    await expectOpen(other);
    await expectClosed(menu);
    await expect(button).toHaveAttribute('aria-expanded', 'false');

    // Past het niet in de hoogte, dan schuift het menu.
    await expectFocus(itemsOf(other)[0]);
    await expectInWindow(other);
    await expect(other.scrollHeight).toBeGreaterThan(other.clientHeight);
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(other.scrollTop).toBeGreaterThan(0));
    await expect(isOpen(other)).toBe(true);
    await userEvent.keyboard('{Escape}');
    await expectFocus(otherButton);

    // De opener verdwijnt terwijl het menu open is.
    await userEvent.click(button);
    await expectFocus(remove);
    await userEvent.keyboard('{Enter}');
    await expectClosed(menu);
    await waitFor(() => expect(canvas.queryByRole('button', { name: 'Acties' })).toBeNull());
    // Er luistert niets meer: een volgend menu werkt gewoon.
    window.dispatchEvent(new Event('resize'));
    await userEvent.click(otherButton);
    await expectOpen(other);
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Test: verborgen item',
  tags: ['!dev', '!autodocs'],
  decorators: [moduleMetadata({ imports: [Shortcut] })],
  render: () => ({
    props: state(),
    template: \`
      <div>\${trigger()}</div>
      <alef-menu #acties label="Acties">
        \${item('Archiveren', 'hidden')}
        \${item('Downloaden', 'alef-shortcut="alt+shift+d"')}
        \${item('Delen', 'hidden')}
        \${item('Verwijderen')}
        \${item('Herstellen', 'hidden')}
      </alef-menu>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const menu = menuOf(canvasElement);
    const [archive, download, share, remove, restore] = itemsOf(menu);

    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Acties' }));
    await expectFocus(download);

    for (const hidden of [archive, share, restore]) await expect(hidden).not.toBeVisible();

    for (const [key, expected] of [
      ['{ArrowDown}', remove],
      ['{ArrowDown}', download],
      ['{ArrowUp}', remove],
      ['{Home}', download],
      ['{End}', remove],
      // Typen zoekt ook niet in een verborgen item: Delen en Downloaden beginnen allebei met een d.
      ['d', download],
    ] as const) {
      await userEvent.keyboard(key);
      await expectFocus(expected);
    }

    // De toets staat los van de tekst.
    await settled(menu);
    const text = download.querySelector('.alef-menu__label')!.getBoundingClientRect();
    const keys = download.querySelector('.alef-menu__shortcut')!.getBoundingClientRect();

    await expect(keys.left - text.right).toBeGreaterThanOrEqual(16);
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Test: beweging',
  tags: ['!dev', '!autodocs'],
  render: () => ({ props: state(), template: standard }),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Acties' });
    const menu = menuOf(canvasElement);

    await expect(menu.getAnimations()).toHaveLength(0);
    await userEvent.click(button);
    await waitFor(() => expect(menu.getAnimations()).toHaveLength(1));
    await expect(menu).toHaveAttribute('data-alef-side', 'block-end');
    await settled(menu);

    // Sluiten is direct.
    await userEvent.keyboard('{Escape}');
    await expectClosed(menu);
    await expect(menu.getAnimations()).toHaveLength(0);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () => ({
    template: demoFrame(narrow, { inlineSize: '320px', caption: '320 px breed' }),
  }),
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  ...Narrow,
  name: 'Test: smal',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector<HTMLElement>('.alef-demo__frame')!;
    const menu = menuOf(canvasElement);
    const [first] = itemsOf(menu);

    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Acties' }));
    await expectFocus(first);
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(menu.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(menu.scrollWidth).toBeLessThanOrEqual(menu.clientWidth);
    await expectInWindow(menu);
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () =>
    htmlStory(
      componentTokenTable(menuCss, {
        caption: 'Tokens van Menu',
        tokenPrefix: '--utrecht-listbox-',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = getComputedStyle(canvasElement.querySelector('.rhc-theme') ?? canvasElement);

    for (const token of componentTokens(menuCss)) {
      await expect(root.getPropertyValue(token.name).trim(), token.name).not.toBe('');
    }
  },
}`,...$.parameters?.docs?.source}}}})))()}export{F as a,K as c,init_menu_stories as d,un as f,H as i,E as l,z as n,Z as o,M as r,I as s,k as t,$ as u};