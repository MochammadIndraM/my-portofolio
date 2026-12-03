/**
 * Bridge between the motion engine (DOM, layout maths) and the global WebGL
 * canvas (React Three Fiber). The engine writes where each 3D object must be
 * drawn; the canvas reads it in the same frame. No layout is read per frame.
 */

export interface ViewRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ViewState {
  visible: boolean;
  /** Full (virtual) rect of the view in viewport CSS px — may be larger than the screen. */
  rect: ViewRect;
  /** Optional clip in viewport px (e.g. the laptop panel window). */
  clip: ViewRect | null;
  /** 0..1 black overlay (laptop zoom blackout). */
  dim: number;
  /** Object-specific animation values. */
  yaw: number;
  pitch: number;
  roll: number;
  scale: number;
}

export const views = new Map<string, ViewState>();

export function viewState(id: string): ViewState {
  let v = views.get(id);
  if (!v) {
    v = {
      visible: false,
      rect: { x: 0, y: 0, w: 1, h: 1 },
      clip: null,
      dim: 0,
      yaw: 0,
      pitch: 0,
      roll: 0,
      scale: 1,
    };
    views.set(id, v);
  }
  return v;
}

type Renderer = (now: number) => void;
let renderer: Renderer | null = null;
const readyFns = new Set<() => void>();

/** Registered by the canvas once three.js is loaded. */
export function setRenderer(fn: Renderer | null) {
  renderer = fn;
  if (fn) readyFns.forEach((f) => f());
}

export function getRenderer() {
  return renderer;
}

export function onRendererReady(fn: () => void) {
  readyFns.add(fn);
  if (renderer) fn();
  return () => readyFns.delete(fn);
}

export const anyViewVisible = () => {
  for (const v of views.values()) if (v.visible) return true;
  return false;
};
