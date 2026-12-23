import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,C as n,F as r,L as i,P as a,Qt as o,S as s,Tt as c,Y as l,rn as u,x as d}from"./angular-platform-BIeuJyZU.js";import{n as f,t as p}from"./link-CjSPAf7y.js";import{n as m,t as h}from"./alert-NSPPcStF.js";import{n as g,t as _}from"./unordered-list-DuTQc6Y-.js";var v;function init_error_summary(){return(init_error_summary=e((()=>{v=`.alef-error-summary{border-radius:var(--basis-border-radius-md);display:block}.alef-error-summary[hidden]{display:none}.alef-error-summary:focus{outline:var(--basis-focus-outline-width) var(--basis-focus-outline-style) var(--basis-focus-outline-color);outline-offset:var(--basis-focus-outline-offset)}.alef-error-summary__heading>*{margin-block:0}.alef-error-summary li>a{vertical-align:top;max-inline-size:100%;display:inline-block}`})))()}function labelOf(e){let{type:t,labels:n}=e;return(t===`radio`||t===`checkbox`?e.closest(`fieldset`):null)??n?.[0]??e}var y,b;function init_error_summary$1(){return(init_error_summary$1=e((()=>{u(),init_error_summary(),d(),m(),f(),g(),y=0,b=class ErrorSummary{errors=s.required();host=c(i).nativeElement;headingId=`alef-error-summary-${++y}-heading`;focus(){this.host.focus()}goTo(e,t){if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let r=this.host.ownerDocument.getElementById(t);r?(e.preventDefault(),labelOf(r).scrollIntoView({block:`start`,behavior:`instant`}),r.focus({preventScroll:!0}),r.scrollIntoView({block:`nearest`,behavior:`instant`})):n()&&console.error(`alef-error-summary: geen element met id "${t}" gevonden. Geef het veld een vast id en gebruik dat als fieldId.`)}static propDecorators={errors:[{type:t,args:[{isSignal:!0,alias:`errors`,required:!0}]}]}},b=o([r({selector:`alef-error-summary`,standalone:!0,imports:[h,p,_],changeDetection:a.OnPush,encapsulation:l.None,template:`
    @if (errors().length) {
      <alef-alert status="negative">
        <div class="alef-error-summary__heading" [id]="headingId"><ng-content /></div>
        <ul alef-unordered-list>
          @for (error of errors(); track $index) {
            <li>
              <a
                alef-link
                [attr.href]="'#' + error.fieldId"
                (click)="goTo($event, error.fieldId)"
                >{{ error.message }}</a
              >
            </li>
          }
        </ul>
      </alef-alert>
    }
  `,host:{class:`alef-error-summary`,"[attr.role]":`errors().length ? "group" : null`,"[attr.tabindex]":`errors().length ? -1 : null`,"[attr.aria-labelledby]":`errors().length ? headingId : null`,"[attr.hidden]":`errors().length ? null : ""`},styles:[v]})],b)})))()}export{init_error_summary$1 as n,b as t};