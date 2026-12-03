import { projectBySlug, type StoryCard } from '@/content/projects';

/**
 * The visual face of a project card. Sized in em (10px at a 218px-wide card)
 * so it stays crisp at any card size. Real screenshots will replace the code
 * mockups once they exist in public/projects/.
 */
export function CardFace({ card }: { card: StoryCard }) {
  const project = projectBySlug[card.project];
  return (
    <span className={`card-screen card-tint-${project.tint}`} aria-hidden="true">
      <span className="card-placeholder">
        <strong>{project.name}</strong>
        <span>{card.label}</span>
      </span>
    </span>
  );
}
