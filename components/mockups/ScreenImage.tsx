import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import type { ScreenId } from '@/content/projects';
import { Mockup } from './Mockup';

const EXTS = ['avif', 'webp', 'jpg', 'jpeg', 'png'] as const;
const cache = new Map<string, string | null>();

/**
 * Public URL of a project screen in public/projects/, preferring real
 * screenshots (avif/webp/jpg) over the PNGs rendered from the code mockups.
 * Read at build time (prerender), so it costs nothing at runtime.
 */
export function screenSrc(id: ScreenId): string | null {
  if (cache.has(id)) return cache.get(id)!;
  const dir = path.join(process.cwd(), 'public', 'projects');
  const ext = EXTS.find((e) => fs.existsSync(path.join(dir, `${id}.${e}`)));
  const src = ext ? `/projects/${id}.${ext}` : null;
  cache.set(id, src);
  return src;
}

/**
 * A project screen: optimised image (next/image → AVIF/WebP) when available,
 * otherwise the live code mockup.
 */
export function ScreenImage({
  id,
  alt,
  sizes,
  eager = false,
}: {
  id: ScreenId;
  alt: string;
  sizes: string;
  eager?: boolean;
}) {
  const src = screenSrc(id);
  if (!src) return <Mockup id={id} />;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      className="screen-img"
    />
  );
}
