import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import{Et as u,x as d}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as f,f as p,i as m,p as h}from"./demo-ZXca7VzM.js";import{_ as g,g as _,i as v,r as y,s as b}from"./token-table-Da4cu57c.js";import{n as x,t as S}from"./paragraph-Bq8iBLg0.js";import{n as C,t as w}from"./stack-DZzzM-NK.js";import{n as T,t as E}from"./button-DSy3ZWRm.js";import{n as D,t as O}from"./loading-indicator-DGMS_W6V.js";import{n as k,t as A}from"./loading-indicator-BEfg7mRE.js";var j=t({Delayed:()=>U,InButton:()=>V,LoadingArea:()=>H,Narrow:()=>W,Sizes:()=>z,Standard:()=>R,Tokens:()=>G,VisibleText:()=>B,__namedExportsOrder:()=>K,default:()=>L}),M,N,P,F,I,rootOf,colorOf,indicatorIn,spinnerIn,L,R,z,B,V,H,U,W,G,K;function init_loading_indicator_stories(){return(init_loading_indicator_stories=e((()=>{s(),d(),l(),i(),a(),p(),g(),b(),T(),x(),C(),D(),A(),o(),{expect:M,userEvent:N,waitFor:P,within:F}=__STORYBOOK_MODULE_TEST__,I=[`sm`,`md`,`lg`],rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),colorOf=(e,t)=>r(getComputedStyle(e)[t]),indicatorIn=e=>e.querySelector(`alef-loading-indicator`),spinnerIn=e=>e.querySelector(`.alef-loading-indicator__spinner`),L={title:`Atoms/Loading indicator`,component:O,decorators:[c({imports:[O,E,S,w]})],parameters:{...h(`<alef-loading-indicator label="Gegevens laden" />`)},argTypes:{label:{description:'Wat er bezig is, zoals "Gegevens laden". Zonder `label` is de indicator versiering (`aria-hidden`).',control:`text`},size:{description:"`sm` past in een knop en in een tekstregel, `md` in een blok, `lg` in een heel vlak.",control:`select`,options:I},showLabel:{description:"Toont de tekst naast de indicator, bij `lg` eronder.",control:`boolean`},delayed:{description:`Toont de indicator pas na 400 ms.`,control:`boolean`}},args:{label:`Gegevens laden`,size:`md`,showLabel:!1,delayed:!1},render:e=>({props:e,template:`<alef-loading-indicator [label]="label" [size]="size" [showLabel]="showLabel" [delayed]="delayed" />`})},R={name:`Standaard`,play:async({canvasElement:e})=>{let t=indicatorIn(e);await M(t).not.toHaveAttribute(`role`),await M(t).not.toHaveAttribute(`aria-live`),await M(t).not.toHaveAttribute(`aria-hidden`),await M(spinnerIn(t)).toHaveAttribute(`aria-hidden`,`true`);let r=F(t).getByText(`Gegevens laden`);await M(r.getBoundingClientRect().width).toBeLessThanOrEqual(1),await M(t.getBoundingClientRect().width).toBe(spinnerIn(t).getBoundingClientRect().width);let i=colorOf(e.ownerDocument.documentElement,`backgroundColor`);await M(n(colorOf(spinnerIn(t),`color`),i)).toBeGreaterThanOrEqual(3)}},z={name:`Maten`,parameters:{controls:{disable:!0},...h(`
      <p alef-paragraph><alef-loading-indicator size="sm" /> Wij zoeken uw gegevens.</p>
      <alef-loading-indicator size="md" label="Gegevens laden" />
      <alef-loading-indicator size="lg" label="Gegevens laden" />
    `)},render:()=>({template:m(`<p alef-paragraph><alef-loading-indicator size="sm" /> Wij zoeken uw gegevens.</p>`,`<div><alef-loading-indicator size="md" label="Gegevens laden" /></div>`,`<alef-loading-indicator size="lg" label="Aanslagen laden" />`)}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`alef-loading-indicator`)),n=t.map(e=>spinnerIn(e).getBoundingClientRect().width),r=t.map(e=>parseFloat(getComputedStyle(spinnerIn(e)).width));await M(n).toHaveLength(3),await M(r[0]).toBeLessThan(r[1]),await M(r[1]).toBeLessThan(r[2]),await M(t[0]).toHaveAttribute(`aria-hidden`,`true`),await M(r[0]).toBeLessThanOrEqual(parseFloat(getComputedStyle(t[0].parentElement).lineHeight))}},B={name:`Met zichtbare tekst`,parameters:{controls:{disable:!0},...h(`
      <alef-loading-indicator label="Gegevens laden" showLabel />
      <alef-loading-indicator size="lg" label="Aanslagen laden" showLabel />
    `)},render:()=>({template:m(`<div><alef-loading-indicator label="Gegevens laden" showLabel /></div>`,`<alef-loading-indicator size="lg" label="Aanslagen laden" showLabel />`)}),play:async({canvasElement:e})=>{let[t,n]=Array.from(e.querySelectorAll(`alef-loading-indicator`)),r=F(t).getByText(`Gegevens laden`),i=F(n).getByText(`Aanslagen laden`);await M(r.getBoundingClientRect().width).toBeGreaterThan(20),await M(r.getBoundingClientRect().left).toBeGreaterThan(spinnerIn(t).getBoundingClientRect().left),await M(i.getBoundingClientRect().top).toBeGreaterThan(n.getBoundingClientRect().top+parseFloat(getComputedStyle(spinnerIn(n)).height)-1)}},V={name:`In een knop`,parameters:{controls:{disable:!0},...h(`
      <button alef-button [attr.aria-disabled]="busy ? 'true' : null" (click)="send()">
        @if (busy) {
          <alef-loading-indicator />
          Bezig met versturen
        } @else {
          Gegevens versturen
        }
      </button>
      <!-- send() doet niets zolang busy waar is. -->
    `)},render:()=>{let e=u(!1),t=u(0);return{props:{busy:e,sent:t,send:()=>{e()||(e.set(!0),t.update(e=>e+1))}},template:`
        <alef-stack gap="md">
          <div>
            <button alef-button type="button" [attr.aria-disabled]="busy() ? 'true' : null" (click)="send()">
              @if (busy()) {
                <alef-loading-indicator /> Bezig met versturen
              } @else {
                Gegevens versturen
              }
            </button>
          </div>
          <div><button alef-button appearance="secondary" type="button" (click)="busy.set(false)">Antwoord nabootsen</button></div>
          <p alef-paragraph>Aantal keer verstuurd: <span data-testid="sent">{{ sent() }}</span></p>
        </alef-stack>
      `}},play:async({canvasElement:e})=>{let t=F(e),r=t.getByRole(`button`,{name:`Gegevens versturen`});await N.click(r),await M(r).toHaveFocus(),await M(r).toHaveAttribute(`aria-disabled`,`true`),await M(r).not.toBeDisabled(),await M(r).toHaveAccessibleName(`Bezig met versturen`),await M(indicatorIn(r)).toHaveAttribute(`aria-hidden`,`true`),await N.click(r),await M(t.getByTestId(`sent`)).toHaveTextContent(`1`);let i=r.getBoundingClientRect(),a=indicatorIn(r).getBoundingClientRect();await M(a.top).toBeGreaterThanOrEqual(i.top),await M(a.bottom).toBeLessThanOrEqual(i.bottom),await M(colorOf(spinnerIn(r),`color`)).toEqual(colorOf(r,`color`)),await M(n(colorOf(spinnerIn(r),`color`),colorOf(r,`backgroundColor`))).toBeGreaterThanOrEqual(3)}},H={name:`Een vlak dat laadt`,parameters:{controls:{disable:!0},...h(`
      <!-- De statusregel staat altijd in de pagina, ook als er niets laadt. -->
      <div role="status">
        @if (loading) {
          <alef-loading-indicator size="lg" label="Gegevens laden" showLabel />
        }
      </div>
      <div [attr.aria-busy]="loading">
        @if (!loading) {
          <p alef-paragraph>Uw rekeningnummer is NL00 BANK 0123 4567 89.</p>
        }
      </div>
    `)},render:()=>({props:{loading:u(!0)},template:`
        <alef-stack gap="md">
          <div><button alef-button appearance="secondary" type="button" (click)="loading.set(!loading())">{{ loading() ? 'Toon de gegevens' : 'Laad opnieuw' }}</button></div>
          <div role="status">
            @if (loading()) {
              <alef-loading-indicator size="lg" label="Gegevens laden" showLabel />
            }
          </div>
          <div data-testid="area" [attr.aria-busy]="loading()">
            @if (!loading()) {
              <p alef-paragraph>Uw rekeningnummer is NL00 BANK 0123 4567 89.</p>
            }
          </div>
        </alef-stack>
      `}),play:async({canvasElement:e})=>{let t=F(e),n=t.getByRole(`status`),r=t.getByTestId(`area`);await M(r).toHaveAttribute(`aria-busy`,`true`),await M(n).toHaveTextContent(`Gegevens laden`),await M(r.contains(n)).toBe(!1),await N.click(t.getByRole(`button`,{name:`Toon de gegevens`})),await M(r).toHaveAttribute(`aria-busy`,`false`),await M(r).toHaveTextContent(`Uw rekeningnummer`),await M(t.getByRole(`status`)).toBe(n),await M(n).toBeEmptyDOMElement()}},U={name:`Vertraagd`,parameters:{controls:{disable:!0},...h(`<alef-loading-indicator label="Gegevens laden" showLabel delayed />`)},render:()=>({props:{run:u(1)},template:`
        <alef-stack gap="md">
          <div><button alef-button appearance="secondary" type="button" (click)="run.set(run() + 1)">Toon opnieuw</button></div>
          <div role="status">
            @for (key of [run()]; track key) {
              <alef-loading-indicator label="Gegevens laden" showLabel delayed />
            }
          </div>
        </alef-stack>
      `}),play:async({canvasElement:e})=>{let t=indicatorIn(e),[n]=t.getAnimations();n.pause(),n.currentTime=0,await M(getComputedStyle(t).opacity).toBe(`0`),await M(getComputedStyle(t).visibility).toBe(`visible`),await M(n.effect.getTiming().delay).toBe(400),await M(F(e).getByRole(`status`)).toHaveTextContent(`Gegevens laden`),n.finish(),await P(()=>M(getComputedStyle(t).opacity).toBe(`1`))}},W={name:`Smal`,parameters:{controls:{disable:!0},...h(`<alef-loading-indicator label="Gegevens laden" showLabel />`)},render:()=>({template:f(m(`<div><alef-loading-indicator label="Uw gegevens over inkomstenbelasting en voorlopige aanslagen worden opgehaald" showLabel /></div>`,`<alef-loading-indicator size="lg" label="Motorrijtuigenbelastingteruggaveoverzicht laden" showLabel />`),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=t.getBoundingClientRect();await M(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of Array.from(t.querySelectorAll(`.alef-loading-indicator__label`)))await M(e.getBoundingClientRect().right).toBeLessThanOrEqual(n.right)}},G={name:`Tokens`,parameters:{controls:{disable:!0},...h(`<alef-loading-indicator />`)},render:()=>_(y(k,{caption:`Tokens van Loading indicator`})),play:async({canvasElement:e})=>{let t=getComputedStyle(rootOf(e));for(let e of v(k))await M(t.getPropertyValue(e.name).trim()).not.toBe(``)}},K=[`Standard`,`Sizes`,`VisibleText`,`InButton`,`LoadingArea`,`Delayed`,`Narrow`,`Tokens`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const host = indicatorIn(canvasElement);

    // Geen eigen rol of live region: de statusregel is van de app.
    await expect(host).not.toHaveAttribute('role');
    await expect(host).not.toHaveAttribute('aria-live');
    await expect(host).not.toHaveAttribute('aria-hidden');
    await expect(spinnerIn(host)).toHaveAttribute('aria-hidden', 'true');

    // De tekst staat er voor de schermlezer, maar neemt geen ruimte in.
    const label = within(host).getByText('Gegevens laden');

    await expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    await expect(host.getBoundingClientRect().width).toBe(
      spinnerIn(host).getBoundingClientRect().width,
    );

    // 3:1 tegen de achtergrond van de pagina (WCAG 1.4.11).
    const page = colorOf(canvasElement.ownerDocument.documentElement, 'backgroundColor');

    await expect(contrastRatio(colorOf(spinnerIn(host), 'color'), page)).toBeGreaterThanOrEqual(3);
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Maten',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <p alef-paragraph><alef-loading-indicator size="sm" /> Wij zoeken uw gegevens.</p>
      <alef-loading-indicator size="md" label="Gegevens laden" />
      <alef-loading-indicator size="lg" label="Gegevens laden" />
    \`),
  },
  render: () => ({
    template: demoFields(
      \`<p alef-paragraph><alef-loading-indicator size="sm" /> Wij zoeken uw gegevens.</p>\`,
      \`<div><alef-loading-indicator size="md" label="Gegevens laden" /></div>\`,
      \`<alef-loading-indicator size="lg" label="Aanslagen laden" />\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    const hosts = Array.from(canvasElement.querySelectorAll('alef-loading-indicator'));
    const widths = hosts.map((host) => spinnerIn(host).getBoundingClientRect().width);
    // getBoundingClientRect groeit mee met de draaiing: meet de berekende maat.
    const computed = hosts.map((host) => parseFloat(getComputedStyle(spinnerIn(host)).width));

    await expect(widths).toHaveLength(3);
    await expect(computed[0]).toBeLessThan(computed[1]);
    await expect(computed[1]).toBeLessThan(computed[2]);
    // Zonder label is hij versiering.
    await expect(hosts[0]).toHaveAttribute('aria-hidden', 'true');
    // De kleine maat is niet hoger dan de tekstregel.
    await expect(computed[0]).toBeLessThanOrEqual(
      parseFloat(getComputedStyle(hosts[0].parentElement!).lineHeight),
    );
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Met zichtbare tekst',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-loading-indicator label="Gegevens laden" showLabel />
      <alef-loading-indicator size="lg" label="Aanslagen laden" showLabel />
    \`),
  },
  render: () => ({
    template: demoFields(
      \`<div><alef-loading-indicator label="Gegevens laden" showLabel /></div>\`,
      \`<alef-loading-indicator size="lg" label="Aanslagen laden" showLabel />\`,
    ),
  }),
  play: async ({ canvasElement }) => {
    const [small, large] = Array.from(canvasElement.querySelectorAll('alef-loading-indicator'));
    const beside = within(small as HTMLElement).getByText('Gegevens laden');
    const below = within(large as HTMLElement).getByText('Aanslagen laden');

    await expect(beside.getBoundingClientRect().width).toBeGreaterThan(20);
    await expect(beside.getBoundingClientRect().left).toBeGreaterThan(
      spinnerIn(small).getBoundingClientRect().left,
    );
    await expect(below.getBoundingClientRect().top).toBeGreaterThan(
      large.getBoundingClientRect().top + parseFloat(getComputedStyle(spinnerIn(large)).height) - 1,
    );
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'In een knop',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <button alef-button [attr.aria-disabled]="busy ? 'true' : null" (click)="send()">
        @if (busy) {
          <alef-loading-indicator />
          Bezig met versturen
        } @else {
          Gegevens versturen
        }
      </button>
      <!-- send() doet niets zolang busy waar is. -->
    \`),
  },
  render: () => {
    const busy = signal(false);
    const sent = signal(0);

    return {
      props: {
        busy,
        sent,
        send: () => {
          if (busy()) return;
          busy.set(true);
          sent.update((count) => count + 1);
        },
      },
      template: \`
        <alef-stack gap="md">
          <div>
            <button alef-button type="button" [attr.aria-disabled]="busy() ? 'true' : null" (click)="send()">
              @if (busy()) {
                <alef-loading-indicator /> Bezig met versturen
              } @else {
                Gegevens versturen
              }
            </button>
          </div>
          <div><button alef-button appearance="secondary" type="button" (click)="busy.set(false)">Antwoord nabootsen</button></div>
          <p alef-paragraph>Aantal keer verstuurd: <span data-testid="sent">{{ sent() }}</span></p>
        </alef-stack>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Gegevens versturen' });

    await userEvent.click(button);

    // De knop houdt de focus en is bezig. De indicator telt niet mee in de naam.
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).not.toBeDisabled();
    await expect(button).toHaveAccessibleName('Bezig met versturen');
    await expect(indicatorIn(button)).toHaveAttribute('aria-hidden', 'true');

    // Nog een keer klikken verstuurt niet opnieuw.
    await userEvent.click(button);
    await expect(canvas.getByTestId('sent')).toHaveTextContent('1');

    // De indicator past in de knop en heeft de kleur van de tekst, met 3:1 op de vulling.
    const outer = button.getBoundingClientRect();
    const inner = indicatorIn(button).getBoundingClientRect();

    await expect(inner.top).toBeGreaterThanOrEqual(outer.top);
    await expect(inner.bottom).toBeLessThanOrEqual(outer.bottom);
    await expect(colorOf(spinnerIn(button), 'color')).toEqual(colorOf(button, 'color'));
    await expect(
      contrastRatio(colorOf(spinnerIn(button), 'color'), colorOf(button, 'backgroundColor')),
    ).toBeGreaterThanOrEqual(3);
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Een vlak dat laadt',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <!-- De statusregel staat altijd in de pagina, ook als er niets laadt. -->
      <div role="status">
        @if (loading) {
          <alef-loading-indicator size="lg" label="Gegevens laden" showLabel />
        }
      </div>
      <div [attr.aria-busy]="loading">
        @if (!loading) {
          <p alef-paragraph>Uw rekeningnummer is NL00 BANK 0123 4567 89.</p>
        }
      </div>
    \`),
  },
  render: () => {
    const loading = signal(true);

    return {
      props: { loading },
      template: \`
        <alef-stack gap="md">
          <div><button alef-button appearance="secondary" type="button" (click)="loading.set(!loading())">{{ loading() ? 'Toon de gegevens' : 'Laad opnieuw' }}</button></div>
          <div role="status">
            @if (loading()) {
              <alef-loading-indicator size="lg" label="Gegevens laden" showLabel />
            }
          </div>
          <div data-testid="area" [attr.aria-busy]="loading()">
            @if (!loading()) {
              <p alef-paragraph>Uw rekeningnummer is NL00 BANK 0123 4567 89.</p>
            }
          </div>
        </alef-stack>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const status = canvas.getByRole('status');
    const area = canvas.getByTestId('area');

    await expect(area).toHaveAttribute('aria-busy', 'true');
    await expect(status).toHaveTextContent('Gegevens laden');
    // De statusregel staat buiten het vlak dat bezig is.
    await expect(area.contains(status)).toBe(false);

    await userEvent.click(canvas.getByRole('button', { name: 'Toon de gegevens' }));

    await expect(area).toHaveAttribute('aria-busy', 'false');
    await expect(area).toHaveTextContent('Uw rekeningnummer');
    // Dezelfde statusregel blijft staan, nu leeg.
    await expect(canvas.getByRole('status')).toBe(status);
    await expect(status).toBeEmptyDOMElement();
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Vertraagd',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-loading-indicator label="Gegevens laden" showLabel delayed />\`),
  },
  render: () => {
    const run = signal(1);

    return {
      props: { run },
      template: \`
        <alef-stack gap="md">
          <div><button alef-button appearance="secondary" type="button" (click)="run.set(run() + 1)">Toon opnieuw</button></div>
          <div role="status">
            @for (key of [run()]; track key) {
              <alef-loading-indicator label="Gegevens laden" showLabel delayed />
            }
          </div>
        </alef-stack>
      \`,
    };
  },
  play: async ({ canvasElement }) => {
    const host = indicatorIn(canvasElement);
    const [animation] = host.getAnimations();

    // Eerst onzichtbaar, maar de tekst staat al in de statusregel.
    animation.pause();
    animation.currentTime = 0;
    await expect(getComputedStyle(host).opacity).toBe('0');
    await expect(getComputedStyle(host).visibility).toBe('visible');
    await expect(animation.effect!.getTiming().delay).toBe(400);
    await expect(within(canvasElement).getByRole('status')).toHaveTextContent('Gegevens laden');

    animation.finish();
    await waitFor(() => expect(getComputedStyle(host).opacity).toBe('1'));
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-loading-indicator label="Gegevens laden" showLabel />\`),
  },
  render: () => ({
    template: demoFrame(
      demoFields(
        \`<div><alef-loading-indicator label="Uw gegevens over inkomstenbelasting en voorlopige aanslagen worden opgehaald" showLabel /></div>\`,
        \`<alef-loading-indicator size="lg" label="Motorrijtuigenbelastingteruggaveoverzicht laden" showLabel />\`,
      ),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const edge = frame.getBoundingClientRect();

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const label of Array.from(frame.querySelectorAll('.alef-loading-indicator__label'))) {
      await expect(label.getBoundingClientRect().right).toBeLessThanOrEqual(edge.right);
    }
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true }, ...usage(\`<alef-loading-indicator />\`) },
  render: () =>
    htmlStory(
      componentTokenTable(loadingIndicatorCss, { caption: 'Tokens van Loading indicator' }),
    ),
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(rootOf(canvasElement));

    for (const token of componentTokens(loadingIndicatorCss)) {
      await expect(style.getPropertyValue(token.name).trim()).not.toBe('');
    }
  },
}`,...G.parameters?.docs?.source}}}})))()}export{z as a,B as c,W as i,init_loading_indicator_stories as l,V as n,R as o,H as r,G as s,U as t,j as u};