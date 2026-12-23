import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as ee}from"./dist-G6f_Z9H8.js";import{Et as l,F as te,P as ne,Qt as re,k as ie,rn as ae,x as oe}from"./angular-platform-BIeuJyZU.js";import{a as se,i as ce,r as le,t as ue}from"./forms-Ctu9vDTo.js";import"./demo-BVlpWl9Z.js";import{f as de,i as et,p as u}from"./demo-ZXca7VzM.js";import{_ as tt,g as d,i as nt,r as rt,s as it}from"./token-table-Da4cu57c.js";import{n as at,t as f}from"./stack-DZzzM-NK.js";import{n as ot,t as p}from"./components-D4I6Wdly.js";import{n as m,t as h}from"./button-DSy3ZWRm.js";import{n as g,t as _}from"./form-label-BshPkDXZ.js";import{n as st,t as ct}from"./textbox-B7CdPVMS.js";import{n as lt,t as v}from"./checkbox-CSHBOXeo.js";import{n as ut,t as y}from"./fieldset-DmAeP8TQ.js";import{n as dt,t as b}from"./check-all-ByEWrL9A.js";import{n as en,t as tn}from"./radio-button-DRgYDtm2.js";import{n as x,t as S}from"./switch-BIxiNSRB.js";import{n as C,t as w}from"./fieldset-DILUoclu.js";var T=t({CheckAllEmpty:()=>U,CheckboxGroup:()=>V,ErrorContrast:()=>z,Filter:()=>H,Narrow:()=>X,Practice:()=>Y,RadioGroup:()=>B,SingleCheckboxWithError:()=>K,Standard:()=>P,SwitchGroup:()=>G,Tokens:()=>Q,WithAngularForms:()=>J,WithError:()=>L,WithHint:()=>F,WithHintAndError:()=>R,WithoutOptions:()=>Z,__namedExportsOrder:()=>$,default:()=>N}),E,D,O,k,A,j,rootOf,tokenValue,resolve,fieldsetElement,radio,check,radios,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_fieldset_stories(){return(init_fieldset_stories=e((()=>{s(),ae(),oe(),ee(),se(),i(),a(),de(),tt(),it(),m(),dt(),lt(),g(),en(),at(),x(),st(),ut(),C(),ot(),o(),{expect:E,spyOn:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j=p.components.find(({name:e})=>e===`fieldset`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolve=(e,t,n)=>{let r=e.ownerDocument.createElement(`span`);rootOf(e).append(r),t===`color`?r.style.color=`var(${n})`:r.style.inlineSize=`var(${n})`;let i=t===`color`?getComputedStyle(r).color:getComputedStyle(r).inlineSize;return r.remove(),i},fieldsetElement=e=>e.querySelector(`alef-fieldset`),radio=(e,t,n=`bericht`,r=``)=>`<div style="display: flex; align-items: center"><input type="radio" alef-radio-button id="${e}" name="${n}" value="${e}" ${r} /><label alef-form-label type="radio" for="${e}">${t}</label></div>`,check=(e,t,n=``)=>`<div style="display: flex; align-items: center"><input type="checkbox" alef-checkbox id="${e}" name="${e}" ${n} /><label alef-form-label type="checkbox" for="${e}">${t}</label></div>`,radios=(e=`bericht`)=>radio(`post`,`Per post`,e)+radio(`email`,`Per e-mail`,e)+radio(`app`,`Via de app`,e),M=class DemoFilter{kinds=[`Inkomstenbelasting`,`Motorrijtuigenbelasting`,`Omzetbelasting`,`Zorgverzekeringswet`,`Zorgtoeslag`];total=this.kinds.length;query=l(``);chosen=l([]);shown=ie(()=>this.kinds.filter(e=>e.toLowerCase().includes(this.query().trim().toLowerCase())));search(e){this.query.set(e.target.value)}choose(e){this.chosen.update(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])}},M=re([te({selector:`alef-demo-filter`,standalone:!0,changeDetection:ne.OnPush,imports:[b,v,y,_,f,ct],template:`
    <alef-stack>
      <div>
        <label alef-form-label for="filter-zoek">Zoek een soort</label>
        <input alef-textbox id="filter-zoek" [value]="query()" (input)="search($event)" />
      </div>
      <alef-fieldset legend="Soort belasting">
        @if (shown().length) {
          <div style="display: flex; align-items: center">
            <input
              type="checkbox"
              alef-checkbox
              id="filter-alle"
              [alef-check-all]="shown()"
              [(chosen)]="chosen"
            />
            <label alef-form-label type="checkbox" for="filter-alle">{{
              query() ? 'Alle gevonden soorten' : 'Alle soorten'
            }}</label>
          </div>
        }
        @for (kind of shown(); track kind) {
          <div style="display: flex; align-items: center; margin-inline-start: 2rem">
            <input
              type="checkbox"
              alef-checkbox
              [id]="'filter-' + kind"
              [checked]="chosen().includes(kind)"
              (change)="choose(kind)"
            />
            <label alef-form-label type="checkbox" [for]="'filter-' + kind">{{ kind }}</label>
          </div>
        }
      </alef-fieldset>
      <p role="status" style="margin: 0">{{ chosen().length }} van {{ total }} gekozen</p>
    </alef-stack>
  `})],M),N={title:`Molecules/Fieldset`,component:y,decorators:[c({imports:[y,h,v,tn,_,f,S,M]})],parameters:{...u(`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?">
        <div>
          <input type="radio" alef-radio-button id="post" name="bericht" value="post" />
          <label alef-form-label type="radio" for="post">Per post</label>
        </div>
        <div>
          <input type="radio" alef-radio-button id="email" name="bericht" value="email" />
          <label alef-form-label type="radio" for="email">Per e-mail</label>
        </div>
      </alef-fieldset>
    `)},args:{legend:`Hoe wilt u bericht ontvangen?`,hint:void 0,error:void 0},argTypes:{legend:{description:`De vraag of titel van de groep. Hij is de toegankelijke naam van de groep. De tekst komt van de app.`},hint:{description:`Een korte uitleg die bij de groep wordt voorgelezen.`},error:{description:"De foutmelding. Zolang hij gevuld is, is elk vinkje en elke keuzerondje in de groep ongeldig (`aria-invalid`). Leeg betekent geen fout."}},render:e=>({props:e,template:`
      <alef-fieldset [legend]="legend" [hint]="hint" [error]="error">
        ${radios()}
      </alef-fieldset>
    `})},P={name:`Standaard`,play:async({canvasElement:e})=>{let t=A(e).getByRole(`group`,{name:`Hoe wilt u bericht ontvangen?`});await E(t.tagName).toBe(`FIELDSET`),await E(t.firstElementChild?.tagName).toBe(`LEGEND`),await E(t).not.toHaveAttribute(`aria-describedby`);for(let e of A(t).getAllByRole(`radio`))await E(e).not.toHaveAttribute(`aria-invalid`);let n=getComputedStyle(t);await E(n.borderTopWidth).toBe(`0px`),await E(n.paddingTop).toBe(`0px`),await E(n.marginTop).toBe(`0px`)}},F={name:`Met hint`,args:{hint:`U kunt dit later nog wijzigen.`},parameters:{...u(`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" hint="U kunt dit later nog wijzigen.">
        …
      </alef-fieldset>
    `)},play:async({canvasElement:e})=>{let t=A(e).getByRole(`group`,{name:`Hoe wilt u bericht ontvangen?`});await E(t).toHaveAccessibleDescription(`U kunt dit later nog wijzigen.`),await E(A(t).getByRole(`radio`,{name:`Per post`})).not.toHaveAttribute(`aria-invalid`)}},I=`Kies hoe u bericht wilt ontvangen.`,L={name:`Met foutmelding`,args:{error:I},parameters:{...u(`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="Kies hoe u bericht wilt ontvangen.">
        …
      </alef-fieldset>
    `)},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`group`,{name:`Hoe wilt u bericht ontvangen?`});await E(n).toHaveAccessibleDescription(I);for(let n of t.getAllByRole(`radio`))await E(n).toHaveAttribute(`aria-invalid`,`true`),await E(getComputedStyle(n).borderTopColor).toBe(resolve(e,`color`,`--utrecht-radio-button-invalid-border-color`)),await E(getComputedStyle(n).backgroundColor).toBe(resolve(e,`color`,`--utrecht-radio-button-invalid-background-color`));let r=getComputedStyle(fieldsetElement(e));await E(r.borderInlineStartColor).toBe(resolve(e,`color`,`--utrecht-form-fieldset-invalid-border-inline-start-color`)),await E(r.borderInlineStartWidth).toBe(resolve(e,`width`,`--utrecht-form-fieldset-invalid-border-inline-start-width`)),await E(r.paddingInlineStart).toBe(resolve(e,`width`,`--utrecht-form-fieldset-invalid-padding-inline-start`)),await E(getComputedStyle(e.querySelector(`.alef-fieldset__error`)).color).toBe(resolve(e,`color`,`--utrecht-form-field-error-message-color`))}},R={name:`Hint en foutmelding`,args:{hint:`U kunt dit later nog wijzigen.`,error:I},parameters:{...u(`
      <alef-fieldset
        legend="Hoe wilt u bericht ontvangen?"
        hint="U kunt dit later nog wijzigen."
        error="Kies hoe u bericht wilt ontvangen."
      >
        …
      </alef-fieldset>
    `)},play:async({canvasElement:e})=>{let t=A(e).getByRole(`group`,{name:`Hoe wilt u bericht ontvangen?`});await E(t).toHaveAccessibleDescription(`U kunt dit later nog wijzigen. ${I}`);let n=Array.from(t.children).map(e=>e.matches(`legend`)?`legend`:e.matches(`.alef-fieldset__hint`)?`hint`:e.matches(`.alef-fieldset__error`)?`fout`:e.matches(`.alef-fieldset__options`)?`opties`:e.tagName);await E(n).toEqual([`legend`,`hint`,`fout`,`opties`])}},z={name:`Contrast van de foutmelding`,parameters:{controls:{disable:!0},...u(`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="Kies hoe u bericht wilt ontvangen.">
        …
      </alef-fieldset>
    `)},render:()=>({template:`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="${I}">
        ${radios()}
      </alef-fieldset>
    `}),play:async({canvasElement:e})=>{for(let t of[`light`,`dark`]){let i=e.ownerDocument.createElement(`div`);i.style.colorScheme=t,i.style.backgroundColor=`var(--basis-color-default-bg-document)`,i.innerHTML=`<p class="alef-fieldset__error">${I}</p>`,rootOf(e).append(i);let a=r(getComputedStyle(i.firstElementChild).color),o=r(getComputedStyle(i).backgroundColor),s=n(a,o);i.remove(),await E(s,`foutmelding tegen achtergrond (${t})`).toBeGreaterThanOrEqual(4.5)}}},B={name:`Radiogroep`,parameters:{controls:{disable:!0},...u(`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?">
        <div>
          <input type="radio" alef-radio-button id="post" name="bericht" value="post" />
          <label alef-form-label type="radio" for="post">Per post</label>
        </div>
        <div>
          <input type="radio" alef-radio-button id="email" name="bericht" value="email" />
          <label alef-form-label type="radio" for="email">Per e-mail</label>
        </div>
        <div>
          <input type="radio" alef-radio-button id="app" name="bericht" value="app" />
          <label alef-form-label type="radio" for="app">Via de app</label>
        </div>
      </alef-fieldset>
    `)},render:()=>({template:`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?">
        ${radios(`radiogroep`)}
      </alef-fieldset>
    `}),play:async({canvasElement:e})=>{let t=A(e).getByRole(`group`,{name:`Hoe wilt u bericht ontvangen?`}),n=A(t).getByRole(`radio`,{name:`Per post`}),r=A(t).getByRole(`radio`,{name:`Per e-mail`}),i=A(t).getByRole(`radio`,{name:`Via de app`});await O.click(n),await E(n).toBeChecked(),await O.keyboard(`{ArrowDown}`),await E(r).toHaveFocus(),await E(r).toBeChecked(),await O.keyboard(`{ArrowDown}`),await E(i).toHaveFocus(),await E(i).toBeChecked(),await O.keyboard(`{ArrowUp}`),await E(r).toBeChecked(),await E(n).not.toBeChecked()}},V={name:`Checkboxgroep`,parameters:{controls:{disable:!0},...u(`
      <alef-fieldset legend="Welke berichten wilt u ontvangen?" hint="U mag er meer dan één kiezen.">
        <div>
          <input type="checkbox" alef-checkbox id="nieuws" name="nieuws" />
          <label alef-form-label type="checkbox" for="nieuws">Nieuwsbrief</label>
        </div>
        <div>
          <input type="checkbox" alef-checkbox id="aanslag" name="aanslag" />
          <label alef-form-label type="checkbox" for="aanslag">Herinnering aan een aanslag</label>
        </div>
      </alef-fieldset>
    `)},render:()=>({template:`
      <alef-fieldset legend="Welke berichten wilt u ontvangen?" hint="U mag er meer dan één kiezen.">
        ${check(`nieuws`,`Nieuwsbrief`)}
        ${check(`aanslag`,`Herinnering aan een aanslag`)}
        ${check(`storing`,`Melding bij een storing`)}
      </alef-fieldset>
    `}),play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`group`,{name:`Welke berichten wilt u ontvangen?`});await E(n).toHaveAccessibleDescription(`U mag er meer dan één kiezen.`),await O.click(t.getByRole(`checkbox`,{name:`Nieuwsbrief`})),await O.click(t.getByRole(`checkbox`,{name:`Melding bij een storing`})),await E(t.getByRole(`checkbox`,{name:`Nieuwsbrief`})).toBeChecked(),await E(t.getByRole(`checkbox`,{name:`Melding bij een storing`})).toBeChecked(),await E(t.getByRole(`checkbox`,{name:`Herinnering aan een aanslag`})).not.toBeChecked()}},H={name:`Filterlijst`,parameters:{controls:{disable:!0},...u(`
      <alef-fieldset legend="Soort belasting">
        <div>
          <input type="checkbox" alef-checkbox id="alle" [alef-check-all]="zichtbareSoorten()" [(chosen)]="gekozen" />
          <label alef-form-label type="checkbox" for="alle">Alle soorten</label>
        </div>
        @for (soort of zichtbareSoorten(); track soort) {
          <div>
            <input type="checkbox" alef-checkbox [id]="soort" [checked]="gekozen().includes(soort)" (change)="kies(soort)" />
            <label alef-form-label type="checkbox" [for]="soort">{{ soort }}</label>
          </div>
        }
      </alef-fieldset>
    `)},render:()=>({template:`<alef-demo-filter />`}),play:async({canvasElement:e})=>{let t=A(e),box=e=>t.getByRole(`checkbox`,{name:e}),n=t.getByRole(`status`),r=t.getByRole(`textbox`,{name:`Zoek een soort`});await E(box(`Alle soorten`)).not.toBeChecked(),await E(box(`Alle soorten`)).not.toBePartiallyChecked(),await O.click(box(`Omzetbelasting`)),await k(()=>E(box(`Alle soorten`)).toBePartiallyChecked()),box(`Alle soorten`).focus(),await O.keyboard(` `),await k(()=>E(n).toHaveTextContent(`5 van 5 gekozen`)),await E(box(`Alle soorten`)).toBeChecked(),await E(box(`Alle soorten`)).not.toBePartiallyChecked(),await E(box(`Zorgtoeslag`)).toBeChecked(),await O.keyboard(` `),await k(()=>E(n).toHaveTextContent(`0 van 5 gekozen`)),await E(box(`Alle soorten`)).not.toBeChecked(),await E(box(`Zorgtoeslag`)).not.toBeChecked(),await O.click(box(`Omzetbelasting`)),await O.type(r,`zorg`),await k(()=>E(box(`Alle gevonden soorten`)).not.toBePartiallyChecked()),await O.click(box(`Alle gevonden soorten`)),await k(()=>E(n).toHaveTextContent(`3 van 5 gekozen`)),await O.click(box(`Alle gevonden soorten`)),await k(()=>E(n).toHaveTextContent(`1 van 5 gekozen`)),await O.clear(r),await k(()=>E(box(`Alle soorten`)).toBePartiallyChecked()),await E(box(`Omzetbelasting`)).toBeChecked()}},U={name:`Test: alles kiezen zonder waarden`,tags:[`!dev`,`!autodocs`],decorators:[c({imports:[b]})],render:()=>({props:{none:[]},template:`<alef-fieldset legend="Leeg"><div><input type="checkbox" alef-checkbox id="leeg" [alef-check-all]="none" /><label alef-form-label type="checkbox" for="leeg">Alles</label></div></alef-fieldset>`}),play:async({canvasElement:e})=>{let t=A(e).getByRole(`checkbox`,{name:`Alles`});await O.click(t),await E(t).not.toBeChecked()}},W=`U moet akkoord gaan met de voorwaarden.`,G={name:`Schakelaars`,parameters:{controls:{disable:!0},...u(`
      <alef-fieldset legend="Berichten">
        <div>
          <input type="checkbox" alef-switch id="email" checked />
          <label alef-form-label type="checkbox" for="email">E-mail bij een nieuw bericht</label>
        </div>
      </alef-fieldset>
    `)},render:()=>({template:`
      <alef-fieldset legend="Berichten">
        <div style="display: flex; align-items: center"><input type="checkbox" alef-switch id="s-email" checked /><label alef-form-label type="checkbox" for="s-email">E-mail bij een nieuw bericht</label></div>
        <div style="display: flex; align-items: center"><input type="checkbox" alef-switch id="s-betaling" /><label alef-form-label type="checkbox" for="s-betaling">Herinnering voor een betaling</label></div>
      </alef-fieldset>
    `}),play:async({canvasElement:e})=>{let t=A(e).getByRole(`group`,{name:`Berichten`});await E(A(t).getAllByRole(`switch`)).toHaveLength(2)}},K={name:`Eén vinkje met fout`,parameters:{controls:{disable:!0},...u(`
      <alef-fieldset legend="Voorwaarden" error="U moet akkoord gaan met de voorwaarden.">
        <div>
          <input type="checkbox" alef-checkbox id="voorwaarden" name="voorwaarden" />
          <label alef-form-label type="checkbox" for="voorwaarden">Ik ga akkoord met de voorwaarden</label>
        </div>
      </alef-fieldset>
    `)},render:()=>({template:`
      <alef-fieldset legend="Voorwaarden" error="${W}">
        ${check(`voorwaarden`,`Ik ga akkoord met de voorwaarden`)}
      </alef-fieldset>
    `}),play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`group`,{name:`Voorwaarden`}),r=t.getByRole(`checkbox`,{name:`Ik ga akkoord met de voorwaarden`});await E(n).toHaveAccessibleDescription(W),await E(r).toHaveAttribute(`aria-invalid`,`true`),await E(getComputedStyle(r).borderTopColor).toBe(resolve(e,`color`,`--utrecht-checkbox-invalid-border-color`)),await E(getComputedStyle(r).backgroundColor).toBe(resolve(e,`color`,`--utrecht-checkbox-invalid-background-color`))}},q=new ue(``,{nonNullable:!0,validators:[ce.required]}),J={name:`Met Angular forms`,decorators:[c({imports:[le]})],parameters:{controls:{disable:!0},...u(`
      <alef-fieldset
        legend="Hoe wilt u bericht ontvangen?"
        [error]="keuze.invalid && keuze.touched ? 'Kies hoe u bericht wilt ontvangen.' : ''"
      >
        <div>
          <input type="radio" alef-radio-button id="post" name="bericht" value="post" [formControl]="keuze" />
          <label alef-form-label type="radio" for="post">Per post</label>
        </div>
        …
      </alef-fieldset>
    `)},render:()=>{q.reset(``);let option=(e,t)=>`<div style="display: flex; align-items: center"><input type="radio" alef-radio-button id="${e}" name="forms" value="${e}" [formControl]="keuze" /><label alef-form-label type="radio" for="${e}">${t}</label></div>`;return{props:{keuze:q},template:`
        <alef-fieldset legend="Hoe wilt u bericht ontvangen?" [error]="keuze.invalid && keuze.touched ? '${I}' : ''">
          ${option(`post`,`Per post`)}${option(`email`,`Per e-mail`)}
        </alef-fieldset>
        <button alef-button type="button" (click)="keuze.markAsTouched()">Verstuur</button>
      `}},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`radio`,{name:`Per post`});await E(n).not.toHaveAttribute(`aria-invalid`),await O.click(t.getByRole(`button`,{name:`Verstuur`})),await k(()=>E(n).toHaveAttribute(`aria-invalid`,`true`)),await E(t.getByRole(`group`,{name:`Hoe wilt u bericht ontvangen?`})).toHaveAccessibleDescription(I),await O.click(n),await k(()=>E(n).not.toHaveAttribute(`aria-invalid`)),await E(t.getByRole(`radio`,{name:`Per e-mail`})).not.toHaveAttribute(`aria-invalid`),await E(e.querySelector(`.alef-fieldset__error`)).toBeNull(),await E(q.value).toBe(`post`)}},Y={name:`In de praktijk`,parameters:{controls:{disable:!0},...u(`
      <form>
        <alef-fieldset legend="Hoe wilt u bericht ontvangen?">…</alef-fieldset>
        <alef-fieldset legend="Welke berichten wilt u ontvangen?" error="Kies er minstens één.">…</alef-fieldset>
        <alef-fieldset legend="Voorwaarden" error="U moet akkoord gaan met de voorwaarden.">…</alef-fieldset>
      </form>
    `)},render:()=>({template:`<form style="margin: 0">${et(`<alef-fieldset legend="Hoe wilt u bericht ontvangen?">${radios(`praktijk`)}</alef-fieldset>`,`<alef-fieldset legend="Welke berichten wilt u ontvangen?" hint="U mag er meer dan één kiezen." error="Kies er minstens één.">
        ${check(`p-nieuws`,`Nieuwsbrief`)}${check(`p-aanslag`,`Herinnering aan een aanslag`)}
      </alef-fieldset>`,`<alef-fieldset legend="Voorwaarden" error="${W}">
        ${check(`p-voorwaarden`,`Ik ga akkoord met de voorwaarden`)}
      </alef-fieldset>`)}</form>`}),play:async({canvasElement:e})=>{let t=A(e);await E(t.getByRole(`group`,{name:`Hoe wilt u bericht ontvangen?`})).toBeInTheDocument(),await E(t.getByRole(`group`,{name:`Welke berichten wilt u ontvangen?`})).toHaveAccessibleDescription(`U mag er meer dan één kiezen. Kies er minstens één.`),await E(t.getByRole(`group`,{name:`Voorwaarden`})).toHaveAccessibleDescription(W),await E(t.getByRole(`checkbox`,{name:`Nieuwsbrief`})).toHaveAttribute(`aria-invalid`,`true`)}},X={name:`Smal`,parameters:{controls:{disable:!0},...u(`
      <alef-fieldset
        legend="Hoe wilt u dat wij uw aanslag en andere berichten aan u sturen?"
        hint="U kunt dit later nog wijzigen, ook als u verhuist."
        error="Kies hoe u bericht wilt ontvangen."
      >
        …
      </alef-fieldset>
    `)},render:()=>({template:`
      <div style="inline-size: 200px; border: 1px dashed currentColor">
        <alef-fieldset legend="Hoe wilt u dat wij uw aanslag en andere berichten aan u sturen?" hint="U kunt dit later nog wijzigen, ook als u verhuist." error="${I}">
          ${radios(`smal`)}
        </alef-fieldset>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`),n=e.querySelector(`fieldset`);await E(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right),await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},Z={name:`Zonder opties (melding in dev-modus)`,parameters:{controls:{disable:!0}},beforeEach:()=>{let e=D(console,`error`).mockImplementation(()=>void 0);return()=>e.mockRestore()},render:()=>({template:`<alef-fieldset legend="Hoe wilt u bericht ontvangen?"></alef-fieldset>`}),play:async({canvasElement:e})=>{let t=console.error.mock.calls.map(([e])=>String(e));await E(t.filter(e=>e.startsWith(`alef-fieldset: geen Checkbox`))).toHaveLength(1),await E(e.querySelector(`alef-fieldset`)).toBeTruthy()}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>d(rt(w,{caption:`Tokens die de CSS van de fieldset gebruikt`,tokenPrefix:j,referencedSummary:`Basis-tokens die de fieldset gebruikt`})),play:async({canvasElement:e})=>{let t=nt(w);await E(rootOf(e)).toBeTruthy(),await E(t.length).toBeGreaterThan(0);for(let n of t)await E(tokenValue(e,n.name),n.name).not.toBe(``)}},$=[`Standard`,`WithHint`,`WithError`,`WithHintAndError`,`ErrorContrast`,`RadioGroup`,`CheckboxGroup`,`Filter`,`CheckAllEmpty`,`SwitchGroup`,`SingleCheckboxWithError`,`WithAngularForms`,`Practice`,`Narrow`,`WithoutOptions`,`Tokens`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Hoe wilt u bericht ontvangen?',
    });

    // De fieldset is een echte <fieldset> met de <legend> als eerste kind.
    await expect(group.tagName).toBe('FIELDSET');
    await expect(group.firstElementChild?.tagName).toBe('LEGEND');
    await expect(group).not.toHaveAttribute('aria-describedby');

    for (const radio of within(group).getAllByRole('radio')) {
      await expect(radio).not.toHaveAttribute('aria-invalid');
    }

    // De browser geeft de fieldset geen eigen rand of ruimte.
    const style = getComputedStyle(group);

    await expect(style.borderTopWidth).toBe('0px');
    await expect(style.paddingTop).toBe('0px');
    await expect(style.marginTop).toBe('0px');
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Met hint',
  args: { hint: 'U kunt dit later nog wijzigen.' },
  parameters: {
    ...usage(\`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" hint="U kunt dit later nog wijzigen.">
        …
      </alef-fieldset>
    \`),
  },
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Hoe wilt u bericht ontvangen?',
    });

    await expect(group).toHaveAccessibleDescription('U kunt dit later nog wijzigen.');
    await expect(within(group).getByRole('radio', { name: 'Per post' })).not.toHaveAttribute(
      'aria-invalid',
    );
  },
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Met foutmelding',
  args: { error: errorText },
  parameters: {
    ...usage(\`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="Kies hoe u bericht wilt ontvangen.">
        …
      </alef-fieldset>
    \`),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Hoe wilt u bericht ontvangen?' });

    await expect(group).toHaveAccessibleDescription(errorText);

    // Elk keuzerondje in de groep is ongeldig, met het uiterlijk van het thema.
    for (const radio of canvas.getAllByRole('radio')) {
      await expect(radio).toHaveAttribute('aria-invalid', 'true');
      await expect(getComputedStyle(radio).borderTopColor).toBe(
        resolve(canvasElement, 'color', '--utrecht-radio-button-invalid-border-color'),
      );
      await expect(getComputedStyle(radio).backgroundColor).toBe(
        resolve(canvasElement, 'color', '--utrecht-radio-button-invalid-background-color'),
      );
    }

    // De rand aan de beginkant komt van de tokens voor ongeldig.
    const host = getComputedStyle(fieldsetElement(canvasElement));

    await expect(host.borderInlineStartColor).toBe(
      resolve(canvasElement, 'color', '--utrecht-form-fieldset-invalid-border-inline-start-color'),
    );
    await expect(host.borderInlineStartWidth).toBe(
      resolve(canvasElement, 'width', '--utrecht-form-fieldset-invalid-border-inline-start-width'),
    );
    await expect(host.paddingInlineStart).toBe(
      resolve(canvasElement, 'width', '--utrecht-form-fieldset-invalid-padding-inline-start'),
    );
    await expect(
      getComputedStyle(canvasElement.querySelector('.alef-fieldset__error')!).color,
    ).toBe(resolve(canvasElement, 'color', '--utrecht-form-field-error-message-color'));
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Hint en foutmelding',
  args: { hint: 'U kunt dit later nog wijzigen.', error: errorText },
  parameters: {
    ...usage(\`
      <alef-fieldset
        legend="Hoe wilt u bericht ontvangen?"
        hint="U kunt dit later nog wijzigen."
        error="Kies hoe u bericht wilt ontvangen."
      >
        …
      </alef-fieldset>
    \`),
  },
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Hoe wilt u bericht ontvangen?',
    });

    await expect(group).toHaveAccessibleDescription(\`U kunt dit later nog wijzigen. \${errorText}\`);

    // De volgorde in de DOM: legend, hint, foutmelding, opties.
    const order = Array.from(group.children).map((child) =>
      child.matches('legend')
        ? 'legend'
        : child.matches('.alef-fieldset__hint')
          ? 'hint'
          : child.matches('.alef-fieldset__error')
            ? 'fout'
            : child.matches('.alef-fieldset__options')
              ? 'opties'
              : child.tagName,
    );

    await expect(order).toEqual(['legend', 'hint', 'fout', 'opties']);
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Contrast van de foutmelding',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="Kies hoe u bericht wilt ontvangen.">
        …
      </alef-fieldset>
    \`),
  },
  render: () => ({
    template: \`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?" error="\${errorText}">
        \${radios()}
      </alef-fieldset>
    \`,
  }),
  play: async ({ canvasElement }) => {
    // WCAG 1.4.3: de tekst van de foutmelding haalt 4,5:1 tegen de achtergrond, in licht en in donker.
    for (const scheme of ['light', 'dark']) {
      const wrapper = canvasElement.ownerDocument.createElement('div');

      wrapper.style.colorScheme = scheme;
      wrapper.style.backgroundColor = 'var(--basis-color-default-bg-document)';
      wrapper.innerHTML = \`<p class="alef-fieldset__error">\${errorText}</p>\`;
      rootOf(canvasElement).append(wrapper);

      const text = cssColorToRgb(getComputedStyle(wrapper.firstElementChild as HTMLElement).color)!;
      const background = cssColorToRgb(getComputedStyle(wrapper).backgroundColor)!;
      const ratio = contrastRatio(text, background);

      wrapper.remove();

      await expect(ratio, \`foutmelding tegen achtergrond (\${scheme})\`).toBeGreaterThanOrEqual(4.5);
    }
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Radiogroep',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?">
        <div>
          <input type="radio" alef-radio-button id="post" name="bericht" value="post" />
          <label alef-form-label type="radio" for="post">Per post</label>
        </div>
        <div>
          <input type="radio" alef-radio-button id="email" name="bericht" value="email" />
          <label alef-form-label type="radio" for="email">Per e-mail</label>
        </div>
        <div>
          <input type="radio" alef-radio-button id="app" name="bericht" value="app" />
          <label alef-form-label type="radio" for="app">Via de app</label>
        </div>
      </alef-fieldset>
    \`),
  },
  render: () => ({
    template: \`
      <alef-fieldset legend="Hoe wilt u bericht ontvangen?">
        \${radios('radiogroep')}
      </alef-fieldset>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Hoe wilt u bericht ontvangen?',
    });
    const post = within(group).getByRole('radio', { name: 'Per post' });
    const email = within(group).getByRole('radio', { name: 'Per e-mail' });
    const app = within(group).getByRole('radio', { name: 'Via de app' });

    // Pijltjestoetsen binnen een radiogroep werken native: de browser verplaatst focus en keuze.
    await userEvent.click(post);
    await expect(post).toBeChecked();
    await userEvent.keyboard('{ArrowDown}');
    await expect(email).toHaveFocus();
    await expect(email).toBeChecked();
    await userEvent.keyboard('{ArrowDown}');
    await expect(app).toHaveFocus();
    await expect(app).toBeChecked();
    await userEvent.keyboard('{ArrowUp}');
    await expect(email).toBeChecked();
    await expect(post).not.toBeChecked();
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Checkboxgroep',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-fieldset legend="Welke berichten wilt u ontvangen?" hint="U mag er meer dan één kiezen.">
        <div>
          <input type="checkbox" alef-checkbox id="nieuws" name="nieuws" />
          <label alef-form-label type="checkbox" for="nieuws">Nieuwsbrief</label>
        </div>
        <div>
          <input type="checkbox" alef-checkbox id="aanslag" name="aanslag" />
          <label alef-form-label type="checkbox" for="aanslag">Herinnering aan een aanslag</label>
        </div>
      </alef-fieldset>
    \`),
  },
  render: () => ({
    template: \`
      <alef-fieldset legend="Welke berichten wilt u ontvangen?" hint="U mag er meer dan één kiezen.">
        \${check('nieuws', 'Nieuwsbrief')}
        \${check('aanslag', 'Herinnering aan een aanslag')}
        \${check('storing', 'Melding bij een storing')}
      </alef-fieldset>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Welke berichten wilt u ontvangen?' });

    await expect(group).toHaveAccessibleDescription('U mag er meer dan één kiezen.');

    // Meer dan één vinkje tegelijk kan.
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Nieuwsbrief' }));
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Melding bij een storing' }));
    await expect(canvas.getByRole('checkbox', { name: 'Nieuwsbrief' })).toBeChecked();
    await expect(canvas.getByRole('checkbox', { name: 'Melding bij een storing' })).toBeChecked();
    await expect(
      canvas.getByRole('checkbox', { name: 'Herinnering aan een aanslag' }),
    ).not.toBeChecked();
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Filterlijst',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-fieldset legend="Soort belasting">
        <div>
          <input type="checkbox" alef-checkbox id="alle" [alef-check-all]="zichtbareSoorten()" [(chosen)]="gekozen" />
          <label alef-form-label type="checkbox" for="alle">Alle soorten</label>
        </div>
        @for (soort of zichtbareSoorten(); track soort) {
          <div>
            <input type="checkbox" alef-checkbox [id]="soort" [checked]="gekozen().includes(soort)" (change)="kies(soort)" />
            <label alef-form-label type="checkbox" [for]="soort">{{ soort }}</label>
          </div>
        }
      </alef-fieldset>
    \`),
  },
  render: () => ({ template: '<alef-demo-filter />' }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const box = (name: string): HTMLInputElement => canvas.getByRole('checkbox', { name });
    const status = canvas.getByRole('status');
    const search = canvas.getByRole('textbox', { name: 'Zoek een soort' });

    await expect(box('Alle soorten')).not.toBeChecked();
    await expect(box('Alle soorten')).not.toBePartiallyChecked();

    // Een deel: een streepje. Daarna met de spatiebalk alles, en nog eens voor niets.
    await userEvent.click(box('Omzetbelasting'));
    await waitFor(() => expect(box('Alle soorten')).toBePartiallyChecked());
    box('Alle soorten').focus();
    await userEvent.keyboard(' ');
    await waitFor(() => expect(status).toHaveTextContent('5 van 5 gekozen'));
    await expect(box('Alle soorten')).toBeChecked();
    await expect(box('Alle soorten')).not.toBePartiallyChecked();
    await expect(box('Zorgtoeslag')).toBeChecked();
    await userEvent.keyboard(' ');
    await waitFor(() => expect(status).toHaveTextContent('0 van 5 gekozen'));
    await expect(box('Alle soorten')).not.toBeChecked();
    await expect(box('Zorgtoeslag')).not.toBeChecked();

    // Met een zoekterm gaat "alle" over wat in beeld is. Een keuze buiten beeld blijft staan.
    await userEvent.click(box('Omzetbelasting'));
    await userEvent.type(search, 'zorg');
    await waitFor(() => expect(box('Alle gevonden soorten')).not.toBePartiallyChecked());
    await userEvent.click(box('Alle gevonden soorten'));
    await waitFor(() => expect(status).toHaveTextContent('3 van 5 gekozen'));
    await userEvent.click(box('Alle gevonden soorten'));
    await waitFor(() => expect(status).toHaveTextContent('1 van 5 gekozen'));
    await userEvent.clear(search);
    await waitFor(() => expect(box('Alle soorten')).toBePartiallyChecked());
    await expect(box('Omzetbelasting')).toBeChecked();
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Test: alles kiezen zonder waarden',
  tags: ['!dev', '!autodocs'],
  decorators: [moduleMetadata({ imports: [CheckAll] })],
  render: () => ({
    props: { none: [] },
    template: \`<alef-fieldset legend="Leeg"><div><input type="checkbox" alef-checkbox id="leeg" [alef-check-all]="none" /><label alef-form-label type="checkbox" for="leeg">Alles</label></div></alef-fieldset>\`,
  }),
  play: async ({ canvasElement }) => {
    const all = within(canvasElement).getByRole('checkbox', { name: 'Alles' });

    // Er is niets te kiezen, dus het vakje blijft leeg.
    await userEvent.click(all);
    await expect(all).not.toBeChecked();
  },
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Schakelaars',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-fieldset legend="Berichten">
        <div>
          <input type="checkbox" alef-switch id="email" checked />
          <label alef-form-label type="checkbox" for="email">E-mail bij een nieuw bericht</label>
        </div>
      </alef-fieldset>
    \`),
  },
  render: () => ({
    template: \`
      <alef-fieldset legend="Berichten">
        <div style="display: flex; align-items: center"><input type="checkbox" alef-switch id="s-email" checked /><label alef-form-label type="checkbox" for="s-email">E-mail bij een nieuw bericht</label></div>
        <div style="display: flex; align-items: center"><input type="checkbox" alef-switch id="s-betaling" /><label alef-form-label type="checkbox" for="s-betaling">Herinnering voor een betaling</label></div>
      </alef-fieldset>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Berichten' });

    await expect(within(group).getAllByRole('switch')).toHaveLength(2);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Eén vinkje met fout',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-fieldset legend="Voorwaarden" error="U moet akkoord gaan met de voorwaarden.">
        <div>
          <input type="checkbox" alef-checkbox id="voorwaarden" name="voorwaarden" />
          <label alef-form-label type="checkbox" for="voorwaarden">Ik ga akkoord met de voorwaarden</label>
        </div>
      </alef-fieldset>
    \`),
  },
  render: () => ({
    template: \`
      <alef-fieldset legend="Voorwaarden" error="\${termsError}">
        \${check('voorwaarden', 'Ik ga akkoord met de voorwaarden')}
      </alef-fieldset>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Voorwaarden' });
    const box = canvas.getByRole('checkbox', { name: 'Ik ga akkoord met de voorwaarden' });

    await expect(group).toHaveAccessibleDescription(termsError);
    await expect(box).toHaveAttribute('aria-invalid', 'true');
    await expect(getComputedStyle(box).borderTopColor).toBe(
      resolve(canvasElement, 'color', '--utrecht-checkbox-invalid-border-color'),
    );
    await expect(getComputedStyle(box).backgroundColor).toBe(
      resolve(canvasElement, 'color', '--utrecht-checkbox-invalid-background-color'),
    );
  },
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Met Angular forms',
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-fieldset
        legend="Hoe wilt u bericht ontvangen?"
        [error]="keuze.invalid && keuze.touched ? 'Kies hoe u bericht wilt ontvangen.' : ''"
      >
        <div>
          <input type="radio" alef-radio-button id="post" name="bericht" value="post" [formControl]="keuze" />
          <label alef-form-label type="radio" for="post">Per post</label>
        </div>
        …
      </alef-fieldset>
    \`),
  },
  render: () => {
    keuze.reset('');

    const option = (id: string, label: string): string =>
      \`<div style="display: flex; align-items: center"><input type="radio" alef-radio-button id="\${id}" name="forms" value="\${id}" [formControl]="keuze" /><label alef-form-label type="radio" for="\${id}">\${label}</label></div>\`;

    return {
      props: { keuze },
      template: \`
        <alef-fieldset legend="Hoe wilt u bericht ontvangen?" [error]="keuze.invalid && keuze.touched ? '\${errorText}' : ''">
          \${option('post', 'Per post')}\${option('email', 'Per e-mail')}
        </alef-fieldset>
        <button alef-button type="button" (click)="keuze.markAsTouched()">Verstuur</button>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const post = canvas.getByRole('radio', { name: 'Per post' });

    await expect(post).not.toHaveAttribute('aria-invalid');

    // Versturen zonder keuze: de fout verschijnt en de keuzerondjes zijn ongeldig.
    await userEvent.click(canvas.getByRole('button', { name: 'Verstuur' }));
    await waitFor(() => expect(post).toHaveAttribute('aria-invalid', 'true'));
    await expect(
      canvas.getByRole('group', { name: 'Hoe wilt u bericht ontvangen?' }),
    ).toHaveAccessibleDescription(errorText);

    // Een keuze: de fout verdwijnt weer.
    await userEvent.click(post);
    await waitFor(() => expect(post).not.toHaveAttribute('aria-invalid'));
    await expect(canvas.getByRole('radio', { name: 'Per e-mail' })).not.toHaveAttribute(
      'aria-invalid',
    );
    await expect(canvasElement.querySelector('.alef-fieldset__error')).toBeNull();
    await expect(keuze.value).toBe('post');
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <form>
        <alef-fieldset legend="Hoe wilt u bericht ontvangen?">…</alef-fieldset>
        <alef-fieldset legend="Welke berichten wilt u ontvangen?" error="Kies er minstens één.">…</alef-fieldset>
        <alef-fieldset legend="Voorwaarden" error="U moet akkoord gaan met de voorwaarden.">…</alef-fieldset>
      </form>
    \`),
  },
  render: () => ({
    template: \`<form style="margin: 0">\${demoFields(
      \`<alef-fieldset legend="Hoe wilt u bericht ontvangen?">\${radios('praktijk')}</alef-fieldset>\`,
      \`<alef-fieldset legend="Welke berichten wilt u ontvangen?" hint="U mag er meer dan één kiezen." error="Kies er minstens één.">
        \${check('p-nieuws', 'Nieuwsbrief')}\${check('p-aanslag', 'Herinnering aan een aanslag')}
      </alef-fieldset>\`,
      \`<alef-fieldset legend="Voorwaarden" error="\${termsError}">
        \${check('p-voorwaarden', 'Ik ga akkoord met de voorwaarden')}
      </alef-fieldset>\`,
    )}</form>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('group', { name: 'Hoe wilt u bericht ontvangen?' }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole('group', { name: 'Welke berichten wilt u ontvangen?' }),
    ).toHaveAccessibleDescription('U mag er meer dan één kiezen. Kies er minstens één.');
    await expect(canvas.getByRole('group', { name: 'Voorwaarden' })).toHaveAccessibleDescription(
      termsError,
    );
    await expect(canvas.getByRole('checkbox', { name: 'Nieuwsbrief' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-fieldset
        legend="Hoe wilt u dat wij uw aanslag en andere berichten aan u sturen?"
        hint="U kunt dit later nog wijzigen, ook als u verhuist."
        error="Kies hoe u bericht wilt ontvangen."
      >
        …
      </alef-fieldset>
    \`),
  },
  render: () => ({
    template: \`
      <div style="inline-size: 200px; border: 1px dashed currentColor">
        <alef-fieldset legend="Hoe wilt u dat wij uw aanslag en andere berichten aan u sturen?" hint="U kunt dit later nog wijzigen, ook als u verhuist." error="\${errorText}">
          \${radios('smal')}
        </alef-fieldset>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;
    const group = canvasElement.querySelector('fieldset') as HTMLElement;

    await expect(group.getBoundingClientRect().right).toBeLessThanOrEqual(
      box.getBoundingClientRect().right,
    );
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Zonder opties (melding in dev-modus)',
  parameters: { controls: { disable: true } },
  // De fieldset meldt het eenmalig in de console als er geen Checkbox, RadioButton of Switch in staat.
  beforeEach: () => {
    const spy = spyOn(console, 'error').mockImplementation(() => undefined);

    return () => spy.mockRestore();
  },
  render: () => ({
    template: \`<alef-fieldset legend="Hoe wilt u bericht ontvangen?"></alef-fieldset>\`,
  }),
  play: async ({ canvasElement }) => {
    const calls = (console.error as unknown as { mock: { calls: unknown[][] } }).mock.calls;
    const messages = calls.map(([message]) => String(message));

    await expect(messages.filter((m) => m.startsWith('alef-fieldset: geen Checkbox'))).toHaveLength(
      1,
    );
    await expect(canvasElement.querySelector('alef-fieldset')).toBeTruthy();
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(fieldsetCss, {
        caption: 'Tokens die de CSS van de fieldset gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de fieldset gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(fieldsetCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{B as a,G as c,L as d,F as f,init_fieldset_stories as h,Y as i,Q as l,T as m,H as n,K as o,R as p,X as r,P as s,V as t,J as u};