import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as ee}from"./runtime-CkPBUXtT.js";import{i as te,t as ne}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as s,f as re,p as c}from"./demo-ZXca7VzM.js";import{_ as ie,g as ae,i as oe,r as se,s as ce}from"./token-table-Da4cu57c.js";import{n as le,t as ue}from"./heading-COH_HhEI.js";import{n as de,t as l}from"./link-CjSPAf7y.js";import{n as u,t as d}from"./paragraph-Bq8iBLg0.js";import{n as et,t as tt}from"./stack-DZzzM-NK.js";import{n as nt,t as rt}from"./components-D4I6Wdly.js";import{n as it,t as at}from"./button-DSy3ZWRm.js";import{a as f,i as ot,n as st,o as ct,r as p,t as m}from"./card-Wfql_8dY.js";import{n as lt,t as ut}from"./dialog-A1cOCBKK.js";import{n as dt,t as en}from"./form-field-CdrJggi4.js";import{n as tn,t as nn}from"./textbox-B7CdPVMS.js";import{n as rn,t as an}from"./grid-CBrtVpuR.js";import{n as h,t as g}from"./status-badge-2YigRQm8.js";import{o as _,r as v,t as y}from"./table-CXHKwuXC.js";import{n as b,t as x}from"./card-Dw5zT8mG.js";var S=t({Appearance:()=>F,Clickable:()=>B,ClickableTest:()=>V,CompactAndLines:()=>K,InDialog:()=>W,InDialogTest:()=>G,InGrid:()=>U,MediaStart:()=>R,Narrow:()=>Z,Nesting:()=>q,Practice:()=>Y,Standard:()=>P,Tokens:()=>Q,WithMedia:()=>I,__namedExportsOrder:()=>$,default:()=>N}),C,w,T,E,D,rootOf,tokenValue,colorOf,O,k,A,j,M,box,cardsIn,hitAt,N,P,appearanceCard,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_card_stories(){return(init_card_stories=e((()=>{ee(),ne(),i(),a(),re(),ie(),ce(),it(),lt(),dt(),rn(),le(),de(),u(),et(),h(),_(),tn(),ct(),b(),nt(),o(),{expect:C,userEvent:w,waitFor:T,within:E}=__STORYBOOK_MODULE_TEST__,D=rt.components.find(({name:e})=>e===`card`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),colorOf=(e,t)=>r(getComputedStyle(e)[t]),O=[`outlined`,`filled`,`plain`],k=[`md`,`sm`],A=[`top`,`start`],j=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice"><rect width="320" height="160" fill="#d9ebf7"/><circle cx="250" cy="45" r="22" fill="#ffffff"/><path d="M0 160 90 70l60 55 50-35 120 70z" fill="#8fc0e4"/></svg>`)}`,M=[m,st,p,ot,f,at,ut,en,an,ue,l,d,tt,g,y,v,nn],box=e=>e.getBoundingClientRect(),cardsIn=e=>Array.from(e.querySelectorAll(`.alef-card`)),hitAt=e=>{e.scrollIntoView({block:`center`});let{left:t,top:n,width:r,height:i}=box(e);return document.elementFromPoint(t+r/2,n+i/2)},N={title:`Molecules/Card`,component:m,decorators:[te({imports:M})],parameters:{...c(`
      <article alef-card>
        <header alef-card-header>
          <h3 alef-heading appearance="level-4">Aanslag 2025</h3>
        </header>
        <p alef-paragraph>U moet € 312 betalen vóór 1 juli.</p>
        <footer alef-card-footer>
          <a alef-link href="/aanslag/2025">Bekijk de aanslag</a>
        </footer>
      </article>
    `)},argTypes:{appearance:{description:`Het uiterlijk van het vlak.`,control:`select`,options:O},padding:{description:`De ruimte in de kaart.`,control:`select`,options:[`lg`,...k]},mediaPosition:{description:`Waar de afbeelding staat.`,control:`select`,options:A},dividers:{description:`Een dunne lijn onder de header en boven de footer.`}},args:{appearance:`outlined`,padding:`md`,mediaPosition:`top`,dividers:!1},render:e=>({props:e,template:`
      <article alef-card [appearance]="appearance" [padding]="padding" [mediaPosition]="mediaPosition" [dividers]="dividers">
        <header alef-card-header>
          <h3 alef-heading appearance="level-4">Aanslag 2025</h3>
          <button alef-button appearance="subtle" type="button">Bewaren</button>
        </header>
        <p alef-paragraph>U moet € 312 betalen vóór 1 juli.</p>
        <footer alef-card-footer>
          <a alef-link href="#aanslag">Bekijk de aanslag</a>
        </footer>
      </article>
    `})},P={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`article`),n=Array.from(t.querySelector(`.alef-card__body`).children);await C(n.map(e=>e.className.split(` `)[0])).toEqual([`alef-card__header`,`alef-card__content`,`alef-card__footer`]),await C(t).not.toHaveAttribute(`role`),await C(getComputedStyle(t).marginTop).toBe(`0px`)}},appearanceCard=e=>`
  <article alef-card appearance="${e}">
    <header alef-card-header><h3 alef-heading appearance="level-4">${e}</h3></header>
    <p alef-paragraph>Uw gegevens zijn bijgewerkt op 3 maart.</p>
    <footer alef-card-footer><a alef-link href="#${e}">Gegevens ${e} bekijken</a></footer>
  </article>`,F={name:`Uiterlijk`,parameters:{controls:{disable:!0},...c(`
      <article alef-card appearance="outlined">…</article>
      <article alef-card appearance="filled">…</article>
      <article alef-card appearance="plain">…</article>
    `)},render:()=>({template:[`light`,`dark`].map(e=>`
          <div class="rhc-theme--${e}" data-scheme="${e}" style="background: var(--basis-color-default-bg-document); color: var(--basis-color-default-color-document); padding: 1rem">
            <alef-grid>${O.map(appearanceCard).join(``)}</alef-grid>
          </div>`).join(``)}),play:async({canvasElement:e})=>{for(let t of[`light`,`dark`]){let[r,i,a]=cardsIn(e.querySelector(`[data-scheme="${t}"]`));await C(getComputedStyle(r).borderTopWidth).not.toBe(`0px`),await C(getComputedStyle(a).borderTopWidth).toBe(`0px`),await C(getComputedStyle(i).backgroundColor).not.toBe(getComputedStyle(r).backgroundColor);let o=colorOf(i,`backgroundColor`);for(let e of[`h3`,`p`,`a`]){let r=n(colorOf(i.querySelector(e),`color`),o);await C(r,`${e} (${t})`).toBeGreaterThanOrEqual(4.5)}}}},I={name:`Met afbeelding`,parameters:{controls:{disable:!0},...c(`
      <article alef-card>
        <img alef-card-media src="/img/kantoor.svg" alt="" />
        <header alef-card-header><h3 alef-heading appearance="level-4">Hulp bij uw aangifte</h3></header>
        <p alef-paragraph>…</p>
      </article>
    `)},render:()=>({props:{drawing:j},template:`
      <alef-grid>
        <article alef-card>
          <img alef-card-media [src]="drawing" alt="" />
          <header alef-card-header><h3 alef-heading appearance="level-4">Hulp bij uw aangifte</h3></header>
          <p alef-paragraph>Maak een afspraak en neem uw jaaropgaven mee.</p>
        </article>
        <article alef-card>
          <figure alef-card-media>
            <img [src]="drawing" alt="Tekening van heuvels met een zon" />
            <figcaption>Een figure met bijschrift</figcaption>
          </figure>
          <header alef-card-header><h3 alef-heading appearance="level-4">Contact</h3></header>
          <p alef-paragraph>Bel ons op werkdagen van 8.00 tot 20.00 uur.</p>
        </article>
        <article alef-card>
          <picture alef-card-media><img [src]="drawing" alt="" /></picture>
        </article>
      </alef-grid>
    `}),play:async({canvasElement:e})=>{for(let t of cardsIn(e)){let e=t.querySelector(`.alef-card__media`),n=parseFloat(getComputedStyle(t).borderLeftWidth);await C(box(e).left).toBeCloseTo(box(t).left+n,0),await C(box(e).right).toBeCloseTo(box(t).right-n,0),await C(box(e).top).toBeCloseTo(box(t).top+n,0),await C(getComputedStyle(e).borderTopLeftRadius).not.toBe(`0px`)}let t=cardsIn(e)[2],n=t.querySelector(`.alef-card__body`);await C(getComputedStyle(n).display).toBe(`none`),await C(getComputedStyle(t.querySelector(`.alef-card__media`)).borderBottomLeftRadius).not.toBe(`0px`)}},L=`
  <article alef-card mediaPosition="start">
    <img alef-card-media [src]="drawing" alt="" />
    <header alef-card-header><h3 alef-heading appearance="level-4">Hulp bij uw aangifte</h3></header>
    <p alef-paragraph>Maak een afspraak en neem uw jaaropgaven mee.</p>
    <footer alef-card-footer><a alef-link href="#afspraak">Afspraak maken</a></footer>
  </article>`,R={name:`Afbeelding ernaast`,parameters:{controls:{disable:!0},...c(`
      <article alef-card mediaPosition="start">
        <img alef-card-media src="/img/kantoor.svg" alt="" />
        <header alef-card-header><h3 alef-heading appearance="level-4">Hulp bij uw aangifte</h3></header>
        <p alef-paragraph>…</p>
      </article>
    `)},render:()=>({props:{drawing:j},template:`<alef-stack gap="lg">
      <div data-wide>${L}</div>
      ${s(L,{inlineSize:`320px`,caption:`320 px`})}
    </alef-stack>`}),play:async({canvasElement:e})=>{let parts=e=>({media:box(e.querySelector(`.alef-card__media`)),body:box(e.querySelector(`.alef-card__body`))}),[t,n]=cardsIn(e);await T(()=>C(parts(t).media.right).toBeLessThanOrEqual(parts(t).body.left+1)),await C(parts(n).media.bottom).toBeLessThanOrEqual(parts(n).body.top+1),await C(parts(n).media.width).toBeCloseTo(parts(n).body.width,0)}},z=[`2025`,`2024`],B={name:`Klikbare kaart`,parameters:{controls:{disable:!0},...c(`
      <article alef-card>
        <header alef-card-header>
          <h3 alef-heading appearance="level-4">
            <a alef-link alef-card-link href="/aanslag/2025">Aanslag 2025</a>
          </h3>
        </header>
        <p alef-paragraph>U moet € 312 betalen vóór 1 juli.</p>
        <footer alef-card-footer>
          <button alef-button appearance="secondary" type="button" (click)="save()">Bewaren</button>
        </footer>
      </article>
    `)},render:()=>({template:`
      <alef-grid>
        ${O.map((e,t)=>`
              <article alef-card appearance="${e}">
                <header alef-card-header>
                  <h3 alef-heading appearance="level-4"><a alef-link alef-card-link href="#aanslag-${t}">Aanslag ${2025-t}</a></h3>
                </header>
                <p alef-paragraph>U moet € 312 betalen vóór 1 juli.</p>
                <footer alef-card-footer><button alef-button appearance="secondary" type="button">Bewaren</button></footer>
              </article>`).join(``)}
      </alef-grid>
    `})},V={...B,name:`Klikbare kaart (test)`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=cardsIn(e)[0],n=E(t),r=n.getByRole(`link`),i=n.getByRole(`button`,{name:`Bewaren`});await C(n.getAllByRole(`link`)).toHaveLength(1),await C(r).toHaveAccessibleName(`Aanslag 2025`),await C(hitAt(t.querySelector(`p`))).toBe(r),await C(hitAt(i)).toBe(i);let a=0,o=0;r.addEventListener(`click`,e=>{e.preventDefault(),a+=1}),i.addEventListener(`click`,()=>o+=1),await w.click(i),await C(o).toBe(1),await C(a).toBe(0),await w.click(hitAt(t.querySelector(`p`))),await C(a).toBe(1),i.focus(),await w.tab({shift:!0}),await C(r).toHaveFocus(),await C(getComputedStyle(t).outlineStyle).not.toBe(`none`),await C(getComputedStyle(r).outlineStyle).toBe(`none`),await w.tab(),await C(i).toHaveFocus(),await C(getComputedStyle(t).outlineStyle).toBe(`none`)}},H=[`U hoeft niets te doen.`,`U moet € 312 betalen vóór 1 juli. Betaalt u in termijnen, dan ziet u per termijn het bedrag en de laatste dag waarop het bij ons moet zijn.`,`U krijgt € 45 terug.`],U={name:`In een Grid`,parameters:{controls:{disable:!0},...c(`
      <alef-grid>
        <article alef-card>…<footer alef-card-footer>…</footer></article>
        <article alef-card>…<footer alef-card-footer>…</footer></article>
      </alef-grid>
    `)},render:()=>({template:`
      <alef-grid [columns]="3" minColumn="sm">
        ${H.map((e,t)=>`
              <article alef-card>
                <header alef-card-header><h3 alef-heading appearance="level-4">Aanslag ${2025-t}</h3></header>
                <p alef-paragraph>${e}</p>
                <footer alef-card-footer><a alef-link href="#jaar-${t}">Bekijk ${2025-t}</a></footer>
              </article>`).join(``)}
      </alef-grid>
    `}),play:async({canvasElement:e})=>{let t=cardsIn(e),n=t.filter(e=>Math.abs(box(e).top-box(t[0]).top)<1);for(let e of n)await C(box(e).height).toBeCloseTo(box(n[0]).height,0),await C(box(e.querySelector(`footer`)).bottom).toBeCloseTo(box(n[0].querySelector(`footer`)).bottom,0)}},W={name:`In een Dialog`,parameters:{controls:{disable:!0},...c(`
      <alef-dialog [(open)]="open" heading="Kies een aanslag" closeLabel="Sluiten">
        <article alef-card padding="sm">…</article>
      </alef-dialog>
    `)},render:()=>({props:{open:!1},template:`
      <button alef-button type="button" (click)="open = true">Kies een aanslag</button>
      <alef-dialog [(open)]="open" heading="Kies een aanslag" closeLabel="Sluiten">
        <alef-stack gap="md">
          ${z.map(e=>`
                <article alef-card padding="sm">
                  <header alef-card-header><h3 alef-heading appearance="level-5"><a alef-link alef-card-link href="#dialog-${e}">Aanslag ${e}</a></h3></header>
                  <p alef-paragraph>Vastgesteld op 3 maart.</p>
                </article>`).join(``)}
        </alef-stack>
      </alef-dialog>
    `})},G={...W,name:`In een Dialog (test)`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{await C(e.querySelector(`dialog[open]`)).toBeNull(),await w.click(E(e).getByRole(`button`,{name:`Kies een aanslag`}));let t=e.querySelector(`dialog`);await T(()=>C(t.open).toBe(!0)),await Promise.all(t.getAnimations().map(e=>e.finished));let[n]=cardsIn(t),r=n.querySelector(`a`);await C(hitAt(n.querySelector(`p`))).toBe(r)}},K={name:`Compact en met lijnen`,parameters:{controls:{disable:!0},...c(`
      <article alef-card padding="sm" dividers>
        <header alef-card-header>…</header>
        <p alef-paragraph>…</p>
        <footer alef-card-footer>…</footer>
      </article>
    `)},render:()=>({template:`
      <alef-grid>
        ${k.map(e=>`
              <article alef-card padding="${e}" dividers>
                <header alef-card-header><h3 alef-heading appearance="level-4">Padding ${e}</h3></header>
                <p alef-paragraph>Uw rekeningnummer is gewijzigd.</p>
                <footer alef-card-footer><button alef-button appearance="secondary" type="button">Wijzig ${e}</button></footer>
              </article>`).join(``)}
        <article alef-card dividers data-only-header>
          <header alef-card-header><h3 alef-heading appearance="level-4">Alleen een titel</h3></header>
          <footer alef-card-footer></footer>
        </article>
      </alef-grid>
    `}),play:async({canvasElement:e})=>{let[t,n,r]=cardsIn(e),style=(e,t)=>getComputedStyle(e.querySelector(t));await C(parseFloat(style(n,`.alef-card__body`).paddingTop)).toBeLessThan(parseFloat(style(t,`.alef-card__body`).paddingTop)),await C(style(t,`header`).borderBottomStyle).toBe(`solid`),await C(style(t,`header`).borderBottomWidth).not.toBe(`0px`),await C(style(t,`footer`).borderTopWidth).not.toBe(`0px`),await C(box(t.querySelector(`header`)).width).toBeCloseTo(t.clientWidth,0),await C(style(r,`header`).borderBottomWidth).toBe(`0px`),await C(style(r,`footer`).display).toBe(`none`),await C(style(r,`.alef-card__content`).display).toBe(`none`)}},q={name:`Kaart in een kaart (test)`,tags:[`!dev`,`!autodocs`],render:()=>({template:`
      <section alef-card appearance="filled" dividers>
        <header alef-card-header><h2 alef-heading appearance="level-4">Uw gegevens</h2></header>
        <article alef-card padding="sm">
          <header alef-card-header><h3 alef-heading appearance="level-5">Termijnen</h3></header>
          <alef-table-container label="Betalingen">
            <table alef-table>
              <caption>Betalingen</caption>
              <thead><tr><th scope="col">Datum</th><th scope="col">Bedrag</th></tr></thead>
              <tbody><tr><th scope="row">1 juli</th><td>€ 312</td></tr></tbody>
            </table>
          </alef-table-container>
        </article>
        <article alef-card padding="sm" appearance="plain">
          <alef-form-field label="Kenmerk">
            <input alef-textbox />
          </alef-form-field>
        </article>
      </section>
    `}),play:async({canvasElement:e})=>{let[t,n,r]=cardsIn(e);await C(getComputedStyle(n).backgroundColor).not.toBe(getComputedStyle(t).backgroundColor),await C(getComputedStyle(n.querySelector(`header`)).borderBottomWidth).toBe(`0px`),await C(getComputedStyle(r).borderTopWidth).toBe(`0px`),await C(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},J=[{year:`2025`,status:`warning`,label:`Te betalen`,text:`U moet € 312 betalen vóór 1 juli.`},{year:`2024`,status:`positive`,label:`Betaald`,text:`Wij hebben uw betaling ontvangen.`},{year:`2023`,status:`neutral`,label:`Afgerond`,text:`U hoeft niets meer te doen.`}],Y={name:`In de praktijk`,parameters:{controls:{disable:!0},...c(`
      <h2 alef-heading>Uw aanslagen</h2>
      <alef-grid>
        @for (aanslag of aanslagen; track aanslag.jaar) {
          <article alef-card>
            <header alef-card-header>
              <h3 alef-heading appearance="level-4">
                <a alef-link alef-card-link [href]="aanslag.url">Aanslag {{ aanslag.jaar }}</a>
              </h3>
              <alef-status-badge [status]="aanslag.status">{{ aanslag.statusTekst }}</alef-status-badge>
            </header>
            <p alef-paragraph>{{ aanslag.toelichting }}</p>
          </article>
        }
      </alef-grid>
    `)},render:()=>({template:`
      <alef-stack gap="lg">
        <h2 alef-heading>Uw aanslagen</h2>
        <alef-grid>
          ${J.map(({year:e,status:t,label:n,text:r})=>`
                <article alef-card>
                  <header alef-card-header>
                    <h3 alef-heading appearance="level-4"><a alef-link alef-card-link href="#praktijk-${e}">Aanslag ${e}</a></h3>
                    <alef-status-badge status="${t}">${n}</alef-status-badge>
                  </header>
                  <p alef-paragraph>${r}</p>
                </article>`).join(``)}
        </alef-grid>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{await C(E(e).getAllByRole(`article`)).toHaveLength(3),await C(E(e).getAllByRole(`link`)).toHaveLength(3)}},X=`inkomstenbelastingvoorlopigeaanslagherinneringsbericht`,Z={name:`Smal`,parameters:{controls:{disable:!0},...c(`
      <article alef-card mediaPosition="start" dividers>
        <img alef-card-media src="/img/kantoor.svg" alt="" />
        <header alef-card-header>…</header>
        <p alef-paragraph>…</p>
        <footer alef-card-footer>…</footer>
      </article>
    `)},render:()=>({props:{drawing:j},template:s(`<article alef-card mediaPosition="start" dividers>
        <img alef-card-media [src]="drawing" alt="" />
        <header alef-card-header>
          <h3 alef-heading appearance="level-4">Voorlopigeaanslaginkomstenbelasting</h3>
          <button alef-button appearance="subtle" type="button">Bewaren</button>
        </header>
        <p alef-paragraph>Controleer het kenmerk ${X}.</p>
        <footer alef-card-footer>
          <button alef-button type="button">Betalen</button>
          <button alef-button appearance="secondary" type="button">Uitstel aanvragen</button>
          <a alef-link href="#smal">https://www.example.org/${X}</a>
        </footer>
      </article>`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=cardsIn(t)[0];await C(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await C(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth);for(let e of Array.from(n.querySelectorAll(`img, h3, p, a, button`)))await C(box(e).right).toBeLessThanOrEqual(box(n).right)}},Q={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>ae(se(x,{caption:`Tokens die de CSS van de card gebruikt`,tokenPrefix:D,referencedSummary:`Basis-tokens die de card gebruikt`})),play:async({canvasElement:e})=>{let t=oe(x);await C(rootOf(e)).toBeTruthy(),await C(t.length).toBeGreaterThan(0);for(let n of t)await C(tokenValue(e,n.name),n.name).not.toBe(``)}},$=[`Standard`,`Appearance`,`WithMedia`,`MediaStart`,`Clickable`,`ClickableTest`,`InGrid`,`InDialog`,`InDialogTest`,`CompactAndLines`,`Nesting`,`Practice`,`Narrow`,`Tokens`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('article') as HTMLElement;
    const parts = Array.from(card.querySelector('.alef-card__body')!.children);

    await expect(parts.map((part) => part.className.split(' ')[0])).toEqual([
      'alef-card__header',
      'alef-card__content',
      'alef-card__footer',
    ]);
    await expect(card).not.toHaveAttribute('role');
    await expect(getComputedStyle(card).marginTop).toBe('0px');
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Uiterlijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <article alef-card appearance="outlined">…</article>
      <article alef-card appearance="filled">…</article>
      <article alef-card appearance="plain">…</article>
    \`),
  },
  render: () => ({
    template: ['light', 'dark']
      .map(
        (scheme) => \`
          <div class="rhc-theme--\${scheme}" data-scheme="\${scheme}" style="background: var(--basis-color-default-bg-document); color: var(--basis-color-default-color-document); padding: 1rem">
            <alef-grid>\${appearances.map(appearanceCard).join('')}</alef-grid>
          </div>\`,
      )
      .join(''),
  }),
  play: async ({ canvasElement }) => {
    for (const scheme of ['light', 'dark']) {
      const [outlined, filled, plain] = cardsIn(
        canvasElement.querySelector(\`[data-scheme="\${scheme}"]\`)!,
      );

      await expect(getComputedStyle(outlined).borderTopWidth).not.toBe('0px');
      await expect(getComputedStyle(plain).borderTopWidth).toBe('0px');
      await expect(getComputedStyle(filled).backgroundColor).not.toBe(
        getComputedStyle(outlined).backgroundColor,
      );

      // WCAG 1.4.3 op het lichte vlak.
      const background = colorOf(filled, 'backgroundColor');

      for (const selector of ['h3', 'p', 'a']) {
        const ratio = contrastRatio(colorOf(filled.querySelector(selector)!, 'color'), background);

        await expect(ratio, \`\${selector} (\${scheme})\`).toBeGreaterThanOrEqual(4.5);
      }
    }
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Met afbeelding',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <article alef-card>
        <img alef-card-media src="/img/kantoor.svg" alt="" />
        <header alef-card-header><h3 alef-heading appearance="level-4">Hulp bij uw aangifte</h3></header>
        <p alef-paragraph>…</p>
      </article>
    \`),
  },
  render: () => ({
    props: { drawing },
    template: \`
      <alef-grid>
        <article alef-card>
          <img alef-card-media [src]="drawing" alt="" />
          <header alef-card-header><h3 alef-heading appearance="level-4">Hulp bij uw aangifte</h3></header>
          <p alef-paragraph>Maak een afspraak en neem uw jaaropgaven mee.</p>
        </article>
        <article alef-card>
          <figure alef-card-media>
            <img [src]="drawing" alt="Tekening van heuvels met een zon" />
            <figcaption>Een figure met bijschrift</figcaption>
          </figure>
          <header alef-card-header><h3 alef-heading appearance="level-4">Contact</h3></header>
          <p alef-paragraph>Bel ons op werkdagen van 8.00 tot 20.00 uur.</p>
        </article>
        <article alef-card>
          <picture alef-card-media><img [src]="drawing" alt="" /></picture>
        </article>
      </alef-grid>
    \`,
  }),
  play: async ({ canvasElement }) => {
    for (const card of cardsIn(canvasElement)) {
      const media = card.querySelector('.alef-card__media')!;
      const border = parseFloat(getComputedStyle(card).borderLeftWidth);

      // Randloos tot aan de kaartrand.
      await expect(box(media).left).toBeCloseTo(box(card).left + border, 0);
      await expect(box(media).right).toBeCloseTo(box(card).right - border, 0);
      await expect(box(media).top).toBeCloseTo(box(card).top + border, 0);
      await expect(getComputedStyle(media).borderTopLeftRadius).not.toBe('0px');
    }

    // Een kaart met alleen media heeft geen lege ruimte eronder, en alle hoeken rond.
    const onlyMedia = cardsIn(canvasElement)[2];
    const body = onlyMedia.querySelector('.alef-card__body')!;

    await expect(getComputedStyle(body).display).toBe('none');
    await expect(
      getComputedStyle(onlyMedia.querySelector('.alef-card__media')!).borderBottomLeftRadius,
    ).not.toBe('0px');
  },
}`,...I.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Afbeelding ernaast',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <article alef-card mediaPosition="start">
        <img alef-card-media src="/img/kantoor.svg" alt="" />
        <header alef-card-header><h3 alef-heading appearance="level-4">Hulp bij uw aangifte</h3></header>
        <p alef-paragraph>…</p>
      </article>
    \`),
  },
  render: () => ({
    props: { drawing },
    template: \`<alef-stack gap="lg">
      <div data-wide>\${sideCard}</div>
      \${demoFrame(sideCard, { inlineSize: '320px', caption: '320 px' })}
    </alef-stack>\`,
  }),
  play: async ({ canvasElement }) => {
    const parts = (card: Element) => ({
      media: box(card.querySelector('.alef-card__media')!),
      body: box(card.querySelector('.alef-card__body')!),
    });
    const [wide, narrow] = cardsIn(canvasElement);

    // Breed staat de afbeelding links van de inhoud.
    await waitFor(() =>
      expect(parts(wide).media.right).toBeLessThanOrEqual(parts(wide).body.left + 1),
    );
    // Smal staat hij erboven, over de hele breedte.
    await expect(parts(narrow).media.bottom).toBeLessThanOrEqual(parts(narrow).body.top + 1);
    await expect(parts(narrow).media.width).toBeCloseTo(parts(narrow).body.width, 0);
  },
}`,...R.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Klikbare kaart',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <article alef-card>
        <header alef-card-header>
          <h3 alef-heading appearance="level-4">
            <a alef-link alef-card-link href="/aanslag/2025">Aanslag 2025</a>
          </h3>
        </header>
        <p alef-paragraph>U moet € 312 betalen vóór 1 juli.</p>
        <footer alef-card-footer>
          <button alef-button appearance="secondary" type="button" (click)="save()">Bewaren</button>
        </footer>
      </article>
    \`),
  },
  render: () => ({
    template: \`
      <alef-grid>
        \${appearances
          .map(
            (appearance, index) => \`
              <article alef-card appearance="\${appearance}">
                <header alef-card-header>
                  <h3 alef-heading appearance="level-4"><a alef-link alef-card-link href="#aanslag-\${index}">Aanslag \${2025 - index}</a></h3>
                </header>
                <p alef-paragraph>U moet € 312 betalen vóór 1 juli.</p>
                <footer alef-card-footer><button alef-button appearance="secondary" type="button">Bewaren</button></footer>
              </article>\`,
          )
          .join('')}
      </alef-grid>
    \`,
  }),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...Clickable,
  name: 'Klikbare kaart (test)',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const card = cardsIn(canvasElement)[0];
    const canvas = within(card);
    const link = canvas.getByRole('link');
    const button = canvas.getByRole('button', { name: 'Bewaren' });

    await expect(canvas.getAllByRole('link')).toHaveLength(1);
    await expect(link).toHaveAccessibleName('Aanslag 2025');

    // Een klik op de tekst komt bij de link uit, een klik op de knop bij de knop.
    await expect(hitAt(card.querySelector('p')!)).toBe(link);
    await expect(hitAt(button)).toBe(button);

    let linkClicks = 0;
    let buttonClicks = 0;

    link.addEventListener('click', (event) => {
      event.preventDefault();
      linkClicks += 1;
    });
    button.addEventListener('click', () => (buttonClicks += 1));

    await userEvent.click(button);
    await expect(buttonClicks).toBe(1);
    await expect(linkClicks).toBe(0);

    await userEvent.click(hitAt(card.querySelector('p')!)!);
    await expect(linkClicks).toBe(1);

    // Met het toetsenbord: eerst de link, dan de knop. De ring staat om de kaart.
    button.focus();
    await userEvent.tab({ shift: true });
    await expect(link).toHaveFocus();
    await expect(getComputedStyle(card).outlineStyle).not.toBe('none');
    await expect(getComputedStyle(link).outlineStyle).toBe('none');
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(getComputedStyle(card).outlineStyle).toBe('none');
  },
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'In een Grid',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-grid>
        <article alef-card>…<footer alef-card-footer>…</footer></article>
        <article alef-card>…<footer alef-card-footer>…</footer></article>
      </alef-grid>
    \`),
  },
  render: () => ({
    template: \`
      <alef-grid [columns]="3" minColumn="sm">
        \${gridTexts
          .map(
            (text, index) => \`
              <article alef-card>
                <header alef-card-header><h3 alef-heading appearance="level-4">Aanslag \${2025 - index}</h3></header>
                <p alef-paragraph>\${text}</p>
                <footer alef-card-footer><a alef-link href="#jaar-\${index}">Bekijk \${2025 - index}</a></footer>
              </article>\`,
          )
          .join('')}
      </alef-grid>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const cards = cardsIn(canvasElement);

    // Vergelijk de kaarten die naast elkaar staan.
    const row = cards.filter((card) => Math.abs(box(card).top - box(cards[0]).top) < 1);

    for (const card of row) {
      await expect(box(card).height).toBeCloseTo(box(row[0]).height, 0);
      await expect(box(card.querySelector('footer')!).bottom).toBeCloseTo(
        box(row[0].querySelector('footer')!).bottom,
        0,
      );
    }
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'In een Dialog',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-dialog [(open)]="open" heading="Kies een aanslag" closeLabel="Sluiten">
        <article alef-card padding="sm">…</article>
      </alef-dialog>
    \`),
  },
  render: () => ({
    props: { open: false },
    template: \`
      <button alef-button type="button" (click)="open = true">Kies een aanslag</button>
      <alef-dialog [(open)]="open" heading="Kies een aanslag" closeLabel="Sluiten">
        <alef-stack gap="md">
          \${taxYears
            .map(
              (year) => \`
                <article alef-card padding="sm">
                  <header alef-card-header><h3 alef-heading appearance="level-5"><a alef-link alef-card-link href="#dialog-\${year}">Aanslag \${year}</a></h3></header>
                  <p alef-paragraph>Vastgesteld op 3 maart.</p>
                </article>\`,
            )
            .join('')}
        </alef-stack>
      </alef-dialog>
    \`,
  }),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...InDialog,
  name: 'In een Dialog (test)',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('dialog[open]')).toBeNull();
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Kies een aanslag' }));

    const dialog = canvasElement.querySelector('dialog') as HTMLDialogElement;

    await waitFor(() => expect(dialog.open).toBe(true));
    await Promise.all(dialog.getAnimations().map((animation) => animation.finished));

    const [card] = cardsIn(dialog);
    const link = card.querySelector('a')!;

    await expect(hitAt(card.querySelector('p')!)).toBe(link);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Compact en met lijnen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <article alef-card padding="sm" dividers>
        <header alef-card-header>…</header>
        <p alef-paragraph>…</p>
        <footer alef-card-footer>…</footer>
      </article>
    \`),
  },
  render: () => ({
    template: \`
      <alef-grid>
        \${paddings
          .map(
            (padding) => \`
              <article alef-card padding="\${padding}" dividers>
                <header alef-card-header><h3 alef-heading appearance="level-4">Padding \${padding}</h3></header>
                <p alef-paragraph>Uw rekeningnummer is gewijzigd.</p>
                <footer alef-card-footer><button alef-button appearance="secondary" type="button">Wijzig \${padding}</button></footer>
              </article>\`,
          )
          .join('')}
        <article alef-card dividers data-only-header>
          <header alef-card-header><h3 alef-heading appearance="level-4">Alleen een titel</h3></header>
          <footer alef-card-footer></footer>
        </article>
      </alef-grid>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const [md, sm, onlyHeader] = cardsIn(canvasElement);
    const style = (card: Element, selector: string) =>
      getComputedStyle(card.querySelector(selector)!);

    await expect(parseFloat(style(sm, '.alef-card__body').paddingTop)).toBeLessThan(
      parseFloat(style(md, '.alef-card__body').paddingTop),
    );
    await expect(style(md, 'header').borderBottomStyle).toBe('solid');
    await expect(style(md, 'header').borderBottomWidth).not.toBe('0px');
    await expect(style(md, 'footer').borderTopWidth).not.toBe('0px');
    // De lijn loopt van rand tot rand.
    await expect(box(md.querySelector('header')!).width).toBeCloseTo(md.clientWidth, 0);
    // Lege delen geven geen lijn en geen ruimte.
    await expect(style(onlyHeader, 'header').borderBottomWidth).toBe('0px');
    await expect(style(onlyHeader, 'footer').display).toBe('none');
    await expect(style(onlyHeader, '.alef-card__content').display).toBe('none');
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Kaart in een kaart (test)',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    template: \`
      <section alef-card appearance="filled" dividers>
        <header alef-card-header><h2 alef-heading appearance="level-4">Uw gegevens</h2></header>
        <article alef-card padding="sm">
          <header alef-card-header><h3 alef-heading appearance="level-5">Termijnen</h3></header>
          <alef-table-container label="Betalingen">
            <table alef-table>
              <caption>Betalingen</caption>
              <thead><tr><th scope="col">Datum</th><th scope="col">Bedrag</th></tr></thead>
              <tbody><tr><th scope="row">1 juli</th><td>€ 312</td></tr></tbody>
            </table>
          </alef-table-container>
        </article>
        <article alef-card padding="sm" appearance="plain">
          <alef-form-field label="Kenmerk">
            <input alef-textbox />
          </alef-form-field>
        </article>
      </section>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const [outer, table, form] = cardsIn(canvasElement);

    // De binnenste kaarten houden hun eigen uiterlijk en ruimte.
    await expect(getComputedStyle(table).backgroundColor).not.toBe(
      getComputedStyle(outer).backgroundColor,
    );
    await expect(getComputedStyle(table.querySelector('header')!).borderBottomWidth).toBe('0px');
    await expect(getComputedStyle(form).borderTopWidth).toBe('0px');
    await expect(outer.scrollWidth).toBeLessThanOrEqual(outer.clientWidth);
  },
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <h2 alef-heading>Uw aanslagen</h2>
      <alef-grid>
        @for (aanslag of aanslagen; track aanslag.jaar) {
          <article alef-card>
            <header alef-card-header>
              <h3 alef-heading appearance="level-4">
                <a alef-link alef-card-link [href]="aanslag.url">Aanslag {{ aanslag.jaar }}</a>
              </h3>
              <alef-status-badge [status]="aanslag.status">{{ aanslag.statusTekst }}</alef-status-badge>
            </header>
            <p alef-paragraph>{{ aanslag.toelichting }}</p>
          </article>
        }
      </alef-grid>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="lg">
        <h2 alef-heading>Uw aanslagen</h2>
        <alef-grid>
          \${assessments
            .map(
              ({ year, status, label, text }) => \`
                <article alef-card>
                  <header alef-card-header>
                    <h3 alef-heading appearance="level-4"><a alef-link alef-card-link href="#praktijk-\${year}">Aanslag \${year}</a></h3>
                    <alef-status-badge status="\${status}">\${label}</alef-status-badge>
                  </header>
                  <p alef-paragraph>\${text}</p>
                </article>\`,
            )
            .join('')}
        </alef-grid>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole('article')).toHaveLength(3);
    await expect(within(canvasElement).getAllByRole('link')).toHaveLength(3);
  },
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <article alef-card mediaPosition="start" dividers>
        <img alef-card-media src="/img/kantoor.svg" alt="" />
        <header alef-card-header>…</header>
        <p alef-paragraph>…</p>
        <footer alef-card-footer>…</footer>
      </article>
    \`),
  },
  render: () => ({
    props: { drawing },
    template: demoFrame(
      \`<article alef-card mediaPosition="start" dividers>
        <img alef-card-media [src]="drawing" alt="" />
        <header alef-card-header>
          <h3 alef-heading appearance="level-4">Voorlopigeaanslaginkomstenbelasting</h3>
          <button alef-button appearance="subtle" type="button">Bewaren</button>
        </header>
        <p alef-paragraph>Controleer het kenmerk \${longWord}.</p>
        <footer alef-card-footer>
          <button alef-button type="button">Betalen</button>
          <button alef-button appearance="secondary" type="button">Uitstel aanvragen</button>
          <a alef-link href="#smal">https://www.example.org/\${longWord}</a>
        </footer>
      </article>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const card = cardsIn(frame)[0];

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);

    for (const child of Array.from(card.querySelectorAll('img, h3, p, a, button'))) {
      await expect(box(child).right).toBeLessThanOrEqual(box(card).right);
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(cardCss, {
        caption: 'Tokens die de CSS van de card gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de card gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(cardCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{U as a,Y as c,I as d,S as f,W as i,P as l,B as n,R as o,init_card_stories as p,K as r,Z as s,F as t,Q as u};