import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as o,f as s,i as c,p as l}from"./demo-ZXca7VzM.js";import{_ as u,g as d,i as f,r as p,s as m}from"./token-table-Da4cu57c.js";import{n as h,t as g}from"./heading-COH_HhEI.js";import{n as _,t as v}from"./paragraph-Bq8iBLg0.js";import{n as y,t as b}from"./stack-DZzzM-NK.js";import{n as x,t as S}from"./button-DSy3ZWRm.js";import{o as C,r as w,t as T}from"./card-Wfql_8dY.js";import{n as E,t as D}from"./skeleton-x-rA4YMn.js";import{n as O,t as k}from"./skeleton-Cn7cPx96.js";var A=t({Narrow:()=>z,Practice:()=>R,Shapes:()=>I,Standard:()=>F,Swap:()=>L,Tokens:()=>B,__namedExportsOrder:()=>V,default:()=>P}),j,M,N,P,widthOf,F,I,L,R,z,B,V;function init_skeleton_stories(){return(init_skeleton_stories=e((()=>{r(),a(),s(),u(),m(),x(),C(),h(),_(),y(),E(),k(),n(),{expect:j,userEvent:M,within:N}=__STORYBOOK_MODULE_TEST__,P={title:`Atoms/Skeleton`,component:D,decorators:[i({imports:[D,S,T,w,g,v,b]})],parameters:{...l(`
  <div [attr.aria-busy]="loading">
    <p alef-paragraph>
      @if (loading) {
        <alef-skeleton lines="3" />
      } @else {
        Aanslag inkomstenbelasting 2025…
      }
    </p>
  </div>
`)},argTypes:{shape:{description:`De vorm van de inhoud die volgt.`,control:`select`,options:[`text`,`block`,`circle`]},lines:{description:"Aantal regels bij `text`.",control:{type:`number`,min:1}},ratio:{description:"Verhouding bij `block`.",control:`select`,options:[void 0,`16/9`,`4/3`,`3/2`,`1/1`]}},args:{shape:`text`,lines:3},render:e=>({props:e,template:`<alef-skeleton [shape]="shape" [lines]="lines" [ratio]="ratio" />`})},widthOf=e=>e.getBoundingClientRect().width,F={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`alef-skeleton`),n=Array.from(t.querySelectorAll(`.alef-skeleton__line`)),bar=e=>parseFloat(getComputedStyle(e,`::before`).width);await j(t).toHaveAttribute(`aria-hidden`,`true`),await j(n).toHaveLength(3),await j(bar(n[2])).toBeLessThan(bar(n[0])*.8),await j(getComputedStyle(n[0],`::before`).borderTopStyle).toBe(`solid`);let r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;await j(getComputedStyle(t).animationName).toBe(r?`none`:`alef-skeleton-pulse`),await j(O).toMatch(/prefers-reduced-motion: no-preference\)\s*\{\s*\.alef-skeleton\s*\{\s*animation:/)}},I={name:`Vormen`,parameters:{controls:{disable:!0},...l(`
      <alef-skeleton lines="1" />
      <alef-skeleton lines="3" />
      <alef-skeleton shape="block" />
      <alef-skeleton shape="block" ratio="16/9" />
      <alef-skeleton shape="circle" />
    `)},render:()=>({template:o(c(`<alef-skeleton lines="1" />`,`<alef-skeleton lines="3" />`,`<alef-skeleton shape="block" />`,`<alef-skeleton shape="block" ratio="16/9" />`,`<alef-skeleton shape="circle" />`),{inlineSize:`24rem`,caption:`Eén regel, drie regels, vlak, vlak van 16/9, rondje`})}),play:async({canvasElement:e})=>{let[t,,n,r,i]=Array.from(e.querySelectorAll(`alef-skeleton`));await j(t.querySelectorAll(`.alef-skeleton__line`)).toHaveLength(1),await j(n.getBoundingClientRect().height).toBeGreaterThan(0);let a=r.getBoundingClientRect();await j(a.width/a.height).toBeCloseTo(16/9,1),await j(widthOf(i)).toBe(i.getBoundingClientRect().height)}},L={name:`In een vlak, wisselen naar inhoud`,parameters:{controls:{disable:!0},...l(`
      <article alef-card>
        <div alef-card-header><h2 alef-heading appearance="level-4">Uw aanslag</h2></div>
        <div [attr.aria-busy]="loading">
          <p alef-paragraph>
            @if (loading) {
              <alef-skeleton lines="3" />
            } @else {
              Inkomstenbelasting 2025<br />Te betalen: € 250<br />Betaal vóór 1 juli
            }
          </p>
        </div>
      </article>
      <p alef-paragraph role="status">{{ loading ? '' : 'Uw aanslag is geladen.' }}</p>
    `)},render:()=>({props:{loading:!0},template:o(`<alef-stack gap="md">
        <article alef-card>
          <div alef-card-header><h2 alef-heading appearance="level-4">Uw aanslag</h2></div>
          <div data-region [attr.aria-busy]="loading">
            <p alef-paragraph>
              @if (loading) {
                <alef-skeleton lines="3" />
              } @else {
                Inkomstenbelasting 2025<br />Te betalen: € 250<br />Betaal vóór 1 juli
              }
            </p>
          </div>
        </article>
        <p alef-paragraph role="status">{{ loading ? '' : 'Uw aanslag is geladen.' }}</p>
        <div><button alef-button type="button" (click)="loading = !loading">Wissel laden en inhoud</button></div>
      </alef-stack>`,{inlineSize:`24rem`,caption:`Tijdens het laden en erna`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-card`),n=e.querySelector(`[data-region]`),r=t.getBoundingClientRect().height;await j(n).toHaveAttribute(`aria-busy`,`true`),await M.click(N(e).getByRole(`button`)),await j(n).toHaveAttribute(`aria-busy`,`false`),await j(e.querySelector(`alef-skeleton`)).toBeNull(),await j(Math.abs(t.getBoundingClientRect().height-r)).toBeLessThanOrEqual(1),await M.click(N(e).getByRole(`button`))}},R={name:`In de praktijk`,parameters:{controls:{disable:!0},...l(`
      <p alef-paragraph role="status">Uw berichten worden geladen.</p>
      <ul aria-busy="true" aria-label="Berichten">
        <li><alef-skeleton shape="circle" /><alef-skeleton lines="2" /></li>
      </ul>
    `)},render:()=>({template:`
      <alef-stack gap="md">
        <p alef-paragraph role="status">Uw berichten worden geladen.</p>
        <div aria-busy="true">
          <alef-stack gap="lg">
            ${[1,2,3].map(()=>`<div style="display: flex; gap: 1rem; align-items: center"><alef-skeleton shape="circle" /><alef-skeleton lines="2" /></div>`).join(``)}
          </alef-stack>
        </div>
      </alef-stack>
    `}),play:async({canvasElement:e})=>{await j(N(e).getByRole(`status`)).toHaveTextContent(`worden geladen`),await j(e.querySelectorAll(`alef-skeleton`)).toHaveLength(6)}},z={name:`Smal`,parameters:{controls:{disable:!0},...l(`<alef-skeleton shape="block" ratio="4/3" />`)},render:()=>({template:o(c(`<alef-skeleton shape="block" ratio="4/3" />`,`<div style="display: flex; gap: 1rem"><alef-skeleton shape="circle" /><alef-skeleton lines="3" /></div>`),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await j(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e of Array.from(t.querySelectorAll(`alef-skeleton`)))await j(widthOf(e)).toBeGreaterThan(0),await j(e.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right)}},B={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>d(p(O,{caption:`Tokens die de CSS van het skeleton gebruikt`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.rhc-theme`)??e,n=f(O);await j(n.length).toBeGreaterThan(0);for(let e of n)await j(getComputedStyle(t).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},V=[`Standard`,`Shapes`,`Swap`,`Practice`,`Narrow`,`Tokens`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector('alef-skeleton') as HTMLElement;
    const lines = Array.from(host.querySelectorAll('.alef-skeleton__line'));
    const bar = (line: Element): number => parseFloat(getComputedStyle(line, '::before').width);

    await expect(host).toHaveAttribute('aria-hidden', 'true');
    await expect(lines).toHaveLength(3);
    // De laatste regel is korter.
    await expect(bar(lines[2])).toBeLessThan(bar(lines[0]) * 0.8);
    // De rand bestaat al, zodat Hoog contrast iets te tekenen heeft.
    await expect(getComputedStyle(lines[0], '::before').borderTopStyle).toBe('solid');

    // Alleen beweging als de bezoeker er niet om gevraagd heeft die te beperken.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    await expect(getComputedStyle(host).animationName).toBe(
      reduce ? 'none' : 'alef-skeleton-pulse',
    );
    await expect(skeletonCss).toMatch(
      /prefers-reduced-motion: no-preference\\)\\s*\\{\\s*\\.alef-skeleton\\s*\\{\\s*animation:/,
    );
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Vormen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-skeleton lines="1" />
      <alef-skeleton lines="3" />
      <alef-skeleton shape="block" />
      <alef-skeleton shape="block" ratio="16/9" />
      <alef-skeleton shape="circle" />
    \`),
  },
  render: () => ({
    template: demoFrame(
      demoFields(
        '<alef-skeleton lines="1" />',
        '<alef-skeleton lines="3" />',
        '<alef-skeleton shape="block" />',
        '<alef-skeleton shape="block" ratio="16/9" />',
        '<alef-skeleton shape="circle" />',
      ),
      { inlineSize: '24rem', caption: 'Eén regel, drie regels, vlak, vlak van 16/9, rondje' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const [one, , block, wide, circle] = Array.from(
      canvasElement.querySelectorAll<HTMLElement>('alef-skeleton'),
    );

    await expect(one.querySelectorAll('.alef-skeleton__line')).toHaveLength(1);
    await expect(block.getBoundingClientRect().height).toBeGreaterThan(0);

    const box = wide.getBoundingClientRect();

    await expect(box.width / box.height).toBeCloseTo(16 / 9, 1);
    await expect(widthOf(circle)).toBe(circle.getBoundingClientRect().height);
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'In een vlak, wisselen naar inhoud',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <article alef-card>
        <div alef-card-header><h2 alef-heading appearance="level-4">Uw aanslag</h2></div>
        <div [attr.aria-busy]="loading">
          <p alef-paragraph>
            @if (loading) {
              <alef-skeleton lines="3" />
            } @else {
              Inkomstenbelasting 2025<br />Te betalen: € 250<br />Betaal vóór 1 juli
            }
          </p>
        </div>
      </article>
      <p alef-paragraph role="status">{{ loading ? '' : 'Uw aanslag is geladen.' }}</p>
    \`),
  },
  render: () => ({
    props: { loading: true },
    template: demoFrame(
      \`<alef-stack gap="md">
        <article alef-card>
          <div alef-card-header><h2 alef-heading appearance="level-4">Uw aanslag</h2></div>
          <div data-region [attr.aria-busy]="loading">
            <p alef-paragraph>
              @if (loading) {
                <alef-skeleton lines="3" />
              } @else {
                Inkomstenbelasting 2025<br />Te betalen: € 250<br />Betaal vóór 1 juli
              }
            </p>
          </div>
        </article>
        <p alef-paragraph role="status">{{ loading ? '' : 'Uw aanslag is geladen.' }}</p>
        <div><button alef-button type="button" (click)="loading = !loading">Wissel laden en inhoud</button></div>
      </alef-stack>\`,
      { inlineSize: '24rem', caption: 'Tijdens het laden en erna' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.alef-card') as HTMLElement;
    const region = canvasElement.querySelector('[data-region]') as HTMLElement;
    const before = card.getBoundingClientRect().height;

    await expect(region).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(within(canvasElement).getByRole('button'));
    await expect(region).toHaveAttribute('aria-busy', 'false');
    await expect(canvasElement.querySelector('alef-skeleton')).toBeNull();
    // Niets verspringt: de inhoud is even hoog als het skeleton.
    await expect(Math.abs(card.getBoundingClientRect().height - before)).toBeLessThanOrEqual(1);
    // Terug naar het begin, zodat het voorbeeld weer laadt.
    await userEvent.click(within(canvasElement).getByRole('button'));
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <p alef-paragraph role="status">Uw berichten worden geladen.</p>
      <ul aria-busy="true" aria-label="Berichten">
        <li><alef-skeleton shape="circle" /><alef-skeleton lines="2" /></li>
      </ul>
    \`),
  },
  render: () => ({
    template: \`
      <alef-stack gap="md">
        <p alef-paragraph role="status">Uw berichten worden geladen.</p>
        <div aria-busy="true">
          <alef-stack gap="lg">
            \${[1, 2, 3]
              .map(
                () =>
                  \`<div style="display: flex; gap: 1rem; align-items: center"><alef-skeleton shape="circle" /><alef-skeleton lines="2" /></div>\`,
              )
              .join('')}
          </alef-stack>
        </div>
      </alef-stack>
    \`,
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('status')).toHaveTextContent('worden geladen');
    await expect(canvasElement.querySelectorAll('alef-skeleton')).toHaveLength(6);
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-skeleton shape="block" ratio="4/3" />\`),
  },
  render: () => ({
    template: demoFrame(
      demoFields(
        '<alef-skeleton shape="block" ratio="4/3" />',
        '<div style="display: flex; gap: 1rem"><alef-skeleton shape="circle" /><alef-skeleton lines="3" /></div>',
      ),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    for (const skeleton of Array.from(frame.querySelectorAll('alef-skeleton'))) {
      await expect(widthOf(skeleton)).toBeGreaterThan(0);
      await expect(skeleton.getBoundingClientRect().right).toBeLessThanOrEqual(
        frame.getBoundingClientRect().right,
      );
    }
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(skeletonCss, {
        caption: 'Tokens die de CSS van het skeleton gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const tokens = componentTokens(skeletonCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...B.parameters?.docs?.source}}}})))()}export{L as a,A as c,F as i,R as n,B as o,I as r,init_skeleton_stories as s,z as t};