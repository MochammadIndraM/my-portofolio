import type { CSSProperties } from 'react';
import {
  manifestoIntro,
  manifestoSentence,
  manifestoTrack,
  type Segment,
} from '@/content/manifesto';
import { ObjectPoster } from './ObjectPoster';
import { FallText } from './FallText';

function Seg({ seg, i }: { seg: Segment; i: number }) {
  switch (seg.t) {
    case 'intro':
      return (
        <span className="mf-item mf-intro" data-mf={i}>
          {manifestoIntro.lines.map((line, li) => (
            <span key={li} className="mf-intro-line">
              {line.map((w, wi) => (
                <span key={wi} className={`mf-word${w.muted ? ' mf-muted' : ''}`}>
                  <FallText text={w.text} />
                </span>
              ))}
            </span>
          ))}
          {manifestoIntro.labels.map((l) => (
            <span
              key={l.text}
              className={`mf-pop mf-mini mf-mini-${l.pos} sticker bg-pastel-${l.color}`}
              style={{ '--r': `${l.rotate}deg` } as CSSProperties}
            >
              {l.text}
            </span>
          ))}
        </span>
      );
    case 'word':
      return (
        <span className={`mf-item mf-word${seg.muted ? ' mf-muted' : ''}`} data-mf={i}>
          <FallText text={seg.text} />
        </span>
      );
    case 'label':
      return (
        <span
          className={`mf-item mf-pop mf-label sticker bg-pastel-${seg.color}`}
          data-mf={i}
          style={{ '--r': `${seg.rotate}deg` } as CSSProperties}
        >
          {seg.text}
        </span>
      );
    case 'stack':
      return (
        <span className="mf-item mf-stack" data-mf={i}>
          <span
            className="mf-pop mf-label sticker bg-pastel-peach mf-fast"
            style={{ '--r': '-8deg' } as CSSProperties}
          >
            fast
            <span className="mf-dot" />
          </span>
          <span
            className="mf-pop mf-mini sticker bg-pastel-lavender"
            style={{ '--r': '6deg' } as CSSProperties}
          >
            and accessible
          </span>
        </span>
      );
    case 'sparkle':
      return (
        <span
          className="mf-item mf-pop mf-sparkle"
          data-mf={i}
          style={{ '--s': seg.size, '--r': '0deg' } as CSSProperties}
        >
          <svg viewBox="0 0 24 24">
            <path d="M12 0c.7 6.6 4.9 10.9 12 12-7.1 1.1-11.3 5.4-12 12-.7-6.6-4.9-10.9-12-12C7.1 10.9 11.3 6.6 12 0Z" />
          </svg>
        </span>
      );
    case 'object':
      return (
        <span
          className={`mf-item mf-pop mf-object mf-object-${seg.object}`}
          data-mf={i}
          data-object={seg.object}
          style={{ '--s': seg.size, '--r': `${seg.rotate}deg` } as CSSProperties}
        >
          <ObjectPoster kind={seg.object} />
        </span>
      );
    case 'spacer':
      return <span className="mf-item mf-spacer" data-mf={i} />;
  }
}

/** #manifesto (dark, 600vh in motion mode): one line slides sideways; wraps as a paragraph otherwise. */
export function Manifesto() {
  return (
    <section id="manifesto" className="manifesto on-dark" aria-labelledby="manifesto-title">
      <h2 id="manifesto-title" className="sr-only">
        Manifesto
      </h2>
      <p className="sr-only">{manifestoSentence}</p>
      <div className="mf-stage" data-offscreen-ok>
        <div className="mf-track" aria-hidden="true">
          {manifestoTrack.map((seg, i) => (
            <Seg key={i} seg={seg} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
