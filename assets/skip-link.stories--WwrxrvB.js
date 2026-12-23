import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{n,t as r}from"./runtime-CkPBUXtT.js";import{i,t as a}from"./dist-G6f_Z9H8.js";import"./demo-BVlpWl9Z.js";import{f as o,p as s,s as c}from"./demo-ZXca7VzM.js";import{n as l,t as u}from"./skip-link-PtKwpj3N.js";var d=t({Focused:()=>g,Standard:()=>h,__namedExportsOrder:()=>_,default:()=>m}),f,p,m,h,g,_;function init_skip_link_stories(){return(init_skip_link_stories=e((()=>{r(),a(),o(),l(),n(),{expect:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Atoms/Skip link`,component:u,decorators:[i({imports:[u]})],parameters:{...s(`
      <a alef-skip-link href="#inhoud">Naar de inhoud</a>
      <nav>...</nav>
      <main id="inhoud" tabindex="-1">...</main>
    `)},render:()=>({template:c(`
      <a alef-skip-link href="#skip-inhoud" (click)="$event.preventDefault()">Naar de inhoud</a>
      <p style="margin-block-start: var(--basis-space-block-3xl)">Hier staat het menu. Een toetsenbordgebruiker springt er met de link overheen.</p>
      <p id="skip-inhoud" tabindex="-1">Hier begint de inhoud.</p>
    `)})},h={name:`Standaard`,parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=p(e).getByRole(`link`,{name:`Naar de inhoud`});await f(t).toHaveAccessibleName(`Naar de inhoud`),await f(t).toHaveAttribute(`href`,`#skip-inhoud`);let n=t.getBoundingClientRect();await f(n.width).toBeLessThanOrEqual(1),await f(n.height).toBeLessThanOrEqual(1)}},g={name:`Met focus`,parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{let t=p(e).getByRole(`link`,{name:`Naar de inhoud`});t.focus();let n=t.getBoundingClientRect(),r=getComputedStyle(t);await f(n.width).toBeGreaterThan(1),await f(n.height).toBeGreaterThan(1),await f(r.outlineStyle).not.toBe(`none`),await f(Number.parseFloat(r.outlineWidth)).toBeGreaterThan(0)}},_=[`Standard`,`Focused`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Standaard',
  parameters: {
    controls: { disable: true },
  },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Naar de inhoud' });

    await expect(link).toHaveAccessibleName('Naar de inhoud');
    await expect(link).toHaveAttribute('href', '#skip-inhoud');

    const box = link.getBoundingClientRect();

    await expect(box.width).toBeLessThanOrEqual(1);
    await expect(box.height).toBeLessThanOrEqual(1);
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Met focus',
  parameters: {
    controls: { disable: true },
  },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Naar de inhoud' });

    link.focus();

    const box = link.getBoundingClientRect();
    const styles = getComputedStyle(link);

    await expect(box.width).toBeGreaterThan(1);
    await expect(box.height).toBeGreaterThan(1);
    await expect(styles.outlineStyle).not.toBe('none');
    await expect(Number.parseFloat(styles.outlineWidth)).toBeGreaterThan(0);
  },
}`,...g.parameters?.docs?.source}}}})))()}export{d as i,h as n,init_skip_link_stories as r,g as t};