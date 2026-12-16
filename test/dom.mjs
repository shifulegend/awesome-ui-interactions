// Loads a built page in jsdom with the browser APIs jsdom lacks stubbed out,
// and collects every script error.
import { JSDOM, VirtualConsole } from 'jsdom';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function load(html, { reduce = false } = {}) {
  const errors = [];
  const observers = [];
  const vc = new VirtualConsole();
  vc.on('error', (...a) => errors.push(a.map(String).join(' ')));
  vc.on('jsdomError', (e) =>
    errors.push(String(e.message || e) + (e.detail ? ' ' + (e.detail.stack || e.detail) : '')),
  );
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(w) {
      w.matchMedia = (q) => ({
        matches: reduce && /prefers-reduced-motion:\s*reduce/.test(q),
        media: q,
        addEventListener() {},
        removeEventListener() {},
      });
      w.IntersectionObserver = class {
        constructor(cb) {
          this.cb = cb;
          this.els = [];
          observers.push(this);
        }
        observe(e) {
          this.els.push(e);
        }
        unobserve() {}
        disconnect() {}
      };
      w.ResizeObserver = class {
        observe() {}
        disconnect() {}
      };
      w.Element.prototype.setPointerCapture = () => {};
      w.Element.prototype.releasePointerCapture = () => {};
      if (!w.PointerEvent)
        w.PointerEvent = class extends w.MouseEvent {
          constructor(t, o = {}) {
            super(t, o);
            this.pointerId = o.pointerId || 1;
            this.pointerType = o.pointerType || 'mouse';
          }
        };
      w.Element.prototype.animate = function () {
        const a = { onfinish: null, cancel() {}, finished: Promise.resolve() };
        setTimeout(() => a.onfinish && a.onfinish(), 50);
        return a;
      };
      w.HTMLElement.prototype.scrollIntoView = () => {};
      w.scrollTo = () => {};
      w.navigator.clipboard = { writeText: () => Promise.resolve() };
    },
  });
  const showAll = () =>
    observers.forEach((o) => o.cb(o.els.map((e) => ({ target: e, isIntersecting: true }))));
  return { dom, w: dom.window, d: dom.window.document, errors, showAll };
}

// Clicks, presses, drags and types on everything inside a stage.
export function poke(w, stage) {
  const P = (el, t, x = 10, y = 10) =>
    el.dispatchEvent(
      new w.PointerEvent(t, {
        bubbles: true,
        cancelable: true,
        clientX: x,
        clientY: y,
        button: 0,
        pointerId: 1,
      }),
    );
  const K = (el, key, t = 'keydown') =>
    el.dispatchEvent(new w.KeyboardEvent(t, { key, bubbles: true, cancelable: true }));
  for (const el of stage.querySelectorAll('input:not([type=file]),textarea')) {
    el.focus();
    if (el.type == 'checkbox' || el.type == 'radio') el.click();
    else el.value = el.type == 'email' ? 'bad' : 'hello world';
    el.dispatchEvent(new w.Event('input', { bubbles: true }));
    for (const k of ['Enter', 'ArrowDown', 'Backspace']) K(el, k);
  }
  for (const el of stage.querySelectorAll('button,[role=slider],[tabindex]')) {
    P(el, 'pointerenter');
    P(el, 'pointerdown');
    P(el, 'pointermove', 40);
    P(el, 'pointerup', 40);
    el.click?.();
    K(el, 'ArrowRight');
    K(el, ' ');
    K(el, ' ', 'keyup');
    K(el, 'Enter');
  }
  for (const el of stage.querySelectorAll('*')) P(el, 'pointermove', 30, 30);
  for (const f of stage.querySelectorAll('form'))
    f.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  stage.firstElementChild?.dispatchEvent(
    new w.MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 20, clientY: 20 }),
  );
}
