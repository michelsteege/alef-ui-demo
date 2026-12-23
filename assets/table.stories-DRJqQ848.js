const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./context-NrdhkHX2.js","./rolldown-runtime-Cn6zMrT5.js"])))=>i.map(i=>d[i]);
import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{n as i,t as a}from"./preload-helper-D09l2NLV.js";import{i as o,t as s}from"./dist-G6f_Z9H8.js";import{B as c,Et as l,F as ee,P as te,Qt as ne,S as u,g as d,k as f,rn as re,x as ie}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as p,f as ae,p as m}from"./demo-ZXca7VzM.js";import{_ as oe,g as se,i as ce,r as le,s as ue}from"./token-table-Da4cu57c.js";import{n as de,t as h}from"./link-CjSPAf7y.js";import{n as et,t as tt}from"./paragraph-Bq8iBLg0.js";import{n as nt,t as rt}from"./stack-DZzzM-NK.js";import{n as it,t as at}from"./components-D4I6Wdly.js";import{n as ot,t as st}from"./button-DSy3ZWRm.js";import{n as ct,t as g}from"./status-badge-2YigRQm8.js";import{a as lt,i as ut,n as dt,o as en,r as _,t as v}from"./table-CXHKwuXC.js";import{n as tn,t as nn}from"./checkbox-CSHBOXeo.js";import{n as rn,t as an}from"./check-all-ByEWrL9A.js";import{n as y,t as on}from"./table-Bo0E337D.js";var sn=t({Amounts:()=>F,Compact:()=>H,Groups:()=>V,Hover:()=>R,Narrow:()=>X,NarrowFull:()=>Z,Nested:()=>J,Practice:()=>Y,RightToLeft:()=>Q,Selection:()=>B,Sorting:()=>z,StackNarrow:()=>q,Standard:()=>N,StickyHeader:()=>W,StickyHeaderTest:()=>G,Tokens:()=>$,Wide:()=>L,WithStatus:()=>I,__namedExportsOrder:()=>cn,default:()=>M}),b,x,S,C,w,rootOf,tokenValue,containerOf,pressRealKey,T,E,statusTable,container,D,O,k,A,j,demo,bodyRows,columnText,settled,realHover,channels,luminance,backgroundOf,contrast,expectReadable,M,N,P,F,I,L,R,z,B,groupRows,groups,V,H,U,stickyTable,scrollBox,headTop,W,G,K,q,J,Y,X,Z,Q,$,cn;function init_table_stories(){return(init_table_stories=e((()=>{r(),re(),ie(),s(),ae(),oe(),ue(),ot(),rn(),tn(),de(),et(),nt(),ct(),en(),on(),it(),i(),n(),{expect:b,userEvent:x,waitFor:S,within:C}=__STORYBOOK_MODULE_TEST__,w=at.components.find(({name:e})=>e===`table`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),containerOf=e=>e.querySelector(`alef-table-container`),pressRealKey=async e=>{if(!(`__vitest_browser__`in globalThis))return!1;let{userEvent:t}=await a(async()=>{let{userEvent:e}=await import(`./context-NrdhkHX2.js`);return{userEvent:e}},__vite__mapDeps([0,1]),import.meta.url);return await t.keyboard(e),!0},T=`
  <table alef-table>
    <caption>Uw aanslagen</caption>
    <thead>
      <tr><th scope="col">Jaar</th><th scope="col">Soort</th><th scope="col">Aanslag</th></tr>
    </thead>
    <tbody>
  <tr><th scope="row">2024</th><td>Inkomstenbelasting</td><td>Voorlopig</td></tr>
  <tr><th scope="row">2025</th><td>Inkomstenbelasting</td><td>Definitief</td></tr>
</tbody>
  </table>
`,E=[{year:`2023`,kind:`Inkomstenbelasting`,amount:`€&nbsp;1.284,00`,status:`positive`,statusText:`Betaald`},{year:`2024`,kind:`Zorgverzekeringswet`,amount:`€&nbsp;312,50`,status:`warning`,statusText:`Nog te betalen`},{year:`2025`,kind:`Motorrijtuigenbelasting`,amount:`€&nbsp;96,00`,status:`informative`,statusText:`In behandeling`}],statusTable=e=>`
  <table alef-table>
    <caption>${e}</caption>
    <thead>
      <tr>
        <th scope="col">Jaar</th>
        <th scope="col">Soort belasting</th>
        <th scope="col" alef-table-cell align="end">Bedrag</th>
        <th scope="col">Status</th>
        <th scope="col">Details</th>
      </tr>
    </thead>
    <tbody>
      ${E.map(({year:e,kind:t,amount:n,status:r,statusText:i})=>`<tr>
            <th scope="row">${e}</th>
            <td>${t}</td>
            <td alef-table-cell align="end">${n}</td>
            <td><alef-status-badge status="${r}">${i}</alef-status-badge></td>
            <td><a alef-link href="#aanslag-${e}">Bekijk aanslag ${e}</a></td>
          </tr>`).join(``)}
    </tbody>
  </table>
`,container=(e,t)=>`<alef-table-container label="${e}">${t}</alef-table-container>`,D=[[2025,`Motorrijtuigenbelasting`,96,`informative`,`In behandeling`],[2023,`Inkomstenbelasting`,1284,`positive`,`Betaald`],[2024,`Zorgverzekeringswet`,312.5,`warning`,`Nog te betalen`],[2022,`Omzetbelasting`,2450,`positive`,`Betaald`],[2024,`Erfbelasting`,875.25,`warning`,`Nog te betalen`]].map(([e,t,n,r,i],a)=>({id:a,year:e,kind:t,amount:n,status:r,statusText:i})),O=new Intl.NumberFormat(`nl-NL`,{style:`currency`,currency:`EUR`}),k=new Intl.Collator(`nl`),A=[{key:`year`,label:`Jaar`},{key:`kind`,label:`Soort belasting`},{key:`amount`,label:`Bedrag`,end:!0}],j=class DemoAssessments{caption=u.required();hoverable=u(!1,{transform:d});sortable=u(!1,{transform:d});selectable=u(!1,{transform:d});links=u(!1,{transform:d});columns=A;format=e=>O.format(e);order=l(null);ids=D.map(({id:e})=>e);chosen=l([]);done=l(``);message=f(()=>this.done()||`${this.chosen().length} van ${D.length} gekozen`);sorted=f(()=>{let e=this.order();if(!e)return D;let{key:t,direction:n}=e,r=n===`ascending`?1:-1;return[...D].sort((e,n)=>r*(t===`kind`?k.compare(e.kind,n.kind):e[t]-n[t]))});sortOf(e){let t=this.order();return t?.key===e?t.direction:`none`}sortBy(e){let t=this.sortOf(e)===`ascending`?`descending`:`ascending`;this.order.set({key:e,direction:t})}choose(e){let t=this.chosen();this.setChosen(t.includes(e)?t.filter(t=>t!==e):[...t,e])}setChosen(e){this.chosen.set(e),this.done.set(``)}act(){this.done.set(`Klaargezet: ${this.chosen().length} van ${D.length} aanslagen`)}static propDecorators={caption:[{type:c,args:[{isSignal:!0,alias:`caption`,required:!0}]}],hoverable:[{type:c,args:[{isSignal:!0,alias:`hoverable`,required:!1}]}],sortable:[{type:c,args:[{isSignal:!0,alias:`sortable`,required:!1}]}],selectable:[{type:c,args:[{isSignal:!0,alias:`selectable`,required:!1}]}],links:[{type:c,args:[{isSignal:!0,alias:`links`,required:!1}]}]}},j=ne([ee({selector:`alef-demo-assessments`,standalone:!0,changeDetection:te.OnPush,imports:[st,an,nn,h,tt,rt,g,v,dt,_,ut,lt],template:`
    <alef-stack align="start">
      <alef-table-container [label]="caption()" style="align-self: stretch">
        <table alef-table [hoverable]="hoverable()">
          <caption>
            {{
              caption()
            }}
          </caption>
          <thead>
            <tr>
              @if (selectable()) {
                <th alef-table-cell scope="col">
                  <input
                    type="checkbox"
                    alef-checkbox
                    aria-label="Kies alle aanslagen"
                    [alef-check-all]="ids"
                    [chosen]="chosen()"
                    (chosenChange)="setChosen($event)"
                  />
                </th>
              }
              @for (column of columns; track column.key) {
                @if (sortable()) {
                  <th
                    alef-table-cell
                    scope="col"
                    [align]="column.end ? 'end' : 'start'"
                    [sort]="sortOf(column.key)"
                  >
                    <button alef-table-sort (click)="sortBy(column.key)">{{ column.label }}</button>
                  </th>
                } @else {
                  <th alef-table-cell scope="col" [align]="column.end ? 'end' : 'start'">
                    {{ column.label }}
                  </th>
                }
              }
              <th scope="col">Status</th>
              @if (links()) {
                <th scope="col">Details</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of sorted(); track row.id) {
              <tr alef-table-row [selected]="chosen().includes(row.id)">
                @if (selectable()) {
                  <td>
                    <input
                      type="checkbox"
                      alef-checkbox
                      [attr.aria-label]="'Kies aanslag ' + row.year + ' ' + row.kind"
                      [checked]="chosen().includes(row.id)"
                      (change)="choose(row.id)"
                    />
                  </td>
                }
                <th scope="row">{{ row.year }}</th>
                <td>{{ row.kind }}</td>
                <td alef-table-cell align="end">{{ format(row.amount) }}</td>
                <td>
                  <alef-status-badge [status]="row.status">{{ row.statusText }}</alef-status-badge>
                </td>
                @if (links()) {
                  <td>
                    <a alef-link [href]="'#aanslag-' + row.id">Bekijk aanslag {{ row.year }}</a>
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </alef-table-container>
      @if (selectable()) {
        <p alef-paragraph role="status">{{ message() }}</p>
        <button
          alef-button
          appearance="secondary"
          [disabled]="chosen().length === 0"
          (click)="act()"
        >
          Zet gekozen aanslagen klaar
        </button>
      }
    </alef-stack>
  `})],j),demo=e=>({template:`<alef-demo-assessments ${e} />`}),bodyRows=e=>Array.from(e.querySelectorAll(`:scope > tbody > tr`)),columnText=(e,t)=>bodyRows(e).map(e=>e.cells[t].textContent.trim()),settled=e=>Promise.all(e.getAnimations({subtree:!0}).map(e=>e.finished)),realHover=async e=>{if(!(`__vitest_browser__`in globalThis))return!1;let{userEvent:t}=await a(async()=>{let{userEvent:e}=await import(`./context-NrdhkHX2.js`);return{userEvent:e}},__vite__mapDeps([0,1]),import.meta.url);return await t.hover(e),!0},channels=e=>{let t=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});return t.fillStyle=e,t.fillRect(0,0,1,1),t.getImageData(0,0,1,1).data},luminance=e=>{let[t,n,r]=Array.from(channels(e).slice(0,3),e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*r},backgroundOf=e=>{for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor;if(channels(e)[3]!==0)return e}return`rgb(255, 255, 255)`},contrast=e=>{let[t,n]=[luminance(getComputedStyle(e).color),luminance(backgroundOf(e))].sort((e,t)=>t-e);return(t+.05)/(n+.05)},expectReadable=async e=>{await settled(e),await b(channels(getComputedStyle(e).backgroundColor)[3]).toBe(255);for(let t of Array.from(e.querySelectorAll(`th, td, a, alef-status-badge`)))await b(contrast(t),t.textContent.trim()).toBeGreaterThanOrEqual(4.5)},M={title:`Molecules/Table`,component:v,decorators:[o({imports:[v,dt,_,h,g,j]})],parameters:{...m(`
      <alef-table-container label="Uw aanslagen">
        <table alef-table>
          <caption>Uw aanslagen</caption>
          <thead>
            <tr><th scope="col">Jaar</th><th scope="col">Soort</th><th scope="col">Aanslag</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">2025</th><td>Inkomstenbelasting</td><td>Definitief</td></tr>
          </tbody>
        </table>
      </alef-table-container>
    `)},render:()=>({template:container(`Uw aanslagen`,T)})},N={name:`Standaard`,play:async({canvasElement:e})=>{let t=C(e),n=t.getByRole(`table`,{name:`Uw aanslagen`});await b(getComputedStyle(n).borderCollapse).toBe(`collapse`),await b(t.getByRole(`columnheader`,{name:`Jaar`})).toBeVisible(),await b(t.getByRole(`rowheader`,{name:`2025`})).toBeVisible();for(let e of Array.from(n.querySelectorAll(`th, td`)))await b(getComputedStyle(e).textAlign).toBe(`start`);let width=e=>parseFloat(getComputedStyle(n.querySelector(e)).borderBottomWidth);await b(width(`tbody td`)).toBeGreaterThan(0),await b(width(`thead th`)).toBeGreaterThan(width(`tbody td`));let weight=e=>Number(getComputedStyle(n.querySelector(e)).fontWeight);await b(weight(`tbody th`)).toBeGreaterThan(weight(`tbody td`))}},P=`
  <table alef-table>
    <caption>Te betalen in 2025</caption>
    <thead>
      <tr><th scope="col">Soort belasting</th><th scope="col" alef-table-cell align="end">Bedrag</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Inkomstenbelasting</th><td alef-table-cell align="end">€&nbsp;1.284,00</td></tr>
      <tr><th scope="row">Zorgverzekeringswet</th><td alef-table-cell align="end">€&nbsp;312,50</td></tr>
      <tr><th scope="row">Motorrijtuigenbelasting</th><td alef-table-cell align="end">€&nbsp;96,00</td></tr>
    </tbody>
    <tfoot>
      <tr><th scope="row">Totaal</th><td alef-table-cell align="end">€&nbsp;1.692,50</td></tr>
    </tfoot>
  </table>
`,F={name:`Bedragen`,parameters:{...m(`
      <table alef-table>
        <caption>Te betalen in 2025</caption>
        <thead>
          <tr>
            <th scope="col">Soort belasting</th>
            <th scope="col" alef-table-cell align="end">Bedrag</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Inkomstenbelasting</th>
            <td alef-table-cell align="end">€&nbsp;1.284,00</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Totaal</th>
            <td alef-table-cell align="end">€&nbsp;1.284,00</td>
          </tr>
        </tfoot>
      </table>
    `)},render:()=>({template:container(`Te betalen in 2025`,P)}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`[alef-table-cell]`));await b(t).toHaveLength(5);for(let e of t)await b(getComputedStyle(e).textAlign).toBe(`end`),await b(getComputedStyle(e).fontVariantNumeric).toBe(`tabular-nums`),await b(e).not.toHaveAttribute(`align`);let n=e.querySelector(`tfoot td`);await b(Number(getComputedStyle(n).fontWeight)).toBeGreaterThan(Number(getComputedStyle(e.querySelector(`tbody td`)).fontWeight))}},I={name:`Met status`,parameters:{...m(`
      <tr>
        <th scope="row">2024</th>
        <td><alef-status-badge status="warning">Nog te betalen</alef-status-badge></td>
        <td><a alef-link href="/aanslagen/2024">Bekijk aanslag 2024</a></td>
      </tr>
    `)},render:()=>({template:container(`Status van uw aanslagen`,statusTable(`Status van uw aanslagen`))}),play:async({canvasElement:e})=>{let t=C(e);await b(t.getAllByRole(`rowheader`)).toHaveLength(3),await b(t.getByRole(`link`,{name:`Bekijk aanslag 2024`})).toBeVisible(),await b(t.getByText(`Nog te betalen`)).toBeVisible()}},L={name:`Breed`,parameters:{...m(`
      <alef-table-container label="Aanslagen per jaar">
        <table alef-table>…</table>
      </alef-table-container>
    `)},render:()=>({template:p(container(`Aanslagen per jaar`,statusTable(`Aanslagen per jaar`)),{inlineSize:`320px`,caption:`320 px: de tabel past niet`})+p(container(`Kort overzicht`,T),{inlineSize:`40rem`,caption:`40 rem: de tabel past`})}),play:async({canvasElement:e})=>{let[t,n]=Array.from(e.querySelectorAll(`alef-table-container`));await S(()=>b(t).toHaveAttribute(`tabindex`,`0`)),await b(t).toHaveAttribute(`role`,`region`),await b(C(e).getByRole(`region`,{name:`Aanslagen per jaar`})).toBe(t),await b(n).not.toHaveAttribute(`tabindex`),await b(n).not.toHaveAttribute(`role`),await b(n).not.toHaveAttribute(`aria-label`),await x.tab(),await b(t).toHaveFocus(),await b(getComputedStyle(t).outlineStyle).not.toBe(`none`),await b(t.scrollLeft).toBe(0),await pressRealKey(`{ArrowRight}`)&&await S(()=>b(t.scrollLeft).toBeGreaterThan(0));let r=t.parentElement;r.style.inlineSize=`60rem`,await S(()=>b(t).not.toHaveAttribute(`tabindex`)),await b(t).not.toHaveAttribute(`role`),await b(t).not.toHaveAttribute(`aria-label`),r.style.inlineSize=`320px`,await S(()=>b(t).toHaveAttribute(`tabindex`,`0`))}},R={name:`Met hover`,parameters:{...m(`
      <table alef-table hoverable>
        <caption>Uw aanslagen</caption>
        <thead>
          <tr><th scope="col">Jaar</th><th scope="col">Details</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">2025</th>
            <td><a alef-link href="/aanslagen/2025">Bekijk aanslag 2025</a></td>
          </tr>
        </tbody>
      </table>
    `)},render:()=>demo(`caption="Aanslagen met hover" hoverable links`),play:async({canvasElement:e})=>{let t=e.querySelector(`table`),[n,r]=bodyRows(t),i=t.querySelector(`thead > tr`),background=e=>getComputedStyle(e).backgroundColor,a=background(r);if(await b(getComputedStyle(n).cursor).not.toBe(`pointer`),await realHover(n.cells[1])){await settled(t),await b(background(n)).not.toBe(a),await b(background(r)).toBe(a),await expectReadable(n);let e=background(i);await realHover(i.firstElementChild),await settled(t),await b(background(i)).toBe(e)}}},z={name:`Sorteren`,parameters:{...m(`
      <th alef-table-cell scope="col" [sort]="sortOf('year')">
        <button alef-table-sort (click)="sortBy('year')">Jaar</button>
      </th>
    `)},render:()=>demo(`caption="Aanslagen om te sorteren" sortable`),play:async({canvasElement:e})=>{let t=C(e),n=e.querySelector(`table`),header=e=>t.getByRole(`columnheader`,{name:e}),button=e=>t.getByRole(`button`,{name:e}),widths=()=>Array.from(n.querySelectorAll(`thead th`),e=>e.getBoundingClientRect().width),arrow=e=>getComputedStyle(button(e),`::after`).maskImage;await b(header(`Jaar`)).not.toHaveAttribute(`aria-sort`),await b(button(`Jaar`)).toHaveAttribute(`type`,`button`),await b(button(`Jaar`).getBoundingClientRect().height).toBeGreaterThanOrEqual(24);let r=widths(),i=arrow(`Jaar`);await x.tab(),await b(button(`Jaar`)).toHaveFocus(),await b(getComputedStyle(button(`Jaar`)).outlineStyle).not.toBe(`none`),await x.keyboard(`{Enter}`),await S(()=>b(header(`Jaar`)).toHaveAttribute(`aria-sort`,`ascending`)),await b(columnText(n,0)).toEqual([`2022`,`2023`,`2024`,`2024`,`2025`]),await b(button(`Jaar`)).toHaveFocus(),await b(arrow(`Jaar`)).not.toBe(i);let a=arrow(`Jaar`);await x.keyboard(` `),await S(()=>b(header(`Jaar`)).toHaveAttribute(`aria-sort`,`descending`)),await b(columnText(n,0)).toEqual([`2025`,`2024`,`2024`,`2023`,`2022`]),await b(arrow(`Jaar`)).not.toBe(a),await x.click(button(`Soort belasting`)),await S(()=>b(header(`Jaar`)).not.toHaveAttribute(`aria-sort`)),await b(columnText(n,1)).toEqual([`Erfbelasting`,`Inkomstenbelasting`,`Motorrijtuigenbelasting`,`Omzetbelasting`,`Zorgverzekeringswet`]),await x.click(button(`Bedrag`)),await S(()=>b(header(`Bedrag`)).toHaveAttribute(`aria-sort`,`ascending`)),await b(columnText(n,2)[0]).toContain(`96,00`);let textTop=e=>{let t=document.createRange();return t.selectNodeContents(button(e)),t.getClientRects()[0].top};await b(Math.abs(textTop(`Bedrag`)-textTop(`Jaar`))).toBeLessThan(1),widths().forEach((e,t)=>b(Math.abs(e-r[t])).toBeLessThan(1)),await b(getComputedStyle(button(`Bedrag`),`::after`).order).toBe(`-1`);let textEnd=e=>{let t=document.createRange();return t.selectNodeContents(e),t.getBoundingClientRect().right};await b(Math.abs(textEnd(button(`Bedrag`))-textEnd(bodyRows(n)[0].cells[2]))).toBeLessThan(1)}},B={name:`Rijen kiezen`,parameters:{...m(`
      <table alef-table>
        <thead>
          <tr>
            <th scope="col">
              <input
                type="checkbox"
                alef-checkbox
                aria-label="Kies alle aanslagen"
                [alef-check-all]="ids"
                [(chosen)]="chosen"
              />
            </th>
            <th scope="col">Jaar</th>
          </tr>
        </thead>
        <tbody>
          <tr alef-table-row [selected]="isChosen(row)">
            <td>
              <input
                type="checkbox"
                alef-checkbox
                aria-label="Kies aanslag 2025"
                [checked]="isChosen(row)"
                (change)="choose(row)"
              />
            </td>
            <th scope="row">2025</th>
          </tr>
        </tbody>
      </table>
      <p alef-paragraph role="status">{{ aantalGekozen() }} van {{ totaal }} gekozen</p>
    `)},render:()=>demo(`caption="Aanslagen om te kiezen" selectable hoverable`),play:async({canvasElement:e})=>{let t=C(e),n=e.querySelector(`table`),r=t.getByRole(`status`),i=t.getByRole(`checkbox`,{name:`Kies alle aanslagen`}),a=t.getByRole(`button`,{name:`Zet gekozen aanslagen klaar`}),[o,s]=bodyRows(n),box=e=>e.querySelector(`input`),stripe=e=>getComputedStyle(e.firstElementChild,`::before`).borderInlineStartWidth,c=o.cells[0].getBoundingClientRect().width,l=getComputedStyle(s).backgroundColor;if(await b(r).toHaveTextContent(`0 van 5 gekozen`),await b(a).toBeDisabled(),box(o).focus(),await x.keyboard(` `),await x.click(box(s)),await S(()=>b(r).toHaveTextContent(`2 van 5 gekozen`)),await b(i.indeterminate).toBe(!0),await b(o).not.toHaveAttribute(`aria-selected`),await b(stripe(o)).toBe(`4px`),await b(Math.abs(o.cells[0].getBoundingClientRect().width-c)).toBeLessThan(1),await settled(n),await b(getComputedStyle(o).backgroundColor).not.toBe(l),await realHover(o.cells[1])){await settled(n);let e=getComputedStyle(o).backgroundColor;await b(stripe(o)).toBe(`4px`),await expectReadable(o),await b(getComputedStyle(o.cells[1]).borderBottomColor).not.toBe(getComputedStyle(s.cells[1]).borderBottomColor);let t=bodyRows(n)[2];await realHover(t.cells[1]),await settled(n),await b(getComputedStyle(t).backgroundColor).not.toBe(e)}await x.click(a),await S(()=>b(r).toHaveTextContent(`Klaargezet: 2 van 5 aanslagen`)),await x.click(i),await S(()=>b(r).toHaveTextContent(`5 van 5 gekozen`)),await b(i.checked).toBe(!0),await b(i.indeterminate).toBe(!1),await x.click(i),await S(()=>b(r).toHaveTextContent(`0 van 5 gekozen`))}},groupRows=(e,t)=>`<tbody><tr><th colspan="2" scope="rowgroup">${e}</th></tr>${t.map(([e,t])=>`<tr><th scope="row">${e}</th><td>${t}</td></tr>`).join(``)}</tbody>`,groups=(e,t)=>`<table alef-table ${e}>
  <caption>${t}</caption>
  <thead><tr><th scope="col">Naam</th><th scope="col">Type</th></tr></thead>
  ${groupRows(`Kenmerken`,[[`Verlengd`,`Ja of nee`]])}
  ${groupRows(`Gegevens`,[[`Inleverdatum`,`Datum`],[`Aantal boeken`,`Getal`]])}
</table>`,V={name:`Met groepen`,parameters:{...m(`
      <table alef-table>
        <caption>Uitleen</caption>
        <thead>
          <tr><th scope="col">Naam</th><th scope="col">Type</th></tr>
        </thead>
        <tbody>
          <tr><th colspan="2" scope="rowgroup">Gegevens</th></tr>
          <tr><th scope="row">Inleverdatum</th><td>Datum</td></tr>
        </tbody>
      </table>
    `)},render:()=>({template:groups(``,`Uitleen`)}),play:async({canvasElement:e})=>{let[t,n]=Array.from(e.querySelectorAll(`tbody th`));await b(getComputedStyle(t).backgroundColor).not.toBe(getComputedStyle(n).backgroundColor)}},H={name:`Compact`,parameters:{...m(`<table alef-table density="compact">…</table>`)},render:()=>({template:groups(`density="compact"`,`Uitleen, compact`)}),play:async({canvasElement:e})=>{let t=e.querySelector(`td`),padding=()=>parseFloat(getComputedStyle(t).paddingBlockStart),n=padding(),r=e.querySelector(`table`);r.classList.remove(`alef-table--compact`);let i=padding();r.classList.add(`alef-table--compact`),await b(n).toBeLessThan(i)}},U=Array.from({length:40},(e,t)=>`<tr><th scope="row">Boek ${t+1}</th><td>${2e3+t%20}</td><td><a alef-link href="#boek">Bekijk boek ${t+1}</a></td></tr>`).join(``),stickyTable=e=>`<alef-table-container label="${e}">
  <table alef-table density="compact" stickyHeader>
    <caption>${e}</caption>
    <thead><tr><th scope="col">Titel</th><th scope="col">Jaar</th><th scope="col">Meer</th></tr></thead>
    <tbody>${U}</tbody>
  </table>
</alef-table-container>`,scrollBox=(e,t=`100%`)=>`<div data-area tabindex="0" role="group" aria-label="Schuifgebied" style="block-size: 20rem; inline-size: ${t}; overflow: auto">${e}</div>`,headTop=e=>e.querySelector(`thead`).getBoundingClientRect().top,W={name:`Vaste kop`,parameters:{...m(`
      <alef-table-container label="Boeken">
        <table alef-table stickyHeader>
          <caption>Boeken</caption>
          <thead>…</thead>
          <tbody>…</tbody>
        </table>
      </alef-table-container>
    `)},render:()=>({template:scrollBox(stickyTable(`Boeken`))})},G={name:`Test: vaste kop`,tags:[`!dev`,`!autodocs`],render:()=>({template:`<div style="--alef-sticky-offset: 20px">${scrollBox(stickyTable(`Boeken`),`40rem`)}</div>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-area]`),n=e.querySelector(`alef-table-container`);t.scrollTop=400,await S(()=>b(Math.abs(headTop(e)-t.getBoundingClientRect().top-20)).toBeLessThan(1.5)),await b(getComputedStyle(e.querySelector(`thead`)).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`),t.scrollTop=0,t.style.inlineSize=`10rem`,await S(()=>b(n).toHaveAttribute(`tabindex`,`0`)),await b(n.scrollHeight).toBeGreaterThan(n.clientHeight),n.scrollTop=200,await S(()=>b(Math.abs(headTop(e)-n.getBoundingClientRect().top)).toBeLessThan(1.5)),t.style.inlineSize=`40rem`,await S(()=>b(n).not.toHaveAttribute(`tabindex`))}},K=`
  <alef-table-container label="Boeken">
    <table alef-table stackNarrow hideCaption density="compact">
      <caption>Boeken</caption>
      <thead>
        <tr>
          <th scope="col"><input type="checkbox" alef-checkbox aria-label="Kies alle boeken" /></th>
          <th scope="col" alef-table-cell sort="ascending"><button alef-table-sort>Titel</button></th>
          <th scope="col">Lezer</th>
          <th scope="col" alef-table-cell align="end">Dagen</th>
        </tr>
      </thead>
      <tbody>
        <tr alef-table-row selected>
          <td><input type="checkbox" alef-checkbox aria-label="Kies De lange winter" checked /></td>
          <th scope="row">De lange winter</th>
          <td data-label="Lezer">A. Voorbeeld</td>
          <td alef-table-cell align="end" data-label="Dagen">3</td>
        </tr>
        <tr alef-table-row>
          <td><input type="checkbox" alef-checkbox aria-label="Kies Sterren kijken" /></td>
          <th scope="row">Sterren kijken</th>
          <td data-label="Lezer">C. Demo</td>
          <td alef-table-cell align="end" data-label="Dagen">12</td>
        </tr>
      </tbody>
    </table>
  </alef-table-container>`,q={name:`Onder elkaar`,parameters:{...m(`
      <alef-table-container label="Boeken">
        <table alef-table stackNarrow>
          <caption>Boeken</caption>
          <thead>…</thead>
          <tbody>
            <tr>
              <th scope="row">De lange winter</th>
              <td data-label="Lezer">A. Voorbeeld</td>
            </tr>
          </tbody>
        </table>
      </alef-table-container>
    `)},render:()=>({template:[`320px`,`44rem`].map(e=>p(K,{inlineSize:e,caption:e})).join(``)}),play:async({canvasElement:e})=>{let[t,n]=Array.from(e.querySelectorAll(`alef-table-container`)),top=e=>e.getBoundingClientRect().top;for(let e of[t,n]){let t=C(e);await b(t.getByRole(`table`,{name:`Boeken`})).toBeVisible(),await b(t.getAllByRole(`row`)).toHaveLength(3),await b(t.getByRole(`rowheader`,{name:`Sterren kijken`})).toHaveAttribute(`role`,`rowheader`),await b(t.getByRole(`button`,{name:`Titel`})).toBeVisible(),await b(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth)}let cells=e=>[`A. Voorbeeld`,`3`].map(t=>top(C(e).getByText(t)));await b(cells(n)[0]).toBe(cells(n)[1]),await b(cells(t)[0]).toBeLessThan(cells(t)[1]),await b(getComputedStyle(C(t).getByText(`3`)).textAlign).toBe(`start`)}},J={name:`Genest`,tags:[`!dev`,`!autodocs`],render:()=>({template:`
      <table alef-table hoverable>
        <caption>Buiten</caption>
        <tbody>
          <tr alef-table-row selected>
            <td>
              <table alef-table>
                <caption>Binnen</caption>
                <tbody><tr><td>Niet gekozen</td></tr></tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    `,moduleMetadata:{imports:[ut]}}),play:async({canvasElement:e})=>{let t=e.querySelector(`table table`).querySelector(`tr`);await realHover(t),await settled(e),await b(getComputedStyle(t).backgroundColor).toBe(`rgba(0, 0, 0, 0)`),await b(getComputedStyle(t.cells[0],`::before`).content).toBe(`none`)}},Y={name:`In de praktijk`,parameters:{...m(`
      <alef-table-container label="Uw aanslagen van de laatste jaren">
        <table alef-table hoverable>
          <caption>Uw aanslagen van de laatste jaren</caption>
          <thead>
            <tr>
              <th scope="col">
                <input type="checkbox" alef-checkbox aria-label="Kies alle aanslagen" />
              </th>
              <th alef-table-cell scope="col" [sort]="sortOf('jaar')">
                <button alef-table-sort (click)="sortBy('jaar')">Jaar</button>
              </th>
              <th alef-table-cell scope="col" align="end" [sort]="sortOf('bedrag')">
                <button alef-table-sort (click)="sortBy('bedrag')">Bedrag</button>
              </th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            @for (aanslag of gesorteerd(); track aanslag.id) {
              <tr alef-table-row [selected]="isChosen(aanslag)">
                <td>
                  <input
                    type="checkbox"
                    alef-checkbox
                    [attr.aria-label]="'Kies aanslag ' + aanslag.jaar + ' ' + aanslag.soort"
                    [checked]="isChosen(aanslag)"
                    (change)="choose(aanslag)"
                  />
                </td>
                <th scope="row">{{ aanslag.jaar }}</th>
                <td alef-table-cell align="end">{{ aanslag.bedrag }}</td>
                <td><a alef-link [href]="aanslag.url">Bekijk aanslag {{ aanslag.jaar }}</a></td>
              </tr>
            }
          </tbody>
        </table>
      </alef-table-container>
      <p alef-paragraph role="status">{{ aantalGekozen() }} van {{ totaal }} gekozen</p>
    `)},render:()=>demo(`caption="Uw aanslagen van de laatste jaren" hoverable sortable selectable links`),play:async({canvasElement:e})=>{let t=C(e),n=t.getByRole(`table`,{name:`Uw aanslagen van de laatste jaren`}),r=t.getByRole(`checkbox`,{name:`Kies aanslag 2024 Zorgverzekeringswet`});await x.click(r),await x.click(t.getByRole(`button`,{name:`Jaar`})),await S(()=>b(r.closest(`tr`)).toBe(bodyRows(n)[2])),await b(r).toBeChecked(),await b(r.closest(`tr`)).toHaveClass(`alef-table__row--selected`),await b(t.getByRole(`status`)).toHaveTextContent(`1 van 5 gekozen`);let i=r.closest(`tr`);await expectReadable(i),await realHover(i.cells[2])&&await expectReadable(i)}},X={name:`Smal`,parameters:{...m(`
      <alef-table-container label="Aanslagen op een smal scherm">
        <table alef-table>…</table>
      </alef-table-container>
    `)},render:()=>({template:p(container(`Aanslagen op een smal scherm`,statusTable(`Aanslagen op een smal scherm`)),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=containerOf(e),r=e.ownerDocument.documentElement;await S(()=>b(n).toHaveAttribute(`tabindex`,`0`)),await b(n.scrollWidth).toBeGreaterThan(n.clientWidth),await b(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await b(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth),await b(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right);let i=C(n).getByText(`Betaald`),a=parseFloat(getComputedStyle(i).lineHeight);await b(i.getBoundingClientRect().height).toBeLessThan(2*a)}},Z={name:`Smal met sorteren en kiezen`,tags:[`!dev`,`!autodocs`],render:()=>({template:p(`<alef-demo-assessments caption="Aanslagen smal" hoverable sortable selectable links />`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=containerOf(e),r=e.ownerDocument.documentElement;await S(()=>b(n).toHaveAttribute(`tabindex`,`0`)),await b(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await b(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth);for(let n of Array.from(e.querySelectorAll(`[role="status"], .alef-button`)))await b(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right+1)}},Q={name:`Rechts naar links`,tags:[`!dev`,`!autodocs`],render:()=>({template:`<div dir="rtl"><alef-demo-assessments caption="Aanslagen rtl" sortable selectable /></div>`}),play:async({canvasElement:e})=>{let t=C(e),[n]=bodyRows(e.querySelector(`table`));await x.click(n.querySelector(`input`)),await S(()=>b(n).toHaveClass(`alef-table__row--selected`)),await b(getComputedStyle(n.cells[0],`::before`).borderRightWidth).toBe(`4px`);let r=t.getByRole(`button`,{name:`Bedrag`});await b(getComputedStyle(r,`::after`).order).toBe(`-1`)}},$={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>se(le(y,{caption:`Tokens die de CSS van de tabel gebruikt`,tokenPrefix:w,referencedSummary:`Basis-tokens die de tabel gebruikt`})),play:async({canvasElement:e})=>{let t=ce(y);await b(t.length).toBeGreaterThan(0);for(let n of t)await b(tokenValue(e,n.name),n.name).not.toBe(``)}},cn=[`Standard`,`Amounts`,`WithStatus`,`Wide`,`Hover`,`Sorting`,`Selection`,`Groups`,`Compact`,`StickyHeader`,`StickyHeaderTest`,`StackNarrow`,`Nested`,`Practice`,`Narrow`,`NarrowFull`,`RightToLeft`,`Tokens`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const table = canvas.getByRole('table', { name: 'Uw aanslagen' });

    await expect(getComputedStyle(table).borderCollapse).toBe('collapse');
    await expect(canvas.getByRole('columnheader', { name: 'Jaar' })).toBeVisible();
    await expect(canvas.getByRole('rowheader', { name: '2025' })).toBeVisible();

    for (const cell of Array.from(table.querySelectorAll('th, td'))) {
      await expect(getComputedStyle(cell).textAlign).toBe('start');
    }

    // De lijn onder de kop is dikker dan die onder een rij.
    const width = (selector: string): number =>
      parseFloat(getComputedStyle(table.querySelector(selector)!).borderBottomWidth);

    await expect(width('tbody td')).toBeGreaterThan(0);
    await expect(width('thead th')).toBeGreaterThan(width('tbody td'));

    // De kop per rij is vet, een gewone cel niet.
    const weight = (selector: string): number =>
      Number(getComputedStyle(table.querySelector(selector)!).fontWeight);

    await expect(weight('tbody th')).toBeGreaterThan(weight('tbody td'));
  },
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Bedragen',
  parameters: {
    ...usage(\`
      <table alef-table>
        <caption>Te betalen in 2025</caption>
        <thead>
          <tr>
            <th scope="col">Soort belasting</th>
            <th scope="col" alef-table-cell align="end">Bedrag</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Inkomstenbelasting</th>
            <td alef-table-cell align="end">€&nbsp;1.284,00</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Totaal</th>
            <td alef-table-cell align="end">€&nbsp;1.284,00</td>
          </tr>
        </tfoot>
      </table>
    \`),
  },
  render: () => ({ template: container('Te betalen in 2025', amountsTable) }),
  play: async ({ canvasElement }) => {
    const cells = Array.from(canvasElement.querySelectorAll('[alef-table-cell]'));

    await expect(cells).toHaveLength(5);

    for (const cell of cells) {
      await expect(getComputedStyle(cell).textAlign).toBe('end');
      await expect(getComputedStyle(cell).fontVariantNumeric).toBe('tabular-nums');
      await expect(cell).not.toHaveAttribute('align');
    }

    const total = canvasElement.querySelector('tfoot td')!;

    await expect(Number(getComputedStyle(total).fontWeight)).toBeGreaterThan(
      Number(getComputedStyle(canvasElement.querySelector('tbody td')!).fontWeight),
    );
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Met status',
  parameters: {
    ...usage(\`
      <tr>
        <th scope="row">2024</th>
        <td><alef-status-badge status="warning">Nog te betalen</alef-status-badge></td>
        <td><a alef-link href="/aanslagen/2024">Bekijk aanslag 2024</a></td>
      </tr>
    \`),
  },
  render: () => ({
    template: container('Status van uw aanslagen', statusTable('Status van uw aanslagen')),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getAllByRole('rowheader')).toHaveLength(3);
    await expect(canvas.getByRole('link', { name: 'Bekijk aanslag 2024' })).toBeVisible();
    await expect(canvas.getByText('Nog te betalen')).toBeVisible();
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Breed',
  parameters: {
    ...usage(\`
      <alef-table-container label="Aanslagen per jaar">
        <table alef-table>…</table>
      </alef-table-container>
    \`),
  },
  render: () => ({
    template:
      demoFrame(container('Aanslagen per jaar', statusTable('Aanslagen per jaar')), {
        inlineSize: '320px',
        caption: '320 px: de tabel past niet',
      }) +
      demoFrame(container('Kort overzicht', simpleTable), {
        inlineSize: '40rem',
        caption: '40 rem: de tabel past',
      }),
  }),
  play: async ({ canvasElement }) => {
    const [wide, fitting] = Array.from(
      canvasElement.querySelectorAll<HTMLElement>('alef-table-container'),
    );

    await waitFor(() => expect(wide).toHaveAttribute('tabindex', '0'));
    await expect(wide).toHaveAttribute('role', 'region');
    await expect(within(canvasElement).getByRole('region', { name: 'Aanslagen per jaar' })).toBe(
      wide,
    );

    // Een tabel die past, krijgt geen tabstop en geen landmark.
    await expect(fitting).not.toHaveAttribute('tabindex');
    await expect(fitting).not.toHaveAttribute('role');
    await expect(fitting).not.toHaveAttribute('aria-label');

    await userEvent.tab();
    await expect(wide).toHaveFocus();
    await expect(getComputedStyle(wide).outlineStyle).not.toBe('none');
    await expect(wide.scrollLeft).toBe(0);

    if (await pressRealKey('{ArrowRight}')) {
      await waitFor(() => expect(wide.scrollLeft).toBeGreaterThan(0));
    }

    // Past de tabel weer, dan verdwijnen de attributen.
    const frame = wide.parentElement as HTMLElement;

    frame.style.inlineSize = '60rem';
    await waitFor(() => expect(wide).not.toHaveAttribute('tabindex'));
    await expect(wide).not.toHaveAttribute('role');
    await expect(wide).not.toHaveAttribute('aria-label');
    frame.style.inlineSize = '320px';
    await waitFor(() => expect(wide).toHaveAttribute('tabindex', '0'));
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Met hover',
  parameters: {
    ...usage(\`
      <table alef-table hoverable>
        <caption>Uw aanslagen</caption>
        <thead>
          <tr><th scope="col">Jaar</th><th scope="col">Details</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">2025</th>
            <td><a alef-link href="/aanslagen/2025">Bekijk aanslag 2025</a></td>
          </tr>
        </tbody>
      </table>
    \`),
  },
  render: () => demo('caption="Aanslagen met hover" hoverable links'),
  play: async ({ canvasElement }) => {
    const table = canvasElement.querySelector('table')!;
    const [first, second] = bodyRows(table);
    const head = table.querySelector('thead > tr')!;
    const background = (row: Element): string => getComputedStyle(row).backgroundColor;
    const resting = background(second);

    await expect(getComputedStyle(first).cursor).not.toBe('pointer');

    if (await realHover(first.cells[1])) {
      await settled(table);
      await expect(background(first)).not.toBe(resting);
      await expect(background(second)).toBe(resting);
      await expectReadable(first);

      const headResting = background(head);

      await realHover(head.firstElementChild!);
      await settled(table);
      await expect(background(head)).toBe(headResting);
    }
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Sorteren',
  parameters: {
    ...usage(\`
      <th alef-table-cell scope="col" [sort]="sortOf('year')">
        <button alef-table-sort (click)="sortBy('year')">Jaar</button>
      </th>
    \`),
  },
  render: () => demo('caption="Aanslagen om te sorteren" sortable'),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const table = canvasElement.querySelector('table')!;
    const header = (name: string): HTMLElement => canvas.getByRole('columnheader', { name });
    const button = (name: string): HTMLElement => canvas.getByRole('button', { name });
    const widths = (): number[] =>
      Array.from(table.querySelectorAll('thead th'), (cell) => cell.getBoundingClientRect().width);
    const arrow = (name: string): string => getComputedStyle(button(name), '::after').maskImage;

    await expect(header('Jaar')).not.toHaveAttribute('aria-sort');
    await expect(button('Jaar')).toHaveAttribute('type', 'button');
    await expect(button('Jaar').getBoundingClientRect().height).toBeGreaterThanOrEqual(24);

    const before = widths();
    const unsorted = arrow('Jaar');

    await userEvent.tab();
    await expect(button('Jaar')).toHaveFocus();
    await expect(getComputedStyle(button('Jaar')).outlineStyle).not.toBe('none');
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(header('Jaar')).toHaveAttribute('aria-sort', 'ascending'));
    await expect(columnText(table, 0)).toEqual(['2022', '2023', '2024', '2024', '2025']);
    await expect(button('Jaar')).toHaveFocus();
    await expect(arrow('Jaar')).not.toBe(unsorted);

    const ascending = arrow('Jaar');

    await userEvent.keyboard(' ');
    await waitFor(() => expect(header('Jaar')).toHaveAttribute('aria-sort', 'descending'));
    await expect(columnText(table, 0)).toEqual(['2025', '2024', '2024', '2023', '2022']);
    await expect(arrow('Jaar')).not.toBe(ascending);

    await userEvent.click(button('Soort belasting'));
    await waitFor(() => expect(header('Jaar')).not.toHaveAttribute('aria-sort'));
    await expect(columnText(table, 1)).toEqual([
      'Erfbelasting',
      'Inkomstenbelasting',
      'Motorrijtuigenbelasting',
      'Omzetbelasting',
      'Zorgverzekeringswet',
    ]);

    await userEvent.click(button('Bedrag'));
    await waitFor(() => expect(header('Bedrag')).toHaveAttribute('aria-sort', 'ascending'));
    await expect(columnText(table, 2)[0]).toContain('96,00');

    // De koppen staan op dezelfde hoogte, ook met de pijl voor de tekst.
    const textTop = (name: string): number => {
      const range = document.createRange();

      range.selectNodeContents(button(name));

      return range.getClientRects()[0].top;
    };

    await expect(Math.abs(textTop('Bedrag') - textTop('Jaar'))).toBeLessThan(1);

    widths().forEach((width, index) => expect(Math.abs(width - before[index])).toBeLessThan(1));

    // Bij align="end" staat de pijl voor de tekst, en de tekst eindigt waar de cijfers eindigen.
    await expect(getComputedStyle(button('Bedrag'), '::after').order).toBe('-1');

    const textEnd = (element: Element): number => {
      const range = document.createRange();

      range.selectNodeContents(element);

      return range.getBoundingClientRect().right;
    };

    await expect(
      Math.abs(textEnd(button('Bedrag')) - textEnd(bodyRows(table)[0].cells[2])),
    ).toBeLessThan(1);
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Rijen kiezen',
  parameters: {
    ...usage(\`
      <table alef-table>
        <thead>
          <tr>
            <th scope="col">
              <input
                type="checkbox"
                alef-checkbox
                aria-label="Kies alle aanslagen"
                [alef-check-all]="ids"
                [(chosen)]="chosen"
              />
            </th>
            <th scope="col">Jaar</th>
          </tr>
        </thead>
        <tbody>
          <tr alef-table-row [selected]="isChosen(row)">
            <td>
              <input
                type="checkbox"
                alef-checkbox
                aria-label="Kies aanslag 2025"
                [checked]="isChosen(row)"
                (change)="choose(row)"
              />
            </td>
            <th scope="row">2025</th>
          </tr>
        </tbody>
      </table>
      <p alef-paragraph role="status">{{ aantalGekozen() }} van {{ totaal }} gekozen</p>
    \`),
  },
  render: () => demo('caption="Aanslagen om te kiezen" selectable hoverable'),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const table = canvasElement.querySelector('table')!;
    const status = canvas.getByRole('status');
    const all = canvas.getByRole<HTMLInputElement>('checkbox', { name: 'Kies alle aanslagen' });
    const action = canvas.getByRole('button', { name: 'Zet gekozen aanslagen klaar' });
    const [first, second] = bodyRows(table);
    const box = (row: Element): HTMLInputElement => row.querySelector('input')!;
    const stripe = (row: Element): string =>
      getComputedStyle(row.firstElementChild!, '::before').borderInlineStartWidth;
    const widthBefore = first.cells[0].getBoundingClientRect().width;
    const resting = getComputedStyle(second).backgroundColor;

    await expect(status).toHaveTextContent('0 van 5 gekozen');
    await expect(action).toBeDisabled();

    box(first).focus();
    await userEvent.keyboard(' ');
    await userEvent.click(box(second));
    await waitFor(() => expect(status).toHaveTextContent('2 van 5 gekozen'));
    await expect(all.indeterminate).toBe(true);
    await expect(first).not.toHaveAttribute('aria-selected');
    await expect(stripe(first)).toBe('4px');
    await expect(Math.abs(first.cells[0].getBoundingClientRect().width - widthBefore)).toBeLessThan(
      1,
    );

    await settled(table);
    await expect(getComputedStyle(first).backgroundColor).not.toBe(resting);

    // Gekozen blijft gekozen bij hover, en ziet er anders uit dan alleen hover.
    if (await realHover(first.cells[1])) {
      await settled(table);
      const chosenHover = getComputedStyle(first).backgroundColor;

      await expect(stripe(first)).toBe('4px');
      await expectReadable(first);
      await expect(getComputedStyle(first.cells[1]).borderBottomColor).not.toBe(
        getComputedStyle(second.cells[1]).borderBottomColor,
      );

      const third = bodyRows(table)[2];

      await realHover(third.cells[1]);
      await settled(table);
      await expect(getComputedStyle(third).backgroundColor).not.toBe(chosenHover);
    }

    await userEvent.click(action);
    await waitFor(() => expect(status).toHaveTextContent('Klaargezet: 2 van 5 aanslagen'));

    await userEvent.click(all);
    await waitFor(() => expect(status).toHaveTextContent('5 van 5 gekozen'));
    await expect(all.checked).toBe(true);
    await expect(all.indeterminate).toBe(false);

    await userEvent.click(all);
    await waitFor(() => expect(status).toHaveTextContent('0 van 5 gekozen'));
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Met groepen',
  parameters: {
    ...usage(\`
      <table alef-table>
        <caption>Uitleen</caption>
        <thead>
          <tr><th scope="col">Naam</th><th scope="col">Type</th></tr>
        </thead>
        <tbody>
          <tr><th colspan="2" scope="rowgroup">Gegevens</th></tr>
          <tr><th scope="row">Inleverdatum</th><td>Datum</td></tr>
        </tbody>
      </table>
    \`),
  },
  render: () => ({ template: groups('', 'Uitleen') }),
  play: async ({ canvasElement }) => {
    const [head, row] = Array.from(canvasElement.querySelectorAll('tbody th'));

    await expect(getComputedStyle(head).backgroundColor).not.toBe(
      getComputedStyle(row).backgroundColor,
    );
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Compact',
  parameters: {
    ...usage(\`<table alef-table density="compact">…</table>\`),
  },
  render: () => ({ template: groups('density="compact"', 'Uitleen, compact') }),
  play: async ({ canvasElement }) => {
    const cell = canvasElement.querySelector('td')!;
    const padding = (): number => parseFloat(getComputedStyle(cell).paddingBlockStart);
    const compact = padding();
    const table = canvasElement.querySelector('table')!;

    table.classList.remove('alef-table--compact');

    const standard = padding();

    table.classList.add('alef-table--compact');
    await expect(compact).toBeLessThan(standard);
  },
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Vaste kop',
  parameters: {
    ...usage(\`
      <alef-table-container label="Boeken">
        <table alef-table stickyHeader>
          <caption>Boeken</caption>
          <thead>…</thead>
          <tbody>…</tbody>
        </table>
      </alef-table-container>
    \`),
  },
  render: () => ({ template: scrollBox(stickyTable('Boeken')) }),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Test: vaste kop',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    template: \`<div style="--alef-sticky-offset: 20px">\${scrollBox(stickyTable('Boeken'), '40rem')}</div>\`,
  }),
  play: async ({ canvasElement }) => {
    const area = canvasElement.querySelector<HTMLElement>('[data-area]')!;
    const container = canvasElement.querySelector<HTMLElement>('alef-table-container')!;

    // Past de tabel, dan plakt de kop aan het schuifgebied, onder de ingestelde ruimte.
    area.scrollTop = 400;
    await waitFor(() =>
      expect(Math.abs(headTop(canvasElement) - area.getBoundingClientRect().top - 20)).toBeLessThan(
        1.5,
      ),
    );
    await expect(getComputedStyle(canvasElement.querySelector('thead')!).backgroundColor).not.toBe(
      'rgba(0, 0, 0, 0)',
    );

    // Te breed: de container schuift zelf, en de kop plakt daarin.
    area.scrollTop = 0;
    area.style.inlineSize = '10rem';
    await waitFor(() => expect(container).toHaveAttribute('tabindex', '0'));
    await expect(container.scrollHeight).toBeGreaterThan(container.clientHeight);
    container.scrollTop = 200;
    await waitFor(() =>
      expect(Math.abs(headTop(canvasElement) - container.getBoundingClientRect().top)).toBeLessThan(
        1.5,
      ),
    );

    // Weer breed: de container laat los.
    area.style.inlineSize = '40rem';
    await waitFor(() => expect(container).not.toHaveAttribute('tabindex'));
  },
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Onder elkaar',
  parameters: {
    ...usage(\`
      <alef-table-container label="Boeken">
        <table alef-table stackNarrow>
          <caption>Boeken</caption>
          <thead>…</thead>
          <tbody>
            <tr>
              <th scope="row">De lange winter</th>
              <td data-label="Lezer">A. Voorbeeld</td>
            </tr>
          </tbody>
        </table>
      </alef-table-container>
    \`),
  },
  render: () => ({
    template: ['320px', '44rem']
      .map((inlineSize) => demoFrame(stackTable, { inlineSize, caption: inlineSize }))
      .join(''),
  }),
  play: async ({ canvasElement }) => {
    const [narrow, wide] = Array.from(
      canvasElement.querySelectorAll<HTMLElement>('alef-table-container'),
    );
    const top = (element: HTMLElement): number => element.getBoundingClientRect().top;

    for (const host of [narrow, wide]) {
      const view = within(host);

      // De tabel blijft voor een schermlezer een tabel, met een naam.
      await expect(view.getByRole('table', { name: 'Boeken' })).toBeVisible();
      await expect(view.getAllByRole('row')).toHaveLength(3);
      await expect(view.getByRole('rowheader', { name: 'Sterren kijken' })).toHaveAttribute(
        'role',
        'rowheader',
      );
      await expect(view.getByRole('button', { name: 'Titel' })).toBeVisible();
      await expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth);
    }

    const cells = (host: HTMLElement): number[] =>
      ['A. Voorbeeld', '3'].map((text) => top(within(host).getByText(text)));

    await expect(cells(wide)[0]).toBe(cells(wide)[1]);
    await expect(cells(narrow)[0]).toBeLessThan(cells(narrow)[1]);
    await expect(getComputedStyle(within(narrow).getByText('3')).textAlign).toBe('start');
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Genest',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    template: \`
      <table alef-table hoverable>
        <caption>Buiten</caption>
        <tbody>
          <tr alef-table-row selected>
            <td>
              <table alef-table>
                <caption>Binnen</caption>
                <tbody><tr><td>Niet gekozen</td></tr></tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    \`,
    moduleMetadata: { imports: [TableRow] },
  }),
  play: async ({ canvasElement }) => {
    const inner = canvasElement.querySelector('table table')!;
    const row = inner.querySelector('tr')!;

    await realHover(row);
    await settled(canvasElement);
    await expect(getComputedStyle(row).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(row.cells[0], '::before').content).toBe('none');
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    ...usage(\`
      <alef-table-container label="Uw aanslagen van de laatste jaren">
        <table alef-table hoverable>
          <caption>Uw aanslagen van de laatste jaren</caption>
          <thead>
            <tr>
              <th scope="col">
                <input type="checkbox" alef-checkbox aria-label="Kies alle aanslagen" />
              </th>
              <th alef-table-cell scope="col" [sort]="sortOf('jaar')">
                <button alef-table-sort (click)="sortBy('jaar')">Jaar</button>
              </th>
              <th alef-table-cell scope="col" align="end" [sort]="sortOf('bedrag')">
                <button alef-table-sort (click)="sortBy('bedrag')">Bedrag</button>
              </th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            @for (aanslag of gesorteerd(); track aanslag.id) {
              <tr alef-table-row [selected]="isChosen(aanslag)">
                <td>
                  <input
                    type="checkbox"
                    alef-checkbox
                    [attr.aria-label]="'Kies aanslag ' + aanslag.jaar + ' ' + aanslag.soort"
                    [checked]="isChosen(aanslag)"
                    (change)="choose(aanslag)"
                  />
                </td>
                <th scope="row">{{ aanslag.jaar }}</th>
                <td alef-table-cell align="end">{{ aanslag.bedrag }}</td>
                <td><a alef-link [href]="aanslag.url">Bekijk aanslag {{ aanslag.jaar }}</a></td>
              </tr>
            }
          </tbody>
        </table>
      </alef-table-container>
      <p alef-paragraph role="status">{{ aantalGekozen() }} van {{ totaal }} gekozen</p>
    \`),
  },
  render: () =>
    demo('caption="Uw aanslagen van de laatste jaren" hoverable sortable selectable links'),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const table = canvas.getByRole('table', { name: 'Uw aanslagen van de laatste jaren' });
    const box = canvas.getByRole('checkbox', {
      name: 'Kies aanslag 2024 Zorgverzekeringswet',
    });

    await userEvent.click(box);
    await userEvent.click(canvas.getByRole('button', { name: 'Jaar' }));

    // De keuze hoort bij de rij, niet bij de plek.
    await waitFor(() => expect(box.closest('tr')).toBe(bodyRows(table)[2]));
    await expect(box).toBeChecked();
    await expect(box.closest('tr')).toHaveClass('alef-table__row--selected');
    await expect(canvas.getByRole('status')).toHaveTextContent('1 van 5 gekozen');

    // Ook een link in een gekozen rij blijft leesbaar, met en zonder muis erop.
    const chosenRow = box.closest('tr')!;

    await expectReadable(chosenRow);
    if (await realHover(chosenRow.cells[2])) await expectReadable(chosenRow);
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    ...usage(\`
      <alef-table-container label="Aanslagen op een smal scherm">
        <table alef-table>…</table>
      </alef-table-container>
    \`),
  },
  render: () => ({
    template: demoFrame(
      container('Aanslagen op een smal scherm', statusTable('Aanslagen op een smal scherm')),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const area = containerOf(canvasElement);
    const page = canvasElement.ownerDocument.documentElement;

    await waitFor(() => expect(area).toHaveAttribute('tabindex', '0'));
    // Alleen het gebied schuift: niet het kader en niet de pagina.
    await expect(area.scrollWidth).toBeGreaterThan(area.clientWidth);
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(page.scrollWidth).toBeLessThanOrEqual(page.clientWidth);
    await expect(area.getBoundingClientRect().right).toBeLessThanOrEqual(
      frame.getBoundingClientRect().right,
    );

    // Een woord in een badge breekt niet in stukken om de kolom smaller te maken.
    const paid = within(area).getByText('Betaald');
    const lineHeight = parseFloat(getComputedStyle(paid).lineHeight);

    await expect(paid.getBoundingClientRect().height).toBeLessThan(2 * lineHeight);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal met sorteren en kiezen',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    template: demoFrame(
      '<alef-demo-assessments caption="Aanslagen smal" hoverable sortable selectable links />',
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const area = containerOf(canvasElement);
    const page = canvasElement.ownerDocument.documentElement;

    await waitFor(() => expect(area).toHaveAttribute('tabindex', '0'));
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(page.scrollWidth).toBeLessThanOrEqual(page.clientWidth);

    for (const element of Array.from(
      canvasElement.querySelectorAll('[role="status"], .alef-button'),
    )) {
      await expect(element.getBoundingClientRect().right).toBeLessThanOrEqual(
        frame.getBoundingClientRect().right + 1,
      );
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Rechts naar links',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    template: \`<div dir="rtl"><alef-demo-assessments caption="Aanslagen rtl" sortable selectable /></div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [first] = bodyRows(canvasElement.querySelector('table')!);

    await userEvent.click(first.querySelector('input')!);
    await waitFor(() => expect(first).toHaveClass('alef-table__row--selected'));

    // De streep staat aan de beginkant, dus rechts.
    await expect(getComputedStyle(first.cells[0], '::before').borderRightWidth).toBe('4px');

    // In de eindkolom staat de pijl aan de binnenkant.
    const amount = canvas.getByRole('button', { name: 'Bedrag' });

    await expect(getComputedStyle(amount, '::after').order).toBe('-1');
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(tableCss, {
        caption: 'Tokens die de CSS van de tabel gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de tabel gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(tableCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...$.parameters?.docs?.source}}}})))()}export{X as a,z as c,W as d,$ as f,sn as g,init_table_stories as h,R as i,q as l,I as m,H as n,Y as o,L as p,V as r,B as s,F as t,N as u};