import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,p as c}from"./demo-ZXca7VzM.js";import{_ as l,g as u,r as d,s as f}from"./token-table-Da4cu57c.js";import{n as p,t as m}from"./heading-COH_HhEI.js";import{n as h,t as g}from"./link-CjSPAf7y.js";import{n as _,t as v}from"./paragraph-Bq8iBLg0.js";import{n as y,t as b}from"./stack-DZzzM-NK.js";import{n as x,t as S}from"./button-DSy3ZWRm.js";import{n as C,t as w}from"./icon-Y-P_DgLd.js";import{n as T,t as E}from"./dialog-A1cOCBKK.js";import{n as D,t as O}from"./unordered-list-DuTQc6Y-.js";import{n as k,t as A}from"./row-CCly525W.js";import{n as j,r as M,t as N}from"./popover-BE5S6510.js";import{n as P,t as F}from"./popover-CZUQb4Va.js";var I=t({DialogTest:()=>X,KeyboardTest:()=>Y,Narrow:()=>K,PlaceTest:()=>Z,Practice:()=>G,Standard:()=>W,Tokens:()=>q,__namedExportsOrder:()=>Q,default:()=>V}),L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function init_popover_stories(){return(init_popover_stories=e((()=>{r(),a(),s(),l(),f(),x(),T(),p(),C(),h(),_(),k(),y(),D(),M(),F(),n(),{expect:L,userEvent:R,waitFor:z,within:B}=__STORYBOOK_MODULE_TEST__,V={title:`Molecules/Popover`,component:N,decorators:[i({imports:[S,E,m,w,g,v,N,j,A,b,O]})],parameters:{controls:{disable:!0},...c(`
      <button alef-button appearance="secondary" type="button" [alef-popover-trigger]="uitleg">Uitleg</button>
      <alef-popover #uitleg label="Uitleg">
        <p alef-paragraph>U kunt een boek twee keer verlengen.</p>
      </alef-popover>
    `)}},H=`<button alef-button appearance="secondary" type="button" [alef-popover-trigger]="uitleg">Uitleg</button>
  <alef-popover #uitleg label="Uitleg">
    <p alef-paragraph>U kunt een boek twee keer verlengen. <a alef-link href="#regels">Lees de regels</a></p>
  </alef-popover>`,U=`<button alef-button appearance="secondary" type="button" [alef-popover-trigger]="bronnen">Bronnen <alef-icon name="chevron-down" /></button>
  <alef-popover #bronnen label="Bronnen">
    <alef-stack gap="sm">
      <h2 alef-heading appearance="level-5">Bronnen</h2>
      <ul alef-unordered-list>
        <li><a alef-link href="#reglement">Reglement van de bibliotheek, artikel 4</a></li>
        <li><a alef-link href="#tarieven">Tarieven, tabel 2</a></li>
      </ul>
    </alef-stack>
  </alef-popover>`,W={name:`Standaard`,render:()=>({template:H})},G={name:`In de praktijk`,parameters:{...c(`
      <button alef-button appearance="secondary" type="button" [alef-popover-trigger]="bronnen">
        Bronnen <alef-icon name="chevron-down" />
      </button>
      <alef-popover #bronnen label="Bronnen">
        <ul alef-unordered-list>
          <li><a alef-link href="/reglement">Reglement van de bibliotheek, artikel 4</a></li>
        </ul>
      </alef-popover>
    `)},render:()=>({template:U})},K={name:`Smal`,render:()=>({template:o(U,{inlineSize:`320px`,caption:`320 px`})})},q={name:`Tokens`,render:()=>u(d(P,{caption:`Tokens die de CSS van Popover gebruikt`}))},J=[`!dev`,`!autodocs`],Y={name:`Test: openen, sluiten en focus`,tags:J,render:()=>({template:`<alef-row>${H}<button alef-button type="button">Volgende</button></alef-row>`}),play:async({canvasElement:e})=>{let t=B(e),n=t.getByRole(`button`,{name:`Uitleg`}),r=t.getByRole(`button`,{name:`Volgende`}),i=e.querySelector(`alef-popover`);await L(i).not.toBeVisible(),await L(n).toHaveAttribute(`aria-expanded`,`false`),n.focus(),await R.keyboard(`{Enter}`),await L(t.getByRole(`dialog`,{name:`Uitleg`})).toBeVisible(),await z(()=>L(n).toHaveAttribute(`aria-expanded`,`true`)),await L(n).toHaveAttribute(`aria-controls`,i.id),await L(i).toHaveFocus(),await R.keyboard(`{Escape}`),await L(i).not.toBeVisible(),await L(n).toHaveFocus(),await R.keyboard(`{Enter}`),await R.tab(),await L(t.getByRole(`link`,{name:`Lees de regels`})).toHaveFocus(),await R.tab(),await L(r).toHaveFocus(),await L(i).not.toBeVisible(),await R.click(n),await L(i).toBeVisible(),await R.click(n),await L(i).not.toBeVisible(),await R.click(n),await R.click(r),await L(i).not.toBeVisible(),await L(r).toHaveFocus(),await z(()=>L(n).toHaveAttribute(`aria-expanded`,`false`))}},X={name:`Test: in een Dialog`,tags:J,render:()=>({props:{dialog:{open:!1}},template:`<button alef-button type="button" (click)="dialog.open = true">Openen</button>
      <alef-dialog heading="Boek" closeLabel="Sluiten" [(open)]="dialog.open">${H}</alef-dialog>`}),play:async({canvasElement:e})=>{let t=B(e),n=e.querySelector(`dialog`),r=e.querySelector(`alef-popover`);await R.click(t.getByRole(`button`,{name:`Openen`})),await z(()=>L(n.open).toBe(!0)),await Promise.all(n.getAnimations().map(e=>e.finished)),await R.click(t.getByRole(`button`,{name:`Uitleg`})),await L(r).toBeVisible(),await R.keyboard(`{Escape}`),await L(r).not.toBeVisible(),await L(n.open).toBe(!0)}},Z={name:`Test: plaats, schuiven en verdwijnen`,tags:J,render:()=>({props:{view:{shown:!0}},template:`<div data-scroll style="block-size: 200px; overflow: auto" tabindex="0" role="region" aria-label="Lijst">
      <div style="block-size: 600px; padding-block-start: 100px">
        @if (view.shown) {
          <button alef-button type="button" [alef-popover-trigger]="lang">Lang</button>
        }
        <alef-popover #lang label="Lang">
          <p alef-paragraph>${`Een lange uitleg over het lenen van boeken. `.repeat(120)}</p>
          <button alef-button type="button" (click)="view.shown = false">Haal weg</button>
        </alef-popover>
      </div>
    </div>`}),play:async({canvasElement:e})=>{let t=B(e),n=e.querySelector(`[data-scroll]`),r=e.querySelector(`alef-popover`),i=t.getByRole(`button`,{name:`Lang`}),{documentElement:a}=e.ownerDocument,box=()=>r.getBoundingClientRect();await R.click(i),await L(box().top).toBeGreaterThanOrEqual(0),await L(box().bottom).toBeLessThanOrEqual(a.clientHeight),await L(box().right).toBeLessThanOrEqual(a.clientWidth),await L(r.scrollHeight).toBeGreaterThan(r.clientHeight);let o=i.getBoundingClientRect().top;n.scrollTop=40,await z(()=>L(i.getBoundingClientRect().top).toBe(o-40)),await L(r).toBeVisible(),await R.click(B(r).getByRole(`button`,{name:`Haal weg`})),await z(()=>L(r).not.toBeVisible())}},Q=[`Standard`,`Practice`,`Narrow`,`Tokens`,`KeyboardTest`,`DialogTest`,`PlaceTest`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  render: () => ({ template: simple }),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    ...usage(\`
      <button alef-button appearance="secondary" type="button" [alef-popover-trigger]="bronnen">
        Bronnen <alef-icon name="chevron-down" />
      </button>
      <alef-popover #bronnen label="Bronnen">
        <ul alef-unordered-list>
          <li><a alef-link href="/reglement">Reglement van de bibliotheek, artikel 4</a></li>
        </ul>
      </alef-popover>
    \`),
  },
  render: () => ({ template: sources }),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  render: () => ({
    template: demoFrame(sources, { inlineSize: '320px', caption: '320 px' }),
  }),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  render: () =>
    htmlStory(
      componentTokenTable(popoverCss, { caption: 'Tokens die de CSS van Popover gebruikt' }),
    ),
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Test: openen, sluiten en focus',
  tags: hidden,
  render: () => ({
    template: \`<alef-row>\${simple}<button alef-button type="button">Volgende</button></alef-row>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Uitleg' });
    const next = canvas.getByRole('button', { name: 'Volgende' });
    const panel = canvasElement.querySelector('alef-popover') as HTMLElement;

    await expect(panel).not.toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    trigger.focus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('dialog', { name: 'Uitleg' })).toBeVisible();
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
    await expect(trigger).toHaveAttribute('aria-controls', panel.id);
    await expect(panel).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await expect(panel).not.toBeVisible();
    await expect(trigger).toHaveFocus();

    // Tab gaat door de inhoud en dan verder na de knop. Dan sluit het paneel.
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: 'Lees de regels' })).toHaveFocus();
    await userEvent.tab();
    await expect(next).toHaveFocus();
    await expect(panel).not.toBeVisible();

    // De knop sluit ook, en een klik ernaast.
    await userEvent.click(trigger);
    await expect(panel).toBeVisible();
    await userEvent.click(trigger);
    await expect(panel).not.toBeVisible();
    await userEvent.click(trigger);
    await userEvent.click(next);
    await expect(panel).not.toBeVisible();
    await expect(next).toHaveFocus();
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Test: in een Dialog',
  tags: hidden,
  render: () => ({
    props: { dialog: { open: false } },
    template: \`<button alef-button type="button" (click)="dialog.open = true">Openen</button>
      <alef-dialog heading="Boek" closeLabel="Sluiten" [(open)]="dialog.open">\${simple}</alef-dialog>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dialog = canvasElement.querySelector('dialog')!;
    const panel = canvasElement.querySelector('alef-popover') as HTMLElement;

    await userEvent.click(canvas.getByRole('button', { name: 'Openen' }));
    await waitFor(() => expect(dialog.open).toBe(true));
    // De dialoog komt met een beweging in beeld.
    await Promise.all(dialog.getAnimations().map((animation) => animation.finished));
    await userEvent.click(canvas.getByRole('button', { name: 'Uitleg' }));
    await expect(panel).toBeVisible();
    // Escape is alleen voor het paneel.
    await userEvent.keyboard('{Escape}');
    await expect(panel).not.toBeVisible();
    await expect(dialog.open).toBe(true);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Test: plaats, schuiven en verdwijnen',
  tags: hidden,
  render: () => ({
    props: { view: { shown: true } },
    template: \`<div data-scroll style="block-size: 200px; overflow: auto" tabindex="0" role="region" aria-label="Lijst">
      <div style="block-size: 600px; padding-block-start: 100px">
        @if (view.shown) {
          <button alef-button type="button" [alef-popover-trigger]="lang">Lang</button>
        }
        <alef-popover #lang label="Lang">
          <p alef-paragraph>\${'Een lange uitleg over het lenen van boeken. '.repeat(120)}</p>
          <button alef-button type="button" (click)="view.shown = false">Haal weg</button>
        </alef-popover>
      </div>
    </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const area = canvasElement.querySelector('[data-scroll]')!;
    const panel = canvasElement.querySelector('alef-popover') as HTMLElement;
    const trigger = canvas.getByRole('button', { name: 'Lang' });
    const { documentElement: root } = canvasElement.ownerDocument;
    const box = () => panel.getBoundingClientRect();

    await userEvent.click(trigger);

    // Veel inhoud: het paneel blijft in beeld en schuift zelf.
    await expect(box().top).toBeGreaterThanOrEqual(0);
    await expect(box().bottom).toBeLessThanOrEqual(root.clientHeight);
    await expect(box().right).toBeLessThanOrEqual(root.clientWidth);
    await expect(panel.scrollHeight).toBeGreaterThan(panel.clientHeight);

    // Het paneel gaat mee met de knop.
    const before = trigger.getBoundingClientRect().top;

    area.scrollTop = 40;
    await waitFor(() => expect(trigger.getBoundingClientRect().top).toBe(before - 40));
    await expect(panel).toBeVisible();

    // De knop verdwijnt: het paneel ook.
    await userEvent.click(within(panel).getByRole('button', { name: 'Haal weg' }));
    await waitFor(() => expect(panel).not.toBeVisible());
  },
}`,...Z.parameters?.docs?.source}}}})))()}export{init_popover_stories as a,q as i,G as n,I as o,W as r,K as t};