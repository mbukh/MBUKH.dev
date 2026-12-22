import { PixelImage } from './PixelImage';

type ProjectProps = {
  year: string;
  link: { href: string; text: string };
  image?: string;
  description: string;
  points?: string[];
  tags: string[];
};

/** A ">_" prompt drawn with the same squares as the months, for a project that has no screen to show. */
const PROMPT = [
  [0, 0],
  [1, 1],
  [2, 2],
  [1, 3],
  [0, 4],
  [4, 4],
  [5, 4],
  [6, 4],
]
  .map(([x, y]) => `M${x * 8} ${y * 8}h6v6h-6z`)
  .join('');

/**
 * Renders a project led by its picture, as jobs are led by their dates.
 *
 * @param {string} props.year - When it was made, shown before the tags.
 * @param {Object} props.link - The project page, opened from both the picture and the name.
 * @param {string} [props.image] - The source URL of the screenshot. Without it, a command prompt is drawn. Optional.
 * @param {string} props.description - What it is, in one sentence.
 * @param {string[]} [props.points] - What is worth knowing about it. Optional.
 * @param {string[]} props.tags - The tags of the project.
 */
export const Project = ({ year, link, image, description, points, tags }: ProjectProps) => {
  return (
    <div className="mb-12 grid grid-cols-[8rem_1fr] gap-x-4 gap-y-2 text-pretty sm:grid-cols-[1fr_2fr] sm:grid-rows-[auto_1fr] sm:gap-x-6">
      {/* biome-ignore lint/a11y/useAnchorContent: repeats the title link below, so screen readers should find only that one. */}
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer"
        aria-hidden
        tabIndex={-1}
        className="mt-1 block bg-none p-0 sm:row-span-2 sm:mt-0"
      >
        {image ? (
          <PixelImage alt={link.text} src={image} loading="lazy" className="aspect-4/3 rounded-lg" />
        ) : (
          <span className="grid aspect-4/3 place-items-center rounded-lg bg-white/7">
            <svg aria-hidden viewBox="0 0 54 38" className="w-2/5 fill-shirt" shapeRendering="crispEdges">
              <path d={PROMPT} />
            </svg>
          </span>
        )}
      </a>
      <div>
        <div className="mb-1 text-lg">
          <a href={link.href} target="_blank" rel="noreferrer">
            {link.text}
          </a>
        </div>
        <p>{description}</p>
      </div>
      <div className="col-span-2 sm:col-span-1 sm:col-start-2">
        {points && (
          <ul className="mb-2 list-outside space-y-1 pl-5 marker:text-secondary">
            {points.map(point => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <p className="pt-4 text-sm text-secondary">{[year, ...tags].join('\u00a0∙ ')}</p>
      </div>
    </div>
  );
};
