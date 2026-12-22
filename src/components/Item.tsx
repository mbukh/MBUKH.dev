import { cn } from '../utils/cn';
import { Months } from './Months';
import { PixelImage } from './PixelImage';

type ItemProps = {
  title: string;
  description?: React.ReactNode;
  tags?: string[];
  link?: { href: string; text: string };
  image?: { src: string; alt?: string; width?: number; height?: number };
  shortGutter?: boolean;
  bigImage?: boolean;
  months?: { from: string; to?: string };
};

/**
 * Renders an item with a title, optional description, tags, link, and image.
 *
 * @param {Object} props - The component props.
 * @param {string} props.title - The title of the item.
 * @param {string} [props.description] - The description of the item. Optional.
 * @param {string[]} [props.tags] - The tags of the item. Optional.
 * @param {Object} [props.link] - The link of the item. Optional.
 * @param {string} props.link.href - The URL of the link.
 * @param {string} props.link.text - The text of the link.
 * @param {Object} [props.image] - The image of the item. Optional.
 * @param {string} props.image.src - The source URL of the image.
 * @param {string} [props.image.alt] - The alt text of the image. Defaults to link text or title. Optional.
 * @param {number} [props.image.width] - The natural width, so the browser reserves the space before loading. Optional.
 * @param {number} [props.image.height] - The natural height. Optional.
 * @param {boolean} [props.shortGutter=false] - Whether to use the short gutter. Defaults to false.
 * @param {boolean} [props.bigImage=false] - Shows the image as a large linked preview instead of a small logo. Defaults to false.
 * @param {Object} [props.months] - The first and last month (YYYY-MM) to draw as pixels. Optional.
 */
export const Item = ({
  title,
  description,
  tags,
  link,
  image,
  shortGutter = false,
  bigImage = false,
  months,
}: ItemProps) => {
  const hasImage = image && image.src.length > 0;
  const hasLink = link && link.href.length > 0 && link.text && link.text.length > 0;
  const imageAlt = image?.alt || link?.text || title;
  const linkText = link?.text;
  const isWebLink = link?.href.startsWith('http');
  const hasDescription = description && (typeof description === 'string' ? description.length > 0 : true);
  const hasTags = tags && tags.length > 0;

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-3 sm:grid-cols-4 sm:gap-6',
        shortGutter ? 'mb-8' : 'mb-12',
        !hasLink && 'sm:items-baseline',
      )}
    >
      <div className="flex items-center gap-3 sm:col-span-1 sm:flex-wrap sm:content-start">
        <p className="mr-auto text-lg/7 font-semibold text-secondary sm:w-full sm:text-base sm:font-normal">{title}</p>
        {months && <Months {...months} />}
        {hasImage && !bigImage && (
          <img alt={imageAlt} src={image.src} className="size-10 rounded-lg bg-white/10 object-cover sm:size-12" />
        )}
      </div>
      <div className="sm:col-span-3">
        {hasImage && bigImage && (
          <a href={link?.href} target="_blank" rel="noreferrer" aria-hidden tabIndex={-1} className="bg-none p-0">
            <PixelImage
              alt={imageAlt}
              src={image.src}
              width={image.width}
              height={image.height}
              loading="lazy"
              className="mb-4 rounded-lg sm:max-w-md"
            />
          </a>
        )}

        {hasLink && (
          <div className="mb-1 text-lg">
            <a href={link.href} target={isWebLink ? '_blank' : undefined} rel="noreferrer">
              {linkText}
            </a>
          </div>
        )}
        {hasDescription && (
          <div className="mb-6">
            {typeof description === 'string' ? (
              <p className="text-base text-pretty">{description}</p>
            ) : (
              <div className="space-y-2">{description}</div>
            )}
          </div>
        )}
        {hasTags && <p className="text-sm text-secondary">{tags.join('\u00a0∙ ')}</p>}
      </div>
    </div>
  );
};
