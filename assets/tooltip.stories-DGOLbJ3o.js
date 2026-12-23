import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as u,f as d,p as f}from"./demo-ZXca7VzM.js";import{_ as p,g as ee,i as te,r as m,s as ne}from"./token-table-Da4cu57c.js";import{n as re,t as ie}from"./link-CjSPAf7y.js";import{n as ae,t as oe}from"./paragraph-Bq8iBLg0.js";import{n as se,t as h}from"./stack-DZzzM-NK.js";import{n as ce,t as g}from"./button-DSy3ZWRm.js";import{n as _,r as v}from"./shortcut-CtFQGlSF.js";import{n as y,t as b}from"./icon-Y-P_DgLd.js";import{n as x,t as S}from"./dialog-A1cOCBKK.js";import{n as C,t as w}from"./textbox-B7CdPVMS.js";import{n as le,t as ue}from"./row-CCly525W.js";import{n as de,t as et}from"./tooltip-Bm1G5yVX.js";import{n as T,t as E}from"./tooltip-kb2N5qh9.js";var D=t({Cleanup:()=>J,IconLabel:()=>z,IconLabelTest:()=>B,InDialog:()=>K,InDialogTest:()=>q,Keys:()=>V,LongText:()=>W,LongTextTest:()=>G,Narrow:()=>X,NarrowTest:()=>Z,Practice:()=>Y,Sides:()=>H,SidesTest:()=>U,Standard:()=>L,StandardTest:()=>R,Tokens:()=>Q,__namedExportsOrder:()=>$,default:()=>I}),O,k,A,j,M,N,P,F,rootOf,balloons,balloonWith,gone,pause,contrastOf,pressEscape,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_tooltip_stories(){return(init_tooltip_stories=e((()=>{s(),l(),i(),a(),d(),p(),ne(),ce(),x(),y(),re(),ae(),le(),v(),se(),C(),de(),E(),o(),{expect:O,fireEvent:k,userEvent:A,waitFor:j,within:M}=__STORYBOOK_MODULE_TEST__,N=[{side:`block-start`,label:`Boven`},{side:`block-end`,label:`Onder`},{side:`inline-start`,label:`Aan het begin`},{side:`inline-end`,label:`Aan het einde`}],P=`Het kenmerk staat rechtsboven op uw aanslag inkomstenbelasting, onder de datum. Voorbeeld: inkomstenbelastingvoorlopigeaanslagherinneringsbericht.`,F=`<alef-icon><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg></alef-icon>`,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),balloons=e=>Array.from(e.ownerDocument.querySelectorAll(`.alef-tooltip`)),balloonWith=async(e,t)=>{await j(()=>{O(balloons(e)).toHaveLength(1),O(balloons(e)[0]).toHaveTextContent(t)});let n=balloons(e)[0];return await Promise.all(n.getAnimations().map(e=>e.finished)),n},gone=e=>j(()=>O(balloons(e)).toHaveLength(0)),pause=()=>new Promise(e=>setTimeout(e,450)),contrastOf=e=>{let t=getComputedStyle(e);return n(r(t.color),r(t.backgroundColor))},pressEscape=async e=>{let t=e.ownerDocument.defaultView,n={reached:!1,prevented:!1},early=e=>{queueMicrotask(()=>n.prevented=e.defaultPrevented)},late=()=>{n.reached=!0};return t.addEventListener(`keydown`,early,{capture:!0}),t.addEventListener(`keydown`,late),await A.keyboard(`{Escape}`),t.removeEventListener(`keydown`,early,{capture:!0}),t.removeEventListener(`keydown`,late),n},I={title:`Atoms/Tooltip`,decorators:[c({imports:[et,g,S,b,ie,oe,ue,h,w]})],parameters:{...f(`
      <button alef-button type="button" alef-tooltip="U kunt dit later wijzigen">Opslaan</button>
    `)},args:{text:`U kunt dit later wijzigen`,tooltipAs:`description`,tooltipSide:`block-start`},argTypes:{text:{name:`alef-tooltip`,description:`De tekst van de tooltip. Alleen platte tekst. Leeg betekent geen tooltip.`},tooltipAs:{description:`Of de tekst de beschrijving of de naam van het element is.`,control:`inline-radio`,options:[`description`,`label`]},tooltipSide:{description:`De kant waar de ballon komt. Is daar te weinig ruimte, dan de andere kant.`,control:`select`,options:N.map(({side:e})=>e)}},render:e=>({props:e,template:`
      <div style="padding-block: 3rem; text-align: center">
        <button alef-button type="button" [alef-tooltip]="text" [tooltipAs]="tooltipAs" [tooltipSide]="tooltipSide">Opslaan</button>
      </div>
    `})},L={name:`Standaard`},R={name:`Test: standaard`,tags:[`!dev`,`!autodocs`],render:()=>({template:`
      <div style="padding-block: 3rem; text-align: center">
        <p alef-paragraph id="tooltip-test-own">Uw gegevens.</p>
        <button alef-button type="button" aria-describedby="tooltip-test-own" alef-tooltip="U kunt dit later wijzigen">Opslaan</button>
        <button alef-button type="button">Verder</button>
      </div>
    `}),play:async({canvasElement:e})=>{let t=M(e),n=A.setup(),r=t.getByRole(`button`,{name:`Opslaan`}),i=t.getByRole(`button`,{name:`Verder`});await O(balloons(e)).toHaveLength(0),await O(r).toHaveAccessibleDescription(`Uw gegevens. U kunt dit later wijzigen`),await n.hover(r),await O(balloons(e)).toHaveLength(0);let a=await balloonWith(e,`U kunt dit later wijzigen`);await O(a).toHaveAttribute(`role`,`tooltip`),await O(a.matches(`:popover-open`)).toBe(!0),await O(a.getBoundingClientRect().bottom).toBeLessThan(r.getBoundingClientRect().top),await O(contrastOf(a)).toBeGreaterThanOrEqual(4.5),await n.hover(a),await pause(),await O(balloons(e)).toHaveLength(1),await n.unhover(a),await gone(e),await n.tab(),await O(r).toHaveFocus(),await O(balloons(e)).toHaveLength(1),await n.hover(r),await n.unhover(r),await pause(),await O(balloons(e)).toHaveLength(1),await O(await pressEscape(e)).toEqual({reached:!1,prevented:!0}),await O(balloons(e)).toHaveLength(0),await O(r).toHaveFocus(),await O(await pressEscape(e)).toEqual({reached:!0,prevented:!1}),await n.tab(),await n.tab({shift:!0}),await O(balloons(e)).toHaveLength(1),await n.keyboard(`{Enter}`),await O(balloons(e)).toHaveLength(0),await n.tab(),await O(i).toHaveFocus(),await gone(e),await n.hover(r),await balloonWith(e,`U kunt dit later wijzigen`),await n.click(r),await pause(),await O(balloons(e)).toHaveLength(0),await n.unhover(r)}},z={name:`Als naam van een icoonknop`,parameters:{controls:{disable:!0},...f(`
      <button alef-button iconOnly type="button" alef-tooltip="Verwijderen" tooltipAs="label">
        <alef-icon>…</alef-icon>
      </button>
    `)},render:()=>({template:`
      <div style="padding-block-start: 3rem">
        <alef-row gap="sm">
          <button alef-button iconOnly type="button" appearance="secondary" alef-tooltip="Verwijderen" tooltipAs="label">${F}</button>
          <button alef-button iconOnly type="button" appearance="subtle" alef-tooltip="Sluiten" tooltipAs="label"><alef-icon name="close" /></button>
        </alef-row>
      </div>
    `})},B={...z,name:`Test: als naam van een icoonknop`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=M(e),n=A.setup(),r=t.getByRole(`button`,{name:`Verwijderen`});await O(r).toHaveAttribute(`aria-label`,`Verwijderen`),await O(r).not.toHaveAttribute(`aria-describedby`),await O(r.getBoundingClientRect().width).toBeGreaterThanOrEqual(24),await n.tab(),await balloonWith(e,`Verwijderen`),await n.hover(t.getByRole(`button`,{name:`Sluiten`})),await balloonWith(e,`Sluiten`)}},V={name:`Sneltoets`,decorators:[c({imports:[_]})],parameters:{controls:{disable:!0},...f(`
      <button alef-button type="button" alef-shortcut="mod+s" alef-tooltip="Opslaan" (click)="save()">Opslaan</button>
    `)},render:()=>({template:`
      <div style="padding-block-start: 3rem; text-align: center">
        <button alef-button type="button" alef-shortcut="mod+s" alef-tooltip="Opslaan">Opslaan</button>
      </div>
    `})},H={name:`Kanten`,parameters:{controls:{disable:!0},...f(`
      <button alef-button type="button" alef-tooltip="Aan het einde" tooltipSide="inline-end">Contact</button>
    `)},render:()=>({props:{sides:N},template:`
      <div style="padding-block: 4rem; display: flex; flex-direction: column; align-items: center; gap: 1rem">
          @for (item of sides; track item.side) {
            <button alef-button type="button" appearance="secondary" [alef-tooltip]="item.label" [tooltipSide]="item.side">{{ item.label }}</button>
          }
      </div>
    `})},U={...H,name:`Test: kanten`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=A.setup();for(let n of[!1,!0]){e.dir=n?`rtl`:`ltr`;for(let{side:r,label:i}of N){let a=M(e).getByRole(`button`,{name:i});await t.hover(a);let o=(await balloonWith(e,i)).getBoundingClientRect(),s=a.getBoundingClientRect();r===`block-start`?await O(o.bottom).toBeLessThanOrEqual(s.top):r===`block-end`?await O(o.top).toBeGreaterThanOrEqual(s.bottom):r===`inline-start`===n?await O(o.left).toBeGreaterThanOrEqual(s.right):await O(o.right).toBeLessThanOrEqual(s.left),await t.unhover(a),await gone(e)}}e.removeAttribute(`dir`)}},W={name:`Lange tekst`,parameters:{controls:{disable:!0},...f(`
      <a alef-link href="/aanslag" alef-tooltip="Het kenmerk staat rechtsboven op uw aanslag.">Waar staat mijn kenmerk?</a>
    `)},render:()=>({props:{longText:P},template:`
      <div style="padding-block-start: 8rem">
        <a alef-link href="#kenmerk" [alef-tooltip]="longText">Waar staat mijn kenmerk?</a>
      </div>
    `})},G={...W,name:`Test: lange tekst`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{await A.tab();let t=await balloonWith(e,`Het kenmerk`);await O(t.getBoundingClientRect().width).toBeLessThanOrEqual(288),await O(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await O(t.getBoundingClientRect().left).toBeGreaterThanOrEqual(8)}},K={name:`In een Dialog`,parameters:{controls:{disable:!0},...f(`
      <alef-dialog [(open)]="open" heading="Contactgegevens" closeLabel="Sluiten">
        <button alef-button type="button" alef-tooltip="U kunt dit later wijzigen">Opslaan</button>
      </alef-dialog>
    `)},render:()=>({props:{open:!1},template:`
      <button alef-button type="button" (click)="open = true">Contactgegevens</button>
      <alef-dialog [(open)]="open" heading="Contactgegevens" closeLabel="Sluiten">
        <button alef-button type="button" alef-tooltip="U kunt dit later wijzigen">Opslaan</button>
      </alef-dialog>
    `})},q={...K,name:`Test: in een dialog`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=A.setup();await t.click(M(e).getByRole(`button`,{name:`Contactgegevens`}));let n=e.querySelector(`dialog`);await j(()=>O(n.open).toBe(!0)),await Promise.all(n.getAnimations().map(e=>e.finished));let r=M(n).getByRole(`button`,{name:`Opslaan`});await O(r).toHaveAccessibleDescription(`U kunt dit later wijzigen`),await t.hover(r);let i=await balloonWith(e,`U kunt dit later wijzigen`),a=i.getBoundingClientRect();await O(n.contains(i)).toBe(!0),await O(i.ownerDocument.elementFromPoint(a.left+a.width/2,a.top+a.height/2)).toBe(i),await t.hover(i),await pause(),await O(balloons(e)).toHaveLength(1),await O(await pressEscape(e)).toEqual({reached:!1,prevented:!0}),await O(balloons(e)).toHaveLength(0),await O(n.open).toBe(!0),await t.hover(r),await balloonWith(e,`U kunt dit later wijzigen`),n.requestClose(),await gone(e)}},J={name:`Test: opruimen en wijzigen`,tags:[`!dev`,`!autodocs`],render:()=>({props:{present:!0,text:`Eerste tekst`},template:`
      <div style="padding-block-start: 3rem">
        <alef-row gap="sm">
          @if (present) {
            <button alef-button type="button" [alef-tooltip]="text">Tijdelijk</button>
          }
          <button alef-button type="button" (keydown.a)="text = 'Tweede tekst'" (keydown.b)="text = ''" (keydown.c)="present = false">Beheer</button>
        </alef-row>
      </div>
    `}),play:async({canvasElement:e})=>{let t=M(e),n=A.setup(),r=t.getByRole(`button`,{name:`Tijdelijk`}),i=t.getByRole(`button`,{name:`Beheer`}),a=r.getAttribute(`aria-describedby`),change=async e=>{await k.keyDown(i,{key:e})};await n.hover(r),await balloonWith(e,`Eerste tekst`),await change(`a`),await balloonWith(e,`Tweede tekst`),await O(r).toHaveAccessibleDescription(`Tweede tekst`),await change(`b`),await gone(e),await O(r).not.toHaveAttribute(`aria-describedby`),await change(`a`),await n.unhover(r),await n.hover(r),await balloonWith(e,`Tweede tekst`);let o=r.getAttribute(`aria-describedby`)??a;await change(`c`),await gone(e),await O(r.isConnected).toBe(!1),await O(e.ownerDocument.getElementById(o)).toBeNull(),await O(await pressEscape(e)).toEqual({reached:!0,prevented:!1})}},Y={name:`In de praktijk`,parameters:{controls:{disable:!0},...f(`
      <button alef-button type="button" alef-tooltip="U ontvangt een bevestiging per e-mail">Versturen</button>
    `)},render:()=>({template:`
      <div style="padding-block-start: 3rem">
        <alef-stack gap="md">
          <p alef-paragraph>Uw voorlopige aanslag 2026 staat klaar.</p>
          <alef-row gap="sm">
            <button alef-button type="button" alef-tooltip="U ontvangt een bevestiging per e-mail">Akkoord geven</button>
            <button alef-button type="button" appearance="secondary" alef-tooltip="U kunt tot 1 mei wijzigen" tooltipSide="block-end">Wijzigen</button>
            <button alef-button iconOnly type="button" appearance="subtle" alef-tooltip="Aanslag verwijderen uit de lijst" tooltipAs="label">${F}</button>
          </alef-row>
        </alef-stack>
      </div>
    `})},X={name:`Smal`,parameters:{controls:{disable:!0},...f(`<button alef-button type="button" alef-tooltip="…">Uitleg</button>`)},render:()=>({props:{longText:P},template:u(`<div style="padding-block-start: 10rem; display: flex; justify-content: space-between">
        <button alef-button type="button" appearance="secondary" [alef-tooltip]="longText">Kenmerk</button>
        <button alef-button type="button" appearance="secondary" [alef-tooltip]="longText" tooltipSide="inline-end">Uitleg</button>
      </div>`,{inlineSize:`320px`,caption:`320 px`})})},Z={...X,name:`Test: smal`,tags:[`!dev`,`!autodocs`],globals:{viewport:{value:`narrow`}},parameters:{...X.parameters,viewport:{options:{narrow:{name:`320 bij 640`,styles:{width:`320px`,height:`640px`}}}}},play:async({canvasElement:e})=>{let t=A.setup(),n=e.ownerDocument.defaultView,r=e.querySelector(`.alef-demo__frame`);await O(n.innerWidth).toBe(320);for(let i of[`Kenmerk`,`Uitleg`]){let a=M(e).getByRole(`button`,{name:i});await t.hover(a);let o=(await balloonWith(e,`Het kenmerk`)).getBoundingClientRect();await O(o.left).toBeGreaterThanOrEqual(0),await O(o.right).toBeLessThanOrEqual(n.innerWidth),await O(o.top).toBeGreaterThanOrEqual(0);let s=a.getBoundingClientRect();await O(o.bottom<=s.top||o.top>=s.bottom).toBe(!0),await O(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth),await t.unhover(a),await gone(e)}}},Q={name:`Tokens`,parameters:{controls:{disable:!0},...f(`<button alef-button type="button" alef-tooltip="Uitleg">Opslaan</button>`)},render:()=>ee(m(T,{caption:`Tokens die de CSS van de tooltip gebruikt`})),play:async({canvasElement:e})=>{let t=te(T),n=getComputedStyle(rootOf(e));await O(t.length).toBeGreaterThan(0);for(let e of t)await O(n.getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},$=[`Standard`,`StandardTest`,`IconLabel`,`IconLabelTest`,`Keys`,`Sides`,`SidesTest`,`LongText`,`LongTextTest`,`InDialog`,`InDialogTest`,`Cleanup`,`Practice`,`Narrow`,`NarrowTest`,`Tokens`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Test: standaard',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    template: \`
      <div style="padding-block: 3rem; text-align: center">
        <p alef-paragraph id="tooltip-test-own">Uw gegevens.</p>
        <button alef-button type="button" aria-describedby="tooltip-test-own" alef-tooltip="U kunt dit later wijzigen">Opslaan</button>
        <button alef-button type="button">Verder</button>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const button = canvas.getByRole('button', { name: 'Opslaan' });
    const other = canvas.getByRole('button', { name: 'Verder' });

    // De beschrijving werkt voordat de ballon er is, en die van de app blijft staan.
    await expect(balloons(canvasElement)).toHaveLength(0);
    await expect(button).toHaveAccessibleDescription('Uw gegevens. U kunt dit later wijzigen');

    // Hover: na een korte vertraging.
    await user.hover(button);
    await expect(balloons(canvasElement)).toHaveLength(0);

    const balloon = await balloonWith(canvasElement, 'U kunt dit later wijzigen');

    await expect(balloon).toHaveAttribute('role', 'tooltip');
    await expect(balloon.matches(':popover-open')).toBe(true);
    await expect(balloon.getBoundingClientRect().bottom).toBeLessThan(
      button.getBoundingClientRect().top,
    );
    await expect(contrastOf(balloon)).toBeGreaterThanOrEqual(4.5);

    // De muis kan op de ballon gaan staan.
    await user.hover(balloon);
    await pause();
    await expect(balloons(canvasElement)).toHaveLength(1);
    await user.unhover(balloon);
    await gone(canvasElement);

    // Focus met het toetsenbord: direct.
    await user.tab();
    await expect(button).toHaveFocus();
    await expect(balloons(canvasElement)).toHaveLength(1);

    // Zolang de focus er is, blijft hij, ook als de muis weggaat.
    await user.hover(button);
    await user.unhover(button);
    await pause();
    await expect(balloons(canvasElement)).toHaveLength(1);

    // Escape sluit alleen de tooltip.
    await expect(await pressEscape(canvasElement)).toEqual({ reached: false, prevented: true });
    await expect(balloons(canvasElement)).toHaveLength(0);
    await expect(button).toHaveFocus();
    // Zonder tooltip is Escape weer voor de rest van de pagina.
    await expect(await pressEscape(canvasElement)).toEqual({ reached: true, prevented: false });

    // Activeren met Enter sluit hem.
    await user.tab();
    await user.tab({ shift: true });
    await expect(balloons(canvasElement)).toHaveLength(1);
    await user.keyboard('{Enter}');
    await expect(balloons(canvasElement)).toHaveLength(0);

    // Focus weg sluit hem.
    await user.tab();
    await expect(other).toHaveFocus();
    await gone(canvasElement);

    // Klikken sluit hem, en daarna komt hij niet terug zolang de muis blijft staan.
    await user.hover(button);
    await balloonWith(canvasElement, 'U kunt dit later wijzigen');
    await user.click(button);
    await pause();
    await expect(balloons(canvasElement)).toHaveLength(0);
    await user.unhover(button);
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Als naam van een icoonknop',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button iconOnly type="button" alef-tooltip="Verwijderen" tooltipAs="label">
        <alef-icon>…</alef-icon>
      </button>
    \`),
  },
  render: () => ({
    template: \`
      <div style="padding-block-start: 3rem">
        <alef-row gap="sm">
          <button alef-button iconOnly type="button" appearance="secondary" alef-tooltip="Verwijderen" tooltipAs="label">\${trash}</button>
          <button alef-button iconOnly type="button" appearance="subtle" alef-tooltip="Sluiten" tooltipAs="label"><alef-icon name="close" /></button>
        </alef-row>
      </div>
    \`,
  }),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...IconLabel,
  name: 'Test: als naam van een icoonknop',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const button = canvas.getByRole('button', { name: 'Verwijderen' });

    await expect(button).toHaveAttribute('aria-label', 'Verwijderen');
    // De naam wordt niet ook nog als beschrijving voorgelezen.
    await expect(button).not.toHaveAttribute('aria-describedby');
    await expect(button.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);

    await user.tab();
    await balloonWith(canvasElement, 'Verwijderen');

    // Een tegelijk: een nieuwe sluit de vorige. De laatste blijft open voor de toegankelijkheidscheck.
    await user.hover(canvas.getByRole('button', { name: 'Sluiten' }));
    await balloonWith(canvasElement, 'Sluiten');
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Sneltoets',
  decorators: [moduleMetadata({ imports: [Shortcut] })],
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button type="button" alef-shortcut="mod+s" alef-tooltip="Opslaan" (click)="save()">Opslaan</button>
    \`),
  },
  render: () => ({
    template: \`
      <div style="padding-block-start: 3rem; text-align: center">
        <button alef-button type="button" alef-shortcut="mod+s" alef-tooltip="Opslaan">Opslaan</button>
      </div>
    \`,
  }),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Kanten',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button type="button" alef-tooltip="Aan het einde" tooltipSide="inline-end">Contact</button>
    \`),
  },
  render: () => ({
    props: { sides },
    template: \`
      <div style="padding-block: 4rem; display: flex; flex-direction: column; align-items: center; gap: 1rem">
          @for (item of sides; track item.side) {
            <button alef-button type="button" appearance="secondary" [alef-tooltip]="item.label" [tooltipSide]="item.side">{{ item.label }}</button>
          }
      </div>
    \`,
  }),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...Sides,
  name: 'Test: kanten',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const user = userEvent.setup();

    for (const rtl of [false, true]) {
      canvasElement.dir = rtl ? 'rtl' : 'ltr';

      for (const { side, label } of sides) {
        const button = within(canvasElement).getByRole('button', { name: label });

        await user.hover(button);

        const balloon = await balloonWith(canvasElement, label);
        const box = balloon.getBoundingClientRect();
        const anchor = button.getBoundingClientRect();

        if (side === 'block-start') await expect(box.bottom).toBeLessThanOrEqual(anchor.top);
        else if (side === 'block-end') await expect(box.top).toBeGreaterThanOrEqual(anchor.bottom);
        else if ((side === 'inline-start') !== rtl)
          await expect(box.right).toBeLessThanOrEqual(anchor.left);
        else await expect(box.left).toBeGreaterThanOrEqual(anchor.right);

        await user.unhover(button);
        await gone(canvasElement);
      }
    }

    canvasElement.removeAttribute('dir');
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Lange tekst',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <a alef-link href="/aanslag" alef-tooltip="Het kenmerk staat rechtsboven op uw aanslag.">Waar staat mijn kenmerk?</a>
    \`),
  },
  render: () => ({
    props: { longText },
    template: \`
      <div style="padding-block-start: 8rem">
        <a alef-link href="#kenmerk" [alef-tooltip]="longText">Waar staat mijn kenmerk?</a>
      </div>
    \`,
  }),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...LongText,
  name: 'Test: lange tekst',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await userEvent.tab();

    const balloon = await balloonWith(canvasElement, 'Het kenmerk');

    // De tekst vouwt om binnen de grootste breedte.
    await expect(balloon.getBoundingClientRect().width).toBeLessThanOrEqual(288);
    await expect(balloon.scrollWidth).toBeLessThanOrEqual(balloon.clientWidth);
    await expect(balloon.getBoundingClientRect().left).toBeGreaterThanOrEqual(8);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'In een Dialog',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-dialog [(open)]="open" heading="Contactgegevens" closeLabel="Sluiten">
        <button alef-button type="button" alef-tooltip="U kunt dit later wijzigen">Opslaan</button>
      </alef-dialog>
    \`),
  },
  render: () => ({
    props: { open: false },
    template: \`
      <button alef-button type="button" (click)="open = true">Contactgegevens</button>
      <alef-dialog [(open)]="open" heading="Contactgegevens" closeLabel="Sluiten">
        <button alef-button type="button" alef-tooltip="U kunt dit later wijzigen">Opslaan</button>
      </alef-dialog>
    \`,
  }),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...InDialog,
  name: 'Test: in een dialog',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const user = userEvent.setup();

    await user.click(within(canvasElement).getByRole('button', { name: 'Contactgegevens' }));

    const dialog = canvasElement.querySelector('dialog')!;

    await waitFor(() => expect(dialog.open).toBe(true));
    await Promise.all(dialog.getAnimations().map((animation) => animation.finished));

    const save = within(dialog).getByRole('button', { name: 'Opslaan' });

    await expect(save).toHaveAccessibleDescription('U kunt dit later wijzigen');
    await user.hover(save);

    const balloon = await balloonWith(canvasElement, 'U kunt dit later wijzigen');
    const box = balloon.getBoundingClientRect();

    // Binnen de dialog, want daarbuiten is alles inert, en in de top layer erboven.
    await expect(dialog.contains(balloon)).toBe(true);
    await expect(
      balloon.ownerDocument.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2),
    ).toBe(balloon);
    await user.hover(balloon);
    await pause();
    await expect(balloons(canvasElement)).toHaveLength(1);

    await expect(await pressEscape(canvasElement)).toEqual({ reached: false, prevented: true });
    await expect(balloons(canvasElement)).toHaveLength(0);
    await expect(dialog.open).toBe(true);

    // Sluit de dialog terwijl de tooltip er is, dan gaat de tooltip mee.
    await user.hover(save);
    await balloonWith(canvasElement, 'U kunt dit later wijzigen');
    dialog.requestClose();
    await gone(canvasElement);
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Test: opruimen en wijzigen',
  tags: ['!dev', '!autodocs'],
  render: () => ({
    props: { present: true, text: 'Eerste tekst' },
    template: \`
      <div style="padding-block-start: 3rem">
        <alef-row gap="sm">
          @if (present) {
            <button alef-button type="button" [alef-tooltip]="text">Tijdelijk</button>
          }
          <button alef-button type="button" (keydown.a)="text = 'Tweede tekst'" (keydown.b)="text = ''" (keydown.c)="present = false">Beheer</button>
        </alef-row>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const button = canvas.getByRole('button', { name: 'Tijdelijk' });
    const manage = canvas.getByRole('button', { name: 'Beheer' });
    const id = button.getAttribute('aria-describedby')!;
    const change = async (key: string): Promise<void> => {
      await fireEvent.keyDown(manage, { key });
    };

    await user.hover(button);
    await balloonWith(canvasElement, 'Eerste tekst');

    // Een nieuwe tekst komt in de open ballon en in de beschrijving.
    await change('a');
    await balloonWith(canvasElement, 'Tweede tekst');
    await expect(button).toHaveAccessibleDescription('Tweede tekst');

    // Leeg betekent geen tooltip.
    await change('b');
    await gone(canvasElement);
    await expect(button).not.toHaveAttribute('aria-describedby');

    await change('a');
    await user.unhover(button);
    await user.hover(button);
    await balloonWith(canvasElement, 'Tweede tekst');

    // Verdwijnt het element, dan verdwijnen de ballon en de beschrijving.
    const description = button.getAttribute('aria-describedby') ?? id;

    await change('c');
    await gone(canvasElement);
    await expect(button.isConnected).toBe(false);
    await expect(canvasElement.ownerDocument.getElementById(description)).toBeNull();
    // Er blijft geen luisteraar achter die Escape tegenhoudt.
    await expect(await pressEscape(canvasElement)).toEqual({ reached: true, prevented: false });
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button type="button" alef-tooltip="U ontvangt een bevestiging per e-mail">Versturen</button>
    \`),
  },
  render: () => ({
    template: \`
      <div style="padding-block-start: 3rem">
        <alef-stack gap="md">
          <p alef-paragraph>Uw voorlopige aanslag 2026 staat klaar.</p>
          <alef-row gap="sm">
            <button alef-button type="button" alef-tooltip="U ontvangt een bevestiging per e-mail">Akkoord geven</button>
            <button alef-button type="button" appearance="secondary" alef-tooltip="U kunt tot 1 mei wijzigen" tooltipSide="block-end">Wijzigen</button>
            <button alef-button iconOnly type="button" appearance="subtle" alef-tooltip="Aanslag verwijderen uit de lijst" tooltipAs="label">\${trash}</button>
          </alef-row>
        </alef-stack>
      </div>
    \`,
  }),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<button alef-button type="button" alef-tooltip="…">Uitleg</button>\`),
  },
  render: () => ({
    props: { longText },
    template: demoFrame(
      \`<div style="padding-block-start: 10rem; display: flex; justify-content: space-between">
        <button alef-button type="button" appearance="secondary" [alef-tooltip]="longText">Kenmerk</button>
        <button alef-button type="button" appearance="secondary" [alef-tooltip]="longText" tooltipSide="inline-end">Uitleg</button>
      </div>\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...Narrow,
  name: 'Test: smal',
  tags: ['!dev', '!autodocs'],
  globals: { viewport: { value: 'narrow' } },
  parameters: {
    ...Narrow.parameters,
    viewport: {
      options: { narrow: { name: '320 bij 640', styles: { width: '320px', height: '640px' } } },
    },
  },
  play: async ({ canvasElement }) => {
    const user = userEvent.setup();
    const view = canvasElement.ownerDocument.defaultView!;
    const frame = canvasElement.querySelector<HTMLElement>('.alef-demo__frame')!;

    await expect(view.innerWidth).toBe(320);

    for (const name of ['Kenmerk', 'Uitleg']) {
      const button = within(canvasElement).getByRole('button', { name });

      await user.hover(button);

      const box = (await balloonWith(canvasElement, 'Het kenmerk')).getBoundingClientRect();

      await expect(box.left).toBeGreaterThanOrEqual(0);
      await expect(box.right).toBeLessThanOrEqual(view.innerWidth);
      await expect(box.top).toBeGreaterThanOrEqual(0);

      // De ballon bedekt zijn eigen element niet.
      const anchor = button.getBoundingClientRect();

      await expect(box.bottom <= anchor.top || box.top >= anchor.bottom).toBe(true);
      await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
      await user.unhover(button);
      await gone(canvasElement);
    }
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
    ...usage(\`<button alef-button type="button" alef-tooltip="Uitleg">Opslaan</button>\`),
  },
  render: () =>
    htmlStory(
      componentTokenTable(tooltipCss, { caption: 'Tokens die de CSS van de tooltip gebruikt' }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(tooltipCss);
    const style = getComputedStyle(rootOf(canvasElement));

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(style.getPropertyValue(token.name).trim(), token.name).not.toBe('');
    }
  },
}`,...Q.parameters?.docs?.source}}}})))()}export{X as a,L as c,D as d,W as i,Q as l,K as n,Y as o,V as r,H as s,z as t,init_tooltip_stories as u};