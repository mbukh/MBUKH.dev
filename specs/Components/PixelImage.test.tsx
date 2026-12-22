import { render, screen } from '@testing-library/react';
import { expect, test } from 'bun:test';
import { PixelImage } from '../../src/components/PixelImage';

test('PixelImage shows the alt text when the picture fails to load', () => {
  // happy-dom does not load pictures and reports an error instead.
  const view = render(<PixelImage src="/missing.png" alt="Preview" />);

  expect(screen.getByAltText('Preview').classList.contains('opacity-0')).toBe(false);

  view.unmount();
});
