import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import { useFirstView } from '../../src/utils/useFirstView';

const Probe = () => {
  const [ref, view] = useFirstView<HTMLDivElement>();
  return <div ref={ref} data-view={view} />;
};

describe('useFirstView', () => {
  const original = globalThis.IntersectionObserver;
  let scrollTo: (top: number) => void;

  beforeEach(() => {
    globalThis.IntersectionObserver = class {
      constructor(callback: IntersectionObserverCallback) {
        scrollTo = top =>
          act(() =>
            callback(
              [{ isIntersecting: top < window.innerHeight, boundingClientRect: { top } } as IntersectionObserverEntry],
              this as unknown as IntersectionObserver,
            ),
          );
      }
      observe() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver;
  });
  afterEach(() => {
    globalThis.IntersectionObserver = original;
  });

  test('waits below the screen until it is scrolled to', () => {
    const view = render(<Probe />);
    const probe = view.container.firstElementChild!;

    scrollTo(window.innerHeight + 500);
    expect(probe.getAttribute('data-view')).toBe('waiting');
    scrollTo(100);
    expect(probe.getAttribute('data-view')).toBe('seen');

    view.unmount();
  });

  test('never hides what is on screen when the page loads', () => {
    const view = render(<Probe />);

    scrollTo(100);
    expect(view.container.firstElementChild!.getAttribute('data-view')).toBeNull();

    view.unmount();
  });
});
