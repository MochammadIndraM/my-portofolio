import { computeScale, readViewport, type Scale } from './scale';

/**
 * Shared viewport/scale state (client only). Measures once on start and on
 * resize (rAF-debounced) and notifies subscribers such as the motion engine.
 *
 * The same PRD formulas are defined in CSS on :root (100vw / 100svh based), so
 * the browser keeps the custom properties in sync by itself. Writing them again
 * from JS would only force a full-document relayout (≈200 ms on load).
 */

let current: Scale | null = null;
let probe: HTMLDivElement | null = null;
let started = false;
let raf = 0;
const subscribers = new Set<(s: Scale) => void>();

function measure() {
  const { W, H } = readViewport(probe);
  if (current && current.W === W && Math.abs(current.H - H) < 0.5) return;
  current = computeScale(W, H);
  subscribers.forEach((fn) => fn(current!));
}

function onResize() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(measure);
}

export function startViewport() {
  if (started) return;
  started = true;
  probe = document.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText =
    'position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
  document.body.appendChild(probe);
  measure();
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onResize);
}

export function getScale(): Scale {
  if (!current) {
    if (!started) startViewport();
    else measure();
  }
  return current!;
}

export function onScale(fn: (s: Scale) => void) {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}
