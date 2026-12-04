/**
 * Batched style writes for the motion loop: a value is only written when it
 * changed since the last frame, so idle elements cost nothing.
 */
export type StyleWriter = (
  el: HTMLElement | SVGElement | null | undefined,
  prop: string,
  value: string,
) => void;

export function createStyleWriter(): StyleWriter {
  const cache = new WeakMap<Element, Map<string, string>>();
  return (el, prop, value) => {
    if (!el) return;
    let c = cache.get(el);
    if (!c) {
      c = new Map();
      cache.set(el, c);
    }
    if (c.get(prop) === value) return;
    c.set(prop, value);
    if (value === '') el.style.removeProperty(prop);
    else el.style.setProperty(prop, value);
  };
}

export const px = (n: number) => `${Math.round(n * 100) / 100}px`;
export const num = (n: number, d = 3) => String(Math.round(n * 10 ** d) / 10 ** d);
