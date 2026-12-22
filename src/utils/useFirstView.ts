import { useEffect, useRef, useState } from 'react';

/**
 * Tells when an element is scrolled to for the first time.
 * What is on screen when the page loads stays undefined, so nothing already visible gets hidden for an animation.
 */
export const useFirstView = <T extends Element>() => {
  const ref = useRef<T>(null);
  const [view, setView] = useState<'waiting' | 'seen'>();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          setView(current => current && 'seen');
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          setView('waiting');
        }
      },
      // Wait until it is a bit above the bottom edge, where people actually look.
      { rootMargin: '0px 0px -15%' },
    );

    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return [ref, view] as const;
};
