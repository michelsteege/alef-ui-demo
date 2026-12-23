import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,E as n,F as r,L as i,P as a,Qt as o,S as s,Tt as c,U as l,V as u,Y as d,Z as f,rn as p,vt as m,x as h}from"./angular-platform-BIeuJyZU.js";import{n as g,t as _}from"./button-DSy3ZWRm.js";import{n as v,t as y}from"./icon-Y-P_DgLd.js";import{n as b,t as x}from"./progress-_YUaKE4Z.js";var S;function init_file_list(){return(init_file_list=e((()=>{S=`.alef-file-list{min-inline-size:0;display:block}.alef-file-list--empty{display:none}.alef-file-list__list{row-gap:var(--basis-space-row-md);flex-direction:column;margin-block:0;margin-inline:0;padding-inline:0;list-style:none;display:flex}.alef-file-list__item{align-items:flex-start;column-gap:var(--rhc-file-column-gap);box-sizing:border-box;background-color:var(--basis-color-default-bg-document);border-color:var(--rhc-file-border-color);border-radius:var(--rhc-file-border-radius);border-style:var(--rhc-file-border-style);border-width:var(--rhc-file-border-width);color:var(--basis-color-default-color-default);font-family:var(--basis-text-font-family-default);font-size:var(--basis-text-font-size-md);line-height:var(--basis-text-line-height-md);padding-block:var(--rhc-file-padding-block-start) var(--rhc-file-padding-block-end);padding-inline:var(--rhc-file-padding-inline-start) var(--rhc-file-padding-inline-end);display:flex}.alef-file-list__item--error{border-color:var(--rhc-file-error-border-color);border-inline-start-width:var(--basis-border-width-lg)}.alef-file-list__main{row-gap:var(--basis-space-row-sm);overflow-wrap:anywhere;flex-direction:column;flex:1 1 0;min-inline-size:0;display:flex}.alef-file-list__name{font-weight:var(--basis-text-font-weight-bold)}.alef-file-list__meta{column-gap:var(--basis-space-column-lg);color:var(--rhc-file-subtitle-color);font-size:var(--basis-text-font-size-sm);line-height:var(--basis-text-line-height-sm);flex-wrap:wrap;display:flex}.alef-file-list__error{align-items:flex-start;column-gap:var(--basis-space-column-sm);color:var(--basis-color-negative-color-default);display:flex}.alef-file-list__remove{flex:none}.alef-file-list__error>:first-child{margin-block-start:calc((1lh - var(--basis-size-icon-sm)) / 2)}@media (prefers-reduced-motion:no-preference){.alef-file-list__item--new{animation:.15s ease-out alef-file-list-in}}@keyframes alef-file-list-in{0%{opacity:.4;transform:translateY(-4px)}}@media (forced-colors:active){.alef-file-list__item{border-color:canvastext}}`})))()}var C,w,T;function init_file_list$1(){return(init_file_list$1=e((()=>{p(),init_file_list(),h(),g(),v(),b(),C=[`byte`,`kilobyte`,`megabyte`,`gigabyte`],w=0,T=class FileList{label=s.required();files=s.required();removeLabel=s(``);remove=n();allRemoved=n();host=c(i).nativeElement;injector=c(m);sizeFormats;base=`alef-file-list-${++w}`;added=new Set;clicked;constructor(){let e=c(u);this.sizeFormats=C.map((t,n)=>new Intl.NumberFormat(e,{style:`unit`,unit:t,maximumFractionDigits:n===0?0:1}))}ngOnChanges(e){let t=e.files?.previousValue;if(!t)return;let n=new Set(t.map(e=>e.id));for(let e of this.files())n.has(e.id)||this.added.add(e.id);let r=new Set(this.files().map(e=>e.id)),i=[this.focusedId(),this.clicked].find(e=>e!==void 0&&!r.has(e));if(i===void 0)return;this.clicked=void 0;let a=t.findIndex(e=>e.id===i),o=[...t.slice(a+1),...t.slice(0,Math.max(a,0)).reverse()].find(e=>r.has(e.id));f(()=>this.restoreFocus(o?.id),{injector:this.injector})}onRemove(e){this.clicked=e.id,this.remove.emit(e)}formatSize(e){let t=e,n=0;for(;t>=999.95&&n<C.length-1;)t/=1e3,n++;return this.sizeFormats[n].format(t)}focusedId(){let e=this.activeElement();return e&&this.host.contains(e)?e.closest(`.alef-file-list__item`)?.dataset.alefFileId:void 0}restoreFocus(e){let t=this.activeElement();if(t&&t!==this.host.ownerDocument.body)return;if(!this.files().length){this.allRemoved.emit();return}let n=Array.from(this.host.querySelectorAll(`.alef-file-list__item`));(n.find(t=>t.dataset.alefFileId===e)??n[0])?.querySelector(`.alef-file-list__remove`)?.focus()}activeElement(){return this.host.getRootNode().activeElement}static ctorParameters=()=>[];static propDecorators={label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],files:[{type:t,args:[{isSignal:!0,alias:`files`,required:!0}]}],removeLabel:[{type:t,args:[{isSignal:!0,alias:`removeLabel`,required:!1}]}],remove:[{type:l,args:[`remove`]}],allRemoved:[{type:l,args:[`allRemoved`]}]}},T=o([r({selector:`alef-file-list`,standalone:!0,imports:[_,y,x],changeDetection:a.OnPush,encapsulation:d.None,template:`
    @if (files().length) {
      <ul class="alef-file-list__list" role="list" [attr.aria-label]="label()">
        @for (file of files(); track file.id) {
          <li
            class="alef-file-list__item"
            [class.alef-file-list__item--error]="file.error"
            [class.alef-file-list__item--new]="added.has(file.id)"
            [attr.data-alef-file-id]="file.id"
          >
            <div class="alef-file-list__main">
              <span class="alef-file-list__name" [id]="base + '-' + $index">{{ file.name }}</span>
              @if (file.size !== undefined || file.status) {
                <span class="alef-file-list__meta">
                  @if (file.size !== undefined) {
                    <span class="alef-file-list__size">{{ formatSize(file.size) }}</span>
                  }
                  @if (file.status) {
                    <span class="alef-file-list__status">{{ file.status }}</span>
                  }
                </span>
              }
              @if (file.progress !== undefined) {
                <progress
                  alef-progress
                  max="100"
                  [attr.value]="file.progress"
                  [attr.aria-labelledby]="base + '-' + $index"
                ></progress>
              }
              @if (file.error) {
                <span class="alef-file-list__error">
                  <alef-icon size="sm">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      focusable="false"
                    >
                      <path d="M12 3L2 21h20L12 3zM12 10v5M12 18h.01" />
                    </svg>
                  </alef-icon>
                  <span>{{ file.error }}</span>
                </span>
              }
            </div>
            @if (removeLabel()) {
              <button
                alef-button
                class="alef-file-list__remove"
                appearance="subtle"
                iconOnly
                [attr.aria-label]="removeLabel() + ' ' + file.name"
                (click)="onRemove(file)"
              >
                <alef-icon name="close" />
              </button>
            }
          </li>
        }
      </ul>
    }
  `,host:{class:`alef-file-list`,"[class.alef-file-list--empty]":`!files().length`},styles:[S]})],T)})))()}export{init_file_list$1 as n,T as t};