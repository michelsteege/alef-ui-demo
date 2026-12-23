import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as ee}from"./runtime-CkPBUXtT.js";import{i as te,t as ne}from"./dist-G6f_Z9H8.js";import{B as s,D as c,Et as l,F as re,L as ie,M as ae,P as oe,Qt as se,S as u,T as d,Tt as f,U as p,Y as ce,Z as le,g as ue,h as de,k as m,mt as et,p as h,rn as tt,w as g,x as nt}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as rt,f as it,p as _}from"./demo-ZXca7VzM.js";import{_ as at,g as ot,i as st,r as ct,s as lt}from"./token-table-Da4cu57c.js";import{n as ut,t as dt}from"./paragraph-Bq8iBLg0.js";import{n as en,t as tn}from"./stack-DZzzM-NK.js";import{n as nn,t as rn}from"./button-DSy3ZWRm.js";import{n as an,t as on}from"./tree-ANmKx-nB.js";import{n as v,t as sn}from"./split-panel-BMV95ETM.js";var y;function init_split_panel(){return(init_split_panel=e((()=>{y=`.alef-split-panel{box-sizing:border-box;contain:inline-size;contain-intrinsic-inline-size:var(--alef-column-2xl);flex-direction:row;block-size:100%;min-block-size:0;inline-size:100%;min-inline-size:0;display:flex;overflow:hidden}.alef-split-panel--vertical{contain:size;contain-intrinsic-block-size:var(--alef-column-lg);flex-direction:column}.alef-split-panel--stacked{flex-direction:column}.alef-split-panel>.alef-split-panel__pane{flex:1 1 0;min-block-size:0;min-inline-size:0;overflow:auto}.alef-split-panel>.alef-split-panel__pane--primary{flex-grow:0}.alef-split-panel--stacked>.alef-split-panel__pane{flex:auto}.alef-split-panel>.alef-split-panel__pane--hidden{display:none}.alef-split-panel>.alef-split-panel__pane:focus-visible{outline:var(--basis-focus-outline-width) var(--basis-focus-outline-style) var(--basis-focus-outline-color);outline-offset:calc(-1 * var(--basis-focus-outline-width))}.alef-split-panel>.alef-split-panel__handle{cursor:col-resize;touch-action:none;-webkit-user-select:none;user-select:none;flex:none;inline-size:max(1.5rem,24px);position:relative}.alef-split-panel--vertical>.alef-split-panel__handle{cursor:row-resize;block-size:max(1.5rem,24px);inline-size:auto}.alef-split-panel--stacked>.alef-split-panel__handle{display:none}.alef-split-panel>.alef-split-panel__handle:before,.alef-split-panel>.alef-split-panel__handle:after{content:"";margin:auto;position:absolute;inset:0}.alef-split-panel>.alef-split-panel__handle:before{border-inline-start:var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);inline-size:0}.alef-split-panel>.alef-split-panel__handle:after{border-inline-start:.25rem solid var(--basis-color-default-color-subtle);border-radius:var(--basis-border-radius-sm);block-size:2rem;inline-size:0}.alef-split-panel--vertical>.alef-split-panel__handle:before{border-inline-start:0;border-block-start:var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);block-size:0;inline-size:auto}.alef-split-panel--vertical>.alef-split-panel__handle:after{border-inline-start:0;border-block-start:.25rem solid var(--basis-color-default-color-subtle);block-size:0;inline-size:2rem}.alef-split-panel--horizontal>.alef-split-panel__handle:hover:before,.alef-split-panel--horizontal.alef-split-panel--dragging>.alef-split-panel__handle:before{border-inline-start-width:var(--basis-border-width-lg)}.alef-split-panel--vertical>.alef-split-panel__handle:hover:before,.alef-split-panel--vertical.alef-split-panel--dragging>.alef-split-panel__handle:before{border-block-start-width:var(--basis-border-width-lg)}.alef-split-panel>.alef-split-panel__handle:hover:before,.alef-split-panel>.alef-split-panel__handle:hover:after,.alef-split-panel.alef-split-panel--dragging>.alef-split-panel__handle:before,.alef-split-panel.alef-split-panel--dragging>.alef-split-panel__handle:after{border-color:var(--basis-color-selected-border-default)}.alef-split-panel>.alef-split-panel__handle:focus-visible{background-color:var(--basis-focus-background-color);outline:var(--basis-focus-outline-width) var(--basis-focus-outline-style) var(--basis-focus-outline-color);outline-offset:calc(-1 * var(--basis-focus-outline-width))}.alef-split-panel>.alef-split-panel__handle:focus-visible:before,.alef-split-panel>.alef-split-panel__handle:focus-visible:after{border-color:var(--basis-focus-color)}.alef-split-panel--dragging{cursor:col-resize;-webkit-user-select:none;user-select:none}.alef-split-panel--vertical.alef-split-panel--dragging{cursor:row-resize}@media (forced-colors:active){.alef-split-panel>.alef-split-panel__handle:before,.alef-split-panel>.alef-split-panel__handle:after{border-color:canvastext}.alef-split-panel>.alef-split-panel__handle:hover:before,.alef-split-panel>.alef-split-panel__handle:hover:after,.alef-split-panel.alef-split-panel--dragging>.alef-split-panel__handle:before,.alef-split-panel.alef-split-panel--dragging>.alef-split-panel__handle:after,.alef-split-panel>.alef-split-panel__handle:focus-visible:before,.alef-split-panel>.alef-split-panel__handle:focus-visible:after{border-color:highlight}}`})))()}var b,x,S,handlePx,C,clamp,round,w,T;function init_split_panel$1(){return(init_split_panel$1=e((()=>{tt(),init_split_panel(),nt(),b=4,x=1,S=4,handlePx=e=>Math.max(24,1.5*e),C=`a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,iframe,audio[controls],video[controls],[contenteditable]:not([contenteditable="false"]),[tabindex]:not([tabindex="-1"])`,clamp=(e,t,n)=>Math.min(Math.max(e,t),n),round=e=>Math.round(e*100)/100,w=0,T=class SplitPanel{label=u.required();size=g(16);min=u(10,{transform:d});max=u(40,{transform:d});minOther=u(20,{transform:d});primary=u(`start`);orientation=u(`horizontal`);collapsible=u(!1,{transform:ue});collapsed=g(!1);startLabel=u(``);endLabel=u(``);id=`alef-split-panel-${++w}`;dragging=l(!1);startScrolls=l(!1);endScrolls=l(!1);box=l(void 0);stacked=m(()=>{let e=this.box();return this.orientation()===`horizontal`&&!!e?.inline&&e.inline<(this.min()+this.minOther())*e.rem+handlePx(e.rem)});hidden=m(()=>this.collapsed()&&!this.stacked());range=m(()=>{let e=this.min(),t=Math.max(this.max(),e),n=this.box(),r=this.orientation()===`horizontal`?n?.inline:n?.block;if(!n||!r)return{lower:e,upper:t};let i=Math.max(r-handlePx(n.rem),0)/n.rem,a=this.minOther();if(i<e+a){let t=i*e/(e+a||1);return{lower:t,upper:t}}return{lower:e,upper:Math.min(t,i-a)}});shown=m(()=>{let{lower:e,upper:t}=this.range();return clamp(this.size(),e,t)});basis=m(()=>this.stacked()?null:`${this.shown()}rem`);valueNow=m(()=>{let{lower:e,upper:t}=this.range();return this.collapsed()?0:t<=e?100:Math.round((this.shown()-e)/(t-e)*100)});handle=c.required(`handle`);startPane=c.required(`startPane`);endPane=c.required(`endPane`);host=f(ie).nativeElement;initialSize=0;drag=null;ignoreClick=!1;focusedPane;stopEscape;constructor(){let e=f(et);le(()=>{this.watchSize(e),this.watchPane(this.startPane().nativeElement,this.startScrolls,e),this.watchPane(this.endPane().nativeElement,this.endScrolls,e)}),de(()=>{this.hidden()&&ae(()=>{let e=this.primary(),t=(e===`start`?this.startPane():this.endPane()).nativeElement,n=t.ownerDocument.activeElement;(t.contains(n)||this.focusedPane===e&&n===t.ownerDocument.body)&&this.handle().nativeElement.focus()})}),e.onDestroy(()=>this.stopEscape?.())}ngOnInit(){this.initialSize=this.size()}onPaneFocusin(e){this.focusedPane=e}onPaneFocusout(e){let t=e.currentTarget;!t.contains(e.relatedTarget)&&t.getClientRects().length&&(this.focusedPane=void 0)}onKeydown(e){e.ctrlKey||e.altKey||e.metaKey||(this.drag||(this.ignoreClick=!1),this.handleKey(e)&&e.preventDefault())}onPointerdown(e){if(e.button!==0||!e.isPrimary||this.drag)return;let t=this.handle().nativeElement,n=t.ownerDocument.defaultView;this.ignoreClick=!1,this.drag={pointerId:e.pointerId,position:this.position(e),size:this.size(),collapsed:this.collapsed(),shown:this.collapsed()?0:this.shown(),sign:this.growthSign(),rem:parseFloat(n.getComputedStyle(t.ownerDocument.documentElement).fontSize),moved:!1};try{t.setPointerCapture(e.pointerId)}catch{}let onKey=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.cancelDrag())};t.ownerDocument.addEventListener(`keydown`,onKey,!0),this.stopEscape=()=>t.ownerDocument.removeEventListener(`keydown`,onKey,!0)}onPointermove(e){let t=this.drag;if(!t||e.pointerId!==t.pointerId)return;let n=this.position(e)-t.position;if(!t.moved&&Math.abs(n)<b)return;t.moved=!0,this.ignoreClick=!0,this.dragging.set(!0);let r=t.shown+n*t.sign/t.rem,{lower:i,upper:a}=this.range();this.collapsible()&&r<i/2?(this.collapsed.set(!0),this.size.set(t.size)):(this.collapsed.set(!1),this.resize(clamp(r,i,a)))}onPointerup(e){this.drag&&e.pointerId===this.drag.pointerId&&this.endDrag()}onPointercancel(e){this.drag&&e.pointerId===this.drag.pointerId&&this.cancelDrag()}onClick(){if(this.ignoreClick){this.ignoreClick=!1;return}if(this.collapsed()){this.collapsed.set(!1);return}let{lower:e,upper:t}=this.range(),n=[...new Set([clamp(this.initialSize,e,t),t,e].map(round))],r=n.indexOf(round(this.shown()));this.resize(n[(r+1)%n.length])}handleKey(e){let{lower:t,upper:n}=this.range();if(e.key===`Enter`)return this.collapsible()?(this.collapsed.update(e=>!e),!0):!1;if(e.key===`Home`||e.key===`End`){let r=this.collapsed();return this.collapsed.set(!1),this.resize(e.key===`Home`?t:n)||r}let[r,i]=this.orientation()===`horizontal`?[`ArrowLeft`,`ArrowRight`]:[`ArrowUp`,`ArrowDown`];if(e.key!==r&&e.key!==i)return!1;let a=(e.key===i?1:-1)*this.growthSign();if(this.collapsed())return a<0?!1:(this.collapsed.set(!1),!0);let o=e.shiftKey?S:x;return this.resize(clamp(this.shown()+a*o,t,n))}resize(e){return round(e)!==round(this.shown())&&(this.size.set(round(e)),!0)}growthSign(){let e=this.primary()===`start`?1:-1;return this.orientation()===`horizontal`&&this.host.ownerDocument.defaultView.getComputedStyle(this.host).direction===`rtl`?-e:e}position(e){return this.orientation()===`horizontal`?e.clientX:e.clientY}cancelDrag(){let e=this.drag;e&&(this.ignoreClick=!0,e.moved&&(this.size.set(e.size),this.collapsed.set(e.collapsed)),this.endDrag())}endDrag(){let e=this.drag,t=this.handle().nativeElement;this.drag=null,this.dragging.set(!1),this.stopEscape?.(),t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId)}watchSize(e){let t=this.host.ownerDocument.defaultView,measure=()=>{let e=this.host.getBoundingClientRect(),n=parseFloat(t.getComputedStyle(this.host.ownerDocument.documentElement).fontSize),r=this.host.clientWidth||e.width,i=this.host.clientHeight||e.height;this.box.set({inline:r,block:i,rem:n})},n=new ResizeObserver(measure);n.observe(this.host),n.observe(this.handle().nativeElement),e.onDestroy(()=>n.disconnect())}watchPane(e,t,n){let measure=()=>t.set((e.scrollHeight-e.clientHeight>1||e.scrollWidth-e.clientWidth>1)&&!Array.from(e.querySelectorAll(C)).some(e=>e.checkVisibility())),r=e.ownerDocument.defaultView,i=0,schedule=()=>{i||=r.requestAnimationFrame(()=>{i=0,measure()})},a=new ResizeObserver(schedule),observe=()=>{a.disconnect(),a.observe(e),Array.from(e.children).forEach(e=>a.observe(e))},o=new MutationObserver(t=>{t.some(t=>t.target===e)&&observe(),schedule()});observe(),o.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`tabindex`,`disabled`,`href`,`hidden`,`contenteditable`]}),n.onDestroy(()=>{r.cancelAnimationFrame(i),a.disconnect(),o.disconnect()})}static ctorParameters=()=>[];static propDecorators={label:[{type:s,args:[{isSignal:!0,alias:`label`,required:!0}]}],size:[{type:s,args:[{isSignal:!0,alias:`size`,required:!1}]},{type:p,args:[`sizeChange`]}],min:[{type:s,args:[{isSignal:!0,alias:`min`,required:!1}]}],max:[{type:s,args:[{isSignal:!0,alias:`max`,required:!1}]}],minOther:[{type:s,args:[{isSignal:!0,alias:`minOther`,required:!1}]}],primary:[{type:s,args:[{isSignal:!0,alias:`primary`,required:!1}]}],orientation:[{type:s,args:[{isSignal:!0,alias:`orientation`,required:!1}]}],collapsible:[{type:s,args:[{isSignal:!0,alias:`collapsible`,required:!1}]}],collapsed:[{type:s,args:[{isSignal:!0,alias:`collapsed`,required:!1}]},{type:p,args:[`collapsedChange`]}],startLabel:[{type:s,args:[{isSignal:!0,alias:`startLabel`,required:!1}]}],endLabel:[{type:s,args:[{isSignal:!0,alias:`endLabel`,required:!1}]}],handle:[{type:h,args:[`handle`,{isSignal:!0}]}],startPane:[{type:h,args:[`startPane`,{isSignal:!0}]}],endPane:[{type:h,args:[`endPane`,{isSignal:!0}]}]}},T=se([re({selector:`alef-split-panel`,standalone:!0,changeDetection:oe.OnPush,encapsulation:ce.None,template:`
    <div
      #startPane
      class="alef-split-panel__pane"
      [class.alef-split-panel__pane--primary]="primary() === 'start'"
      [class.alef-split-panel__pane--hidden]="hidden() && primary() === 'start'"
      [id]="id + '-start'"
      [style.flex-basis]="primary() === 'start' ? basis() : null"
      [attr.tabindex]="startScrolls() ? 0 : null"
      [attr.role]="startScrolls() && startLabel() ? 'group' : null"
      [attr.aria-label]="startScrolls() && startLabel() ? startLabel() : null"
      (focusin)="onPaneFocusin('start')"
      (focusout)="onPaneFocusout($event)"
    >
      <ng-content select="[alef-split-start]" />
    </div>
    <div
      #handle
      class="alef-split-panel__handle"
      role="separator"
      tabindex="0"
      [attr.aria-label]="label()"
      [attr.aria-controls]="id + '-' + primary()"
      [attr.aria-orientation]="orientation() === 'horizontal' ? 'vertical' : 'horizontal'"
      aria-valuemin="0"
      aria-valuemax="100"
      [attr.aria-valuenow]="valueNow()"
      (keydown)="onKeydown($event)"
      (pointerdown)="onPointerdown($event)"
      (pointermove)="onPointermove($event)"
      (pointerup)="onPointerup($event)"
      (pointercancel)="onPointercancel($event)"
      (lostpointercapture)="onPointerup($event)"
      (click)="onClick()"
    ></div>
    <div
      #endPane
      class="alef-split-panel__pane"
      [class.alef-split-panel__pane--primary]="primary() === 'end'"
      [class.alef-split-panel__pane--hidden]="hidden() && primary() === 'end'"
      [id]="id + '-end'"
      [style.flex-basis]="primary() === 'end' ? basis() : null"
      [attr.tabindex]="endScrolls() ? 0 : null"
      [attr.role]="endScrolls() && endLabel() ? 'group' : null"
      [attr.aria-label]="endScrolls() && endLabel() ? endLabel() : null"
      (focusin)="onPaneFocusin('end')"
      (focusout)="onPaneFocusout($event)"
    >
      <ng-content select="[alef-split-end]" />
    </div>
  `,host:{class:`alef-split-panel`,"[class.alef-split-panel--horizontal]":`orientation() === "horizontal"`,"[class.alef-split-panel--vertical]":`orientation() === "vertical"`,"[class.alef-split-panel--stacked]":`stacked()`,"[class.alef-split-panel--dragging]":`dragging()`},styles:[y]})],T)})))()}var cn=t({ClickFromMaximum:()=>q,Clicks:()=>K,Collapsible:()=>I,Dragging:()=>G,EndPrimary:()=>F,EnterWithoutCollapsible:()=>W,FocusOnCollapse:()=>X,Keys:()=>U,Narrow:()=>V,Nested:()=>L,Practice:()=>B,Resizing:()=>J,Rtl:()=>R,ScrollingPane:()=>Q,Standard:()=>N,Tokens:()=>H,Vertical:()=>P,VerticalResizing:()=>Y,__namedExportsOrder:()=>$,default:()=>M}),E,D,O,k,A,j,text,pane,box,panel,rootOf,hostOf,part,handleOf,startOf,endOf,rem,widthRem,heightRem,expectWidth,expectHeight,pointer,drag,click,M,N,P,F,I,L,R,z,B,V,H,tested,model,U,W,G,K,q,J,Y,X,Z,Q,$;function init_split_panel_stories(){return(init_split_panel_stories=e((()=>{ee(),ne(),i(),a(),it(),at(),lt(),nn(),ut(),en(),an(),init_split_panel$1(),sn(),o(),{expect:E,fireEvent:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j=`padding: var(--basis-space-block-sm) var(--basis-space-inline-sm)`,text=e=>`<p alef-paragraph>${e}</p>`,pane=(e,t)=>`<div alef-split-${e} style="${j}">${text(t)}</div>`,box=(e,t=`48rem`,n=`16rem`)=>`<div style="box-sizing: content-box; inline-size: ${t}; max-inline-size: 100%; block-size: ${n}; border: 1px solid var(--basis-color-default-border-subtle)">${e}</div>`,panel=(e,t=`Verkenner`,n=`Editor`)=>`<alef-split-panel ${e}>${pane(`start`,t)}${pane(`end`,n)}</alef-split-panel>`,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),hostOf=e=>e.querySelector(`alef-split-panel`),part=(e,t)=>e.querySelector(`:scope > ${t}`),handleOf=e=>part(e,`.alef-split-panel__handle`),startOf=e=>part(e,`.alef-split-panel__pane:first-child`),endOf=e=>part(e,`.alef-split-panel__pane:last-child`),rem=()=>parseFloat(getComputedStyle(document.documentElement).fontSize),widthRem=e=>e.getBoundingClientRect().width/rem(),heightRem=e=>e.getBoundingClientRect().height/rem(),expectWidth=(e,t)=>k(()=>E(widthRem(e)).toBeCloseTo(t,1)),expectHeight=(e,t)=>k(()=>E(heightRem(e)).toBeCloseTo(t,1)),pointer=(e,t,{x:n=0,y:r=0,button:i=0}={})=>{e.dispatchEvent(new PointerEvent(t,{bubbles:!0,cancelable:!0,pointerId:1,isPrimary:!0,button:i,buttons:t===`pointerup`?0:1,clientX:n,clientY:r}))},drag=(e,t,n=0)=>{pointer(e,`pointerdown`),pointer(e,`pointermove`,{x:t,y:n}),pointer(e,`pointerup`,{x:t,y:n}),D.click(e)},click=e=>drag(e,1),M={title:`Layout/Split panel`,component:T,decorators:[te({imports:[T,rn,dt,tn,on]})],parameters:{..._(`
      <alef-split-panel label="Breedte van de verkenner" [(size)]="size">
        <div alef-split-start>…</div>
        <div alef-split-end>…</div>
      </alef-split-panel>
    `)},argTypes:{label:{description:`De toegankelijke naam van de rand. De tekst komt van de app.`},size:{control:`number`,description:`De maat van het primaire vlak in rem.`},min:{control:`number`,description:`De kleinste maat van het primaire vlak in rem.`},max:{control:`number`,description:`De grootste maat van het primaire vlak in rem.`},minOther:{control:`number`,description:`De ruimte in rem die het andere vlak houdt.`},primary:{control:`inline-radio`,options:[`start`,`end`]},orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},collapsible:{control:`boolean`},collapsed:{control:`boolean`},startLabel:{description:`De naam van het startvlak als het schuift zonder focusbare inhoud.`},endLabel:{description:`De naam van het eindvlak als het schuift zonder focusbare inhoud.`}},args:{label:`Breedte van de verkenner`,size:16,min:10,max:32,minOther:16,primary:`start`,orientation:`horizontal`,collapsible:!1,collapsed:!1},render:e=>({props:{...e},template:box(panel(`[label]="label" [(size)]="size" [min]="min" [max]="max" [minOther]="minOther" [primary]="primary" [orientation]="orientation" [collapsible]="collapsible" [(collapsed)]="collapsed"`))})},N={name:`Standaard`,play:async({canvasElement:e})=>{let t=hostOf(e),i=handleOf(t);await expectWidth(startOf(t),16),await E(i).toHaveAttribute(`role`,`separator`),await E(i).toHaveAttribute(`tabindex`,`0`),await E(i).toHaveAccessibleName(`Breedte van de verkenner`),await E(i).toHaveAttribute(`aria-orientation`,`vertical`),await E(i).toHaveAttribute(`aria-controls`,startOf(t).id),await E(i.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);let a=r(getComputedStyle(i,`::after`).borderLeftColor),o=r(getComputedStyle(document.documentElement).backgroundColor);await E(n(a,o)).toBeGreaterThanOrEqual(3);for(let e of[startOf(t),endOf(t)])await E(getComputedStyle(e).padding).toBe(`0px`),await E(getComputedStyle(e).margin).toBe(`0px`),await E(e).not.toHaveAttribute(`tabindex`)}},P={name:`Verticaal`,parameters:{controls:{disable:!0},..._(`
      <alef-split-panel label="Hoogte van de meldingen" orientation="vertical" primary="end"
        [size]="6" [min]="4" [minOther]="6">
        <div alef-split-start>…</div>
        <div alef-split-end>…</div>
      </alef-split-panel>
    `)},render:()=>({template:box(panel(`label="Hoogte van de meldingen" orientation="vertical" primary="end" [size]="6" [min]="4" [max]="14" [minOther]="6"`,`Editor`,`Meldingen`),`48rem`,`20rem`)}),play:async({canvasElement:e})=>{let t=hostOf(e),n=handleOf(t);await expectHeight(endOf(t),6),await E(n).toHaveAttribute(`aria-orientation`,`horizontal`),await E(n.getBoundingClientRect().height).toBeGreaterThanOrEqual(24),n.focus(),await O.keyboard(`{ArrowUp}`),await expectHeight(endOf(t),7),await O.keyboard(`{ArrowDown}`),await expectHeight(endOf(t),6),await E(D.keyDown(n,{key:`ArrowLeft`})).toBe(!0),await expectHeight(endOf(t),6),drag(n,0,-2*rem()),await expectHeight(endOf(t),8)}},F={name:`Vaste maat aan het einde`,parameters:{controls:{disable:!0},..._(`
      <alef-split-panel label="Breedte van de details" primary="end" [(size)]="size">
        <div alef-split-start>…</div>
        <div alef-split-end>…</div>
      </alef-split-panel>
    `)},render:()=>({template:box(panel(`label="Breedte van de details" primary="end" [size]="14" [minOther]="16"`,`Editor`,`Details`))}),play:async({canvasElement:e})=>{let t=hostOf(e),n=handleOf(t);await expectWidth(endOf(t),14),await E(n).toHaveAttribute(`aria-controls`,endOf(t).id),n.focus(),await O.keyboard(`{ArrowLeft}`),await expectWidth(endOf(t),15),drag(n,2*rem()),await expectWidth(endOf(t),13)}},I={name:`Inklapbaar`,parameters:{controls:{disable:!0},..._(`
      <alef-split-panel label="Breedte van de verkenner" collapsible [(collapsed)]="collapsed">
        <div alef-split-start>…</div>
        <div alef-split-end>…</div>
      </alef-split-panel>
    `)},render:()=>({template:box(panel(`label="Breedte van de verkenner" collapsible [minOther]="16" [size]="14"`))}),play:async({canvasElement:e})=>{let t=hostOf(e),n=handleOf(t);await expectWidth(startOf(t),14),n.focus(),await O.keyboard(`{Enter}`),await k(()=>E(startOf(t)).not.toBeVisible()),await E(n).toHaveAttribute(`aria-valuenow`,`0`),await E(n).toBeVisible(),await O.keyboard(`{Enter}`),await expectWidth(startOf(t),14)}},L={name:`Genest`,parameters:{controls:{disable:!0},..._(`
      <alef-split-panel label="Breedte van de verkenner">
        <div alef-split-start>…</div>
        <alef-split-panel alef-split-end label="Hoogte van de meldingen"
          orientation="vertical" primary="end">
          <div alef-split-start>…</div>
          <div alef-split-end>…</div>
        </alef-split-panel>
      </alef-split-panel>
    `)},render:()=>({template:box(`<alef-split-panel label="Breedte van de verkenner" [size]="12" [minOther]="16">
        ${pane(`start`,`Verkenner`)}
        <alef-split-panel alef-split-end label="Hoogte van de meldingen" orientation="vertical" primary="end" [size]="6" [min]="4" [minOther]="6">
          ${pane(`start`,`Editor`)}
          ${pane(`end`,`Meldingen`)}
        </alef-split-panel>
      </alef-split-panel>`,`48rem`,`20rem`)}),play:async({canvasElement:e})=>{let[t,n]=Array.from(e.querySelectorAll(`alef-split-panel`));await expectWidth(startOf(t),12),await expectHeight(endOf(n),6),await E(handleOf(t).id===handleOf(n).id).toBe(!0),await E(startOf(t).id).not.toBe(startOf(n).id),handleOf(n).focus(),await O.keyboard(`{ArrowUp}`),await expectHeight(endOf(n),7),await expectWidth(startOf(t),12),handleOf(t).focus(),await O.keyboard(`{ArrowRight}`),await expectWidth(startOf(t),13),await expectHeight(endOf(n),7),drag(handleOf(n),0,rem()),await expectHeight(endOf(n),6),await expectWidth(startOf(t),13),await E(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}},R={name:`Rtl`,parameters:{controls:{disable:!0},..._(`
      <div dir="rtl">
        <alef-split-panel label="…">
          <div alef-split-start>…</div>
          <div alef-split-end>…</div>
        </alef-split-panel>
      </div>
    `)},render:()=>({template:`<div dir="rtl">${box(panel(`label="Breedte van de verkenner" [minOther]="16" [size]="14"`))}</div>`}),play:async({canvasElement:e})=>{let t=hostOf(e),n=handleOf(t),r=startOf(t);await expectWidth(r,14),await E(r.getBoundingClientRect().left).toBeGreaterThan(n.getBoundingClientRect().left),n.focus(),await O.keyboard(`{ArrowLeft}`),await expectWidth(r,15),await O.keyboard(`{ArrowRight}`),await expectWidth(r,14),drag(n,-2*rem()),await expectWidth(r,16)}},z=[{id:`inkomstenbelasting`,label:`Inkomstenbelasting`,children:[{id:`algemeen`,label:`Algemene heffingskorting`},{id:`arbeid`,label:`Arbeidskorting`}]},{id:`toeslagen`,label:`Toeslagen`}],B={name:`In de praktijk`,parameters:{controls:{disable:!0},..._(`
      <button alef-button appearance="secondary" type="button"
        [attr.aria-pressed]="!collapsed" (click)="collapsed = !collapsed">Verkenner</button>
      <alef-split-panel label="Breedte van de verkenner" [(size)]="size" collapsible
        [(collapsed)]="collapsed" endLabel="Regeltekst">
        <alef-tree alef-split-start label="Regels" [nodes]="nodes" />
        <div alef-split-end>…</div>
      </alef-split-panel>
    `)},render:()=>({props:{nodes:z,size:16,collapsed:!1,expanded:new Set([`inkomstenbelasting`])},template:`
      <alef-stack gap="sm">
        <div>
          <button alef-button appearance="secondary" type="button" [attr.aria-pressed]="!collapsed" (click)="collapsed = !collapsed">Verkenner</button>
        </div>
        ${box(`<alef-split-panel label="Breedte van de verkenner" [(size)]="size" [min]="12" [max]="24" [minOther]="16" collapsible [(collapsed)]="collapsed" endLabel="Regeltekst">
            <alef-tree alef-split-start label="Regels" [nodes]="nodes" [(expanded)]="expanded" />
            <div alef-split-end style="${j}">
              ${text(`Wie werkt, krijgt arbeidskorting op de belasting over het inkomen uit dat werk.`)}
              ${text(`De korting hangt af van de hoogte van het arbeidsinkomen.`)}
            </div>
          </alef-split-panel>`,`48rem`,`14rem`)}
      </alef-stack>
    `}),play:async({canvasElement:e})=>{let t=A(e),n=hostOf(e),r=t.getByRole(`button`,{name:`Verkenner`});await expectWidth(startOf(n),16),await O.click(r),await k(()=>E(startOf(n)).not.toBeVisible()),await E(r).toHaveFocus(),await O.click(r),await expectWidth(startOf(n),16)}},V={name:`Smal`,parameters:{controls:{disable:!0},..._(`
      <alef-split-panel label="Breedte van de verkenner">
        <div alef-split-start>…</div>
        <div alef-split-end>…</div>
      </alef-split-panel>
    `)},render:()=>({template:rt(panel(`label="Breedte van de verkenner" collapsible [collapsed]="true"`,`Verkenner`,`Controleer het kenmerk inkomstenbelastingvoorlopigeaanslagherinneringsbericht.`),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=hostOf(e),r=startOf(n),i=endOf(n);await k(()=>E(handleOf(n)).not.toBeVisible()),await E(r).toBeVisible(),await E(i.getBoundingClientRect().top).toBeGreaterThanOrEqual(r.getBoundingClientRect().bottom-.5),await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await E(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}},H={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>ot(ct(v,{caption:`Tokens die de CSS van het split panel gebruikt`})),play:async({canvasElement:e})=>{let t=st(v);await E(t.length).toBeGreaterThan(0);for(let n of t){let t=getComputedStyle(rootOf(e)).getPropertyValue(n.name);await E(t.trim(),n.name).not.toBe(``)}}},tested=(e,t=14)=>({tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>({props:{size:t,collapsed:!1},template:`
      ${box(panel(`label="Breedte" [(size)]="size" [(collapsed)]="collapsed" [min]="10" [max]="24" [minOther]="16" ${e}`))}
      <output data-testid="size">{{ size }}</output>
      <output data-testid="collapsed">{{ collapsed }}</output>
    `})}),model=async(e,t,n=!1)=>{let r=A(e);await k(async()=>{await E(r.getByTestId(`size`)).toHaveTextContent(String(t)),await E(r.getByTestId(`collapsed`)).toHaveTextContent(String(n))})},U={name:`Test: toetsen`,...tested(`collapsible`),play:async({canvasElement:e})=>{let t=hostOf(e),n=handleOf(t),r=startOf(t),press=async(t,n,r=!1)=>{await O.keyboard(t),await model(e,n,r)};await expectWidth(r,14),await E(n).toHaveAttribute(`aria-valuemin`,`0`),await E(n).toHaveAttribute(`aria-valuemax`,`100`),await E(n).toHaveAttribute(`aria-valuenow`,`29`),await O.tab(),await E(n).toHaveFocus(),await E(getComputedStyle(n).outlineStyle).toBe(`solid`),await press(`{ArrowRight}`,15),await press(`{ArrowLeft}`,14),await press(`{Shift>}{ArrowRight}{/Shift}`,18),await press(`{Shift>}{ArrowLeft}{/Shift}`,14),await press(`{End}`,24),await E(n).toHaveAttribute(`aria-valuenow`,`100`),await press(`{Home}`,10),await E(n).toHaveAttribute(`aria-valuenow`,`0`),await press(`{Enter}`,10,!0),await press(`{ArrowLeft}`,10,!0),await press(`{ArrowRight}`,10),await press(`{Enter}`,10,!0),await press(`{End}`,24),await press(`{Enter}`,24,!0),await press(`{Enter}`,24),await E(D.keyDown(n,{key:`ArrowRight`})).toBe(!0),await E(D.keyDown(n,{key:`ArrowUp`})).toBe(!0),await E(D.keyDown(n,{key:`a`})).toBe(!0),await E(D.keyDown(n,{key:`Escape`})).toBe(!0);for(let e of[`ctrlKey`,`altKey`,`metaKey`])await E(D.keyDown(n,{key:`ArrowLeft`,[e]:!0})).toBe(!0);await model(e,24),await E(D.keyDown(n,{key:`ArrowLeft`})).toBe(!1),await model(e,23)}},W={name:`Test: Enter zonder inklappen`,...tested(``),play:async({canvasElement:e})=>{let t=handleOf(hostOf(e));await expectWidth(startOf(hostOf(e)),14),await E(D.keyDown(t,{key:`Enter`})).toBe(!0),await model(e,14),drag(t,-30*rem()),await model(e,10)}},G={name:`Test: slepen`,...tested(`collapsible`),play:async({canvasElement:e})=>{let t=hostOf(e),n=handleOf(t),r=startOf(t),i=rem();await expectWidth(r,14),pointer(n,`pointerdown`),pointer(n,`pointermove`,{x:3*i}),await model(e,17),await expectWidth(r,17),await k(()=>E(getComputedStyle(t).userSelect).toBe(`none`)),await E(getComputedStyle(t).cursor).toBe(`col-resize`),pointer(n,`pointerup`,{x:3*i}),D.click(n),await model(e,17),await k(()=>E(getComputedStyle(t).userSelect).not.toBe(`none`)),pointer(n,`pointermove`,{x:6*i}),await model(e,17),pointer(n,`pointerdown`,{button:2}),pointer(n,`pointermove`,{x:6*i}),pointer(n,`pointerup`),await model(e,17),drag(n,40*i),await model(e,24),drag(n,-15*i),await model(e,10),pointer(n,`pointerdown`),pointer(n,`pointermove`,{x:5*i}),await model(e,15),pointer(n,`pointercancel`),await model(e,10),pointer(n,`pointerdown`),pointer(n,`pointermove`,{x:5*i}),await model(e,15),await E(D.keyDown(n,{key:`Escape`})).toBe(!1),pointer(n,`pointermove`,{x:7*i}),pointer(n,`pointerup`,{x:7*i}),D.click(n),await model(e,10),drag(n,4*i),await model(e,14),drag(n,-10*i),await model(e,14,!0),await k(()=>E(r).not.toBeVisible()),drag(n,12*i),await model(e,12),await expectWidth(r,12),pointer(n,`pointerdown`),pointer(n,`pointermove`,{x:-10*i}),await model(e,12,!0),D.keyDown(n,{key:`Escape`}),await model(e,12)}},K={name:`Test: klikstanden`,...tested(`collapsible`),play:async({canvasElement:e})=>{let t=hostOf(e),n=handleOf(t);await expectWidth(startOf(t),14);for(let t of[24,10,14,24])click(n),await model(e,t);drag(n,-5*rem()),await model(e,19),click(n),await model(e,14),n.focus(),await O.keyboard(`{Enter}`),await model(e,14,!0),click(n),await model(e,14)}},q={name:`Test: klik als de beginmaat de grootste is`,...tested(``,24),play:async({canvasElement:e})=>{let t=handleOf(hostOf(e));await expectWidth(startOf(hostOf(e)),24),click(t),await model(e,10),click(t),await model(e,24)}},J={name:`Test: krimpen en groeien`,...tested(``,20),play:async({canvasElement:e})=>{let t=hostOf(e),n=handleOf(t),r=startOf(t),i=t.parentElement;await expectWidth(r,20),i.style.inlineSize=`32rem`,await expectWidth(r,14.5),await model(e,20),await E(n).toHaveAttribute(`aria-valuenow`,`100`),await E(D.keyDown(n,{key:`ArrowRight`})).toBe(!0),await E(D.keyDown(n,{key:`End`})).toBe(!0),await model(e,20),i.style.inlineSize=`27.5rem`,await expectWidth(r,10),await E(n).toBeVisible(),n.focus(),i.style.inlineSize=`27rem`,await k(()=>E(n).not.toBeVisible()),await expectWidth(r,27),await model(e,20),i.style.inlineSize=`48rem`,await expectWidth(r,20),await E(n).toBeVisible()}},Y={name:`Test: verticaal krimpen en zonder hoogte`,...tested(`orientation="vertical"`,14),play:async({canvasElement:e})=>{let t=hostOf(e),n=t.parentElement,r=startOf(t);await expectHeight(r,145/26),await model(e,14),n.style.blockSize=`40rem`,await expectHeight(r,14),n.style.blockSize=`auto`,await k(()=>E(t.getBoundingClientRect().height).toBeGreaterThan(100));let i=t.getBoundingClientRect().height;await new Promise(e=>setTimeout(e,100)),await E(t.getBoundingClientRect().height).toBe(i),await E(r.getBoundingClientRect().height).toBeGreaterThan(0)}},X={name:`Test: focus bij dichtklappen`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>({props:{collapsed:!1},template:box(`
      <alef-split-panel label="Breedte" [minOther]="16" [(collapsed)]="collapsed">
        <div alef-split-start><button type="button" (click)="collapsed = true">Sluiten</button></div>
        <div alef-split-end><button type="button" (click)="collapsed = false">Openen</button></div>
      </alef-split-panel>`)}),play:async({canvasElement:e})=>{let t=A(e),n=handleOf(hostOf(e));await O.click(t.getByRole(`button`,{name:`Sluiten`})),await k(()=>E(n).toHaveFocus()),await O.click(t.getByRole(`button`,{name:`Openen`})),await E(t.getByRole(`button`,{name:`Openen`})).toHaveFocus()}},Z=Array.from({length:30},(e,t)=>text(`Regel ${t+1}`)).join(``),Q={name:`Test: schuivend vlak`,tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>({props:{button:!1},template:box(`
      <alef-split-panel label="Breedte" [minOther]="16" startLabel="Lijst" endLabel="Tekst">
        <div alef-split-start>${Z}</div>
        <div alef-split-end>
          ${Z}
          @if (button) { <button type="button">Meer</button> }
          <button type="button" hidden></button>
        </div>
      </alef-split-panel>
      <button type="button" (click)="button = true">Voeg toe</button>`)}),play:async({canvasElement:e})=>{let t=A(e),n=hostOf(e);await k(()=>E(t.getByRole(`group`,{name:`Lijst`})).toBe(startOf(n))),await E(startOf(n)).toHaveAttribute(`tabindex`,`0`),startOf(n).focus(),await E(getComputedStyle(startOf(n)).outlineStyle).toBe(`solid`),await k(()=>E(endOf(n)).toHaveAttribute(`tabindex`,`0`)),await O.click(t.getByRole(`button`,{name:`Voeg toe`})),await k(()=>E(endOf(n)).not.toHaveAttribute(`tabindex`)),await E(endOf(n)).not.toHaveAttribute(`role`)}},$=[`Standard`,`Vertical`,`EndPrimary`,`Collapsible`,`Nested`,`Rtl`,`Practice`,`Narrow`,`Tokens`,`Keys`,`EnterWithoutCollapsible`,`Dragging`,`Clicks`,`ClickFromMaximum`,`Resizing`,`VerticalResizing`,`FocusOnCollapse`,`ScrollingPane`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const handle = handleOf(host);

    await expectWidth(startOf(host), 16);
    await expect(handle).toHaveAttribute('role', 'separator');
    await expect(handle).toHaveAttribute('tabindex', '0');
    await expect(handle).toHaveAccessibleName('Breedte van de verkenner');
    await expect(handle).toHaveAttribute('aria-orientation', 'vertical');
    await expect(handle).toHaveAttribute('aria-controls', startOf(host).id);
    await expect(handle.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);

    // Het greepje haalt 3:1 tegen de achtergrond (WCAG 1.4.11).
    const grip = cssColorToRgb(getComputedStyle(handle, '::after').borderLeftColor)!;
    const background = cssColorToRgb(getComputedStyle(document.documentElement).backgroundColor)!;

    await expect(contrastRatio(grip, background)).toBeGreaterThanOrEqual(3);

    // Alleen rangschikken: de vlakken hebben geen eigen ruimte of achtergrond.
    for (const element of [startOf(host), endOf(host)]) {
      await expect(getComputedStyle(element).padding).toBe('0px');
      await expect(getComputedStyle(element).margin).toBe('0px');
      await expect(element).not.toHaveAttribute('tabindex');
    }
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Verticaal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-split-panel label="Hoogte van de meldingen" orientation="vertical" primary="end"
        [size]="6" [min]="4" [minOther]="6">
        <div alef-split-start>…</div>
        <div alef-split-end>…</div>
      </alef-split-panel>
    \`),
  },
  render: () => ({
    template: box(
      panel(
        'label="Hoogte van de meldingen" orientation="vertical" primary="end" [size]="6" [min]="4" [max]="14" [minOther]="6"',
        'Editor',
        'Meldingen',
      ),
      '48rem',
      '20rem',
    ),
  }),
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const handle = handleOf(host);

    await expectHeight(endOf(host), 6);
    await expect(handle).toHaveAttribute('aria-orientation', 'horizontal');
    await expect(handle.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);

    // Pijl omhoog maakt het vlak onder de rand groter.
    handle.focus();
    await userEvent.keyboard('{ArrowUp}');
    await expectHeight(endOf(host), 7);
    await userEvent.keyboard('{ArrowDown}');
    await expectHeight(endOf(host), 6);

    // Links en rechts doen hier niets.
    await expect(fireEvent.keyDown(handle, { key: 'ArrowLeft' })).toBe(true);
    await expectHeight(endOf(host), 6);

    drag(handle, 0, -2 * rem());
    await expectHeight(endOf(host), 8);
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Vaste maat aan het einde',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-split-panel label="Breedte van de details" primary="end" [(size)]="size">
        <div alef-split-start>…</div>
        <div alef-split-end>…</div>
      </alef-split-panel>
    \`),
  },
  render: () => ({
    template: box(
      panel(
        'label="Breedte van de details" primary="end" [size]="14" [minOther]="16"',
        'Editor',
        'Details',
      ),
    ),
  }),
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const handle = handleOf(host);

    await expectWidth(endOf(host), 14);
    await expect(handle).toHaveAttribute('aria-controls', endOf(host).id);

    handle.focus();
    await userEvent.keyboard('{ArrowLeft}');
    await expectWidth(endOf(host), 15);

    drag(handle, 2 * rem());
    await expectWidth(endOf(host), 13);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Inklapbaar',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-split-panel label="Breedte van de verkenner" collapsible [(collapsed)]="collapsed">
        <div alef-split-start>…</div>
        <div alef-split-end>…</div>
      </alef-split-panel>
    \`),
  },
  render: () => ({
    template: box(
      panel('label="Breedte van de verkenner" collapsible [minOther]="16" [size]="14"'),
    ),
  }),
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const handle = handleOf(host);

    await expectWidth(startOf(host), 14);
    handle.focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(startOf(host)).not.toBeVisible());
    await expect(handle).toHaveAttribute('aria-valuenow', '0');
    await expect(handle).toBeVisible();
    await userEvent.keyboard('{Enter}');
    await expectWidth(startOf(host), 14);
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Genest',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-split-panel label="Breedte van de verkenner">
        <div alef-split-start>…</div>
        <alef-split-panel alef-split-end label="Hoogte van de meldingen"
          orientation="vertical" primary="end">
          <div alef-split-start>…</div>
          <div alef-split-end>…</div>
        </alef-split-panel>
      </alef-split-panel>
    \`),
  },
  render: () => ({
    template: box(
      \`<alef-split-panel label="Breedte van de verkenner" [size]="12" [minOther]="16">
        \${pane('start', 'Verkenner')}
        <alef-split-panel alef-split-end label="Hoogte van de meldingen" orientation="vertical" primary="end" [size]="6" [min]="4" [minOther]="6">
          \${pane('start', 'Editor')}
          \${pane('end', 'Meldingen')}
        </alef-split-panel>
      </alef-split-panel>\`,
      '48rem',
      '20rem',
    ),
  }),
  play: async ({ canvasElement }) => {
    const [outer, inner] = Array.from(canvasElement.querySelectorAll('alef-split-panel'));

    await expectWidth(startOf(outer), 12);
    await expectHeight(endOf(inner), 6);
    await expect(handleOf(outer).id === handleOf(inner).id).toBe(true);
    await expect(startOf(outer).id).not.toBe(startOf(inner).id);

    // Elke rand verandert alleen zijn eigen vlakken.
    handleOf(inner).focus();
    await userEvent.keyboard('{ArrowUp}');
    await expectHeight(endOf(inner), 7);
    await expectWidth(startOf(outer), 12);

    handleOf(outer).focus();
    await userEvent.keyboard('{ArrowRight}');
    await expectWidth(startOf(outer), 13);
    await expectHeight(endOf(inner), 7);

    drag(handleOf(inner), 0, rem());
    await expectHeight(endOf(inner), 6);
    await expectWidth(startOf(outer), 13);
    await expect(inner.scrollWidth).toBeLessThanOrEqual(inner.clientWidth);
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Rtl',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <div dir="rtl">
        <alef-split-panel label="…">
          <div alef-split-start>…</div>
          <div alef-split-end>…</div>
        </alef-split-panel>
      </div>
    \`),
  },
  render: () => ({
    template: \`<div dir="rtl">\${box(panel('label="Breedte van de verkenner" [minOther]="16" [size]="14"'))}</div>\`,
  }),
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const handle = handleOf(host);
    const start = startOf(host);

    // Het startvlak staat rechts.
    await expectWidth(start, 14);
    await expect(start.getBoundingClientRect().left).toBeGreaterThan(
      handle.getBoundingClientRect().left,
    );

    handle.focus();
    await userEvent.keyboard('{ArrowLeft}');
    await expectWidth(start, 15);
    await userEvent.keyboard('{ArrowRight}');
    await expectWidth(start, 14);

    drag(handle, -2 * rem());
    await expectWidth(start, 16);
  },
}`,...R.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button appearance="secondary" type="button"
        [attr.aria-pressed]="!collapsed" (click)="collapsed = !collapsed">Verkenner</button>
      <alef-split-panel label="Breedte van de verkenner" [(size)]="size" collapsible
        [(collapsed)]="collapsed" endLabel="Regeltekst">
        <alef-tree alef-split-start label="Regels" [nodes]="nodes" />
        <div alef-split-end>…</div>
      </alef-split-panel>
    \`),
  },
  render: () => ({
    props: { nodes, size: 16, collapsed: false, expanded: new Set(['inkomstenbelasting']) },
    template: \`
      <alef-stack gap="sm">
        <div>
          <button alef-button appearance="secondary" type="button" [attr.aria-pressed]="!collapsed" (click)="collapsed = !collapsed">Verkenner</button>
        </div>
        \${box(
          \`<alef-split-panel label="Breedte van de verkenner" [(size)]="size" [min]="12" [max]="24" [minOther]="16" collapsible [(collapsed)]="collapsed" endLabel="Regeltekst">
            <alef-tree alef-split-start label="Regels" [nodes]="nodes" [(expanded)]="expanded" />
            <div alef-split-end style="\${pad}">
              \${text('Wie werkt, krijgt arbeidskorting op de belasting over het inkomen uit dat werk.')}
              \${text('De korting hangt af van de hoogte van het arbeidsinkomen.')}
            </div>
          </alef-split-panel>\`,
          '48rem',
          '14rem',
        )}
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = hostOf(canvasElement);
    const button = canvas.getByRole('button', { name: 'Verkenner' });

    await expectWidth(startOf(host), 16);
    await userEvent.click(button);
    await waitFor(() => expect(startOf(host)).not.toBeVisible());
    // De focus stond buiten het vlak en blijft op de knop.
    await expect(button).toHaveFocus();
    await userEvent.click(button);
    await expectWidth(startOf(host), 16);
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-split-panel label="Breedte van de verkenner">
        <div alef-split-start>…</div>
        <div alef-split-end>…</div>
      </alef-split-panel>
    \`),
  },
  render: () => ({
    template: demoFrame(
      panel(
        'label="Breedte van de verkenner" collapsible [collapsed]="true"',
        'Verkenner',
        'Controleer het kenmerk inkomstenbelastingvoorlopigeaanslagherinneringsbericht.',
      ),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const host = hostOf(canvasElement);
    const start = startOf(host);
    const end = endOf(host);

    // Onder elkaar, zonder rand. Zonder rand is er niets om te openen: beide vlakken zijn te zien.
    await waitFor(() => expect(handleOf(host)).not.toBeVisible());
    await expect(start).toBeVisible();
    await expect(end.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      start.getBoundingClientRect().bottom - 0.5,
    );
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(host.scrollWidth).toBeLessThanOrEqual(host.clientWidth);
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(splitPanelCss, {
        caption: 'Tokens die de CSS van het split panel gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(splitPanelCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      const value = getComputedStyle(rootOf(canvasElement)).getPropertyValue(token.name);

      await expect(value.trim(), token.name).not.toBe('');
    }
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Test: toetsen',
  ...tested('collapsible'),
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const handle = handleOf(host);
    const start = startOf(host);
    const press = async (keys: string, size: number, collapsed = false) => {
      await userEvent.keyboard(keys);
      await model(canvasElement, size, collapsed);
    };

    await expectWidth(start, 14);
    await expect(handle).toHaveAttribute('aria-valuemin', '0');
    await expect(handle).toHaveAttribute('aria-valuemax', '100');
    await expect(handle).toHaveAttribute('aria-valuenow', '29');

    await userEvent.tab();
    await expect(handle).toHaveFocus();
    await expect(getComputedStyle(handle).outlineStyle).toBe('solid');

    await press('{ArrowRight}', 15);
    await press('{ArrowLeft}', 14);
    await press('{Shift>}{ArrowRight}{/Shift}', 18);
    await press('{Shift>}{ArrowLeft}{/Shift}', 14);
    await press('{End}', 24);
    await expect(handle).toHaveAttribute('aria-valuenow', '100');
    await press('{Home}', 10);
    await expect(handle).toHaveAttribute('aria-valuenow', '0');
    await press('{Enter}', 10, true);
    // Kleiner maken doet niets bij een dicht vlak, groter maken opent het.
    await press('{ArrowLeft}', 10, true);
    await press('{ArrowRight}', 10);
    await press('{Enter}', 10, true);
    await press('{End}', 24);
    await press('{Enter}', 24, true);
    await press('{Enter}', 24);

    // Alleen een toets die iets doet, houdt de browser tegen. \`false\` is tegengehouden.
    await expect(fireEvent.keyDown(handle, { key: 'ArrowRight' })).toBe(true);
    await expect(fireEvent.keyDown(handle, { key: 'ArrowUp' })).toBe(true);
    await expect(fireEvent.keyDown(handle, { key: 'a' })).toBe(true);
    await expect(fireEvent.keyDown(handle, { key: 'Escape' })).toBe(true);
    for (const modifier of ['ctrlKey', 'altKey', 'metaKey']) {
      await expect(fireEvent.keyDown(handle, { key: 'ArrowLeft', [modifier]: true })).toBe(true);
    }
    await model(canvasElement, 24);
    await expect(fireEvent.keyDown(handle, { key: 'ArrowLeft' })).toBe(false);
    await model(canvasElement, 23);
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Test: Enter zonder inklappen',
  ...tested(''),
  play: async ({ canvasElement }) => {
    const handle = handleOf(hostOf(canvasElement));

    await expectWidth(startOf(hostOf(canvasElement)), 14);
    await expect(fireEvent.keyDown(handle, { key: 'Enter' })).toBe(true);
    await model(canvasElement, 14);
    drag(handle, -30 * rem());
    await model(canvasElement, 10);
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Test: slepen',
  ...tested('collapsible'),
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const handle = handleOf(host);
    const start = startOf(host);
    const unit = rem();

    await expectWidth(start, 14);

    // De maat verandert tijdens het slepen.
    pointer(handle, 'pointerdown');
    pointer(handle, 'pointermove', { x: 3 * unit });
    await model(canvasElement, 17);
    await expectWidth(start, 17);
    await waitFor(() => expect(getComputedStyle(host).userSelect).toBe('none'));
    await expect(getComputedStyle(host).cursor).toBe('col-resize');
    pointer(handle, 'pointerup', { x: 3 * unit });
    fireEvent.click(handle);
    await model(canvasElement, 17);
    await waitFor(() => expect(getComputedStyle(host).userSelect).not.toBe('none'));

    // Zonder knop ingedrukt gebeurt er niets meer.
    pointer(handle, 'pointermove', { x: 6 * unit });
    await model(canvasElement, 17);

    // Alleen de hoofdknop sleept.
    pointer(handle, 'pointerdown', { button: 2 });
    pointer(handle, 'pointermove', { x: 6 * unit });
    pointer(handle, 'pointerup');
    await model(canvasElement, 17);

    // Niet verder dan min en max.
    drag(handle, 40 * unit);
    await model(canvasElement, 24);
    drag(handle, -15 * unit);
    await model(canvasElement, 10);

    // pointercancel zet de beginmaat terug.
    pointer(handle, 'pointerdown');
    pointer(handle, 'pointermove', { x: 5 * unit });
    await model(canvasElement, 15);
    pointer(handle, 'pointercancel');
    await model(canvasElement, 10);

    // Escape ook, en de klik die volgt doet niets.
    pointer(handle, 'pointerdown');
    pointer(handle, 'pointermove', { x: 5 * unit });
    await model(canvasElement, 15);
    await expect(fireEvent.keyDown(handle, { key: 'Escape' })).toBe(false);
    pointer(handle, 'pointermove', { x: 7 * unit });
    pointer(handle, 'pointerup', { x: 7 * unit });
    fireEvent.click(handle);
    await model(canvasElement, 10);

    // Voorbij de helft van min klapt het dicht. De oude maat blijft bewaard.
    drag(handle, 4 * unit);
    await model(canvasElement, 14);
    drag(handle, -10 * unit);
    await model(canvasElement, 14, true);
    await waitFor(() => expect(start).not.toBeVisible());

    // Slepen vanuit dicht opent weer.
    drag(handle, 12 * unit);
    await model(canvasElement, 12);
    await expectWidth(start, 12);

    // Escape zet ook dichtklappen terug.
    pointer(handle, 'pointerdown');
    pointer(handle, 'pointermove', { x: -10 * unit });
    await model(canvasElement, 12, true);
    fireEvent.keyDown(handle, { key: 'Escape' });
    await model(canvasElement, 12);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Test: klikstanden',
  ...tested('collapsible'),
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const handle = handleOf(host);

    await expectWidth(startOf(host), 14);

    for (const size of [24, 10, 14, 24]) {
      click(handle);
      await model(canvasElement, size);
    }

    // Vanaf een andere maat eerst terug naar de beginmaat.
    drag(handle, -5 * rem());
    await model(canvasElement, 19);
    click(handle);
    await model(canvasElement, 14);

    handle.focus();
    await userEvent.keyboard('{Enter}');
    await model(canvasElement, 14, true);
    click(handle);
    await model(canvasElement, 14);
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Test: klik als de beginmaat de grootste is',
  ...tested('', 24),
  play: async ({ canvasElement }) => {
    const handle = handleOf(hostOf(canvasElement));

    await expectWidth(startOf(hostOf(canvasElement)), 24);
    click(handle);
    await model(canvasElement, 10);
    click(handle);
    await model(canvasElement, 24);
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Test: krimpen en groeien',
  ...tested('', 20),
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const handle = handleOf(host);
    const start = startOf(host);
    const frame = host.parentElement as HTMLElement;

    await expectWidth(start, 20);

    // Te krap voor de gekozen maat: de weergave begrenst, de maat van de app blijft.
    frame.style.inlineSize = '32rem';
    await expectWidth(start, 32 - 1.5 - 16);
    await model(canvasElement, 20);
    await expect(handle).toHaveAttribute('aria-valuenow', '100');
    await expect(fireEvent.keyDown(handle, { key: 'ArrowRight' })).toBe(true);
    await expect(fireEvent.keyDown(handle, { key: 'End' })).toBe(true);
    await model(canvasElement, 20);

    // Precies op de grens nog naast elkaar, eronder onder elkaar.
    frame.style.inlineSize = '27.5rem';
    await expectWidth(start, 10);
    await expect(handle).toBeVisible();

    handle.focus();
    frame.style.inlineSize = '27rem';
    await waitFor(() => expect(handle).not.toBeVisible());
    await expectWidth(start, 27);
    await model(canvasElement, 20);

    frame.style.inlineSize = '48rem';
    await expectWidth(start, 20);
    await expect(handle).toBeVisible();
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Test: verticaal krimpen en zonder hoogte',
  ...tested('orientation="vertical"', 14),
  play: async ({ canvasElement }) => {
    const host = hostOf(canvasElement);
    const frame = host.parentElement as HTMLElement;
    const start = startOf(host);

    // Te laag voor min en minOther: de vlakken delen de ruimte.
    await expectHeight(start, ((16 - 1.5) * 10) / 26);
    await model(canvasElement, 14);

    frame.style.blockSize = '40rem';
    await expectHeight(start, 14);

    // Zonder hoogte van de container krijgt het panel zelf een vaste hoogte, die niet verspringt.
    frame.style.blockSize = 'auto';
    await waitFor(() => expect(host.getBoundingClientRect().height).toBeGreaterThan(100));
    const height = host.getBoundingClientRect().height;
    await new Promise((resolve) => setTimeout(resolve, 100));
    await expect(host.getBoundingClientRect().height).toBe(height);
    await expect(start.getBoundingClientRect().height).toBeGreaterThan(0);
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Test: focus bij dichtklappen',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { collapsed: false },
    template: box(\`
      <alef-split-panel label="Breedte" [minOther]="16" [(collapsed)]="collapsed">
        <div alef-split-start><button type="button" (click)="collapsed = true">Sluiten</button></div>
        <div alef-split-end><button type="button" (click)="collapsed = false">Openen</button></div>
      </alef-split-panel>\`),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const handle = handleOf(hostOf(canvasElement));

    await userEvent.click(canvas.getByRole('button', { name: 'Sluiten' }));
    await waitFor(() => expect(handle).toHaveFocus());

    await userEvent.click(canvas.getByRole('button', { name: 'Openen' }));
    await expect(canvas.getByRole('button', { name: 'Openen' })).toHaveFocus();
  },
}`,...X.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Test: schuivend vlak',
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { button: false },
    template: box(\`
      <alef-split-panel label="Breedte" [minOther]="16" startLabel="Lijst" endLabel="Tekst">
        <div alef-split-start>\${lines}</div>
        <div alef-split-end>
          \${lines}
          @if (button) { <button type="button">Meer</button> }
          <button type="button" hidden></button>
        </div>
      </alef-split-panel>
      <button type="button" (click)="button = true">Voeg toe</button>\`),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = hostOf(canvasElement);

    await waitFor(() => expect(canvas.getByRole('group', { name: 'Lijst' })).toBe(startOf(host)));
    await expect(startOf(host)).toHaveAttribute('tabindex', '0');
    startOf(host).focus();
    await expect(getComputedStyle(startOf(host)).outlineStyle).toBe('solid');

    // Een verborgen knop telt niet. Komt er een zichtbare bij, dan vervalt de tabstop.
    await waitFor(() => expect(endOf(host)).toHaveAttribute('tabindex', '0'));
    await userEvent.click(canvas.getByRole('button', { name: 'Voeg toe' }));
    await waitFor(() => expect(endOf(host)).not.toHaveAttribute('tabindex'));
    await expect(endOf(host)).not.toHaveAttribute('role');
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{B as a,H as c,cn as d,L as i,P as l,F as n,R as o,V as r,N as s,I as t,init_split_panel_stories as u};