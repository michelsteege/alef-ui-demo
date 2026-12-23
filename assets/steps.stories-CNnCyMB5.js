import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import{Et as o,F as s,Qt as c,Y as l,k as u,rn as d,x as f}from"./angular-platform-BIeuJyZU.js";import"./demo-BVlpWl9Z.js";import{a as p,f as m,p as h}from"./demo-ZXca7VzM.js";import{_ as g,g as _,i as v,r as y,s as b}from"./token-table-Da4cu57c.js";import{n as x,t as S}from"./heading-COH_HhEI.js";import{n as C,t as w}from"./paragraph-Bq8iBLg0.js";import{n as T,t as E}from"./stack-DZzzM-NK.js";import{n as D,t as O}from"./button-DSy3ZWRm.js";import{n as k,t as A}from"./steps-Dtw-L8ku.js";import{n as j,t as M}from"./steps-DfsIulrc.js";var N=t({LongLabels:()=>K,Narrow:()=>Y,Practice:()=>J,RightToLeft:()=>q,Standard:()=>U,Tokens:()=>X,WithLinks:()=>G,__namedExportsOrder:()=>Z,default:()=>H}),P,F,I,L,R,stepsAt,z,B,V,H,itemsOf,U,W,G,K,q,J,Y,X,Z;function init_steps_stories(){return(init_steps_stories=e((()=>{r(),d(),f(),a(),m(),g(),b(),D(),x(),C(),T(),k(),M(),n(),{expect:P,fn:F,userEvent:I,within:L}=__STORYBOOK_MODULE_TEST__,R=[[`gegevens`,`Uw gegevens`],[`inkomen`,`Inkomen`],[`aftrek`,`Aftrekposten`],[`controle`,`Controleren en versturen`]],stepsAt=(e,t=!1)=>{let n=R.findIndex(([t])=>t===e);return R.map(([e,r],i)=>({id:e,label:r,completed:i<n,...t&&i<=n?{href:`#stap-${e}`}:{}}))},z=[{id:`a`,label:`Persoonsgegevens en gegevens van uw fiscale partner`,completed:!0},{id:`b`,label:`Voorlopigeaanslaginkomstenbelastingherinneringsbericht`},{id:`c`,label:`Aftrekposten, bijzondere uitgaven en giften aan goede doelen`}],B=`
  <alef-steps label="Voortgang" [steps]="steps" current="inkomen" completedLabel="Klaar" />
`,V=class DemoStepsForm{count=R.length;current=o(`inkomen`);index=u(()=>R.findIndex(([e])=>e===this.current()));title=u(()=>R[this.index()][1]);steps=u(()=>stepsAt(this.current(),!0));open({step:e,event:t}){t.preventDefault(),this.current.set(e.id)}move(e){let t=Math.min(Math.max(this.index()+e,0),this.count-1);this.current.set(R[t][0])}},V=c([s({selector:`alef-demo-steps-form`,imports:[A,O,S,w,E],encapsulation:l.None,template:`
    <alef-stack gap="lg">
      <alef-steps
        label="Voortgang van uw aangifte"
        [steps]="steps()"
        [current]="current()"
        completedLabel="Klaar"
        (stepSelect)="open($event)"
      />
      <h2 alef-heading>Stap {{ index() + 1 }} van {{ count }}: {{ title() }}</h2>
      <p alef-paragraph>Hier staan de vragen van deze stap.</p>
      <div style="display: flex; flex-wrap: wrap; gap: 1rem">
        <button alef-button type="button" appearance="secondary" (click)="move(-1)">Vorige</button>
        <button alef-button type="button" (click)="move(1)">Volgende</button>
      </div>
    </alef-stack>
  `})],V),H={title:`Molecules/Steps`,component:A,decorators:[i({imports:[A,V]})],parameters:{...h(B)},argTypes:{current:{control:`select`,options:R.map(([e])=>e)}},args:{label:`Voortgang`,steps:stepsAt(`inkomen`),current:`inkomen`,completedLabel:`Klaar`},render:e=>({props:e,template:`<alef-steps [label]="label" [steps]="steps" [current]="current" [completedLabel]="completedLabel" />`})},itemsOf=e=>Array.from(e.querySelectorAll(`.alef-steps__item`)),U={name:`Standaard`,play:async({canvasElement:e})=>{let t=L(e),n=t.getByRole(`list`,{name:`Voortgang`}),[r,i,a]=itemsOf(e);await P(t.queryByRole(`navigation`)).toBeNull(),await P(t.queryByRole(`link`)).toBeNull(),await P(n.tagName).toBe(`OL`),await P(t.getAllByRole(`listitem`)).toHaveLength(4),await P(i).toHaveAttribute(`aria-current`,`step`),await P(r).not.toHaveAttribute(`aria-current`),await P(r).toHaveTextContent(`Klaar`),await P(r.querySelector(`svg`)).toHaveAttribute(`aria-hidden`,`true`),await P(a.querySelector(`svg`)).toBeNull(),await P(r.querySelector(`.alef-steps__number`)).toHaveTextContent(`1`),await P(r.querySelector(`.alef-steps__number`)).toHaveAttribute(`aria-hidden`,`true`),await P(Number(getComputedStyle(i.querySelector(`.alef-steps__label`)).fontWeight)).toBeGreaterThan(Number(getComputedStyle(a.querySelector(`.alef-steps__label`)).fontWeight))}},W=F(),G={name:`Met links`,parameters:{controls:{disable:!0},...h(`
      <!-- steps: [{ id: 'gegevens', label: 'Uw gegevens', href: '/aangifte/gegevens', completed: true }, …] -->
      <alef-steps
        label="Voortgang"
        [steps]="steps"
        current="inkomen"
        completedLabel="Klaar"
        (stepSelect)="open($event)"
      />

      <!-- open({ step, event }) { event.preventDefault(); router.navigateByUrl(step.href); } -->
    `)},render:()=>({props:{steps:stepsAt(`inkomen`,!0),select:e=>{e.event.preventDefault(),W(e.step.id)}},template:`<alef-steps label="Voortgang met links" [steps]="steps" current="inkomen" completedLabel="Klaar" (stepSelect)="select($event)" />`}),play:async({canvasElement:e})=>{let t=L(e),n=t.getByRole(`navigation`,{name:`Voortgang met links`}),r=t.getAllByRole(`link`);W.mockClear(),await P(n).toBeVisible(),await P(t.getByRole(`list`)).not.toHaveAttribute(`aria-label`),await P(r).toHaveLength(2),await P(r[0]).toHaveAccessibleName(`Uw gegevens Klaar`),await P(r[1]).toHaveAttribute(`aria-current`,`step`),await P(r[0].getBoundingClientRect().height).toBeGreaterThanOrEqual(24),await P(getComputedStyle(r[0]).textDecorationLine).toBe(`none`),await P(getComputedStyle(r[0].querySelector(`.alef-steps__label`)).textDecorationLine).toBe(`underline`),await I.click(r[0]),await P(W).toHaveBeenCalledWith(`gegevens`),W.mockClear(),await I.click(r[1]),await P(W).not.toHaveBeenCalled(),r[1].blur(),await I.tab(),await P(getComputedStyle(document.activeElement).outlineStyle).not.toBe(`none`),document.activeElement.blur()}},K={name:`Lange labels`,parameters:{controls:{disable:!0},...h(B)},render:()=>({props:{steps:z},template:p(`<alef-steps label="Voortgang met lange labels" [steps]="steps" current="b" completedLabel="Klaar" />`,{inlineSize:`48rem`,caption:`48rem`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`);await P(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},q={name:`Rechts naar links`,parameters:{controls:{disable:!0},...h(`<alef-steps dir="rtl" label="…" [steps]="steps" current="b" completedLabel="…" />`)},render:()=>({props:{steps:[{id:`a`,label:`بياناتك`,completed:!0},{id:`b`,label:`الدخل`},{id:`c`,label:`الإرسال`}]},template:`<div dir="rtl" lang="ar">${p(`<alef-steps label="التقدم" [steps]="steps" current="b" completedLabel="تم" />`,{inlineSize:`48rem`,caption:`48rem`})}</div>`}),play:async({canvasElement:e})=>{let[t,n]=L(e).getAllByRole(`listitem`);Math.abs(t.getBoundingClientRect().top-n.getBoundingClientRect().top)<1&&await P(t.getBoundingClientRect().left).toBeGreaterThanOrEqual(n.getBoundingClientRect().right-1)}},J={name:`In de praktijk`,parameters:{controls:{disable:!0},...h(`
      <alef-steps
        label="Voortgang van uw aangifte"
        [steps]="steps"
        [current]="current"
        completedLabel="Klaar"
        (stepSelect)="open($event)"
      />
      <h2 alef-heading>Stap 2 van 4: Inkomen</h2>
      <!-- de vragen van deze stap -->
      <button alef-button type="button" appearance="secondary">Vorige</button>
      <button alef-button type="button">Volgende</button>
    `)},render:()=>({template:`<alef-demo-steps-form />`}),play:async({canvasElement:e})=>{let t=L(e),heading=()=>t.getByRole(`heading`,{level:2});await P(heading()).toHaveTextContent(`Stap 2 van 4`),await I.click(t.getByRole(`button`,{name:`Volgende`})),await P(heading()).toHaveTextContent(`Stap 3 van 4`),await I.click(t.getByRole(`link`,{name:`Uw gegevens Klaar`})),await P(heading()).toHaveTextContent(`Stap 1 van 4`)}},Y={name:`Smal`,parameters:{controls:{disable:!0},...h(B)},render:()=>({props:{steps:z},template:p(`<alef-steps label="Smalle voortgang" [steps]="steps" current="b" completedLabel="Klaar" />`,{inlineSize:`320px`,caption:`320 px`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.alef-demo__frame`),n=L(e).getAllByRole(`listitem`);await P(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);for(let e=1;e<n.length;e++)await P(n[e].getBoundingClientRect().top).toBeGreaterThanOrEqual(n[e-1].getBoundingClientRect().bottom)}},X={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>_(y(j,{caption:`Tokens die de CSS van de steps gebruikt`})),play:async({canvasElement:e})=>{let t=e.querySelector(`.rhc-theme`)??e,n=v(j);await P(n.length).toBeGreaterThan(0);for(let e of n)await P(getComputedStyle(t).getPropertyValue(e.name).trim(),e.name).not.toBe(``)}},Z=[`Standard`,`WithLinks`,`LongLabels`,`RightToLeft`,`Practice`,`Narrow`,`Tokens`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('list', { name: 'Voortgang' });
    const [done, current, open] = itemsOf(canvasElement);

    // Zonder links geen navigatie.
    await expect(canvas.queryByRole('navigation')).toBeNull();
    await expect(canvas.queryByRole('link')).toBeNull();
    await expect(list.tagName).toBe('OL');
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
    await expect(current).toHaveAttribute('aria-current', 'step');
    await expect(done).not.toHaveAttribute('aria-current');
    await expect(done).toHaveTextContent('Klaar');
    await expect(done.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    await expect(open.querySelector('svg')).toBeNull();
    // Nummers zichtbaar, maar niet dubbel voorgelezen.
    await expect(done.querySelector('.alef-steps__number')).toHaveTextContent('1');
    await expect(done.querySelector('.alef-steps__number')).toHaveAttribute('aria-hidden', 'true');
    // Niet alleen kleur: de huidige stap is vet.
    await expect(
      Number(getComputedStyle(current.querySelector('.alef-steps__label')!).fontWeight),
    ).toBeGreaterThan(
      Number(getComputedStyle(open.querySelector('.alef-steps__label')!).fontWeight),
    );
  },
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Met links',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <!-- steps: [{ id: 'gegevens', label: 'Uw gegevens', href: '/aangifte/gegevens', completed: true }, …] -->
      <alef-steps
        label="Voortgang"
        [steps]="steps"
        current="inkomen"
        completedLabel="Klaar"
        (stepSelect)="open($event)"
      />

      <!-- open({ step, event }) { event.preventDefault(); router.navigateByUrl(step.href); } -->
    \`),
  },
  render: () => ({
    props: {
      steps: stepsAt('inkomen', true),
      select: (choice: AlefStepSelect) => {
        choice.event.preventDefault();
        selected(choice.step.id);
      },
    },
    template: \`<alef-steps label="Voortgang met links" [steps]="steps" current="inkomen" completedLabel="Klaar" (stepSelect)="select($event)" />\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole('navigation', { name: 'Voortgang met links' });
    const links = canvas.getAllByRole('link');

    selected.mockClear();
    await expect(nav).toBeVisible();
    await expect(canvas.getByRole('list')).not.toHaveAttribute('aria-label');
    // Alleen stappen met een adres zijn een link.
    await expect(links).toHaveLength(2);
    await expect(links[0]).toHaveAccessibleName('Uw gegevens Klaar');
    await expect(links[1]).toHaveAttribute('aria-current', 'step');
    await expect(links[0].getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    // De streep staat onder het label, niet onder het nummer.
    await expect(getComputedStyle(links[0]).textDecorationLine).toBe('none');
    await expect(
      getComputedStyle(links[0].querySelector('.alef-steps__label')!).textDecorationLine,
    ).toBe('underline');

    await userEvent.click(links[0]);
    await expect(selected).toHaveBeenCalledWith('gegevens');
    // De huidige stap meldt niets.
    selected.mockClear();
    await userEvent.click(links[1]);
    await expect(selected).not.toHaveBeenCalled();

    links[1].blur();
    await userEvent.tab();
    await expect(getComputedStyle(document.activeElement!).outlineStyle).not.toBe('none');
    (document.activeElement as HTMLElement).blur();
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Lange labels',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () => ({
    props: { steps: longSteps },
    template: demoFrame(
      \`<alef-steps label="Voortgang met lange labels" [steps]="steps" current="b" completedLabel="Klaar" />\`,
      { inlineSize: '48rem', caption: '48rem' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Rechts naar links',
  parameters: {
    controls: { disable: true },
    ...usage(\`<alef-steps dir="rtl" label="…" [steps]="steps" current="b" completedLabel="…" />\`),
  },
  render: () => ({
    props: {
      steps: [
        { id: 'a', label: 'بياناتك', completed: true },
        { id: 'b', label: 'الدخل' },
        { id: 'c', label: 'الإرسال' },
      ],
    },
    template: \`<div dir="rtl" lang="ar">\${demoFrame(
      \`<alef-steps label="التقدم" [steps]="steps" current="b" completedLabel="تم" />\`,
      { inlineSize: '48rem', caption: '48rem' },
    )}</div>\`,
  }),
  play: async ({ canvasElement }) => {
    const [first, second] = within(canvasElement).getAllByRole('listitem');

    // Op één rij staat de eerste stap rechts.
    if (Math.abs(first.getBoundingClientRect().top - second.getBoundingClientRect().top) < 1) {
      await expect(first.getBoundingClientRect().left).toBeGreaterThanOrEqual(
        second.getBoundingClientRect().right - 1,
      );
    }
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'In de praktijk',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-steps
        label="Voortgang van uw aangifte"
        [steps]="steps"
        [current]="current"
        completedLabel="Klaar"
        (stepSelect)="open($event)"
      />
      <h2 alef-heading>Stap 2 van 4: Inkomen</h2>
      <!-- de vragen van deze stap -->
      <button alef-button type="button" appearance="secondary">Vorige</button>
      <button alef-button type="button">Volgende</button>
    \`),
  },
  render: () => ({ template: \`<alef-demo-steps-form />\` }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = () => canvas.getByRole('heading', { level: 2 });

    await expect(heading()).toHaveTextContent('Stap 2 van 4');
    await userEvent.click(canvas.getByRole('button', { name: 'Volgende' }));
    await expect(heading()).toHaveTextContent('Stap 3 van 4');
    await userEvent.click(canvas.getByRole('link', { name: 'Uw gegevens Klaar' }));
    await expect(heading()).toHaveTextContent('Stap 1 van 4');
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: { controls: { disable: true }, ...usage(code) },
  render: () => ({
    props: { steps: longSteps },
    template: demoFrame(
      \`<alef-steps label="Smalle voortgang" [steps]="steps" current="b" completedLabel="Klaar" />\`,
      { inlineSize: '320px', caption: '320 px' },
    ),
  }),
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.alef-demo__frame') as HTMLElement;
    const items = within(canvasElement).getAllByRole('listitem');

    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);

    // Onder elkaar.
    for (let index = 1; index < items.length; index++) {
      await expect(items[index].getBoundingClientRect().top).toBeGreaterThanOrEqual(
        items[index - 1].getBoundingClientRect().bottom,
      );
    }
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: { controls: { disable: true } },
  render: () =>
    htmlStory(
      componentTokenTable(stepsCss, {
        caption: 'Tokens die de CSS van de steps gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.rhc-theme') ?? canvasElement;
    const tokens = componentTokens(stepsCss);

    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(getComputedStyle(root).getPropertyValue(token.name).trim(), token.name).not.toBe(
        '',
      );
    }
  },
}`,...X.parameters?.docs?.source}}}})))()}export{U as a,init_steps_stories as c,q as i,N as l,Y as n,X as o,J as r,G as s,K as t};