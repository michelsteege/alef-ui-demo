import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,F as n,P as r,Qt as i,S as a,Y as o,rn as s,x as c}from"./angular-platform-BIeuJyZU.js";var l;function init_alert(){return(init_alert=e((()=>{l=`.alef-alert{align-items:start;column-gap:var(--utrecht-alert-column-gap);box-sizing:border-box;background-color:var(--utrecht-alert-background-color);border-color:var(--utrecht-alert-border-color);border-radius:var(--utrecht-alert-border-radius);border-style:solid;border-width:var(--utrecht-alert-border-width);color:var(--utrecht-alert-color);padding-block:var(--utrecht-alert-padding-block-start) var(--utrecht-alert-padding-block-end);padding-inline:var(--utrecht-alert-padding-inline-start) var(--utrecht-alert-padding-inline-end);grid-template-columns:auto minmax(0,1fr);display:grid}.alef-alert__icon{block-size:var(--utrecht-alert-icon-size);color:var(--utrecht-alert-icon-color);inline-size:var(--utrecht-alert-icon-size);margin-block-start:var(--utrecht-alert-icon-inset-block-start)}.alef-alert__content{overflow-wrap:anywhere;row-gap:var(--utrecht-alert-content-row-gap);flex-direction:column;min-inline-size:0;display:flex}.alef-alert>.alef-alert__content>*{margin-block:0}.alef-alert__content>a{align-self:flex-start;max-inline-size:100%}.alef-alert--informative{background-color:var(--utrecht-alert-info-background-color);border-color:var(--utrecht-alert-info-border-color);color:var(--utrecht-alert-info-color)}.alef-alert--informative>.alef-alert__icon{color:var(--utrecht-alert-icon-info-color)}.alef-alert--positive{background-color:var(--utrecht-alert-ok-background-color);border-color:var(--utrecht-alert-ok-border-color);color:var(--utrecht-alert-ok-color)}.alef-alert--positive>.alef-alert__icon{color:var(--utrecht-alert-icon-ok-color)}.alef-alert--warning{background-color:var(--utrecht-alert-warning-background-color);border-color:var(--utrecht-alert-warning-border-color);color:var(--utrecht-alert-warning-color)}.alef-alert--warning>.alef-alert__icon{color:var(--basis-color-warning-color-document)}.alef-alert--negative{background-color:var(--utrecht-alert-error-background-color);border-color:var(--utrecht-alert-error-border-color);color:var(--utrecht-alert-error-color)}.alef-alert--negative>.alef-alert__icon{color:var(--utrecht-alert-icon-error-color)}@media (forced-colors:active){.alef-alert{border-color:canvastext;border-width:var(--basis-border-width-sm)}}`})))()}var u;function init_alert$1(){return(init_alert$1=e((()=>{s(),init_alert(),c(),u=class Alert{status=a(`informative`);static propDecorators={status:[{type:t,args:[{isSignal:!0,alias:`status`,required:!1}]}]}},u=i([n({selector:`alef-alert`,standalone:!0,changeDetection:r.OnPush,encapsulation:o.None,template:`
    <svg
      class="alef-alert__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (status()) {
        @case ('positive') {
          <circle cx="12" cy="12" r="10" />
          <path d="M7.5 12.5l3 3 6-6.5" />
        }
        @case ('warning') {
          <path d="M12 3L2 21h20z" />
          <path d="M12 10v4.5M12 17.75v.01" />
        }
        @case ('negative') {
          <circle cx="12" cy="12" r="10" />
          <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" />
        }
        @default {
          <circle cx="12" cy="12" r="10" />
          <path d="M12 11v6M12 7.5v.01" />
        }
      }
    </svg>
    <div class="alef-alert__content"><ng-content /></div>
  `,host:{class:`alef-alert`,"[class.alef-alert--informative]":`status() === "informative"`,"[class.alef-alert--positive]":`status() === "positive"`,"[class.alef-alert--warning]":`status() === "warning"`,"[class.alef-alert--negative]":`status() === "negative"`},styles:[l]})],u)})))()}export{init_alert$1 as n,u as t};