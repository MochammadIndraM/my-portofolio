import { PIXEL_ICONS, PIXEL_PALETTE, pixelRuns } from '@/content/pixel-icons';

/** 9×9 pixel icon, crisp at any size. Decorative (aria-hidden). */
export function PixelIcon({ index, className }: { index: number; className?: string }) {
  const icon = PIXEL_ICONS[index];
  return (
    <svg
      viewBox="0 0 9 9"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {pixelRuns(icon.rows).map((r) => (
        <rect
          key={`${r.x}-${r.y}`}
          x={r.x}
          y={r.y}
          width={r.w + 0.02}
          height={1.02}
          fill={PIXEL_PALETTE[r.c]}
        />
      ))}
    </svg>
  );
}
