import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{a as n,n as r,o as i,r as a}from"./iframe-D7y_odCd.js";import{n as o,t as s}from"./runtime-CkPBUXtT.js";import{i as c,t as l}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as u,p as d}from"./demo-ZXca7VzM.js";import{_ as f,g as p,i as m,r as h,s as g}from"./token-table-Da4cu57c.js";import{n as _,t as v}from"./components-D4I6Wdly.js";import{n as y,t as b}from"./status-badge-2YigRQm8.js";import{n as x,t as S}from"./row-CCly525W.js";import{n as C,t as w}from"./status-badge-DuFRyL6C.js";var T=t({AllStatuses:()=>F,DarkInDark:()=>I,Informative:()=>P,Narrow:()=>L,Negative:()=>M,Positive:()=>j,Standard:()=>A,Tokens:()=>R,Warning:()=>N,__namedExportsOrder:()=>z,default:()=>k}),E,D,O,rootOf,tokenValue,resolve,k,backgroundOf,A,statusStory,j,M,N,P,F,I,L,R,z;function init_status_badge_stories(){return(init_status_badge_stories=e((()=>{s(),l(),u(),f(),i(),a(),g(),x(),y(),w(),_(),o(),{expect:E,within:D}=__STORYBOOK_MODULE_TEST__,O=v.components.find(({name:e})=>e===`status-badge`)?.tokenPrefix,rootOf=e=>e.classList.contains(`rhc-theme`)?e:e.querySelector(`.rhc-theme`),tokenValue=(e,t)=>getComputedStyle(rootOf(e)).getPropertyValue(t).trim(),resolve=(e,t,n)=>{let r=e.ownerDocument.createElement(`span`);rootOf(e).append(r),n===`height`?(r.style.display=`block`,r.style.blockSize=`var(${t})`):r.style[n]=`var(${t})`;let i=getComputedStyle(r)[n];return r.remove(),i},k={title:`Atoms/Status badge`,component:b,decorators:[c({imports:[b,S]})],parameters:{...d(`<alef-status-badge>In behandeling</alef-status-badge>`)},argTypes:{status:{description:`De soort status. De tekst in de badge benoemt de status ook, kleur alleen is niet genoeg.`,control:`select`,options:[`neutral`,`positive`,`negative`,`warning`,`informative`]}},args:{status:`neutral`},render:e=>({props:e,template:`<alef-status-badge [status]="status">In behandeling</alef-status-badge>`})},backgroundOf=e=>getComputedStyle(e.querySelector(`alef-status-badge`)).backgroundColor,A={name:`Standaard`,play:async({canvasElement:e})=>{let t=e.querySelector(`alef-status-badge`);await E(D(e).getByText(`In behandeling`)).toBe(t),await E(backgroundOf(e)).toBe(resolve(e,`--utrecht-status-badge-background-color`,`color`))}},statusStory=(e,t)=>({name:{positive:`Positief`,negative:`Negatief`,warning:`Waarschuwing`,informative:`Informatief`}[e],parameters:{controls:{disable:!0},...d(`<alef-status-badge status="${e}">${t}</alef-status-badge>`)},args:{status:e},render:e=>({props:e,template:`<alef-status-badge [status]="status">${t}</alef-status-badge>`}),play:async({canvasElement:n})=>{await E(backgroundOf(n)).toBe(resolve(n,`--utrecht-status-badge-${e}-background-color`,`color`)),await E(D(n).getByText(t)).toBeTruthy()}}),j=statusStory(`positive`,`Goedgekeurd`),M=statusStory(`negative`,`Afgewezen`),N=statusStory(`warning`,`Actie nodig`),P=statusStory(`informative`,`Ontvangen`),F={name:`Alle statussen`,parameters:{controls:{disable:!0},...d(`
      <alef-status-badge>In behandeling</alef-status-badge>
      <alef-status-badge status="positive">Goedgekeurd</alef-status-badge>
      <alef-status-badge status="negative">Afgewezen</alef-status-badge>
      <alef-status-badge status="warning">Actie nodig</alef-status-badge>
      <alef-status-badge status="informative">Ontvangen</alef-status-badge>
    `)},render:()=>({template:`
      <alef-row gap="sm">
        <alef-status-badge>In behandeling</alef-status-badge>
        <alef-status-badge status="positive">Goedgekeurd</alef-status-badge>
        <alef-status-badge status="negative">Afgewezen</alef-status-badge>
        <alef-status-badge status="warning">Actie nodig</alef-status-badge>
        <alef-status-badge status="informative">Ontvangen</alef-status-badge>
      </alef-row>
    `}),play:async({canvasElement:e})=>{let t=Array.from(e.querySelectorAll(`alef-status-badge`)),n=t.map(e=>getComputedStyle(e).backgroundColor);await E(t).toHaveLength(5),await E(new Set(n).size).toBe(5)}},I={name:`Donker in donker`,tags:[`!autodocs`],parameters:{controls:{disable:!0}},render:()=>({template:`
      <div class="rhc-theme--light"><alef-status-badge status="positive">Goedgekeurd</alef-status-badge></div>
      <div class="rhc-theme--dark"><alef-status-badge status="positive">Goedgekeurd</alef-status-badge></div>
    `}),play:async({canvasElement:e})=>{let[t,i]=Array.from(e.querySelectorAll(`alef-status-badge`)).map(e=>{let{backgroundColor:t,color:n}=getComputedStyle(e);return{background:r(t),text:r(n)}});for(let{background:e,text:r}of[t,i])await E(n(r,e)).toBeGreaterThanOrEqual(4.5);await E(t.background[1]).toBeGreaterThan(t.text[1]),await E(i.background[1]).toBeLessThan(i.text[1])}},L={name:`Smal`,parameters:{controls:{disable:!0},...d(`<alef-status-badge>Wacht op aanvullende gegevens van de belastingplichtige</alef-status-badge>`)},render:()=>({template:`<div style="inline-size: 160px; border: 1px dashed currentColor"><alef-status-badge>Wacht op aanvullende gegevens van de belastingplichtige uit het buitenland</alef-status-badge></div>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`div[style]`);await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},R={name:`Tokens`,parameters:{controls:{disable:!0}},render:()=>p(h(C,{caption:`Tokens die de CSS van de statusbadge gebruikt`,tokenPrefix:O,referencedSummary:`Basis-tokens die de statusbadge gebruikt`})),play:async({canvasElement:e})=>{let t=m(C);await E(rootOf(e)).toBeTruthy(),await E(t.length).toBeGreaterThan(0);for(let n of t)await E(tokenValue(e,n.name),n.name).not.toBe(``)}},z=[`Standard`,`Positive`,`Negative`,`Warning`,`Informative`,`AllStatuses`,`DarkInDark`,`Narrow`,`Tokens`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  play: async ({ canvasElement }) => {
    const badge = canvasElement.querySelector('alef-status-badge') as HTMLElement;

    await expect(within(canvasElement).getByText('In behandeling')).toBe(badge);
    await expect(backgroundOf(canvasElement)).toBe(
      resolve(canvasElement, '--utrecht-status-badge-background-color', 'color'),
    );
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`statusStory('positive', 'Goedgekeurd')`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`statusStory('negative', 'Afgewezen')`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`statusStory('warning', 'Actie nodig')`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`statusStory('informative', 'Ontvangen')`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Alle statussen',
  parameters: {
    controls: { disable: true },
    ...usage(\`
      <alef-status-badge>In behandeling</alef-status-badge>
      <alef-status-badge status="positive">Goedgekeurd</alef-status-badge>
      <alef-status-badge status="negative">Afgewezen</alef-status-badge>
      <alef-status-badge status="warning">Actie nodig</alef-status-badge>
      <alef-status-badge status="informative">Ontvangen</alef-status-badge>
    \`),
  },
  render: () => ({
    template: \`
      <alef-row gap="sm">
        <alef-status-badge>In behandeling</alef-status-badge>
        <alef-status-badge status="positive">Goedgekeurd</alef-status-badge>
        <alef-status-badge status="negative">Afgewezen</alef-status-badge>
        <alef-status-badge status="warning">Actie nodig</alef-status-badge>
        <alef-status-badge status="informative">Ontvangen</alef-status-badge>
      </alef-row>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const badges = Array.from(canvasElement.querySelectorAll('alef-status-badge'));
    const colors = badges.map((badge) => getComputedStyle(badge).backgroundColor);

    await expect(badges).toHaveLength(5);
    await expect(new Set(colors).size).toBe(5);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Donker in donker',
  tags: ['!autodocs'],
  parameters: {
    controls: { disable: true },
  },
  render: () => ({
    template: \`
      <div class="rhc-theme--light"><alef-status-badge status="positive">Goedgekeurd</alef-status-badge></div>
      <div class="rhc-theme--dark"><alef-status-badge status="positive">Goedgekeurd</alef-status-badge></div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const [light, dark] = Array.from(canvasElement.querySelectorAll('alef-status-badge')).map(
      (badge) => {
        const { backgroundColor, color } = getComputedStyle(badge);

        return { background: cssColorToRgb(backgroundColor)!, text: cssColorToRgb(color)! };
      },
    );

    for (const { background, text } of [light, dark]) {
      await expect(contrastRatio(text, background)).toBeGreaterThanOrEqual(4.5);
    }

    // In licht donkere tekst op een licht vlak, in donker andersom.
    await expect(light.background[1]).toBeGreaterThan(light.text[1]);
    await expect(dark.background[1]).toBeLessThan(dark.text[1]);
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Smal',
  parameters: {
    controls: { disable: true },
    ...usage(
      \`<alef-status-badge>Wacht op aanvullende gegevens van de belastingplichtige</alef-status-badge>\`,
    ),
  },
  render: () => ({
    template: \`<div style="inline-size: 160px; border: 1px dashed currentColor"><alef-status-badge>Wacht op aanvullende gegevens van de belastingplichtige uit het buitenland</alef-status-badge></div>\`,
  }),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('div[style]') as HTMLElement;

    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Tokens',
  parameters: {
    controls: { disable: true },
  },
  render: () =>
    htmlStory(
      componentTokenTable(badgeCss, {
        caption: 'Tokens die de CSS van de statusbadge gebruikt',
        tokenPrefix,
        referencedSummary: 'Basis-tokens die de statusbadge gebruikt',
      }),
    ),
  play: async ({ canvasElement }) => {
    const tokens = componentTokens(badgeCss);

    await expect(rootOf(canvasElement)).toBeTruthy();
    await expect(tokens.length).toBeGreaterThan(0);

    for (const token of tokens) {
      await expect(tokenValue(canvasElement, token.name), token.name).not.toBe('');
    }
  },
}`,...R.parameters?.docs?.source}}}})))()}export{init_status_badge_stories as a,R as i,L as n,T as o,A as r,F as t};