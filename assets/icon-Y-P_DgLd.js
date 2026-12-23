import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,F as n,P as r,Qt as i,S as a,Y as o,rn as s,x as c}from"./angular-platform-BIeuJyZU.js";var l;function init_icon(){return(init_icon=e((()=>{l=`.alef-icon{block-size:1em;inline-size:1em;font-size:var(--basis-size-icon-md);vertical-align:middle;flex:none;justify-content:center;align-items:center;line-height:1;display:inline-flex;overflow:hidden}.alef-icon--sm{font-size:var(--basis-size-icon-sm)}.alef-icon--lg{font-size:var(--basis-size-icon-lg)}.alef-icon--xl{font-size:var(--basis-size-icon-xl)}.alef-icon.alef-icon>*{font-size:inherit;line-height:inherit;flex:none}.alef-icon>svg,.alef-icon>img{block-size:100%;inline-size:100%}`})))()}var u;function init_icon$1(){return(init_icon$1=e((()=>{s(),init_icon(),c(),u=class Icon{name=a();size=a(`md`);label=a();static propDecorators={name:[{type:t,args:[{isSignal:!0,alias:`name`,required:!1}]}],size:[{type:t,args:[{isSignal:!0,alias:`size`,required:!1}]}],label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!1}]}]}},u=i([n({selector:`alef-icon`,standalone:!0,changeDetection:r.OnPush,encapsulation:o.None,template:`
    @if (name(); as name) {
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        focusable="false"
      >
        @switch (name) {
          @case ('close') {
            <path d="M6 6l12 12M18 6L6 18" />
          }
          @case ('menu') {
            <path d="M4 6h16M4 12h16M4 18h16" />
          }
          @case ('chevron-down') {
            <path d="M6 9l6 6 6-6" />
          }
          @case ('chevron-up') {
            <path d="M6 15l6-6 6 6" />
          }
          @case ('copy') {
            <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
          }
          @case ('check') {
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          }
        }
      </svg>
    }
    <ng-content />
  `,host:{class:`alef-icon`,"[class.alef-icon--sm]":`size() === "sm"`,"[class.alef-icon--lg]":`size() === "lg"`,"[class.alef-icon--xl]":`size() === "xl"`,"[attr.role]":`label() ? "img" : null`,"[attr.aria-label]":`label() || null`,"[attr.aria-hidden]":`label() ? null : "true"`},styles:[l]})],u)})))()}export{init_icon$1 as n,u as t};