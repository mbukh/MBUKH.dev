import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import { Project } from '../../src/components/Project';

const link = { href: 'https://example.com', text: 'Project' };

describe('Project', () => {
  test('links the picture to the project', () => {
    const view = render(<Project year="2023" link={link} image="/a.jpg" description="Text" tags={['JS']} />);

    expect(view.container.querySelector('img')?.closest('a')?.getAttribute('href')).toBe('https://example.com');
    // The picture repeats the title link, so assistive tech should find only one.
    expect(screen.getAllByRole('link')).toHaveLength(1);

    view.unmount();
  });

  test('draws a prompt when there is no picture', () => {
    const view = render(<Project year="2023" link={link} description="Text" tags={['CLI']} />);

    expect(view.container.querySelector('img')).toBeNull();
    expect(view.container.querySelector('a svg')).not.toBeNull();

    view.unmount();
  });
});
