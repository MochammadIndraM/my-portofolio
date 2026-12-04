import type { StoryCard } from '@/content/projects';
import { ScreenImage } from '@/components/mockups/ScreenImage';

/**
 * The visual face of a project card: the screen image from public/projects/
 * (rendered from the code mockups, or a real screenshot once provided),
 * falling back to the live code mockup. Decorative inside the card link,
 * which carries its own accessible name.
 */
export function CardFace({ card, eager = false }: { card: StoryCard; eager?: boolean }) {
  return (
    <span className="card-screen" aria-hidden="true">
      <ScreenImage id={card.screen} alt="" sizes="(max-width: 819px) 34vw, 280px" eager={eager} />
    </span>
  );
}
