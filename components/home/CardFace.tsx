import type { StoryCard } from '@/content/projects';
import { Mockup } from '@/components/mockups/Mockup';

/**
 * The visual face of a project card: a code-built UI mockup sized in em
 * (10px at a 218px-wide card), so it stays crisp at any card size. Real
 * screenshots will replace the mockups once they exist in public/projects/.
 */
export function CardFace({ card }: { card: StoryCard }) {
  return (
    <span className="card-screen" aria-hidden="true">
      <Mockup id={card.screen} />
    </span>
  );
}
