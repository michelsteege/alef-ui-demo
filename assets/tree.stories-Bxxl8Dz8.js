import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import{Et as u,x as d}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as f,f as p,p as m}from"./demo-ZXca7VzM.js";import{_ as ee,g as te,i as ne,r as re,s as ie}from"./token-table-Da4cu57c.js";import{n as ae,t as oe}from"./heading-COH_HhEI.js";import{n as se,t as h}from"./paragraph-Bq8iBLg0.js";import{n as g,t as _}from"./stack-DZzzM-NK.js";import{n as ce,t as le}from"./button-DSy3ZWRm.js";import{n as v,t as y}from"./icon-Y-P_DgLd.js";import{n as b,t as x}from"./row-CCly525W.js";import{a as S,i as C,n as ue,r as de,t as w}from"./tree-ANmKx-nB.js";import{n as T,t as et}from"./tree-Dmg3OTds.js";var E=t({Deep:()=>K,IconsAndMarker:()=>z,Keyboard:()=>H,Lazy:()=>V,Many:()=>Y,Narrow:()=>Z,Practice:()=>X,RightToLeft:()=>q,Standard:()=>N,ToggleOnClick:()=>R,Tokens:()=>Q,__namedExportsOrder:()=>$,default:()=>M}),D,O,k,A,j,open,items,item,toggle,focused,tabStops,pause,rootOf,colorOf,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_tree_stories(){return(init_tree_stories=e((()=>{s(),d(),l(),i(),a(),p(),ee(),ie(),ce(),ae(),v(),se(),b(),g(),ue(),et(),S(),o(),{expect:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j=[{id:`inkomstenbelasting`,label:`Inkomstenbelasting`,children:[{id:`kortingen`,label:`Heffingskortingen`,children:[{id:`algemeen`,label:`Algemene heffingskorting`,text:`Iedereen die belasting betaalt, krijgt deze korting.`},{id:`arbeid`,label:`Arbeidskorting`,changed:!0,text:`Wie werkt, krijgt deze korting op de belasting over het inkomen.`},{id:`ouderen`,label:`Ouderenkorting`,text:`Voor wie de AOW-leeftijd heeft.`}]},{id:`aftrek`,label:`Aftrekposten`,children:[{id:`zorgkosten`,label:`Zorgkosten`},{id:`giften`,label:`Giften`}]}]},{id:`toeslagen`,label:`Toeslagen`,children:[{id:`huur`,label:`Huurtoeslag`},{id:`zorg`,label:`Zorgtoeslag`}]},{id:`begrippen`,label:`Begrippen`}],open=(...e)=>new Set(e),items=e=>Array.from(e.querySelectorAll(`[role="treeitem"]`)),item=(e,t)=>items(e).find(e=>e.querySelector(`.alef-tree__label`).textContent.trim()===t),toggle=(e,t)=>item(e,t).querySelector(`.alef-tree__toggle`),focused=e=>e.ownerDocument.activeElement?.querySelector(`.alef-tree__label`)?.textContent?.trim()??``,tabStops=e=>items(e).filter(e=>e.tabIndex===0).map(e=>e.querySelector(`.alef-tree__label`).textContent.trim()),pause=e=>new Promise(t=>setTimeout(t,e)),rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),colorOf=(e,t)=>r(getComputedStyle(e)[t]),M={title:`Molecules/Tree`,component:w,decorators:[c({imports:[w,de,C,le,oe,y,h,x,_]})],parameters:{...m(`
      <alef-tree label="Regels" [nodes]="nodes" [(selected)]="selected" [(expanded)]="expanded"
        (activate)="open($event)" />
    `)},argTypes:{label:{description:`De toegankelijke naam van de boom. De tekst komt van de app.`},loadingLabel:{description:`De tekst in een regel zolang de kinderen nog laden.`},nodes:{control:!1,description:"De bovenste knopen, elk met `id` en `label`."},toggleOnClick:{control:`boolean`,description:`Een klik op de hele regel van een tak, of Enter, opent of sluit hem ook.`},selected:{control:!1,description:"De `id` van de gekozen regel."},expanded:{control:!1,description:"De `id`’s van de open takken."}},args:{label:`Regels`,loadingLabel:`Laden`,toggleOnClick:!1},render:e=>({props:{label:e.label,loadingLabel:e.loadingLabel,toggleOnClick:e.toggleOnClick,nodes:j,expanded:open(`inkomstenbelasting`,`kortingen`),selected:`arbeid`},template:`
      <alef-tree [label]="label" [loadingLabel]="loadingLabel" [toggleOnClick]="toggleOnClick" [nodes]="nodes" [(selected)]="selected" [(expanded)]="expanded" />
    `})},N={name:`Standaard`,play:async({canvasElement:e})=>{let t=A(e).getByRole(`tree`,{name:`Regels`}),r=item(t,`Arbeidskorting`);await D(items(t)).toHaveLength(8);for(let e of items(t))await D(e.parentElement).toBe(t),await D(e).toHaveAttribute(`aria-selected`,String(e===r));await D(item(t,`Huurtoeslag`)).toBeUndefined(),await D(r).toHaveAttribute(`aria-level`,`3`),await D(r).toHaveAttribute(`aria-posinset`,`2`),await D(r).toHaveAttribute(`aria-setsize`,`3`),await D(r).not.toHaveAttribute(`aria-expanded`),await D(item(t,`Toeslagen`)).toHaveAttribute(`aria-expanded`,`false`),await D(tabStops(t)).toEqual([`Arbeidskorting`]),await D(t.querySelector(`a, button`)).toBeNull();for(let e of[r,toggle(t,`Toeslagen`)])await D(e.getBoundingClientRect().height).toBeGreaterThanOrEqual(24),await D(e.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);let i=colorOf(r,`backgroundColor`);await D(n(colorOf(r,`borderLeftColor`),i)).toBeGreaterThanOrEqual(3),await D(n(colorOf(r,`color`),i)).toBeGreaterThanOrEqual(4.5),await O.click(toggle(t,`Toeslagen`)),await k(()=>D(item(t,`Huurtoeslag`)).toBeVisible()),await D(focused(t)).toBe(`Toeslagen`),await D(item(t,`Toeslagen`)).toHaveAttribute(`aria-selected`,`false`),await D(r).toHaveAttribute(`aria-selected`,`true`),await O.click(item(t,`Huurtoeslag`)),await k(()=>D(item(t,`Huurtoeslag`)).toHaveAttribute(`aria-selected`,`true`)),await D(focused(t)).toBe(`Huurtoeslag`),await D(tabStops(t)).toEqual([`Huurtoeslag`]),await O.keyboard(`{ArrowUp}`);let a=getComputedStyle(item(t,`Toeslagen`));await D(a.outlineStyle).not.toBe(`none`),await D(Number.parseFloat(a.outlineOffset)).toBeLessThan(0)}},P=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 5h6l2 3h10v11H3z" /></svg>`,F=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 19V5h6l2 3h8v3M3 19l3-8h16l-3 8z" /></svg>`,I=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7" /></svg>`,L=`<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6" /></svg>`,R={name:`Openen met een klik op de regel`,parameters:{controls:{disable:!0},...m(`
      <alef-tree label="Regels" toggleOnClick [nodes]="nodes" [(selected)]="selected"
        [(expanded)]="expanded" (activate)="open($event)" />
    `)},render:()=>({props:{nodes:j,expanded:open(`inkomstenbelasting`)},template:`<alef-tree label="Regels die met een klik openen" toggleOnClick [nodes]="nodes" [(expanded)]="expanded" />`}),play:async({canvasElement:e})=>{let t=A(e).getByRole(`tree`),n=item(t,`Toeslagen`),r=n.querySelector(`.alef-tree__label`);await O.click(r),await k(()=>D(n).toHaveAttribute(`aria-expanded`,`true`)),await D(n).toHaveAttribute(`aria-selected`,`true`),await O.click(r),await k(()=>D(n).toHaveAttribute(`aria-expanded`,`false`)),await O.keyboard(`{Enter}`),await k(()=>D(n).toHaveAttribute(`aria-expanded`,`true`)),await O.click(toggle(t,`Inkomstenbelasting`)),await k(()=>D(item(t,`Inkomstenbelasting`)).toHaveAttribute(`aria-expanded`,`false`)),await D(n).toHaveAttribute(`aria-selected`,`true`),await O.click(item(t,`Begrippen`)),await k(()=>D(item(t,`Begrippen`)).toHaveAttribute(`aria-selected`,`true`))}},z={name:`Met iconen en markering`,parameters:{controls:{disable:!0},...m(`
      <alef-tree label="Regels" [nodes]="nodes">
        <ng-template [alef-tree-icon]="nodes" let-node let-expanded="expanded">
          <alef-icon size="sm"><svg>…</svg></alef-icon>
        </ng-template>
        <ng-template [alef-tree-marker]="nodes" let-node>
          @if (node.changed) {
            <alef-icon size="sm" label="gewijzigd"><svg>…</svg></alef-icon>
          }
        </ng-template>
      </alef-tree>
    `)},render:()=>({props:{nodes:j,expanded:open(`inkomstenbelasting`,`kortingen`)},template:`
      <alef-tree label="Regels" [nodes]="nodes" [(expanded)]="expanded">
        <ng-template [alef-tree-icon]="nodes" let-node let-expanded="expanded">
          @if (!node.children) {
            <alef-icon size="sm">${I}</alef-icon>
          } @else if (expanded) {
            <alef-icon size="sm">${F}</alef-icon>
          } @else {
            <alef-icon size="sm">${P}</alef-icon>
          }
        </ng-template>
        <ng-template [alef-tree-marker]="nodes" let-node>
          @if (node.changed) {
            <alef-icon size="sm" label="gewijzigd">${L}</alef-icon>
          }
        </ng-template>
      </alef-tree>
    `}),play:async({canvasElement:e})=>{let t=A(e);await D(t.getByRole(`treeitem`,{name:`Arbeidskorting gewijzigd`})).toBeVisible(),await D(t.getByRole(`treeitem`,{name:`Ouderenkorting`})).toBeVisible();for(let t of e.querySelectorAll(`.alef-tree__icon`))await D(t).toHaveAttribute(`aria-hidden`,`true`)}},B=[{id:`kortingen`,label:`Heffingskortingen`,hasChildren:!0},{id:`begrippen`,label:`Begrippen`}],V={name:`Laden bij openen`,parameters:{controls:{disable:!0},...m(`
      <alef-tree label="Regels" [nodes]="nodes" loadingLabel="Laden" (loadChildren)="load($event)" />
    `)},render:()=>{let e=u(B),t=u(0),load=n=>{t.update(e=>e+1),setTimeout(()=>{let t=[{id:`arbeid`,label:`Arbeidskorting`},{id:`ouderen`,label:`Ouderenkorting`}];e.update(e=>e.map(e=>e.id===n.id?{...e,children:t}:e))},500)};return{props:{nodes:e,requests:t,load},template:`
        <alef-stack gap="sm">
          <alef-tree label="Regels" [nodes]="nodes()" loadingLabel="Laden" (loadChildren)="load($event)" />
          <p alef-paragraph>Aantal keer opgevraagd: <span data-requests>{{ requests() }}</span></p>
        </alef-stack>
      `}},play:async({canvasElement:e})=>{let t=A(e).getByRole(`tree`),n=e.querySelector(`[data-requests]`),branch=()=>item(t,`Heffingskortingen`);await O.click(toggle(t,`Heffingskortingen`)),await k(()=>D(branch()).toHaveAttribute(`aria-busy`,`true`)),await D(branch()).toHaveTextContent(`Laden`),await D(items(t)).toHaveLength(2),await D(n).toHaveTextContent(`1`),await O.keyboard(`{ArrowLeft}`),await k(()=>D(branch()).not.toHaveAttribute(`aria-busy`)),await O.keyboard(`{ArrowRight}`),await k(()=>D(n).toHaveTextContent(`2`)),await k(()=>D(item(t,`Arbeidskorting`)).toBeVisible(),{timeout:3e3}),await D(branch()).not.toHaveAttribute(`aria-busy`),await D(branch()).not.toHaveTextContent(`Laden`),await D(focused(t)).toBe(`Heffingskortingen`)}},H={name:`Toetsenbord`,parameters:{controls:{disable:!0},...m(`
      <alef-tree label="Regels" [nodes]="nodes" [(selected)]="selected" [(expanded)]="expanded"
        (activate)="open($event)" />
    `)},render:()=>{let e=u(j),t=u(void 0),n=u(open()),r=u(``),without=(e,t)=>e.filter(e=>e.id!==t).map(e=>e.children?{...e,children:without(e.children,t)}:e),remove=t=>{let n=t.target.dataset.alefTreeId;e.update(e=>without(e,n))},reverse=()=>e.update(e=>[...e].reverse());return{props:{nodes:e,selected:t,expanded:n,activated:r,remove,reverse,open},template:`
        <alef-stack gap="sm">
          <div><button alef-button type="button" appearance="secondary" (click)="selected.set('toeslagen')">Kies Toeslagen</button></div>
          <alef-tree label="Regels" [nodes]="nodes()" [selected]="selected()" (selectedChange)="selected.set($event)"
            [expanded]="expanded()" (expandedChange)="expanded.set($event)" (activate)="activated.set($event.label)"
            (keydown.delete)="remove($event)" (keydown.f2)="reverse()" (keydown.escape)="expanded.set(open())" />
          <p alef-paragraph>Geopend: <span data-activated>{{ activated() }}</span></p>
          <p alef-paragraph>Pijltjes, Home, End, *, letters, spatie en Enter. Delete haalt een regel weg, F2 draait de volgorde om, Escape sluit alles.</p>
        </alef-stack>
      `}},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`tree`),r=e.querySelector(`[data-activated]`),press=async(e,t)=>{await O.keyboard(e),await k(()=>D(focused(n),`na ${e}`).toBe(t)),await D(tabStops(n)).toEqual([t])},selectedLabels=()=>items(n).filter(e=>e.getAttribute(`aria-selected`)===`true`).map(e=>e.textContent.trim());await D(tabStops(n)).toEqual([`Inkomstenbelasting`]),await O.click(t.getByRole(`button`,{name:`Kies Toeslagen`})),await k(()=>D(tabStops(n)).toEqual([`Toeslagen`])),await O.tab(),await D(focused(n)).toBe(`Toeslagen`),await press(`{Home}`,`Inkomstenbelasting`),await press(`{ArrowUp}`,`Inkomstenbelasting`),await press(`{End}`,`Begrippen`),await press(`{ArrowDown}`,`Begrippen`),await press(`{ArrowUp}`,`Toeslagen`),await press(`{Home}`,`Inkomstenbelasting`),await press(`{ArrowRight}`,`Inkomstenbelasting`),await D(item(n,`Inkomstenbelasting`)).toHaveAttribute(`aria-expanded`,`true`),await press(`{ArrowRight}`,`Heffingskortingen`),await press(`{ArrowDown}`,`Aftrekposten`),await press(`{ArrowLeft}`,`Inkomstenbelasting`),await press(`{ArrowDown}`,`Heffingskortingen`),await press(`*`,`Heffingskortingen`),await k(()=>D(items(n)).toHaveLength(10)),await D(item(n,`Aftrekposten`)).toHaveAttribute(`aria-expanded`,`true`),await D(item(n,`Toeslagen`)).toHaveAttribute(`aria-expanded`,`false`),await press(`{ArrowLeft}`,`Heffingskortingen`),await D(item(n,`Heffingskortingen`)).toHaveAttribute(`aria-expanded`,`false`),await press(`{ArrowRight}`,`Heffingskortingen`),await press(`a`,`Algemene heffingskorting`),await press(`a`,`Arbeidskorting`),await press(`a`,`Aftrekposten`),await pause(600),await press(`A`,`Algemene heffingskorting`),await pause(600),await press(`algemene `,`Algemene heffingskorting`),await D(selectedLabels()).toEqual([`Toeslagen`]),await pause(600),await press(`zorgk`,`Zorgkosten`),await pause(600),await press(` `,`Zorgkosten`),await k(()=>D(selectedLabels()).toEqual([`Zorgkosten`])),await D(r).toHaveTextContent(``),await press(`{ArrowDown}`,`Giften`),await D(selectedLabels()).toEqual([`Zorgkosten`]),await press(`{Enter}`,`Giften`),await k(()=>D(r).toHaveTextContent(`Giften`)),await D(selectedLabels()).toEqual([`Giften`]);let i=!1,listen=e=>{i||=e.defaultPrevented};e.addEventListener(`keydown`,listen),await press(`{Control>}{Home}{/Control}{Alt>}{ArrowUp}{/Alt}{Meta>}a{/Meta}`,`Giften`),await D(i).toBe(!1),await O.keyboard(`{ArrowUp}`),await D(i).toBe(!0),e.removeEventListener(`keydown`,listen),await press(`{ArrowDown}`,`Giften`),await press(`{Escape}`,`Inkomstenbelasting`),await press(`{ArrowRight}`,`Inkomstenbelasting`),await press(`{ArrowDown}`,`Heffingskortingen`),await press(`{ArrowDown}`,`Aftrekposten`),await press(`{ArrowRight}`,`Aftrekposten`),await press(`{ArrowRight}`,`Zorgkosten`),await press(`{ArrowDown}`,`Giften`),await D(selectedLabels()).toEqual([`Giften`]),await press(`{Home}`,`Inkomstenbelasting`),await press(`{F2}`,`Inkomstenbelasting`),await D(items(n)[0]).toHaveTextContent(`Begrippen`),await press(`{F2}`,`Inkomstenbelasting`),await press(`{End}`,`Begrippen`),await press(`{F2}`,`Begrippen`),await press(`{F2}`,`Begrippen`),await press(`{Home}`,`Inkomstenbelasting`),await press(`{ArrowRight}`,`Heffingskortingen`),await press(`{ArrowDown}`,`Aftrekposten`),await press(`{ArrowRight}`,`Zorgkosten`),await press(`{ArrowDown}`,`Giften`),await press(`{Delete}`,`Aftrekposten`),await press(`{End}`,`Begrippen`),await press(`{Delete}`,`Toeslagen`),await O.keyboard(`{Delete}`),await k(()=>D(item(n,`Toeslagen`)).toBeUndefined()),await O.keyboard(`{Home}{Delete}`),await k(()=>D(items(n)).toHaveLength(0)),await D(n).toHaveFocus(),await D(tabStops(n)).toEqual([])}},U=[`Inkomstenbelasting`,`Box 1: werk en woning`,`Heffingskortingen`,`Arbeidskorting`,`Voorwaarden`,`Arbeidsinkomen`,`Loon uit dienstbetrekking`,`Uitzonderingen voor buitenlandse belastingplichtigen`,`Voorlopigeaanslaginkomstenbelastingherinneringsbericht`,`Toelichting bij de uitzondering op de uitzondering`],W=U.reduceRight((e,t,n)=>[{id:`niveau-${n}`,label:t,...e.length?{children:e}:{}}],[]),G=open(...U.map((e,t)=>`niveau-${t}`)),K={name:`Diep en lange labels`,parameters:{controls:{disable:!0},...m(`<alef-tree label="Regels" [nodes]="nodes" [(expanded)]="expanded" />`)},render:()=>({props:{nodes:W,expanded:G},template:`<alef-tree label="Diepe regels" [nodes]="nodes" [(expanded)]="expanded" />`}),play:async({canvasElement:e})=>{let t=A(e).getByRole(`tree`),n=items(t);await D(n).toHaveLength(10),await D(n[9]).toHaveAttribute(`aria-level`,`10`),await D(Number.parseFloat(getComputedStyle(n[1]).paddingLeft)).toBeGreaterThan(Number.parseFloat(getComputedStyle(n[0]).paddingLeft)),await D(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},q={name:`Rechts naar links`,parameters:{controls:{disable:!0},...m(`
      <div dir="rtl">
        <alef-tree label="Regels" [nodes]="nodes" />
      </div>
    `)},render:()=>({props:{nodes:j,expanded:open()},template:`<div dir="rtl"><alef-tree label="Regels van rechts naar links" [nodes]="nodes" [(expanded)]="expanded" /></div>`}),play:async({canvasElement:e})=>{let t=A(e).getByRole(`tree`),n=item(t,`Inkomstenbelasting`);n.focus(),await O.keyboard(`{ArrowLeft}`),await k(()=>D(n).toHaveAttribute(`aria-expanded`,`true`)),await O.keyboard(`{ArrowLeft}`),await D(focused(t)).toBe(`Heffingskortingen`),await O.keyboard(`{ArrowRight}`),await D(focused(t)).toBe(`Inkomstenbelasting`),await O.keyboard(`{ArrowRight}`),await k(()=>D(n).toHaveAttribute(`aria-expanded`,`false`)),await D(toggle(t,`Toeslagen`).getBoundingClientRect().left).toBeGreaterThan(item(t,`Toeslagen`).querySelector(`.alef-tree__label`).getBoundingClientRect().left)}},J=Array.from({length:20},(e,t)=>({id:`groep-${t}`,label:`Hoofdstuk ${t+1}`,children:Array.from({length:100},(e,n)=>({id:`regel-${t}-${n}`,label:`Regel ${t+1}.${n+1}`}))})),Y={name:`Veel items`,parameters:{controls:{disable:!0},...m(`
      <div style="max-block-size: 20rem; overflow: auto">
        <alef-tree label="Regels" [nodes]="nodes" [(expanded)]="expanded" />
      </div>
    `)},render:()=>{let e=u(open());return{props:{nodes:J,expanded:e,open},template:`
        <alef-stack gap="sm">
          <div><button alef-button type="button" appearance="secondary" (click)="expanded.set(open())">Alles sluiten</button></div>
          <div style="max-block-size: 20rem; overflow: auto">
            <alef-tree label="Veel regels" [nodes]="nodes" [expanded]="expanded()" (expandedChange)="expanded.set($event)" />
          </div>
        </alef-stack>
      `}},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`tree`);await D(items(n)).toHaveLength(20),items(n)[0].focus(),await O.keyboard(`*`),await k(()=>D(items(n)).toHaveLength(2020),{timeout:2e4}),await O.keyboard(`{End}`),await D(focused(n)).toBe(`Regel 20.100`),await D(document.activeElement).toHaveAttribute(`aria-posinset`,`100`),await O.keyboard(`{Home}{ArrowDown}`),await D(focused(n)).toBe(`Regel 1.1`),await O.click(t.getByRole(`button`,{name:`Alles sluiten`})),await k(()=>D(items(n)).toHaveLength(20),{timeout:2e4})}},X={name:`In de praktijk`,parameters:{controls:{disable:!0},...m(`
      <alef-row gap="lg">
        <alef-tree label="Regels" [nodes]="nodes" [(selected)]="selected" [(expanded)]="expanded"
          (activate)="rule = $event" />
        <div aria-live="polite">
          <h2 alef-heading appearance="level-4">{{ rule.label }}</h2>
          <p alef-paragraph>{{ rule.text }}</p>
        </div>
      </alef-row>
    `)},render:()=>{let e=u(void 0);return{props:{nodes:j,rule:e,expanded:open(`inkomstenbelasting`,`kortingen`)},template:`
        <alef-row gap="lg">
          <div style="flex: 1 1 14rem; min-inline-size: 0">
            <alef-tree label="Regelverkenner" [nodes]="nodes" [(expanded)]="expanded" (activate)="rule.set($event)" />
          </div>
          <div style="flex: 2 1 16rem; min-inline-size: 0" aria-live="polite">
            @if (rule(); as rule) {
              <h2 alef-heading appearance="level-4">{{ rule.label }}</h2>
              <p alef-paragraph>{{ rule.text ?? 'Deze regel heeft nog geen tekst.' }}</p>
            } @else {
              <p alef-paragraph>Kies een regel.</p>
            }
          </div>
        </alef-row>
      `}},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`tree`);await O.click(item(n,`Arbeidskorting`)),await k(()=>D(t.getByRole(`heading`,{level:2,name:`Arbeidskorting`})).toBeVisible()),await O.keyboard(`{ArrowDown}{Enter}`),await k(()=>D(t.getByRole(`heading`,{level:2,name:`Ouderenkorting`})).toBeVisible())}},Z={name:`Smal`,parameters:{controls:{disable:!0},...m(`<alef-tree label="Regels" [nodes]="nodes" [(expanded)]="expanded" />`)},render:()=>({props:{nodes:W,expanded:G},template:f(`<alef-tree label="Smalle regels" [nodes]="nodes" [(expanded)]="expanded">
        <ng-template alef-tree-icon><alef-icon size="sm">${I}</alef-icon></ng-template>
        <ng-template alef-tree-marker><alef-icon size="sm" label="gewijzigd">${L}</alef-icon></ng-template>
      </alef-tree>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await D(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of items(t))await D(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth),await D(e.querySelector(`.alef-tree__label`).getBoundingClientRect().width).toBeGreaterThanOrEqual(100)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>te(re(T,{caption:`Tokens die de CSS van de tree gebruikt`})),play:async({canvasElement:e})=>{let t=ne(T),n=getComputedStyle(rootOf(e));await D(t.length).toBeGreaterThan(0);for(let e of t)await D(n.getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},$=[`Standard`,`ToggleOnClick`,`IconsAndMarker`,`Lazy`,`Keyboard`,`Deep`,`RightToLeft`,`Many`,`Practice`,`Narrow`,`Tokens`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const tree = within(canvasElement).getByRole('tree', { name: 'Regels' });
    const selected = item(tree, 'Arbeidskorting');

    // Een platte lijst: elke regel staat direct onder de boom, dichte takken niet.
    await expect(items(tree)).toHaveLength(8);
    for (const element of items(tree)) {
      await expect(element.parentElement).toBe(tree);
      await expect(element).toHaveAttribute('aria-selected', String(element === selected));
    }
    await expect(item(tree, 'Huurtoeslag')).toBeUndefined();

    await expect(selected).toHaveAttribute('aria-level', '3');
    await expect(selected).toHaveAttribute('aria-posinset', '2');
    await expect(selected).toHaveAttribute('aria-setsize', '3');
    await expect(selected).not.toHaveAttribute('aria-expanded');
    await expect(item(tree, 'Toeslagen')).toHaveAttribute('aria-expanded', 'false');
    await expect(tabStops(tree)).toEqual(['Arbeidskorting']);
    await expect(tree.querySelector('a, button')).toBeNull();

    // Klikdoelen van minstens 24 bij 24.
    for (const element of [selected, toggle(tree, 'Toeslagen')]) {
      await expect(element.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
      await expect(element.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
    }

    // De gekozen regel heeft een balkje van 3:1 (WCAG 1.4.11) en tekst van 4,5:1.
    const background = colorOf(selected, 'backgroundColor');

    await expect(
      contrastRatio(colorOf(selected, 'borderLeftColor'), background),
    ).toBeGreaterThanOrEqual(3);
    await expect(contrastRatio(colorOf(selected, 'color'), background)).toBeGreaterThanOrEqual(4.5);

    // Het pijltje opent en sluit, zonder te kiezen.
    await userEvent.click(toggle(tree, 'Toeslagen'));
    await waitFor(() => expect(item(tree, 'Huurtoeslag')).toBeVisible());
    await expect(focused(tree)).toBe('Toeslagen');
    await expect(item(tree, 'Toeslagen')).toHaveAttribute('aria-selected', 'false');
    await expect(selected).toHaveAttribute('aria-selected', 'true');

    // Een klik op de regel kiest.
    await userEvent.click(item(tree, 'Huurtoeslag'));
    await waitFor(() => expect(item(tree, 'Huurtoeslag')).toHaveAttribute('aria-selected', 'true'));
    await expect(focused(tree)).toBe('Huurtoeslag');
    await expect(tabStops(tree)).toEqual(['Huurtoeslag']);

    // Met de focus: een ring binnen de regel.
    await userEvent.keyboard('{ArrowUp}');
    const ring = getComputedStyle(item(tree, 'Toeslagen'));

    await expect(ring.outlineStyle).not.toBe('none');
    await expect(Number.parseFloat(ring.outlineOffset)).toBeLessThan(0);
  },
}`,...N.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Openen met een klik op de regel',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-tree label="Regels" toggleOnClick [nodes]="nodes" [(selected)]="selected"
        [(expanded)]="expanded" (activate)="open($event)" />
    \`),
  },
  render: () => ({
    props: { nodes: rules, expanded: open('inkomstenbelasting') },
    template: \`<alef-tree label="Regels die met een klik openen" toggleOnClick [nodes]="nodes" [(expanded)]="expanded" />\`,
  }),
  play: async ({ canvasElement }) => {
    const tree = within(canvasElement).getByRole('tree');
    const branch = item(tree, 'Toeslagen');
    const label = branch.querySelector('.alef-tree__label')!;

    await userEvent.click(label);
    await waitFor(() => expect(branch).toHaveAttribute('aria-expanded', 'true'));
    await expect(branch).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(label);
    await waitFor(() => expect(branch).toHaveAttribute('aria-expanded', 'false'));
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(branch).toHaveAttribute('aria-expanded', 'true'));

    // Het pijltje klapt één keer om en verandert de keuze niet.
    await userEvent.click(toggle(tree, 'Inkomstenbelasting'));
    await waitFor(() =>
      expect(item(tree, 'Inkomstenbelasting')).toHaveAttribute('aria-expanded', 'false'),
    );
    await expect(branch).toHaveAttribute('aria-selected', 'true');

    // Een regel zonder kinderen wordt alleen gekozen.
    await userEvent.click(item(tree, 'Begrippen'));
    await waitFor(() => expect(item(tree, 'Begrippen')).toHaveAttribute('aria-selected', 'true'));
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Met iconen en markering',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-tree label="Regels" [nodes]="nodes">
        <ng-template [alef-tree-icon]="nodes" let-node let-expanded="expanded">
          <alef-icon size="sm"><svg>…</svg></alef-icon>
        </ng-template>
        <ng-template [alef-tree-marker]="nodes" let-node>
          @if (node.changed) {
            <alef-icon size="sm" label="gewijzigd"><svg>…</svg></alef-icon>
          }
        </ng-template>
      </alef-tree>
    \`),
  },
  render: () => ({
    props: { nodes: rules, expanded: open('inkomstenbelasting', 'kortingen') },
    template: \`
      <alef-tree label="Regels" [nodes]="nodes" [(expanded)]="expanded">
        <ng-template [alef-tree-icon]="nodes" let-node let-expanded="expanded">
          @if (!node.children) {
            <alef-icon size="sm">\${ruleIcon}</alef-icon>
          } @else if (expanded) {
            <alef-icon size="sm">\${openFolderIcon}</alef-icon>
          } @else {
            <alef-icon size="sm">\${folderIcon}</alef-icon>
          }
        </ng-template>
        <ng-template [alef-tree-marker]="nodes" let-node>
          @if (node.changed) {
            <alef-icon size="sm" label="gewijzigd">\${dot}</alef-icon>
          }
        </ng-template>
      </alef-tree>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // De markering telt mee in de naam, het icoon vooraan niet.
    await expect(canvas.getByRole('treeitem', { name: 'Arbeidskorting gewijzigd' })).toBeVisible();
    await expect(canvas.getByRole('treeitem', { name: 'Ouderenkorting' })).toBeVisible();

    for (const icon of canvasElement.querySelectorAll('.alef-tree__icon')) {
      await expect(icon).toHaveAttribute('aria-hidden', 'true');
    }
  },
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Laden bij openen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-tree label="Regels" [nodes]="nodes" loadingLabel="Laden" (loadChildren)="load($event)" />
    \`),
  },
  render: () => {
    const nodes = signal(lazyRules);
    const requests = signal(0);
    const load = (node: Rule): void => {
      requests.update((count) => count + 1);
      setTimeout(() => {
        const children = [
          { id: 'arbeid', label: 'Arbeidskorting' },
          { id: 'ouderen', label: 'Ouderenkorting' },
        ];

        nodes.update((all) =>
          all.map((other) => (other.id === node.id ? { ...other, children } : other)),
        );
      }, 500);
    };

    return {
      props: { nodes, requests, load },
      template: \`
        <alef-stack gap="sm">
          <alef-tree label="Regels" [nodes]="nodes()" loadingLabel="Laden" (loadChildren)="load($event)" />
          <p alef-paragraph>Aantal keer opgevraagd: <span data-requests>{{ requests() }}</span></p>
        </alef-stack>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const tree = within(canvasElement).getByRole('tree');
    const requests = canvasElement.querySelector('[data-requests]')!;
    const branch = (): HTMLElement => item(tree, 'Heffingskortingen');

    await userEvent.click(toggle(tree, 'Heffingskortingen'));
    await waitFor(() => expect(branch()).toHaveAttribute('aria-busy', 'true'));
    await expect(branch()).toHaveTextContent('Laden');
    await expect(items(tree)).toHaveLength(2);

    // Dicht en weer open: een keer opvragen per keer openen.
    await expect(requests).toHaveTextContent('1');
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(branch()).not.toHaveAttribute('aria-busy'));
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(requests).toHaveTextContent('2'));

    await waitFor(() => expect(item(tree, 'Arbeidskorting')).toBeVisible(), { timeout: 3000 });
    await expect(branch()).not.toHaveAttribute('aria-busy');
    await expect(branch()).not.toHaveTextContent('Laden');
    await expect(focused(tree)).toBe('Heffingskortingen');
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Toetsenbord',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-tree label="Regels" [nodes]="nodes" [(selected)]="selected" [(expanded)]="expanded"
        (activate)="open($event)" />
    \`),
  },
  render: () => {
    const nodes = signal(rules);
    const selected = signal<string | undefined>(undefined);
    const expanded = signal(open());
    const activated = signal('');
    const without = (all: readonly Rule[], id: string | undefined): readonly Rule[] =>
      all
        .filter((node) => node.id !== id)
        .map((node) => (node.children ? { ...node, children: without(node.children, id) } : node));
    // Delete haalt de regel met de focus weg, Escape sluit alles: beide doet de app.
    const remove = (event: Event): void => {
      const id = (event.target as HTMLElement).dataset['alefTreeId'];

      nodes.update((all) => without(all, id));
    };

    const reverse = (): void => nodes.update((all) => [...all].reverse());

    return {
      props: { nodes, selected, expanded, activated, remove, reverse, open },
      template: \`
        <alef-stack gap="sm">
          <div><button alef-button type="button" appearance="secondary" (click)="selected.set('toeslagen')">Kies Toeslagen</button></div>
          <alef-tree label="Regels" [nodes]="nodes()" [selected]="selected()" (selectedChange)="selected.set($event)"
            [expanded]="expanded()" (expandedChange)="expanded.set($event)" (activate)="activated.set($event.label)"
            (keydown.delete)="remove($event)" (keydown.f2)="reverse()" (keydown.escape)="expanded.set(open())" />
          <p alef-paragraph>Geopend: <span data-activated>{{ activated() }}</span></p>
          <p alef-paragraph>Pijltjes, Home, End, *, letters, spatie en Enter. Delete haalt een regel weg, F2 draait de volgorde om, Escape sluit alles.</p>
        </alef-stack>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tree = canvas.getByRole('tree');
    const activated = canvasElement.querySelector('[data-activated]')!;
    const press = async (keys: string, expected: string): Promise<void> => {
      await userEvent.keyboard(keys);
      await waitFor(() => expect(focused(tree), \`na \${keys}\`).toBe(expected));
      await expect(tabStops(tree)).toEqual([expected]);
    };
    const selectedLabels = (): string[] =>
      items(tree)
        .filter((element) => element.getAttribute('aria-selected') === 'true')
        .map((element) => element.textContent!.trim());

    // Een Tab-stop, en die volgt een keuze van buiten.
    await expect(tabStops(tree)).toEqual(['Inkomstenbelasting']);
    await userEvent.click(canvas.getByRole('button', { name: 'Kies Toeslagen' }));
    await waitFor(() => expect(tabStops(tree)).toEqual(['Toeslagen']));
    await userEvent.tab();
    await expect(focused(tree)).toBe('Toeslagen');

    await press('{Home}', 'Inkomstenbelasting');
    await press('{ArrowUp}', 'Inkomstenbelasting');
    await press('{End}', 'Begrippen');
    await press('{ArrowDown}', 'Begrippen');
    await press('{ArrowUp}', 'Toeslagen');
    await press('{Home}', 'Inkomstenbelasting');

    // Rechts: openen, dan naar het eerste kind. Links: sluiten, anders naar de ouder.
    await press('{ArrowRight}', 'Inkomstenbelasting');
    await expect(item(tree, 'Inkomstenbelasting')).toHaveAttribute('aria-expanded', 'true');
    await press('{ArrowRight}', 'Heffingskortingen');
    await press('{ArrowDown}', 'Aftrekposten');
    await press('{ArrowLeft}', 'Inkomstenbelasting');

    // * opent alle takken op hetzelfde niveau onder dezelfde ouder.
    await press('{ArrowDown}', 'Heffingskortingen');
    await press('*', 'Heffingskortingen');
    await waitFor(() => expect(items(tree)).toHaveLength(10));
    await expect(item(tree, 'Aftrekposten')).toHaveAttribute('aria-expanded', 'true');
    await expect(item(tree, 'Toeslagen')).toHaveAttribute('aria-expanded', 'false');
    await press('{ArrowLeft}', 'Heffingskortingen');
    await expect(item(tree, 'Heffingskortingen')).toHaveAttribute('aria-expanded', 'false');
    await press('{ArrowRight}', 'Heffingskortingen');

    // Letters: vanaf de volgende regel, dezelfde letter gaat door en rondom.
    await press('a', 'Algemene heffingskorting');
    await press('a', 'Arbeidskorting');
    await press('a', 'Aftrekposten');
    await pause(600);
    await press('A', 'Algemene heffingskorting');
    await pause(600);
    // Meer letters kort na elkaar zoeken samen, met de spatie erin.
    await press('algemene ', 'Algemene heffingskorting');
    await expect(selectedLabels()).toEqual(['Toeslagen']);
    await pause(600);
    await press('zorgk', 'Zorgkosten');
    await pause(600);

    // Spatie kiest, Enter kiest en opent.
    await press(' ', 'Zorgkosten');
    await waitFor(() => expect(selectedLabels()).toEqual(['Zorgkosten']));
    await expect(activated).toHaveTextContent('');
    await press('{ArrowDown}', 'Giften');
    await expect(selectedLabels()).toEqual(['Zorgkosten']);
    await press('{Enter}', 'Giften');
    await waitFor(() => expect(activated).toHaveTextContent('Giften'));
    await expect(selectedLabels()).toEqual(['Giften']);

    // Met Ctrl, Alt of Meta doet de boom niets.
    let prevented = false;
    const listen = (event: KeyboardEvent): void => {
      prevented ||= event.defaultPrevented;
    };

    canvasElement.addEventListener('keydown', listen);
    await press('{Control>}{Home}{/Control}{Alt>}{ArrowUp}{/Alt}{Meta>}a{/Meta}', 'Giften');
    await expect(prevented).toBe(false);
    await userEvent.keyboard('{ArrowUp}');
    await expect(prevented).toBe(true);
    canvasElement.removeEventListener('keydown', listen);

    // Alles dicht: de focus gaat naar de voorouder die er nog is, de keuze blijft.
    await press('{ArrowDown}', 'Giften');
    await press('{Escape}', 'Inkomstenbelasting');
    await press('{ArrowRight}', 'Inkomstenbelasting');
    await press('{ArrowDown}', 'Heffingskortingen');
    await press('{ArrowDown}', 'Aftrekposten');
    await press('{ArrowRight}', 'Aftrekposten');
    await press('{ArrowRight}', 'Zorgkosten');
    await press('{ArrowDown}', 'Giften');
    await expect(selectedLabels()).toEqual(['Giften']);

    // Nieuwe volgorde: de focus blijft op dezelfde regel, ook als die in de pagina verplaatst.
    await press('{Home}', 'Inkomstenbelasting');
    await press('{F2}', 'Inkomstenbelasting');
    await expect(items(tree)[0]).toHaveTextContent('Begrippen');
    await press('{F2}', 'Inkomstenbelasting');
    await press('{End}', 'Begrippen');
    await press('{F2}', 'Begrippen');
    await press('{F2}', 'Begrippen');
    await press('{Home}', 'Inkomstenbelasting');
    await press('{ArrowRight}', 'Heffingskortingen');
    await press('{ArrowDown}', 'Aftrekposten');
    await press('{ArrowRight}', 'Zorgkosten');
    await press('{ArrowDown}', 'Giften');

    // Een verwijderde regel: de focus gaat naar de ouder, en zonder ouder naar een buur.
    await press('{Delete}', 'Aftrekposten');
    await press('{End}', 'Begrippen');
    await press('{Delete}', 'Toeslagen');

    // Ook de laatste regel weg: de focus blijft in de boom, zonder Tab-stop.
    await userEvent.keyboard('{Delete}');
    await waitFor(() => expect(item(tree, 'Toeslagen')).toBeUndefined());
    await userEvent.keyboard('{Home}{Delete}');
    await waitFor(() => expect(items(tree)).toHaveLength(0));
    await expect(tree).toHaveFocus();
    await expect(tabStops(tree)).toEqual([]);
  },
}`,...H.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Diep en lange labels',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-tree label="Regels" [nodes]="nodes" [(expanded)]="expanded" />\`),
  },
  render: () => ({
    props: { nodes: deep, expanded: allDeep },
    template: \`<alef-tree label="Diepe regels" [nodes]="nodes" [(expanded)]="expanded" />\`,
  }),
  play: async ({ canvasElement }) => {
    const tree = within(canvasElement).getByRole('tree');
    const lines = items(tree);

    await expect(lines).toHaveLength(10);
    await expect(lines[9]).toHaveAttribute('aria-level', '10');
    await expect(Number.parseFloat(getComputedStyle(lines[1]).paddingLeft)).toBeGreaterThan(
      Number.parseFloat(getComputedStyle(lines[0]).paddingLeft),
    );
    await expect(tree.scrollWidth).toBeLessThanOrEqual(tree.clientWidth);
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Rechts naar links',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <div dir="rtl">
        <alef-tree label="Regels" [nodes]="nodes" />
      </div>
    \`),
  },
  render: () => ({
    props: { nodes: rules, expanded: open() },
    template: \`<div dir="rtl"><alef-tree label="Regels van rechts naar links" [nodes]="nodes" [(expanded)]="expanded" /></div>\`,
  }),
  play: async ({ canvasElement }) => {
    const tree = within(canvasElement).getByRole('tree');
    const first = item(tree, 'Inkomstenbelasting');

    first.focus();
    // Links en rechts wisselen.
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(first).toHaveAttribute('aria-expanded', 'true'));
    await userEvent.keyboard('{ArrowLeft}');
    await expect(focused(tree)).toBe('Heffingskortingen');
    await userEvent.keyboard('{ArrowRight}');
    await expect(focused(tree)).toBe('Inkomstenbelasting');
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(first).toHaveAttribute('aria-expanded', 'false'));

    // Het pijltje staat rechts.
    await expect(toggle(tree, 'Toeslagen').getBoundingClientRect().left).toBeGreaterThan(
      item(tree, 'Toeslagen').querySelector('.alef-tree__label')!.getBoundingClientRect().left,
    );
  },
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Veel items',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <div style="max-block-size: 20rem; overflow: auto">
        <alef-tree label="Regels" [nodes]="nodes" [(expanded)]="expanded" />
      </div>
    \`),
  },
  render: () => {
    const expanded = signal(open());

    return {
      props: { nodes: many, expanded, open },
      template: \`
        <alef-stack gap="sm">
          <div><button alef-button type="button" appearance="secondary" (click)="expanded.set(open())">Alles sluiten</button></div>
          <div style="max-block-size: 20rem; overflow: auto">
            <alef-tree label="Veel regels" [nodes]="nodes" [expanded]="expanded()" (expandedChange)="expanded.set($event)" />
          </div>
        </alef-stack>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tree = canvas.getByRole('tree');

    await expect(items(tree)).toHaveLength(20);
    items(tree)[0].focus();
    await userEvent.keyboard('*');
    await waitFor(() => expect(items(tree)).toHaveLength(2020), { timeout: 20000 });
    await userEvent.keyboard('{End}');
    await expect(focused(tree)).toBe('Regel 20.100');
    await expect(document.activeElement).toHaveAttribute('aria-posinset', '100');
    await userEvent.keyboard('{Home}{ArrowDown}');
    await expect(focused(tree)).toBe('Regel 1.1');

    await userEvent.click(canvas.getByRole('button', { name: 'Alles sluiten' }));
    await waitFor(() => expect(items(tree)).toHaveLength(20), { timeout: 20000 });
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-row gap="lg">
        <alef-tree label="Regels" [nodes]="nodes" [(selected)]="selected" [(expanded)]="expanded"
          (activate)="rule = $event" />
        <div aria-live="polite">
          <h2 alef-heading appearance="level-4">{{ rule.label }}</h2>
          <p alef-paragraph>{{ rule.text }}</p>
        </div>
      </alef-row>
    \`),
  },
  render: () => {
    const rule = signal<Rule | undefined>(undefined);

    return {
      props: { nodes: rules, rule, expanded: open('inkomstenbelasting', 'kortingen') },
      template: \`
        <alef-row gap="lg">
          <div style="flex: 1 1 14rem; min-inline-size: 0">
            <alef-tree label="Regelverkenner" [nodes]="nodes" [(expanded)]="expanded" (activate)="rule.set($event)" />
          </div>
          <div style="flex: 2 1 16rem; min-inline-size: 0" aria-live="polite">
            @if (rule(); as rule) {
              <h2 alef-heading appearance="level-4">{{ rule.label }}</h2>
              <p alef-paragraph>{{ rule.text ?? 'Deze regel heeft nog geen tekst.' }}</p>
            } @else {
              <p alef-paragraph>Kies een regel.</p>
            }
          </div>
        </alef-row>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tree = canvas.getByRole('tree');

    await userEvent.click(item(tree, 'Arbeidskorting'));
    await waitFor(() =>
      expect(canvas.getByRole('heading', { level: 2, name: 'Arbeidskorting' })).toBeVisible(),
    );
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await waitFor(() =>
      expect(canvas.getByRole('heading', { level: 2, name: 'Ouderenkorting' })).toBeVisible(),
    );
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-tree label="Regels" [nodes]="nodes" [(expanded)]="expanded" />\`),
  },
  render: () => ({
    props: { nodes: deep, expanded: allDeep },
    template: demoFrame(
      \`<alef-tree label="Smalle regels" [nodes]="nodes" [(expanded)]="expanded">
        <ng-template alef-tree-icon><alef-icon size="sm">\${ruleIcon}</alef-icon></ng-template>
        <ng-template alef-tree-marker><alef-icon size="sm" label="gewijzigd">\${dot}</alef-icon></ng-template>
      </alef-tree>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const line of items(frame)) {
      await expect(line.scrollWidth).toBeLessThanOrEqual(line.clientWidth);
      // Ook op het diepste niveau houdt het label bruikbare ruimte.
      await expect(
        line.querySelector('.alef-tree__label')!.getBoundingClientRect().width,
      ).toBeGreaterThanOrEqual(100);
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(componentTokenTable(treeCss, { caption: 'Tokens die de CSS van de tree gebruikt' })),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(treeCss);
    const style = getComputedStyle(rootOf(canvasElement));

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(style.getPropertyValue(token.name).trim(), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{Y as a,q as c,Q as d,init_tree_stories as f,V as i,N as l,z as n,Z as o,E as p,H as r,X as s,K as t,R as u};