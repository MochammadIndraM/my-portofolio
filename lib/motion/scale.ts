import { clamp } from './math.ts';

/**
 * Scale system from the PRD ("Sistem skala"). Computed on load and resize and
 * written to :root as CSS custom properties. globals.css carries an equivalent
 * pure-CSS fallback so the layout is right before (or without) JavaScript.
 */
export interface Scale {
  W: number;
  H: number;
  mobile: boolean;
  /** Design unit (flying cursor size). */
  u: number;
  /** Nav and edge spacing factor. */
  n: number;
  /** Hero headline font size. */
  hfs: number;
  /** Pixel icon size. */
  ic: number;
  /** Selected Work headline size. */
  pfs: number;
  /** Laptop panel word size. */
  sfs: number;
  /** Manifesto line size. */
  mfs: number;
  /** 3D laptop width. */
  lapw: number;
  /** Project card width. */
  cw: number;
  /** Nav height (86n). */
  navH: number;
}

/** Mobile layout applies when W < 820 && W < H × 1.1. Landscape phones use desktop. */
export const isMobileLayout = (W: number, H: number) => W < 820 && W < H * 1.1;

export function computeScale(W: number, H: number): Scale {
  const mobile = isMobileLayout(W, H);
  const u = Math.min(W / 1440, H / 800);
  const n = mobile ? Math.min(1, W / 560) : clamp(W / 1440, 0.62, 1.25);
  const hfs = mobile ? Math.min(W * 0.12, H * 0.09) : Math.min(W * 0.074, H * 0.135);
  const ic = hfs * 0.62;
  const pfs = mobile ? Math.min(W * 0.085, 40) : Math.min(W * 0.0335, H * 0.062);
  const sfs = mobile ? Math.min(W * 0.09, 44) : Math.min(W * 0.042, H * 0.078);
  const mfs = mobile ? Math.min(W * 0.11, H * 0.075) : Math.min(W * 0.05, H * 0.1);
  const lapw = mobile ? Math.min(W * 0.7, H * 0.36) : Math.min(W * 0.26, H * 0.4);
  const cw = mobile ? Math.min(W * 0.3, H * 0.2) : Math.min(W / 1440, H / 780) * 218;
  return { W, H, mobile, u, n, hfs, ic, pfs, sfs, mfs, lapw, cw, navH: 86 * n };
}

/**
 * Reads the viewport. W = innerWidth (as in the PRD, and matching CSS media
 * queries); H uses a 100svh probe so mobile URL-bar changes do not re-layout.
 */
export function readViewport(probe?: HTMLElement | null) {
  const W = window.innerWidth || document.documentElement.clientWidth;
  const h = probe ? probe.getBoundingClientRect().height : 0;
  const H = h > 0 ? h : window.innerHeight;
  return { W, H };
}

export function writeScaleVars(s: Scale, root: HTMLElement = document.documentElement) {
  const st = root.style;
  st.setProperty('--u', `${s.u}px`);
  st.setProperty('--n', `${s.n}px`);
  st.setProperty('--hfs', `${s.hfs}px`);
  st.setProperty('--ic', `${s.ic}px`);
  st.setProperty('--pfs', `${s.pfs}px`);
  st.setProperty('--sfs', `${s.sfs}px`);
  st.setProperty('--mfs', `${s.mfs}px`);
  st.setProperty('--lapw', `${s.lapw}px`);
  st.setProperty('--cw', `${s.cw}px`);
  root.dataset.layout = s.mobile ? 'mobile' : 'desktop';
}
