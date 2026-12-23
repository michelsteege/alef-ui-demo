import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{a as u,f as d,i as f,p}from"./demo-ZXca7VzM.js";import{_ as m,g as h,i as g,r as _,s as v}from"./token-table-Da4cu57c.js";import{n as y,t as b}from"./heading-COH_HhEI.js";import{n as x,t as S}from"./paragraph-Bq8iBLg0.js";import{n as C,t as w}from"./stack-DZzzM-NK.js";import{n as T,t as E}from"./form-label-BshPkDXZ.js";import{n as D,t as O}from"./progress-_YUaKE4Z.js";import{n as k,t as A}from"./progress-BeucxJF9.js";var j=t({Indeterminate:()=>I,MotionTest:()=>z,Narrow:()=>B,Practice:()=>R,Standard:()=>F,Tokens:()=>V,WithText:()=>L,__namedExportsOrder:()=>H,default:()=>P}),M,N,rootOf,colorOf,field,P,F,I,L,R,fillRules,z,B,V,H;function init_progress_stories(){return(init_progress_stories=e((()=>{s(),l(),i(),a(),d(),m(),v(),T(),y(),x(),C(),D(),A(),o(),{expect:M,within:N}=__STORYBOOK_MODULE_TEST__,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),colorOf=(e,t)=>r(getComputedStyle(e)[t]),field=(e,t,n,r=``)=>`<alef-stack gap="xs"><label alef-form-label for="${e}">${t}</label><progress alef-progress id="${e}" ${n}></progress>${r}</alef-stack>`,P={title:`Atoms/Progress`,component:O,decorators:[c({imports:[O,E,b,S,w]})],parameters:{...p(`
      <label alef-form-label for="upload">Bijlage versturen</label>
      <progress alef-progress id="upload" value="60" max="100"></progress>
    `)},argTypes:{value:{description:"Het native attribuut `value`: hoever het is.",control:{type:`range`,min:0,max:100}},max:{description:"Het native attribuut `max`: wanneer het klaar is.",control:`number`}},args:{value:60,max:100},render:e=>({props:e,template:field(`progress-standard`,`Bijlage versturen`,`[value]="value" [max]="max"`)})},F={name:`Standaard`,play:async({canvasElement:e})=>{let t=N(e).getByRole(`progressbar`,{name:`Bijlage versturen`});await M(t.tagName).toBe(`PROGRESS`),await M(t.position).toBeCloseTo(.6),await M(t.getBoundingClientRect().width).toBe(t.parentElement.getBoundingClientRect().width);let r=colorOf(e.ownerDocument.documentElement,`backgroundColor`);await M(n(colorOf(t,`borderTopColor`),r)).toBeGreaterThanOrEqual(3),await M(n(colorOf(t,`color`),colorOf(t,`backgroundColor`))).toBeGreaterThanOrEqual(3)}},I={name:`Onbepaald`,parameters:{controls:{disable:!0},...p(`<progress alef-progress aria-label="Gegevens controleren"></progress>`)},render:()=>({template:`<progress alef-progress aria-label="Gegevens controleren"></progress>`}),play:async({canvasElement:e})=>{let t=N(e).getByRole(`progressbar`,{name:`Gegevens controleren`});await M(t.position).toBe(-1),await M(t).not.toHaveAttribute(`value`),await M(getComputedStyle(t).backgroundImage).toContain(`linear-gradient`)}},L={name:`Met tekst`,parameters:{controls:{disable:!0},...p(`
      <label alef-form-label for="upload">Jaaropgaaf versturen</label>
      <progress alef-progress id="upload" value="40" max="100"></progress>
      <p alef-paragraph>40% verstuurd</p>
    `)},render:()=>({template:field(`progress-text`,`Jaaropgaaf versturen`,`value="40" max="100"`,`<p alef-paragraph>40% verstuurd</p>`)}),play:async({canvasElement:e})=>{let t=N(e);await M(t.getByRole(`progressbar`,{name:`Jaaropgaaf versturen`})).toHaveAttribute(`value`,`40`),await M(t.getByText(`40% verstuurd`)).toBeVisible()}},R={name:`In de praktijk`,parameters:{controls:{disable:!0},...p(`
      <h2 alef-heading appearance="level-4">Uw bijlagen</h2>
      <label alef-form-label for="all">Alle bijlagen</label>
      <progress alef-progress id="all" value="2" max="3"></progress>
      <p alef-paragraph>2 van 3 bijlagen verstuurd</p>
    `)},render:()=>({template:f(`<h2 alef-heading appearance="level-4">Uw bijlagen</h2>`,field(`progress-all`,`Alle bijlagen`,`value="2" max="3"`,`<p alef-paragraph>2 van 3 bijlagen verstuurd</p>`),field(`progress-check`,`Bijlagen controleren`,``,`<p alef-paragraph>Dit kan een minuut duren.</p>`))}),play:async({canvasElement:e})=>{await M(N(e).getAllByRole(`progressbar`)).toHaveLength(2)}},fillRules=e=>Array.from(e.styleSheets).flatMap(e=>Array.from(e.cssRules)).filter(e=>e instanceof CSSMediaRule).filter(e=>e.conditionText.includes(`no-preference`)).flatMap(e=>Array.from(e.cssRules,e=>e.cssText)).filter(e=>e.startsWith(`.alef-progress::-webkit-progress-value`)),z={name:`Test: beweging`,tags:[`!dev`,`!autodocs`],play:async({canvasElement:e})=>{let t=fillRules(e.ownerDocument);await M(t.length).toBeGreaterThan(0),await M(t[0]).toContain(`transition: inline-size 0.15s ease-out`)}},B={name:`Smal`,parameters:{controls:{disable:!0},...p(`<progress alef-progress aria-label="Bijlage versturen" value="60" max="100"></progress>`)},render:()=>({template:u(field(`progress-narrow`,`Jaaropgaaf en specificaties van uw voorlopige aanslag versturen`,`value="60" max="100"`),{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=N(e).getByRole(`progressbar`);await M(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await M(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right)}},V={name:`Tokens`,parameters:{controls:{disable:!0},...p(`<progress alef-progress aria-label="Bijlage versturen" value="60" max="100"></progress>`)},render:()=>h(_(k,{caption:`Tokens van Progress`})),play:async({canvasElement:e})=>{let t=getComputedStyle(rootOf(e));for(let e of g(k))await M(t.getPropertyValue(e.name).trim()).not.toBe(``)}},H=[`Standard`,`Indeterminate`,`WithText`,`Practice`,`MotionTest`,`Narrow`,`Tokens`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole<HTMLProgressElement>('progressbar', {
      name: 'Bijlage versturen',
    });

    await expect(bar.tagName).toBe('PROGRESS');
    await expect(bar.position).toBeCloseTo(0.6);
    // De baan vult de container.
    await expect(bar.getBoundingClientRect().width).toBe(
      bar.parentElement!.getBoundingClientRect().width,
    );

    // De rand van de baan en de waarde halen 3:1 (WCAG 1.4.11).
    const page = colorOf(canvasElement.ownerDocument.documentElement, 'backgroundColor');

    await expect(contrastRatio(colorOf(bar, 'borderTopColor'), page)).toBeGreaterThanOrEqual(3);
    await expect(
      contrastRatio(colorOf(bar, 'color'), colorOf(bar, 'backgroundColor')),
    ).toBeGreaterThanOrEqual(3);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Onbepaald',
  parameters: {
    controls: { disable: true },
    ...usage(\`<progress alef-progress aria-label="Gegevens controleren"></progress>\`),
  },
  render: () => ({
    template: \`<progress alef-progress aria-label="Gegevens controleren"></progress>\`,
  }),
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole<HTMLProgressElement>('progressbar', {
      name: 'Gegevens controleren',
    });

    await expect(bar.position).toBe(-1);
    await expect(bar).not.toHaveAttribute('value');
    await expect(getComputedStyle(bar).backgroundImage).toContain('linear-gradient');
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Met tekst',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <label alef-form-label for="upload">Jaaropgaaf versturen</label>
      <progress alef-progress id="upload" value="40" max="100"></progress>
      <p alef-paragraph>40% verstuurd</p>
    \`),
  },
  render: () => ({
    template: field(
      'progress-text',
      'Jaaropgaaf versturen',
      'value="40" max="100"',
      '<p alef-paragraph>40% verstuurd</p>',
    ),
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('progressbar', { name: 'Jaaropgaaf versturen' })).toHaveAttribute(
      'value',
      '40',
    );
    await expect(canvas.getByText('40% verstuurd')).toBeVisible();
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <h2 alef-heading appearance="level-4">Uw bijlagen</h2>
      <label alef-form-label for="all">Alle bijlagen</label>
      <progress alef-progress id="all" value="2" max="3"></progress>
      <p alef-paragraph>2 van 3 bijlagen verstuurd</p>
    \`),
  },
  render: () => ({
    template: demoFields(
      \`<h2 alef-heading appearance="level-4">Uw bijlagen</h2>\`,
      field(
        'progress-all',
        'Alle bijlagen',
        'value="2" max="3"',
        '<p alef-paragraph>2 van 3 bijlagen verstuurd</p>',
      ),
      field(
        'progress-check',
        'Bijlagen controleren',
        '',
        '<p alef-paragraph>Dit kan een minuut duren.</p>',
      ),
    ),
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole('progressbar')).toHaveLength(2);
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Test: beweging',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const rules = fillRules(canvasElement.ownerDocument);

    // Alleen zonder verminderde beweging, en alleen de vulling.
    await expect(rules.length).toBeGreaterThan(0);
    await expect(rules[0]).toContain('transition: inline-size 0.15s ease-out');
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(
      \`<progress alef-progress aria-label="Bijlage versturen" value="60" max="100"></progress>\`,
    ),
  },
  render: () => ({
    template: demoFrame(
      field(
        'progress-narrow',
        'Jaaropgaaf en specificaties van uw voorlopige aanslag versturen',
        'value="60" max="100"',
      ),
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const bar = within(canvasElement).getByRole('progressbar');

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(bar.getBoundingClientRect().right).toBeLessThanOrEqual(
      frame.getBoundingClientRect().right,
    );
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
    ...usage(
      \`<progress alef-progress aria-label="Bijlage versturen" value="60" max="100"></progress>\`,
    ),
  },
  render: () => htmlStory(componentTokenTable(progressCss, { caption: 'Tokens van Progress' })),
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(rootOf(canvasElement));

    for (const token of componentTokens(progressCss)) {
      await expect(style.getPropertyValue(token.name).trim()).not.toBe('');
    }
  },
}`,...V.parameters?.docs?.source}}}})))()}export{V as a,j as c,F as i,B as n,L as o,R as r,init_progress_stories as s,I as t};