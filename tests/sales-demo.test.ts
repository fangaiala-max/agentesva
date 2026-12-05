import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setupAutomationDemo as setupEs } from '../src/scripts/agency-home';
import { setupAutomationDemo as setupEn } from '../src/scripts/agency-home-en';
import { SALES_DEMO } from '../src/data/automation-demo-sales';

let cleanup: (() => void) | undefined;
let reduced = false;
const click = (key: string) => document.querySelector<HTMLButtonElement>(`[data-demo-${key}]`)!.click();
const states = () => [...document.querySelectorAll<HTMLElement>('[data-demo-steps] li')].map(li => li.dataset.stepState);
beforeEach(() => {
  vi.useFakeTimers(); reduced = false;
  vi.stubGlobal('fetch', vi.fn());
  vi.stubGlobal('matchMedia', () => ({ get matches() { return reduced; }, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal('IntersectionObserver', class { constructor(public cb: any) {} observe() { this.cb([{ isIntersecting: true }]); } disconnect() {} });
  document.body.innerHTML = `<section data-demo-root><div id="demo-panel"></div><button data-demo-mode="sales"></button><select data-demo-example></select><button data-demo-run></button><button data-demo-reset></button><ol data-demo-steps></ol><dl data-demo-fields></dl><a data-demo-service></a>${['status','title','description','input-label','input','reference','result-state','result','handoff'].map(key => `<p data-demo-${key}></p>`).join('')}</section>`;
});
afterEach(() => { cleanup?.(); cleanup = undefined; vi.useRealTimers(); vi.unstubAllGlobals(); document.body.innerHTML = ''; });
function selectCase(value: string) {
  const select = document.querySelector('select')!;
  select.value = value; select.dispatchEvent(new Event('change'));
}
describe.each([['es', setupEs], ['en', setupEn]] as const)('%s sales demonstration', (locale, setup) => {
  it.each(['standard', 'exception', 'duplicate', 'provider_failure'] as const)('shows honest terminal states for %s on replay and reduced motion', example => {
    const root = document.querySelector<HTMLElement>('[data-demo-root]')!;
    cleanup = setup(root); click('mode');
    expect([...document.querySelectorAll('option')].map(o => o.value)).toEqual(['standard','exception','duplicate','provider_failure']);
    selectCase(example);
    expect(document.querySelector('[data-demo-fields]')!.children).toHaveLength(0);
    click('run');
    expect(document.querySelector('[data-demo-fields]')!.children).toHaveLength(0);
    vi.advanceTimersByTime(3000);
    const expected = example === 'exception' || example === 'provider_failure' ? ['done','blocked','waiting','waiting','waiting'] : ['done','done','done','done','review'];
    expect(states()).toEqual(expected);
    expect(root.dataset.state).toBe(expected.includes('blocked') ? 'blocked' : 'complete');
    expect(document.querySelector('[data-demo-result]')!.textContent).toBe(SALES_DEMO[locale].examples[example].result);
    const output = document.querySelector('[data-demo-fields]')!.textContent;
    reduced = true; click('run');
    expect(states()).toEqual(expected);
    expect(document.querySelector('[data-demo-fields]')!.textContent).toBe(output);
    expect(vi.getTimerCount()).toBe(0);
    expect(fetch).not.toHaveBeenCalled();
  });
  it('stops at a rejected CRM write and never animates downstream actions', () => {
    cleanup = setup(document.querySelector('[data-demo-root]')!); click('mode'); selectCase('provider_failure'); click('run');
    vi.advanceTimersByTime(600);
    expect(states()).toEqual(['done','active','waiting','waiting','waiting']);
    vi.advanceTimersByTime(600);
    expect(states()).toEqual(['done','blocked','waiting','waiting','waiting']);
    expect(vi.getTimerCount()).toBe(0);
    click('reset'); vi.advanceTimersByTime(5000);
    expect(states()).toEqual(['waiting','waiting','waiting','waiting','waiting']);
  });
});
