import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,D as n,Et as r,F as i,L as a,M as o,P as s,Qt as c,S as l,Tt as u,Y as d,Z as f,h as p,k as m,mt as h,p as g,rn as _,x as v,z as y}from"./angular-platform-BIeuJyZU.js";import{n as b,t as x}from"./button-DSy3ZWRm.js";import{n as S,t as C}from"./alert-NSPPcStF.js";import{n as w,t as T}from"./icon-Y-P_DgLd.js";var E;function init_toast(){return(init_toast=e((()=>{E=`.alef-toast__host{display:contents}.alef-toast{block-size:0;inline-size:0;color:var(--basis-color-default-color-default);font-family:var(--basis-text-font-family-default);font-size:var(--basis-text-font-size-md);line-height:var(--basis-text-line-height-md);text-align:start;position:absolute}.alef-toast__status{clip-path:inset(50%);white-space:nowrap;block-size:1px;inline-size:1px;position:absolute;overflow:hidden}.alef-toast__list{z-index:100;box-sizing:border-box;block-size:fit-content;max-block-size:100%;inline-size:auto;padding-block:var(--basis-space-block-md);padding-inline:var(--basis-space-inline-md);color:inherit;pointer-events:none;background:0 0;border:0;flex-direction:column;align-items:flex-end;margin:0;list-style:none;display:flex;position:fixed;inset:auto 0 0;overflow:hidden auto}.alef-toast__item{pointer-events:auto;flex:none;grid-template-rows:1fr;grid-template-columns:minmax(0,1fr);inline-size:100%;max-inline-size:26rem;display:grid}.alef-toast__item+.alef-toast__item{margin-block-start:var(--basis-space-block-md)}.alef-toast__card{border-radius:var(--utrecht-alert-border-radius);min-block-size:0;box-shadow:var(--basis-box-shadow-lg)}.alef-toast__row{align-items:center;gap:calc(var(--basis-space-block-xs) + (var(--basis-pointer-target-min-block-size) - 1lh) / 2) var(--basis-space-column-sm);flex-wrap:wrap;display:flex}.alef-toast__row>.alef-toast__text{flex:10rem;min-inline-size:0;margin:0}.alef-toast__buttons{align-items:center;column-gap:var(--basis-space-column-sm);max-inline-size:100%;margin-block:calc((1lh - var(--basis-pointer-target-min-block-size)) / 2);margin-inline-start:auto;display:flex}@media (prefers-reduced-motion:no-preference){.alef-toast__item--enter{animation:.15s ease-out alef-toast-in}.alef-toast__item--leave{pointer-events:none;animation:.25s ease-out forwards alef-toast-out}.alef-toast__item--leave>.alef-toast__card{overflow:hidden}}@keyframes alef-toast-in{0%{opacity:0;transform:translateY(8px)}}@keyframes alef-toast-out{40%{opacity:0;grid-template-rows:1fr}to{opacity:0;grid-template-rows:0fr;margin-block-start:0}}`})))()}function idOf(e){return e?.closest(`[data-alef-id]`)?.getAttribute(`data-alef-id`)??null}var D,O,k,A,j,M,N;function init_toast$1(){return(init_toast$1=e((()=>{_(),init_toast(),v(),S(),b(),w(),D=0,O=class Toasts{queue=r([]);items=this.queue.asReadonly();show(e){let t=o(this.queue).at(-1);if(t&&t.toast.text===e.text)return this.queue.update(n=>[...n.slice(0,-1),{id:t.id,revision:t.revision+1,toast:e}]),t.id;let n=`alef-toast-${++D}`;return this.queue.update(t=>[...t,{id:n,revision:0,toast:e}]),n}dismiss(e){this.queue.update(t=>t.filter(t=>t.id!==e))}clear(){this.queue.set([])}},O=c([y({providedIn:`root`})],O),k=3,A=6e3,j=80,M=100,N=class ToastRegion{label=l.required();closeLabel=l.required();toasts=u(O);host=u(a).nativeElement;section=n.required(`section`);list=n.required(`list`);visible=m(()=>this.toasts.items().slice(0,k));stack=m(()=>[...this.visible()].reverse());messages=r([]);timers=new Map;announceTimer;shown=[];hovered=!1;focusedId=null;origin=null;modals=[];constructor(){let e=u(h);p(()=>{let e=this.visible();o(()=>this.update(e))}),f(()=>{let t=this.host.ownerDocument,n=new AbortController,{signal:r}=n,i=new MutationObserver(()=>this.place());i.observe(t.documentElement,{subtree:!0,attributeFilter:[`open`]}),t.addEventListener(`close`,()=>this.place(),{capture:!0,signal:r}),t.addEventListener(`visibilitychange`,()=>this.syncTimers(),{signal:r}),this.place(),e.onDestroy(()=>{i.disconnect(),n.abort()})}),e.onDestroy(()=>{clearTimeout(this.announceTimer),this.timers.forEach(e=>clearTimeout(e.handle)),this.host.querySelector(`section`)?.remove(),this.modals.forEach(e=>e.querySelector(`:scope > .alef-toast`)?.remove())})}onPointer(e){this.hovered=e,this.syncTimers()}onFocusIn(e){let t=e.relatedTarget;t&&!this.list().nativeElement.contains(t)&&(this.origin=t),this.focusedId=idOf(e.target),this.syncTimers()}onFocusOut(e){let t=e.relatedTarget;if(t&&this.list().nativeElement.contains(t))return;let n=idOf(e.target);(t||!n||this.toasts.items().some(e=>e.id===n))&&(this.focusedId=null,this.syncTimers())}onEscape(e){let t=idOf(e.target);t&&(e.preventDefault(),e.stopPropagation(),this.toasts.dismiss(t))}onClose(e,t){this.releaseFocus(e),this.toasts.dismiss(t)}onAction(e,t){this.releaseFocus(e),this.toasts.dismiss(t.id),t.toast.action.run()}releaseFocus(e){e.detail>0&&e.currentTarget.blur()}update(e){let t=this.shown,n=e.map(e=>e.id).reverse();this.shown=n,n.length&&!t.length&&(this.place(),this.raise()),n.length||(this.hovered=!1),this.focusedId&&!n.includes(this.focusedId)&&this.moveFocus(t,n);for(let[e,t]of this.timers)n.includes(e)||(clearTimeout(t.handle),this.timers.delete(e));for(let{id:t,revision:n,toast:r}of e){if(this.timers.get(t)?.revision===n)continue;clearTimeout(this.timers.get(t)?.handle);let e=r.action?1/0:r.duration??Math.max(A,r.text.length*j);this.timers.set(t,{revision:n,remaining:e,startedAt:0})}this.syncTimers(),clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>this.messages.set(e.map(({id:e,revision:t,toast:n})=>({key:`${e}-${t}`,text:n.text}))),M)}moveFocus(e,t){let n=e.indexOf(this.focusedId),r=[...e.slice(n+1),...e.slice(0,n).reverse()].find(e=>t.includes(e));if(this.focusedId=null,r){this.list().nativeElement.querySelector(`[data-alef-id="${r}"] .alef-toast__close`)?.focus();return}let i=this.host.ownerDocument.activeElement;this.origin?.isConnected?this.origin.focus():i&&this.list().nativeElement.contains(i)&&i.blur(),this.origin=null}syncTimers(){let e=this.host.ownerDocument,t=!this.hovered&&!this.focusedId&&!e.hidden;for(let[e,n]of this.timers)t&&n.handle===void 0&&Number.isFinite(n.remaining)?(n.startedAt=performance.now(),n.handle=setTimeout(()=>this.toasts.dismiss(e),n.remaining)):!t&&n.handle!==void 0&&(clearTimeout(n.handle),n.handle=void 0,n.remaining=Math.max(0,n.remaining-(performance.now()-n.startedAt)))}place(){let e=this.host.ownerDocument,t=this.section().nativeElement;this.modals=this.modals.filter(e=>e.isConnected&&e.matches(`:modal`));for(let t of e.querySelectorAll(`dialog:modal`))this.modals.includes(t)||this.modals.push(t);let n=this.modals.at(-1)??this.host;if(t.parentElement===n)return;let r=e.activeElement,i=r&&t.contains(r)?r:null;n.append(t),this.raise(),i?.focus()}raise(){let e=this.list().nativeElement;e.showPopover?e.isConnected&&!e.contains(e.ownerDocument.activeElement)&&(e.matches(`:popover-open`)&&e.hidePopover(),e.showPopover()):e.removeAttribute(`popover`)}static ctorParameters=()=>[];static propDecorators={label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],closeLabel:[{type:t,args:[{isSignal:!0,alias:`closeLabel`,required:!0}]}],section:[{type:g,args:[`section`,{isSignal:!0}]}],list:[{type:g,args:[`list`,{isSignal:!0}]}]}},N=c([i({selector:`alef-toast-region`,standalone:!0,imports:[C,x,T],changeDetection:s.OnPush,encapsulation:d.None,template:`
    <section #section class="alef-toast" [attr.aria-label]="label()">
      <div class="alef-toast__status" role="status" aria-live="polite" aria-atomic="false">
        @for (message of messages(); track message.key) {
          <p>{{ message.text }}</p>
        }
      </div>
      <ul
        #list
        class="alef-toast__list"
        role="list"
        popover="manual"
        (pointerenter)="onPointer(true)"
        (pointerleave)="onPointer(false)"
        (focusin)="onFocusIn($event)"
        (focusout)="onFocusOut($event)"
        (keydown.escape)="onEscape($event)"
      >
        @for (item of stack(); track item.id) {
          <li
            class="alef-toast__item"
            animate.enter="alef-toast__item--enter"
            animate.leave="alef-toast__item--leave"
            [attr.data-alef-id]="item.id"
          >
            <div class="alef-toast__card">
              <alef-alert [status]="item.toast.status ?? 'informative'">
                <div class="alef-toast__row">
                  <p class="alef-toast__text" [id]="item.id + '-text'">{{ item.toast.text }}</p>
                  <div class="alef-toast__buttons">
                    @if (item.toast.action; as action) {
                      <button
                        alef-button
                        appearance="secondary"
                        class="alef-toast__action"
                        [attr.aria-describedby]="item.id + '-text'"
                        (click)="onAction($event, item)"
                      >
                        {{ action.label }}
                      </button>
                    }
                    <button
                      alef-button
                      appearance="subtle"
                      iconOnly
                      class="alef-toast__close"
                      [attr.aria-label]="closeLabel()"
                      [attr.aria-describedby]="item.id + '-text'"
                      (click)="onClose($event, item.id)"
                    >
                      <alef-icon name="close" />
                    </button>
                  </div>
                </div>
              </alef-alert>
            </div>
          </li>
        }
      </ul>
    </section>
  `,host:{class:`alef-toast__host`},styles:[E]})],N)})))()}export{O as n,init_toast$1 as r,N as t};