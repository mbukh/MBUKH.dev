import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils/cn';
import { useFirstView } from '../utils/useFirstView';

/** How many pixels wide the picture is at each step, before it turns sharp. */
const STEPS = [8, 16, 32];
const STEP_MS = 110;

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * An image that resolves from a few big pixels to the real picture when it first comes into view.
 *
 * @param {string} [props.className] - Sizes and places the picture, like on a plain image.
 */
export const PixelImage = ({ alt, className, ...image }: React.ComponentProps<'img'> & { alt: string }) => {
  const [ref, view] = useFirstView<HTMLSpanElement>();
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [step, setStep] = useState(() => (prefersStill() ? STEPS.length : 0));
  const isSharp = step >= STEPS.length;

  useEffect(() => {
    if (!isLoaded || isSharp) return;

    const canvas = canvasRef.current!;
    const source = imageRef.current!;
    canvas.width = STEPS[step];
    canvas.height = Math.round((STEPS[step] * source.naturalHeight) / source.naturalWidth);
    const context = canvas.getContext('2d');
    if (context) {
      context.imageSmoothingQuality = 'high';
      context.drawImage(source, 0, 0, canvas.width, canvas.height);
    }

    if (view === 'waiting') return;
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [isLoaded, isSharp, step, view]);

  return (
    <span ref={ref} className={cn('relative block overflow-hidden', className)}>
      <img
        {...image}
        alt={alt}
        ref={imageRef}
        onLoad={() => setIsLoaded(true)}
        onError={() => setStep(STEPS.length)}
        className={cn('block size-full object-cover', !isSharp && 'opacity-0 print:opacity-100')}
      />
      {!isSharp && (
        <canvas
          ref={canvasRef}
          aria-hidden
          className="absolute inset-0 size-full object-cover pixelated print:hidden"
        />
      )}
    </span>
  );
};
