import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,E as n,F as r,P as i,Qt as a,S as o,U as s,Y as c,i as l,k as u,o as d,rn as f,x as p}from"./angular-platform-BIeuJyZU.js";var m;function init_steps(){return(init_steps=e((()=>{m=`.alef-steps{inline-size:100%;min-inline-size:0;color:var(--basis-color-default-color-document);font-family:var(--basis-text-font-family-default);font-size:var(--basis-text-font-size-md);line-height:var(--basis-text-line-height-md);display:block;container:alef-steps/inline-size}.alef-steps__list{gap:var(--basis-space-row-xs);flex-direction:column;margin:0;padding:0;list-style:none;display:flex}.alef-steps__step{border-inline-start:var(--basis-border-width-lg) solid transparent;border-color:var(--basis-color-default-border-subtle);min-inline-size:0;display:flex}.alef-steps__step--completed{border-color:var(--basis-color-selected-border-subtle)}.alef-steps__step--current{border-color:var(--basis-color-selected-border-default)}.alef-steps__item{box-sizing:border-box;align-items:center;gap:var(--basis-space-column-md);min-inline-size:0;min-block-size:var(--basis-size-sm);padding-block:var(--basis-space-block-xs);padding-inline:var(--basis-space-inline-lg) var(--basis-space-inline-sm);color:inherit;flex:auto;text-decoration-line:none;display:flex}.alef-steps__number{box-sizing:border-box;min-inline-size:var(--basis-size-icon-xl);block-size:var(--basis-size-icon-xl);border:var(--basis-border-width-sm) solid var(--basis-color-default-border-default);border-radius:var(--basis-border-radius-round);color:var(--basis-color-default-color-document);flex:none;justify-content:center;align-items:center;text-decoration:none;display:inline-flex}.alef-steps__step--completed>.alef-steps__item>.alef-steps__number{border:var(--basis-border-width-md) solid var(--basis-color-selected-border-default)}.alef-steps__step--current>.alef-steps__item>.alef-steps__number{border:var(--basis-border-width-md) solid var(--basis-color-selected-border-default);background-color:var(--basis-color-selected-bg-default);color:var(--basis-color-selected-color-default);font-weight:var(--basis-text-font-weight-bold)}.alef-steps__label{overflow-wrap:anywhere;min-inline-size:0}.alef-steps__item--link>.alef-steps__label{color:var(--nl-link-color);text-underline-offset:var(--nl-link-text-underline-offset);text-decoration-line:underline}.alef-steps__item--link:hover>.alef-steps__label{color:var(--nl-link-hover-color);text-decoration-thickness:var(--nl-link-hover-text-decoration-thickness)}.alef-steps__item--link:active>.alef-steps__label{color:var(--nl-link-active-color)}.alef-steps__item--link:focus-visible{background-color:var(--basis-focus-background-color);color:var(--basis-focus-color);outline:var(--basis-focus-outline-width) var(--basis-focus-outline-style) var(--basis-focus-outline-color);outline-offset:var(--basis-focus-outline-offset)}.alef-steps__item--link:focus-visible>.alef-steps__label,.alef-steps__item--link:focus-visible>.alef-steps__number{color:var(--basis-focus-color)}.alef-steps__item--link:focus-visible>.alef-steps__number{background-color:#0000}.alef-steps__step--current>.alef-steps__item>.alef-steps__label{font-weight:var(--basis-text-font-weight-bold)}.alef-steps__check{fill:none;stroke:currentColor;stroke-width:2.5px;flex:none;block-size:1em;inline-size:1em}.alef-steps__hidden{clip-path:inset(50%);white-space:nowrap;block-size:1px;inline-size:1px;position:absolute;overflow:hidden}@container alef-steps (inline-size>=40rem){.alef-steps__list{gap:var(--basis-space-row-sm) var(--basis-space-column-md);flex-flow:wrap}.alef-steps__step{border-block-start:var(--basis-border-width-lg) solid transparent;border-inline-start:0;border-color:var(--basis-color-default-border-subtle);flex:8rem}.alef-steps__step--completed{border-color:var(--basis-color-selected-border-subtle)}.alef-steps__step--current{border-color:var(--basis-color-selected-border-default)}.alef-steps__item{padding-block-start:var(--basis-space-block-lg);padding-inline:var(--basis-space-inline-xs);align-items:flex-start}.alef-steps__label{padding-block-start:calc((var(--basis-size-icon-xl) - 1lh) / 2)}.alef-steps__check{margin-block-start:calc((var(--basis-size-icon-xl) - 1em) / 2)}}@media (forced-colors:active){.alef-steps__step{border-color:canvas}.alef-steps__step--current,.alef-steps__step--current>.alef-steps__item>.alef-steps__number{border-color:highlight}}`})))()}var h;function init_steps$1(){return(init_steps$1=e((()=>{f(),init_steps(),l(),p(),h=class Steps{label=o.required();steps=o.required();current=o();completedLabel=o.required();stepSelect=n();linked=u(()=>this.steps().some(e=>!!e.href));follow(e,t){t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||(e.id===this.current()?t.preventDefault():this.stepSelect.emit({step:e,event:t}))}static propDecorators={label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],steps:[{type:t,args:[{isSignal:!0,alias:`steps`,required:!0}]}],current:[{type:t,args:[{isSignal:!0,alias:`current`,required:!1}]}],completedLabel:[{type:t,args:[{isSignal:!0,alias:`completedLabel`,required:!0}]}],stepSelect:[{type:s,args:[`stepSelect`]}]}},h=a([r({selector:`alef-steps`,standalone:!0,imports:[d],changeDetection:i.OnPush,encapsulation:c.None,template:`
    @if (linked()) {
      <nav [attr.aria-label]="label()">
        <ng-container [ngTemplateOutlet]="list" />
      </nav>
    } @else {
      <ng-container [ngTemplateOutlet]="list" />
    }

    <ng-template #list>
      <ol class="alef-steps__list" role="list" [attr.aria-label]="linked() ? null : label()">
        @for (step of steps(); track step.id; let index = $index) {
          <li
            class="alef-steps__step"
            [class.alef-steps__step--current]="step.id === current()"
            [class.alef-steps__step--completed]="step.completed"
          >
            @if (step.href) {
              <a
                class="alef-steps__item alef-steps__item--link"
                [href]="step.href"
                [attr.aria-current]="step.id === current() ? 'step' : null"
                (click)="follow(step, $event)"
              >
                <ng-container
                  [ngTemplateOutlet]="content"
                  [ngTemplateOutletContext]="{ step, index }"
                />
              </a>
            } @else {
              <span
                class="alef-steps__item"
                [attr.aria-current]="step.id === current() ? 'step' : null"
              >
                <ng-container
                  [ngTemplateOutlet]="content"
                  [ngTemplateOutletContext]="{ step, index }"
                />
              </span>
            }
          </li>
        }
      </ol>
    </ng-template>

    <ng-template #content let-step="step" let-index="index">
      <span class="alef-steps__number" aria-hidden="true">{{ index + 1 }}</span>
      <span class="alef-steps__label">{{ step.label }}</span>
      @if (step.completed) {
        <svg class="alef-steps__check" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M3 8.5l3.5 3.5L13 4.5" />
        </svg>
        &ngsp;<span class="alef-steps__hidden">{{ completedLabel() }}</span>
      }
    </ng-template>
  `,host:{class:`alef-steps`},styles:[m]})],h)})))()}export{init_steps$1 as n,h as t};