import type { Pastel } from './profile';

/** 3D objects that live in the manifesto track (rendered by the global WebGL canvas). */
export type ObjectKind = 'keycap' | 'pearl' | 'cursor' | 'ball' | 'braces';

/** One element of the horizontal manifesto track. Sizes are in em of --mfs. */
export type Segment =
  | { t: 'intro' }
  | { t: 'word'; text: string; muted?: boolean }
  | { t: 'object'; object: ObjectKind; size: number; rotate: number }
  | { t: 'label'; text: string; color: Pastel; rotate: number }
  | { t: 'stack' }
  | { t: 'sparkle'; size: number }
  | { t: 'spacer' };

/** Read by screen readers instead of the decorative track. */
export const manifestoSentence =
  'Designing interfaces that move people. Front-end developer based in Jember, open to work. Crafting fast and accessible web experiences. Every pixel, from sketch in Figma to production, built with Next.js, React, Tailwind and care for products people actually use.';

export const manifestoIntro = {
  lines: [
    [
      { text: 'Designing', muted: true },
      { text: 'interfaces', muted: false },
    ],
    [
      { text: 'that', muted: false },
      { text: 'move', muted: false },
      { text: 'people.', muted: true },
    ],
  ],
  labels: [
    { text: 'front-end developer', color: 'peach' as Pastel, rotate: -6, pos: 'a' },
    { text: 'based in Jember', color: 'lemon' as Pastel, rotate: -4, pos: 'b' },
    { text: 'open to work', color: 'mint' as Pastel, rotate: 4, pos: 'c' },
  ],
};

const w = (text: string, muted = false): Segment => ({ t: 'word', text, muted });

export const manifestoTrack: Segment[] = [
  { t: 'intro' },
  { t: 'object', object: 'keycap', size: 1.25, rotate: -12 },
  w('Crafting', true),
  { t: 'stack' },
  w('web'),
  w('experiences.'),
  { t: 'sparkle', size: 0.34 },
  { t: 'object', object: 'pearl', size: 0.8, rotate: 0 },
  w('Every'),
  w('pixel'),
  w('—', true),
  w('from', true),
  w('sketch', true),
  { t: 'label', text: 'Figma', color: 'sky', rotate: -8 },
  { t: 'object', object: 'cursor', size: 1.05, rotate: 10 },
  { t: 'object', object: 'ball', size: 0.5, rotate: 0 },
  { t: 'sparkle', size: 0.34 },
  { t: 'label', text: 'to production', color: 'lavender', rotate: 3 },
  w('built', true),
  w('with', true),
  { t: 'label', text: 'Next.js', color: 'mint', rotate: -10 },
  { t: 'object', object: 'braces', size: 1.05, rotate: -8 },
  w('React,'),
  w('Tailwind'),
  w('and', true),
  w('care'),
  w('for', true),
  w('products'),
  w('people'),
  w('actually', true),
  w('use.'),
  { t: 'spacer' },
];
