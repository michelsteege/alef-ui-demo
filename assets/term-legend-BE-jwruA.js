import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,F as n,P as r,Qt as i,S as a,Y as o,rn as s,x as c}from"./angular-platform-BIeuJyZU.js";import{n as l,t as u}from"./term-D7fEfIno.js";var d;function init_term_legend(){return(init_term_legend=e((()=>{d=`.alef-term-legend{min-inline-size:0;font-family:var(--basis-text-font-family-default);font-size:var(--basis-text-font-size-md);line-height:var(--basis-text-line-height-md);display:block}.alef-term-legend__list{gap:var(--basis-space-row-2xs) var(--basis-space-column-lg);flex-wrap:wrap;margin:0;padding:0;list-style:none;display:flex}.alef-term-legend__swatch{border-radius:var(--basis-border-radius-sm);border:.375em solid;margin-inline-end:.375em;display:inline-block}`})))()}var f;function init_term_legend$1(){return(init_term_legend$1=e((()=>{s(),init_term_legend(),c(),l(),f=class TermLegend{label=a.required();items=a.required();static propDecorators={label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],items:[{type:t,args:[{isSignal:!0,alias:`items`,required:!0}]}]}},f=i([n({selector:`alef-term-legend`,standalone:!0,imports:[u],changeDetection:r.OnPush,encapsulation:o.None,template:`<ul class="alef-term-legend__list" role="list" [attr.aria-label]="label()">
    @for (item of items(); track item.kind) {
      <li>
        <span alef-term [color]="item.color"
          ><span class="alef-term-legend__swatch" aria-hidden="true"></span>{{ item.kind }}</span
        >
      </li>
    }
  </ul>`,host:{class:`alef-term-legend`},styles:[d]})],f)})))()}export{init_term_legend$1 as n,f as t};