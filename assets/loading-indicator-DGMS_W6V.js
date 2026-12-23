import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,F as n,P as r,Qt as i,S as a,Y as o,g as s,rn as c,x as l}from"./angular-platform-BIeuJyZU.js";var u;function init_loading_indicator(){return(init_loading_indicator=e((()=>{u=`.alef-loading-indicator{justify-content:center;align-items:center;gap:var(--basis-space-block-sm) var(--basis-space-inline-sm);vertical-align:middle;max-inline-size:100%;display:inline-flex;position:relative}.alef-loading-indicator--lg{text-align:center;flex-direction:column;display:flex}.alef-loading-indicator>.alef-loading-indicator__spinner{block-size:var(--basis-size-icon-sm);inline-size:var(--basis-size-icon-sm);flex:none}.alef-loading-indicator--md>.alef-loading-indicator__spinner{block-size:var(--basis-size-icon-xl);inline-size:var(--basis-size-icon-xl)}.alef-loading-indicator--lg>.alef-loading-indicator__spinner{block-size:var(--basis-size-icon-4xl);inline-size:var(--basis-size-icon-4xl)}.alef-loading-indicator>.alef-loading-indicator__label{overflow-wrap:anywhere;min-inline-size:0;font-family:var(--basis-text-font-family-default);font-size:var(--basis-text-font-size-md);line-height:var(--basis-text-line-height-md)}.alef-loading-indicator>.alef-loading-indicator__label--hidden{clip-path:inset(50%);white-space:nowrap;block-size:1px;inline-size:1px;position:absolute;overflow:hidden}.alef-loading-indicator--delayed{animation:1ms linear .4s both alef-loading-indicator-appear}@media (prefers-reduced-motion:no-preference){.alef-loading-indicator>.alef-loading-indicator__spinner{animation:.9s linear infinite alef-loading-indicator-spin}}@media (prefers-reduced-motion:reduce){.alef-loading-indicator>.alef-loading-indicator__spinner{animation:2s ease-in-out infinite alternate alef-loading-indicator-pulse}}@keyframes alef-loading-indicator-appear{0%{opacity:0}to{opacity:1}}@keyframes alef-loading-indicator-spin{to{transform:rotate(1turn)}}@keyframes alef-loading-indicator-pulse{0%{opacity:1}to{opacity:.6}}`})))()}var d;function init_loading_indicator$1(){return(init_loading_indicator$1=e((()=>{c(),init_loading_indicator(),l(),d=class LoadingIndicator{label=a();size=a(`sm`);showLabel=a(!1,{transform:s});delayed=a(!1,{transform:s});static propDecorators={label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!1}]}],size:[{type:t,args:[{isSignal:!0,alias:`size`,required:!1}]}],showLabel:[{type:t,args:[{isSignal:!0,alias:`showLabel`,required:!1}]}],delayed:[{type:t,args:[{isSignal:!0,alias:`delayed`,required:!1}]}]}},d=i([n({selector:`alef-loading-indicator`,standalone:!0,changeDetection:r.OnPush,encapsulation:o.None,template:`
    <svg
      class="alef-loading-indicator__spinner"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="3"
      stroke-linecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 3a9 9 0 1 1-9 9" />
    </svg>
    @if (label()) {
      <span
        class="alef-loading-indicator__label"
        [class.alef-loading-indicator__label--hidden]="!showLabel()"
        >{{ label() }}</span
      >
    }
  `,host:{class:`alef-loading-indicator`,"[class.alef-loading-indicator--sm]":`size() === "sm"`,"[class.alef-loading-indicator--md]":`size() === "md"`,"[class.alef-loading-indicator--lg]":`size() === "lg"`,"[class.alef-loading-indicator--delayed]":`delayed()`,"[attr.aria-hidden]":`label() ? null : "true"`},styles:[u]})],d)})))()}export{init_loading_indicator$1 as n,d as t};