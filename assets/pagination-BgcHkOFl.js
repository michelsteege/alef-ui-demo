import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,E as n,F as r,L as i,P as a,Qt as o,S as s,Tt as c,U as l,Y as u,h as d,k as f,rn as p,w as m,x as h}from"./angular-platform-BIeuJyZU.js";var g;function init_pagination(){return(init_pagination=e((()=>{g=`.alef-pagination{--alef-pagination-digits:1;inline-size:100%;font-family:var(--ams-pagination-font-family);font-size:var(--ams-pagination-font-size);font-weight:var(--ams-pagination-font-weight);line-height:var(--ams-pagination-line-height);display:block;container:alef-pagination/inline-size}.alef-pagination[align]{text-align:inherit}.alef-pagination--empty{display:none}.alef-pagination__list{align-items:center;gap:var(--ams-pagination-link-gap);flex-wrap:wrap;margin:0;padding:0;list-style:none;display:flex}.alef-pagination--align-center>nav>.alef-pagination__list{justify-content:center}.alef-pagination--align-end>nav>.alef-pagination__list{justify-content:flex-end}.alef-pagination__item{margin:0}.alef-pagination__link,.alef-pagination__gap{box-sizing:border-box;min-block-size:var(--basis-pointer-target-min-block-size);min-inline-size:max(var(--basis-pointer-target-min-inline-size), calc(var(--alef-pagination-digits) * .65em + 2 * var(--ams-pagination-link-padding-inline)));font-variant-numeric:tabular-nums;justify-content:center;align-items:center;display:inline-flex}.alef-pagination__link{column-gap:var(--basis-space-text-sm);padding-block:0;padding-inline:var(--ams-pagination-link-padding-inline);border:0;border-block-end:var(--basis-border-width-lg) solid transparent;color:var(--ams-pagination-link-color);font:inherit;font-variant-numeric:tabular-nums;-webkit-text-decoration-line:var(--ams-pagination-link-text-decoration-line);text-decoration-line:var(--ams-pagination-link-text-decoration-line);text-decoration-thickness:var(--ams-pagination-link-text-decoration-thickness);text-underline-offset:var(--ams-pagination-link-text-underline-offset);cursor:var(--basis-action-activate-cursor);background-color:#0000}.alef-pagination__link:hover{color:var(--ams-pagination-link-hover-color);-webkit-text-decoration-line:var(--ams-pagination-link-hover-text-decoration-line);text-decoration-line:var(--ams-pagination-link-hover-text-decoration-line)}.alef-pagination__link:is(:disabled,[aria-disabled]){color:var(--basis-color-disabled-color-default);opacity:.6;cursor:not-allowed;text-decoration-line:none}.alef-pagination__link[aria-current=page]{border-block-end-color:var(--basis-color-selected-border-default);background-color:var(--basis-color-selected-bg-default);color:var(--basis-color-selected-color-default);font-weight:var(--ams-pagination-link-current-font-weight);cursor:default;text-decoration-line:none}.alef-pagination__link:focus-visible{background-color:var(--basis-focus-background-color);color:var(--basis-focus-color);outline:var(--basis-focus-outline-width) var(--basis-focus-outline-style) var(--basis-focus-outline-color);outline-offset:var(--ams-pagination-link-outline-offset)}.alef-pagination__arrow{fill:none;stroke:currentColor;stroke-width:2px;flex:none;block-size:1em;inline-size:1em}.alef-pagination__arrow:dir(rtl){transform:scaleX(-1)}@container alef-pagination (inline-size<40rem){.alef-pagination__list{column-gap:0}.alef-pagination__item:first-child,.alef-pagination__item:last-child{flex:0 0 50%}.alef-pagination__item:first-child{order:-2}.alef-pagination__item:last-child{text-align:end;order:-1}.alef-pagination__link--page,.alef-pagination__gap{min-inline-size:max(1.75rem, calc(var(--alef-pagination-digits) * .65em));padding-inline:0}.alef-pagination__item:not(:first-child,:last-child){text-align:center;flex:0 auto;min-inline-size:14.2857%}}@media (forced-colors:active){.alef-pagination__link{border-block-end-color:canvas}.alef-pagination__link[aria-current=page]{border-block-end-color:highlight}}`})))()}function paginationItems(e,t){let range=(e,t)=>Array.from({length:t},(t,n)=>e+n);return t<=_?range(1,Math.max(t,0)):e<=4?[...range(1,5),`gap-end`,t]:e>=t-3?[1,`gap-start`,...range(t-4,5)]:[1,`gap-start`,...range(e-1,3),`gap-end`,t]}var _;function init_pagination_items(){return(init_pagination_items=e((()=>{_=7})))()}var v;function init_pagination$1(){return(init_pagination$1=e((()=>{p(),init_pagination(),h(),init_pagination_items(),v=class Pagination{label=s.required();page=m.required();pageCount=s.required();pageLabel=s.required();previousLabel=s.required();nextLabel=s.required();align=s(`start`);href=s();pageSelect=n();count=f(()=>Math.max(0,Math.trunc(this.pageCount())||0));current=f(()=>Math.min(Math.max(Math.trunc(this.page())||1,1),Math.max(this.count(),1)));previous=f(()=>Math.max(this.current()-1,1));next=f(()=>Math.min(this.current()+1,this.count()));items=f(()=>paginationItems(this.current(),this.count()));constructor(){let e=c(i).nativeElement;d(()=>{this.current(),this.count();let t=e.ownerDocument.activeElement;e.contains(t)&&t.matches(`:disabled, [aria-disabled]`)&&e.querySelector(`[aria-current="page"]`)?.focus()})}isPage(e){return typeof e==`number`}choose(e,t){e!==this.current()&&(this.pageSelect.emit({page:e,event:t}),this.page.set(e))}follow(e,t){t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||(e===this.current()?t.preventDefault():this.pageSelect.emit({page:e,event:t}))}static ctorParameters=()=>[];static propDecorators={label:[{type:t,args:[{isSignal:!0,alias:`label`,required:!0}]}],page:[{type:t,args:[{isSignal:!0,alias:`page`,required:!0}]},{type:l,args:[`pageChange`]}],pageCount:[{type:t,args:[{isSignal:!0,alias:`pageCount`,required:!0}]}],pageLabel:[{type:t,args:[{isSignal:!0,alias:`pageLabel`,required:!0}]}],previousLabel:[{type:t,args:[{isSignal:!0,alias:`previousLabel`,required:!0}]}],nextLabel:[{type:t,args:[{isSignal:!0,alias:`nextLabel`,required:!0}]}],align:[{type:t,args:[{isSignal:!0,alias:`align`,required:!1}]}],href:[{type:t,args:[{isSignal:!0,alias:`href`,required:!1}]}],pageSelect:[{type:l,args:[`pageSelect`]}]}},v=o([r({selector:`alef-pagination`,standalone:!0,changeDetection:a.OnPush,encapsulation:u.None,template:`
    @if (count() > 1) {
      <nav [attr.aria-label]="label()">
        <ul class="alef-pagination__list" role="list">
          <li class="alef-pagination__item">
            @if (href(); as url) {
              <a
                class="alef-pagination__link alef-pagination__link--previous"
                [attr.href]="current() === 1 ? null : url(previous())"
                [attr.role]="current() === 1 ? 'link' : null"
                [attr.aria-disabled]="current() === 1 || null"
                (click)="follow(previous(), $event)"
              >
                <svg class="alef-pagination__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M10 3L5 8l5 5" />
                </svg>
                {{ previousLabel() }}
              </a>
            } @else {
              <button
                class="alef-pagination__link alef-pagination__link--previous"
                type="button"
                [disabled]="current() === 1"
                (click)="choose(previous(), $event)"
              >
                <svg class="alef-pagination__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M10 3L5 8l5 5" />
                </svg>
                {{ previousLabel() }}
              </button>
            }
          </li>
          @for (item of items(); track item) {
            @if (isPage(item)) {
              <li class="alef-pagination__item">
                @if (href(); as url) {
                  <a
                    class="alef-pagination__link alef-pagination__link--page"
                    [href]="url(item)"
                    [attr.aria-label]="pageLabel() + ' ' + item"
                    [attr.aria-current]="item === current() ? 'page' : null"
                    (click)="follow(item, $event)"
                    >{{ item }}</a
                  >
                } @else {
                  <button
                    class="alef-pagination__link alef-pagination__link--page"
                    type="button"
                    [attr.aria-label]="pageLabel() + ' ' + item"
                    [attr.aria-current]="item === current() ? 'page' : null"
                    (click)="choose(item, $event)"
                  >
                    {{ item }}
                  </button>
                }
              </li>
            } @else {
              <li class="alef-pagination__item alef-pagination__gap" aria-hidden="true">…</li>
            }
          }
          <li class="alef-pagination__item">
            @if (href(); as url) {
              <a
                class="alef-pagination__link alef-pagination__link--next"
                [attr.href]="current() === count() ? null : url(next())"
                [attr.role]="current() === count() ? 'link' : null"
                [attr.aria-disabled]="current() === count() || null"
                (click)="follow(next(), $event)"
              >
                {{ nextLabel() }}
                <svg class="alef-pagination__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M6 3l5 5-5 5" />
                </svg>
              </a>
            } @else {
              <button
                class="alef-pagination__link alef-pagination__link--next"
                type="button"
                [disabled]="current() === count()"
                (click)="choose(next(), $event)"
              >
                {{ nextLabel() }}
                <svg class="alef-pagination__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M6 3l5 5-5 5" />
                </svg>
              </button>
            }
          </li>
        </ul>
      </nav>
    }
  `,host:{class:`alef-pagination`,"[class.alef-pagination--align-center]":`align() === "center"`,"[class.alef-pagination--align-end]":`align() === "end"`,"[class.alef-pagination--empty]":`count() <= 1`,"[style.--alef-pagination-digits]":`count().toString().length`},styles:[g]})],v)})))()}export{init_pagination$1 as n,v as t};