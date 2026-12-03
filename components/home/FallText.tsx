import { Fragment, type CSSProperties } from 'react';

/**
 * Text whose characters "fall" into place (opacity 0, translateY 0.55em,
 * rotate 14° from the bottom-left corner → rest in 0.5s, 35ms apart).
 * Characters are aria-hidden; the readable text is provided by the parent.
 * Words stay unbreakable groups so lines never wrap mid-word.
 */
export function FallText({ text, start = 0 }: { text: string; start?: number }) {
  let i = start;
  const words = text.split(' ');
  return (
    <>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="fall-word">
            {[...w].map((c, ci) => (
              <span key={ci} className="fall-ch" style={{ '--ci': i++ } as CSSProperties}>
                {c}
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}
