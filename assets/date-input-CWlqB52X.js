import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{B as t,D as n,Et as r,F as i,L as a,M as o,P as s,Qt as c,S as l,U as u,Y as d,Z as f,g as p,j as m,k as h,p as g,rn as _,w as v,x as y,xt as b}from"./angular-platform-BIeuJyZU.js";import{n as x,t as S}from"./button-DSy3ZWRm.js";import{n as C,t as w}from"./icon-Y-P_DgLd.js";import{n as T,t as E}from"./form-label-BshPkDXZ.js";import{n as D,t as O}from"./textbox-B7CdPVMS.js";var k;function init_date_input(){return(init_date_input=e((()=>{k=`.alef-date-input{display:block}.alef-date-input__group{border:0;min-inline-size:0;margin:0;padding:0}.alef-date-input__legend{color:var(--utrecht-form-fieldset-legend-color);font-family:var(--utrecht-form-fieldset-legend-font-family);font-size:var(--utrecht-form-fieldset-legend-font-size);font-weight:var(--utrecht-form-fieldset-legend-font-weight);line-height:var(--utrecht-form-fieldset-legend-line-height);margin-block-end:var(--utrecht-form-field-label-margin-block-end);padding:0}.alef-date-input__hint{color:var(--utrecht-form-field-description-color);font-family:var(--utrecht-form-field-description-font-family);font-size:var(--utrecht-form-field-description-font-size);line-height:var(--utrecht-form-field-description-line-height);margin-block:0 var(--utrecht-form-field-description-margin-block-end)}.alef-date-input__error{background-color:var(--utrecht-form-field-error-message-background-color);color:var(--utrecht-form-field-error-message-color);font-family:var(--utrecht-form-field-error-message-font-family);font-size:var(--utrecht-form-field-error-message-font-size);font-weight:var(--utrecht-form-field-error-message-font-weight);line-height:var(--utrecht-form-field-error-message-line-height);margin-block:var(--utrecht-form-field-error-message-margin-block-start) var(--utrecht-form-field-error-message-margin-block-end);padding-block:var(--utrecht-form-field-error-message-padding-block-start) var(--utrecht-form-field-error-message-padding-block-end);padding-inline:var(--utrecht-form-field-error-message-padding-inline-start) var(--utrecht-form-field-error-message-padding-inline-end)}.alef-date-input__fields{align-items:flex-end;gap:var(--utrecht-form-field-margin-block-end) var(--basis-space-column-lg);flex-wrap:wrap;display:flex}.alef-date-input__field{--utrecht-form-label-font-size:var(--basis-text-font-size-sm);--utrecht-form-label-font-weight:var(--basis-text-font-weight-default);gap:var(--basis-space-block-sm);justify-items:start;max-inline-size:100%;display:grid}.alef-date-input__field>input{box-sizing:border-box;inline-size:3.75rem}.alef-date-input__field:nth-child(3)>input{inline-size:5.5rem}.alef-date-input__picker{display:flex;position:relative}.alef-date-input__native{opacity:0;pointer-events:none;border:0;block-size:100%;inline-size:100%;margin:0;padding:0;position:absolute;inset-block-end:0;inset-inline-start:0}.alef-date-input__button{position:relative}.alef-date-input--invalid{border-inline-start:var(--utrecht-form-fieldset-invalid-border-inline-start-width) solid var(--utrecht-form-fieldset-invalid-border-inline-start-color);padding-inline-start:var(--utrecht-form-fieldset-invalid-padding-inline-start)}`})))()}function readDate(e){let t=e.day.replace(/\s/g,``),n=e.month.replace(/\s/g,``),r=e.year.replace(/\s/g,``),i={day:readNumber(t,31),month:readNumber(n,12),year:readYear(r)},a=Object.values(i),o=a.every(e=>e===`good`)&&+t<=daysInMonth(+r,+n),s=a.every(e=>e===`missing`)?`empty`:a.includes(`bad`)?`invalid`:a.some(e=>e!==`good`)?`incomplete`:o?`valid`:`invalid`,c=a.every(e=>e===`good`);return{state:s,value:s===`valid`?`${r}-${n.padStart(2,`0`)}-${t.padStart(2,`0`)}`:``,wrong:{day:c||i.day!==`good`,month:c||i.month!==`good`,year:c||i.year!==`good`}}}function partsFromIso(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return{...A};let[,n,r,i]=t;return{day:String(+i),month:String(+r),year:n}}function partsFromText(e){let t=e.trim(),n=/^(\d{1,2})(?:\s*[-/.]\s*|\s+)(\d{1,2})(?:\s*[-/.]\s*|\s+)(\d{4})$/.exec(t);if(n)return{day:n[1],month:n[2],year:n[3]};let r=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);return r?{day:r[3],month:r[2],year:r[1]}:null}var A,daysInMonth,readNumber,readYear;function init_date_parts(){return(init_date_parts=e((()=>{A={day:``,month:``,year:``},daysInMonth=(e,t)=>t===2?e%4==0&&(e%100!=0||e%400==0)?29:28:[4,6,9,11].includes(t)?30:31,readNumber=(e,t)=>e?/^\d{1,2}$/.test(e)&&+e>=1&&+e<=t?`good`:`bad`:`missing`,readYear=e=>e?/^\d{1,3}$/.test(e)?`short`:/^\d{4}$/.test(e)&&+e>=1?`good`:`bad`:`missing`})))()}var j,M;function init_date_input$1(){return(init_date_input$1=e((()=>{_(),init_date_input(),y(),x(),T(),C(),D(),init_date_parts(),j=0,M=class DateInput{legend=l.required();hint=l();error=l();dayLabel=l.required();monthLabel=l.required();yearLabel=l.required();pickerLabel=l();value=v(``);autocomplete=l(``);min=l();max=l();dateDisabled=l();idPrefix=l();disabled=l(!1,{transform:p});required=l(!1,{transform:p});base=`alef-date-input-${++j}`;prefix=h(()=>this.idPrefix()||this.base);parts=m({source:this.value,computation:(e,t)=>t&&readDate(t.value).value===e?t.value:partsFromIso(e)});reading=h(()=>readDate(this.parts()));state=h(()=>{let{state:e,value:t}=this.reading();return e===`valid`?t<(this.min()||t)||t>(this.max()||t)||this.dateDisabled()?.(t)?`unavailable`:`valid`:e});invalid=h(()=>this.error()?this.reading().wrong:{day:!1,month:!1,year:!1});describedBy=h(()=>[this.hint()?`${this.base}-hint`:``,this.error()?`${this.base}-error`:``].filter(Boolean).join(` `)||null);canPick=r(!1);dayField=n.required(`day`,{read:a});monthField=n.required(`month`,{read:a});yearField=n.required(`year`,{read:a});picker=n(`picker`);pickerButton=n(`pickerButton`,{read:a});constructor(){f(()=>this.canPick.set(`showPicker`in HTMLInputElement.prototype)),b(()=>{let e=this.value();o(()=>{let t=this.reading().value;t!==e&&this.value.set(t)})})}focus(){let{state:e,wrong:t}=this.reading();(e===`valid`||t.day?this.dayField():t.month?this.monthField():this.yearField()).nativeElement.focus()}clear(){this.fill({...A})}fill(e){this.parts.set(e),this.value.set(readDate(e).value)}type(e,t){let n=t.target.value;this.fill({...this.parts(),[e]:n})}paste(e){let t=partsFromText(e.clipboardData?.getData(`text`)??``);t&&!this.disabled()&&(e.preventDefault(),this.fill(t))}openPicker(){let e=this.picker().nativeElement;e.value=this.value();try{e.showPicker()}catch{e.click()}}pick(e){this.fill(partsFromIso(e)),this.pickerButton()?.nativeElement.focus()}static ctorParameters=()=>[];static propDecorators={legend:[{type:t,args:[{isSignal:!0,alias:`legend`,required:!0}]}],hint:[{type:t,args:[{isSignal:!0,alias:`hint`,required:!1}]}],error:[{type:t,args:[{isSignal:!0,alias:`error`,required:!1}]}],dayLabel:[{type:t,args:[{isSignal:!0,alias:`dayLabel`,required:!0}]}],monthLabel:[{type:t,args:[{isSignal:!0,alias:`monthLabel`,required:!0}]}],yearLabel:[{type:t,args:[{isSignal:!0,alias:`yearLabel`,required:!0}]}],pickerLabel:[{type:t,args:[{isSignal:!0,alias:`pickerLabel`,required:!1}]}],value:[{type:t,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:u,args:[`valueChange`]}],autocomplete:[{type:t,args:[{isSignal:!0,alias:`autocomplete`,required:!1}]}],min:[{type:t,args:[{isSignal:!0,alias:`min`,required:!1}]}],max:[{type:t,args:[{isSignal:!0,alias:`max`,required:!1}]}],dateDisabled:[{type:t,args:[{isSignal:!0,alias:`dateDisabled`,required:!1}]}],idPrefix:[{type:t,args:[{isSignal:!0,alias:`idPrefix`,required:!1}]}],disabled:[{type:t,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],required:[{type:t,args:[{isSignal:!0,alias:`required`,required:!1}]}],dayField:[{type:g,args:[`day`,{read:a,isSignal:!0}]}],monthField:[{type:g,args:[`month`,{read:a,isSignal:!0}]}],yearField:[{type:g,args:[`year`,{read:a,isSignal:!0}]}],picker:[{type:g,args:[`picker`,{isSignal:!0}]}],pickerButton:[{type:g,args:[`pickerButton`,{read:a,isSignal:!0}]}]}},M=c([i({selector:`alef-date-input`,standalone:!0,imports:[S,E,w,O],changeDetection:s.OnPush,encapsulation:d.None,template:`
    <fieldset class="alef-date-input__group" [attr.aria-describedby]="describedBy()">
      <legend class="alef-date-input__legend">{{ legend() }}</legend>
      @if (hint()) {
        <p class="alef-date-input__hint" [id]="base + '-hint'">{{ hint() }}</p>
      }
      @if (error()) {
        <p class="alef-date-input__error" [id]="base + '-error'">{{ error() }}</p>
      }
      <div class="alef-date-input__fields">
        <div class="alef-date-input__field">
          <label alef-form-label [for]="prefix() + '-day'">{{ dayLabel() }}</label>
          <input
            #day
            alef-textbox
            [chars]="2"
            type="text"
            inputmode="numeric"
            maxlength="2"
            [id]="prefix() + '-day'"
            [value]="parts().day"
            [attr.autocomplete]="autocomplete() ? 'bday-day' : null"
            [attr.aria-invalid]="invalid().day ? 'true' : null"
            [disabled]="disabled()"
            [required]="required()"
            (input)="type('day', $event)"
            (paste)="paste($event)"
          />
        </div>
        <div class="alef-date-input__field">
          <label alef-form-label [for]="prefix() + '-month'">{{ monthLabel() }}</label>
          <input
            #month
            alef-textbox
            [chars]="2"
            type="text"
            inputmode="numeric"
            maxlength="2"
            [id]="prefix() + '-month'"
            [value]="parts().month"
            [attr.autocomplete]="autocomplete() ? 'bday-month' : null"
            [attr.aria-invalid]="invalid().month ? 'true' : null"
            [disabled]="disabled()"
            [required]="required()"
            (input)="type('month', $event)"
          />
        </div>
        <div class="alef-date-input__field">
          <label alef-form-label [for]="prefix() + '-year'">{{ yearLabel() }}</label>
          <input
            #year
            alef-textbox
            [chars]="4"
            type="text"
            inputmode="numeric"
            maxlength="4"
            [id]="prefix() + '-year'"
            [value]="parts().year"
            [attr.autocomplete]="autocomplete() ? 'bday-year' : null"
            [attr.aria-invalid]="invalid().year ? 'true' : null"
            [disabled]="disabled()"
            [required]="required()"
            (input)="type('year', $event)"
          />
        </div>
        @if (pickerLabel() && canPick()) {
          <div class="alef-date-input__picker">
            <input
              #picker
              class="alef-date-input__native"
              type="date"
              tabindex="-1"
              aria-hidden="true"
              [attr.form]="base + '-no-form'"
              [attr.min]="min() || null"
              [attr.max]="max() || null"
              [disabled]="disabled()"
              (change)="pick(picker.value)"
            />
            <button
              #pickerButton
              alef-button
              appearance="secondary"
              iconOnly
              class="alef-date-input__button"
              [attr.aria-label]="pickerLabel()"
              [disabled]="disabled()"
              (click)="openPicker()"
            >
              <alef-icon>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  focusable="false"
                >
                  <path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" />
                </svg>
              </alef-icon>
            </button>
          </div>
        }
      </div>
    </fieldset>
  `,host:{class:`alef-date-input`,"[class.alef-date-input--invalid]":`!!error()`},styles:[k]})],M)})))()}export{init_date_input$1 as n,M as t};