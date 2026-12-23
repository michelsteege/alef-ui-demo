import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,Et as n,F as r,P as i,Qt as a,S as o,Y as s,g as c,rn as l,x as u}from"./angular-platform-BIeuJyZU.js";var d;function init_sidebar(){return(init_sidebar=e((()=>{d=`.alef-sidebar{inline-size:100%;min-inline-size:0;display:block;container:alef-sidebar/inline-size}.alef-sidebar__grid{gap:var(--basis-space-row-2xl) var(--basis-space-column-3xl);grid-template-columns:minmax(0,1fr);display:grid}.alef-sidebar__grid>*{min-inline-size:0}.alef-sidebar__grid>:empty{display:none}.alef-sidebar__toggle{justify-content:space-between;align-items:center;gap:var(--basis-space-column-md);box-sizing:border-box;inline-size:100%;min-block-size:var(--basis-size-sm);padding-block:var(--basis-space-block-md);padding-inline:var(--basis-space-inline-xl);border:var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);border-radius:var(--basis-border-radius-md);background-color:var(--basis-color-default-bg-document);color:var(--basis-color-default-color-document);cursor:var(--basis-action-activate-cursor);font-family:var(--basis-text-font-family-default);font-size:var(--basis-text-font-size-md);font-weight:var(--basis-text-font-weight-bold);line-height:var(--basis-text-line-height-md);text-align:start;display:none}.alef-sidebar__toggle:after{content:"";box-sizing:border-box;border-block-end:var(--basis-border-width-md) solid;border-inline-end:var(--basis-border-width-md) solid;flex:none;block-size:.5em;inline-size:.5em;transform:translateY(-25%)rotate(45deg)}.alef-sidebar__toggle[aria-expanded=true]:after{transform:translateY(25%)rotate(225deg)}.alef-sidebar__toggle:hover{background-color:var(--basis-color-default-bg-subtle)}.alef-sidebar__toggle:focus-visible{background-color:var(--basis-focus-background-color);color:var(--basis-focus-color);outline:var(--basis-focus-outline-width) var(--basis-focus-outline-style) var(--basis-focus-outline-color);outline-offset:var(--basis-focus-outline-offset)}@container alef-sidebar (inline-size<48rem){.alef-sidebar__toggle:not(:has(+:empty)){display:flex}.alef-sidebar__start--closed,.alef-sidebar__end--closed{display:none}}@container alef-sidebar (48rem<=inline-size<68rem){.alef-sidebar__grid:has(>.alef-sidebar__start:not(:empty))>.alef-sidebar__toggle--end:not(:has(+:empty)){display:flex}.alef-sidebar__grid:has(>.alef-sidebar__start:not(:empty))>.alef-sidebar__end--closed{display:none}}@container alef-sidebar (inline-size>=48rem){:is(.alef-sidebar--sticky>.alef-sidebar__grid>.alef-sidebar__start,.alef-sidebar--sticky>.alef-sidebar__grid:has(>.alef-sidebar__start:empty)>.alef-sidebar__end){max-block-size:calc(100vh - var(--alef-sticky-offset) - 2 * var(--basis-space-block-xl));align-self:start;position:sticky;inset-block-start:calc(var(--alef-sticky-offset) + var(--basis-space-block-xl));overflow:auto}}@container alef-sidebar (inline-size>=68rem){.alef-sidebar--sticky>.alef-sidebar__grid>.alef-sidebar__end{max-block-size:calc(100vh - var(--alef-sticky-offset) - 2 * var(--basis-space-block-xl));align-self:start;position:sticky;inset-block-start:calc(var(--alef-sticky-offset) + var(--basis-space-block-xl));overflow:auto}}@container alef-sidebar (inline-size>=48rem){.alef-sidebar__grid:has(>.alef-sidebar__start:not(:empty)){grid-template-columns:var(--alef-column-md) minmax(0, 1fr);grid-template-rows:auto 1fr}.alef-sidebar__grid>.alef-sidebar__start{grid-row:1/span 2}.alef-sidebar__grid:has(>.alef-sidebar__toggle--end+:not(.alef-sidebar__end--closed,:empty)){grid-template-rows:auto auto 1fr}.alef-sidebar__grid:has(>.alef-sidebar__toggle--end+:not(.alef-sidebar__end--closed,:empty))>.alef-sidebar__start{grid-row:1/span 3}.alef-sidebar__grid:has(>.alef-sidebar__end:empty){grid-template-rows:auto}.alef-sidebar__grid:has(>.alef-sidebar__end:empty)>.alef-sidebar__start{grid-row:1}.alef-sidebar__grid:has(>.alef-sidebar__start:empty){grid-template-columns:minmax(0, 1fr) var(--alef-column-md)}.alef-sidebar__grid:has(>.alef-sidebar__start:empty)>.alef-sidebar__end{grid-area:1/2}.alef-sidebar__grid:has(>.alef-sidebar__start:empty)>.alef-sidebar__main{grid-area:1/1}}@container alef-sidebar (inline-size>=68rem){.alef-sidebar__grid:has(>.alef-sidebar__start:not(:empty)):has(>.alef-sidebar__end:not(:empty)){grid-template-columns:var(--alef-column-md) minmax(0, 1fr) var(--alef-column-md);grid-template-rows:auto}.alef-sidebar__grid:has(>.alef-sidebar__end:not(:empty))>.alef-sidebar__start{grid-row:1}.alef-sidebar__grid:has(>.alef-sidebar__start:not(:empty))>.alef-sidebar__main{grid-area:1/2}.alef-sidebar__grid:has(>.alef-sidebar__start:not(:empty))>.alef-sidebar__end{grid-area:1/3}}@media (prefers-reduced-motion:no-preference){.alef-sidebar--sticky>.alef-sidebar__grid>.alef-sidebar__start,.alef-sidebar--sticky>.alef-sidebar__grid>.alef-sidebar__end{transition:inset-block-start .2s}}`})))()}var f,p;function init_sidebar$1(){return(init_sidebar$1=e((()=>{l(),init_sidebar(),u(),f=0,p=class Sidebar{sticky=o(!1,{transform:c});startLabel=o();endLabel=o();id=`alef-sidebar-${f++}`;startOpen=n(!1);endOpen=n(!1);static propDecorators={sticky:[{type:t,args:[{isSignal:!0,alias:`sticky`,required:!1}]}],startLabel:[{type:t,args:[{isSignal:!0,alias:`startLabel`,required:!1}]}],endLabel:[{type:t,args:[{isSignal:!0,alias:`endLabel`,required:!1}]}]}},p=a([r({selector:`alef-sidebar`,standalone:!0,changeDetection:i.OnPush,encapsulation:s.None,template:`
    <div class="alef-sidebar__grid">
      @if (startLabel()) {
        <button
          type="button"
          class="alef-sidebar__toggle alef-sidebar__toggle--start"
          [attr.aria-expanded]="startOpen()"
          [attr.aria-controls]="id + '-start'"
          (click)="startOpen.set(!startOpen())"
        >
          {{ startLabel() }}
        </button>
      }
      <div
        class="alef-sidebar__start"
        [id]="id + '-start'"
        [class.alef-sidebar__start--closed]="startLabel() && !startOpen()"
      >
        <ng-content select="[alef-sidebar-start]" />
      </div>
      @if (endLabel()) {
        <button
          type="button"
          class="alef-sidebar__toggle alef-sidebar__toggle--end"
          [attr.aria-expanded]="endOpen()"
          [attr.aria-controls]="id + '-end'"
          (click)="endOpen.set(!endOpen())"
        >
          {{ endLabel() }}
        </button>
      }
      <div
        class="alef-sidebar__end"
        [id]="id + '-end'"
        [class.alef-sidebar__end--closed]="endLabel() && !endOpen()"
      >
        <ng-content select="[alef-sidebar-end]" />
      </div>
      <div class="alef-sidebar__main"><ng-content /></div>
    </div>
  `,host:{class:`alef-sidebar`,"[class.alef-sidebar--sticky]":`sticky()`},styles:[d]})],p)})))()}export{init_sidebar$1 as n,p as t};