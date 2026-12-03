import { LOGO_CELL, LOGO_RADIUS, LOGO_SIZE, logoCells } from '@/lib/brand/logo';

const cells = logoCells();

/** Pixel "IM" monogram. Colours come from --logo-box / --logo-fg (light and dark nav). */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${LOGO_SIZE} ${LOGO_SIZE}`}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect className="logo-box" width={LOGO_SIZE} height={LOGO_SIZE} rx={LOGO_RADIUS} />
      <g className="logo-px" shapeRendering="crispEdges">
        {cells.map((c) => (
          <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={LOGO_CELL} height={LOGO_CELL} />
        ))}
      </g>
    </svg>
  );
}
