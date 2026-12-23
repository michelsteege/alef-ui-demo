import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,D as n,Et as r,F as i,L as a,M as o,P as s,Qt as c,S as l,T as u,Tt as d,U as f,Y as p,g as m,h,k as g,mt as _,p as v,rn as y,w as b,x,xt as S}from"./angular-platform-BIeuJyZU.js";import{n as C,t as w}from"./button-DSy3ZWRm.js";import{n as T,t as E}from"./positioning-CPLJ2Vjb.js";import{n as D,t as O}from"./icon-Y-P_DgLd.js";import{n as k,t as A}from"./form-label-BshPkDXZ.js";import{n as j,t as M}from"./textbox-B7CdPVMS.js";import{n as N,r as P,t as F}from"./matches-B_Y6kZwN.js";var I;function init_combobox(){return(init_combobox=e((()=>{I=`.alef-combobox{font-size:var(--utrecht-form-field-font-size);margin:0;display:block;position:relative}.alef-combobox__label{margin-block-end:var(--utrecht-form-field-label-margin-block-end)}.alef-combobox__hint{color:var(--utrecht-form-field-description-color);font-family:var(--utrecht-form-field-description-font-family);font-size:var(--utrecht-form-field-description-font-size);line-height:var(--utrecht-form-field-description-line-height);margin-block:0 var(--utrecht-form-field-description-margin-block-end)}.alef-combobox__error{background-color:var(--utrecht-form-field-error-message-background-color);color:var(--utrecht-form-field-error-message-color);font-family:var(--utrecht-form-field-error-message-font-family);font-size:var(--utrecht-form-field-error-message-font-size);font-weight:var(--utrecht-form-field-error-message-font-weight);line-height:var(--utrecht-form-field-error-message-line-height);margin-block:var(--utrecht-form-field-error-message-margin-block-start) var(--utrecht-form-field-error-message-margin-block-end);padding-block:var(--utrecht-form-field-error-message-padding-block-start) var(--utrecht-form-field-error-message-padding-block-end);padding-inline:var(--utrecht-form-field-error-message-padding-inline-start) var(--utrecht-form-field-error-message-padding-inline-end)}.alef-combobox--invalid{border-inline-start:var(--utrecht-form-field-invalid-border-inline-start-width) solid var(--utrecht-form-field-invalid-border-inline-start-color);padding-inline-start:var(--utrecht-form-field-invalid-padding-inline-start)}.alef-combobox__field{max-inline-size:var(--utrecht-textbox-max-inline-size);display:flex}.alef-combobox__field>.alef-combobox__input{flex:1;min-inline-size:0}.alef-combobox__field>.alef-combobox__input:has(+.alef-combobox__toggle){border-start-end-radius:0;border-end-end-radius:0}.alef-combobox__field>.alef-combobox__toggle{border-start-start-radius:0;border-end-start-radius:0;flex:none;margin-inline-start:calc(-1 * var(--utrecht-textbox-border-width))}.alef-combobox--invalid>.alef-combobox__field>.alef-combobox__toggle{border-color:var(--utrecht-textbox-invalid-border-color)}.alef-combobox__field>.alef-combobox__input:focus{z-index:1;position:relative}.alef-combobox__popup{z-index:100;box-sizing:border-box;block-size:fit-content;max-block-size:min(var(--utrecht-listbox-max-block-size), 20rem);border:var(--utrecht-listbox-border-width) solid var(--utrecht-listbox-border-color);border-radius:var(--utrecht-listbox-border-radius);background-color:var(--utrecht-listbox-background-color);box-shadow:var(--basis-box-shadow-lg);color:var(--utrecht-listbox-option-color);font-family:var(--basis-text-font-family-default);font-size:var(--basis-text-font-size-md);font-weight:var(--utrecht-listbox-font-weight);line-height:var(--basis-text-line-height-md);text-align:start;flex-direction:column;margin:0;padding:0;display:none;position:fixed;inset:auto;overflow:hidden}.alef-combobox__popup--open{display:flex}.alef-combobox__message{padding-block:var(--basis-space-block-sm);padding-inline:var(--basis-space-inline-md);margin:0}.alef-combobox__more{border-block-start:var(--utrecht-listbox-border-width) solid var(--utrecht-listbox-border-color);font-size:var(--basis-text-font-size-sm);flex:none}.alef-combobox__list{overscroll-behavior:contain;min-block-size:0;padding-block:var(--utrecht-listbox-padding-block-start) var(--utrecht-listbox-padding-block-end);padding-inline:var(--utrecht-listbox-padding-inline-start) var(--utrecht-listbox-padding-inline-end);margin:0;list-style:none;position:relative;overflow:auto}.alef-combobox__list[hidden]{display:none}.alef-combobox__option{box-sizing:border-box;align-items:center;column-gap:var(--basis-space-column-sm);min-block-size:var(--utrecht-listbox-option-min-block-size);padding-block:var(--basis-space-block-xs);padding-inline:var(--basis-space-inline-md);background-color:var(--utrecht-listbox-option-background-color);color:var(--utrecht-listbox-option-color);cursor:var(--basis-action-activate-cursor);display:flex;position:relative}.alef-combobox__option:hover{background-color:var(--utrecht-listbox-option-hover-background-color);color:var(--utrecht-listbox-option-hover-color)}.alef-combobox__option[aria-selected=true]{background-color:var(--basis-color-selected-bg-default);color:var(--basis-color-selected-color-default)}.alef-combobox__option--active,.alef-combobox__option--active:hover{background-color:var(--utrecht-listbox-option-hover-background-color);color:var(--utrecht-listbox-option-hover-color)}.alef-combobox__option--active[aria-selected=true]{background-color:var(--basis-color-selected-bg-hover);color:var(--basis-color-selected-color-hover)}.alef-combobox__option--active:before{content:"";border-inline-start:var(--basis-border-width-lg) solid var(--basis-focus-outline-color);position:absolute;inset-block:0;inset-inline-start:0}.alef-combobox__option[aria-disabled=true]{background-color:var(--utrecht-listbox-option-background-color);color:var(--basis-color-disabled-color-default);cursor:default}.alef-combobox__option--active[aria-disabled=true]{background-color:var(--utrecht-listbox-option-hover-background-color)}.alef-combobox__check{flex:none;justify-content:center;align-items:center;block-size:1em;inline-size:1em;display:inline-flex}[aria-selected=true]>.alef-combobox__check:before{content:"";border:.15em solid;border-width:0 .15em .15em 0;block-size:.6em;inline-size:.3em;transform:translateY(-.08em)rotate(45deg)}.alef-combobox__text{overflow-wrap:anywhere;flex-direction:column;min-inline-size:0;display:flex}.alef-combobox__match{font-weight:var(--basis-text-font-weight-bold)}.alef-combobox__description{font-size:var(--basis-text-font-size-sm)}.alef-combobox__status{clip-path:inset(50%);white-space:nowrap;block-size:1px;inline-size:1px;position:absolute;overflow:hidden}@media (forced-colors:active){.alef-combobox__option--active{outline:var(--basis-focus-outline-width) solid Highlight;outline-offset:calc(-1 * var(--basis-focus-outline-width))}.alef-combobox__option--active:before{border-color:highlight}.alef-combobox__option[aria-disabled=true]{color:graytext}}`})))()}var L,R,z,B,V,H;function init_combobox$1(){return(init_combobox$1=e((()=>{y(),init_combobox(),x(),C(),k(),N(),D(),E(),j(),L=0,R=4,z=8,B=96,V=500,H=class Combobox{label=l.required();hint=l();error=l();options=l.required();value=b(null);query=b(``);filter=l(`contains`);loading=l(!1,{transform:m});loadingText=l();emptyText=l.required();resultText=l.required();toggleLabel=l();maxOptions=l(50,{transform:u});moreText=l();inputId=l();disabled=l(!1,{transform:m});required=l(!1,{transform:m});base=`alef-combobox-${++L}`;fieldId=g(()=>this.inputId()||`${this.base}-input`);describedBy=g(()=>[this.hint()?`${this.base}-hint`:``,this.error()?`${this.base}-error`:``].filter(Boolean).join(` `)||null);open=r(!1);active=r(null);wanted=g(()=>this.filter()===`contains`&&this.value()===null?F(this.query().trim()):``);matches=g(()=>{let e=this.wanted();return e?this.options().filter(t=>F(t.label).includes(e)):this.options()});shown=g(()=>this.loading()?[]:this.matches().slice(0,this.maxOptions()));items=g(()=>{let e=this.value()===null?F(this.query().trim()):``;return this.shown().map(t=>({option:t,parts:P(t.label,e)}))});message=g(()=>this.loading()?this.loadingText()??``:this.matches().length?``:this.emptyText());popupShown=g(()=>this.open()&&!this.disabled()&&!!(this.shown().length||this.message()));expanded=g(()=>this.popupShown()&&this.shown().length>0);activeIndex=g(()=>this.expanded()?this.shown().findIndex(e=>e.value===this.active()):-1);activeId=g(()=>this.activeIndex()<0?null:`${this.base}-option-${this.activeIndex()}`);status=r(``);host=d(a).nativeElement;control=n.required(`control`,{read:a});field=n.required(`field`);popup=n.required(`popup`);list=n.required(`list`);listening=null;known=null;pending=!1;constructor(){S(()=>{let e=this.value(),t=this.options();o(()=>{if(e!==this.known&&(this.known=e,this.pending=e!==null,e===null&&this.query.set(``)),!this.pending)return;let n=t.find(t=>t.value===e);n&&(this.pending=!1,this.query.set(n.label))})}),S(e=>{if(!this.open()||this.disabled()){this.status.set(``);return}let t=this.matches().length,n=this.loading()?this.loadingText()??``:t?this.resultText()(t):this.emptyText(),r=setTimeout(()=>this.status.set(n),V);e(()=>clearTimeout(r))}),h(()=>{let e=this.popupShown();this.shown(),this.message(),this.activeIndex(),o(()=>{e?(this.place(),this.reveal()):this.hide()})}),d(_).onDestroy(()=>this.listening?.abort())}focus(){this.control().nativeElement.focus()}show(){this.disabled()||this.open()||(this.active.set(null),this.open.set(!0))}close(){this.open.set(!1),this.active.set(null)}toggle(){let e=this.popupShown();this.focus(),e?this.close():this.show()}type(e){this.set(null,e.target.value),this.active.set(null),this.open.set(!0)}choose(e){e.disabled||(this.set(e.value,e.label),this.close())}onKeydown(e){if(e.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey)return;let{key:t}=e;if(t===`ArrowDown`||t===`ArrowUp`){if(e.shiftKey)return;e.preventDefault(),this.move(t===`ArrowDown`?1:-1,e.altKey)}else if(t===`Enter`){let t=this.shown()[this.activeIndex()];if(!t){this.close();return}e.preventDefault(),this.choose(t)}else if(t===`Escape`){if(this.popupShown())this.close();else if(this.query()||this.value()!==null)this.set(null,``),this.close();else return;e.preventDefault(),e.stopPropagation()}else t===`Tab`?this.close():(t===`Home`||t===`End`||t===`ArrowLeft`||t===`ArrowRight`)&&this.active.set(null)}set(e,t){this.known=e,this.pending=!1,this.value.set(e),this.query.set(t)}move(e,t){let n=this.popupShown();this.show();let r=this.shown(),i;if(!t&&r.length){if(n&&this.activeIndex()>=0)i=(this.activeIndex()+e+r.length)%r.length;else{let t=r.findIndex(e=>e.value===this.value());i=t>=0?t:e===1?0:r.length-1}this.active.set(r[i].value)}}place(){let e=this.popup().nativeElement,t=this.list().nativeElement,n=e.ownerDocument,r=n.defaultView,i=n.documentElement,a=this.field().nativeElement.getBoundingClientRect(),o=t.scrollTop,s={width:a.width,height:0},c={width:i.clientWidth,height:i.clientHeight},l={side:`block-end`,align:`start`,gap:R,margin:z,rtl:r.getComputedStyle(e).direction===`rtl`};e.classList.add(`alef-combobox__popup--open`),e.style.inlineSize=`${a.width}px`,e.style.maxBlockSize=``,e.matches(`[data-alef-open]`)||e.showPopover?.(),e.dataset.alefOpen=``,s.height=e.offsetHeight;let u=T(a,s,c,l),d=(u.side===`block-end`?c.height-a.bottom:a.top)-R-z;s.height>d&&(s.height=Math.max(d,Math.min(B,s.height)),e.style.maxBlockSize=`${s.height}px`,u=T(a,s,c,{...l,side:u.side})),e.style.left=`${u.left}px`,e.style.top=`${u.top}px`,t.scrollTop=o,this.listen()}hide(){let e=this.popup().nativeElement;this.listening?.abort(),this.listening=null,e.matches(`[data-alef-open]`)&&(e.isConnected&&e.hidePopover?.(),delete e.dataset.alefOpen,e.classList.remove(`alef-combobox__popup--open`),this.list().nativeElement.scrollTop=0)}listen(){if(this.listening)return;let e=this.popup().nativeElement,t=e.ownerDocument.defaultView;this.listening=new AbortController;let{signal:n}=this.listening;e.ownerDocument.addEventListener(`scroll`,t=>{e.contains(t.target)||this.place()},{capture:!0,passive:!0,signal:n}),t.addEventListener(`resize`,()=>this.place(),{signal:n});let r=new ResizeObserver(()=>this.place());r.observe(this.host),n.addEventListener(`abort`,()=>r.disconnect())}reveal(){let e=this.activeIndex();if(e<0)return;let t=this.list().nativeElement,n=t.children[e],r=n.offsetTop+n.offsetHeight;n.offsetTop<t.scrollTop?t.scrollTop=n.offsetTop:r>t.scrollTop+t.clientHeight&&(t.scrollTop=r-t.clientHeight)}static ctorParameters=()=>[];static propDecorators={label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],hint:[{type:t,args:[{isSignal:!0,alias:`hint`,required:!1}]}],error:[{type:t,args:[{isSignal:!0,alias:`error`,required:!1}]}],options:[{type:t,args:[{isSignal:!0,alias:`options`,required:!0}]}],value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:f,args:[`valueChange`]}],query:[{type:t,args:[{isSignal:!0,alias:`query`,required:!1}]},{type:f,args:[`queryChange`]}],filter:[{type:t,args:[{isSignal:!0,alias:`filter`,required:!1}]}],loading:[{type:t,args:[{isSignal:!0,alias:`loading`,required:!1}]}],loadingText:[{type:t,args:[{isSignal:!0,alias:`loadingText`,required:!1}]}],emptyText:[{type:t,args:[{isSignal:!0,alias:`emptyText`,required:!0}]}],resultText:[{type:t,args:[{isSignal:!0,alias:`resultText`,required:!0}]}],toggleLabel:[{type:t,args:[{isSignal:!0,alias:`toggleLabel`,required:!1}]}],maxOptions:[{type:t,args:[{isSignal:!0,alias:`maxOptions`,required:!1}]}],moreText:[{type:t,args:[{isSignal:!0,alias:`moreText`,required:!1}]}],inputId:[{type:t,args:[{isSignal:!0,alias:`inputId`,required:!1}]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],required:[{type:t,args:[{isSignal:!0,alias:`required`,required:!1}]}],control:[{type:v,args:[`control`,{read:a,isSignal:!0}]}],field:[{type:v,args:[`field`,{isSignal:!0}]}],popup:[{type:v,args:[`popup`,{isSignal:!0}]}],list:[{type:v,args:[`list`,{isSignal:!0}]}]}},H=c([i({selector:`alef-combobox`,standalone:!0,imports:[w,A,O,M],changeDetection:s.OnPush,encapsulation:p.None,template:`
    <label alef-form-label class="alef-combobox__label" [id]="base + '-label'" [for]="fieldId()">{{
      label()
    }}</label>
    @if (hint()) {
      <p class="alef-combobox__hint" [id]="base + '-hint'">{{ hint() }}</p>
    }
    @if (error()) {
      <p class="alef-combobox__error" [id]="base + '-error'">{{ error() }}</p>
    }
    <div #field class="alef-combobox__field">
      <input
        #control
        alef-textbox
        class="alef-combobox__input"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        [id]="fieldId()"
        [value]="query()"
        [attr.aria-expanded]="expanded()"
        [attr.aria-controls]="base + '-list'"
        [attr.aria-activedescendant]="activeId()"
        [attr.aria-describedby]="describedBy()"
        [attr.aria-invalid]="error() ? 'true' : null"
        [disabled]="disabled()"
        [required]="required()"
        (input)="type($event)"
        (click)="show()"
        (keydown)="onKeydown($event)"
        (blur)="close()"
      />
      @if (toggleLabel()) {
        <button
          alef-button
          appearance="secondary"
          iconOnly
          class="alef-combobox__toggle"
          tabindex="-1"
          [attr.aria-label]="toggleLabel()"
          [attr.aria-expanded]="expanded()"
          [attr.aria-controls]="base + '-list'"
          [disabled]="disabled()"
          (mousedown)="$event.preventDefault()"
          (click)="toggle()"
        >
          <alef-icon [name]="popupShown() ? 'chevron-up' : 'chevron-down'" />
        </button>
      }
    </div>
    <!-- A press in the list must not take the focus away from the field. -->
    <div #popup class="alef-combobox__popup" popover="manual" (mousedown)="$event.preventDefault()">
      @if (message()) {
        <p class="alef-combobox__message">{{ message() }}</p>
      }
      <ul
        #list
        class="alef-combobox__list"
        role="listbox"
        [id]="base + '-list'"
        [attr.aria-labelledby]="base + '-label'"
        [hidden]="!shown().length"
      >
        @for (item of items(); track item.option.value; let index = $index) {
          <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
          <li
            class="alef-combobox__option"
            role="option"
            [id]="base + '-option-' + index"
            [class.alef-combobox__option--active]="index === activeIndex()"
            [attr.aria-selected]="item.option.value === value()"
            [attr.aria-disabled]="item.option.disabled ? 'true' : null"
            (click)="choose(item.option)"
          >
            <span class="alef-combobox__check" aria-hidden="true"></span>
            <span class="alef-combobox__text">
              <span class="alef-combobox__name"
                >{{ item.parts.before
                }}<span class="alef-combobox__match">{{ item.parts.match }}</span
                >{{ item.parts.after }}</span
              >
              @if (item.option.description) {
                <span class="alef-combobox__description">{{ item.option.description }}</span>
              }
            </span>
          </li>
        }
      </ul>
      @if (moreText() && matches().length > shown().length && shown().length) {
        <p class="alef-combobox__message alef-combobox__more">{{ moreText() }}</p>
      }
    </div>
    <div class="alef-combobox__status" role="status">{{ status() }}</div>
  `,host:{class:`alef-combobox`,"[class.alef-combobox--invalid]":`!!error()`},styles:[I]})],H)})))()}export{init_combobox$1 as n,H as t};