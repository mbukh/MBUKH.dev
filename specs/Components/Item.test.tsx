import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import { Item } from '../../src/components/Item';

describe('Item', () => {
  test('opens only web links in a new tab', () => {
    const view = render(
      <>
        <Item title="Web" link={{ href: 'https://example.com', text: 'Web link' }} />
        <Item title="Email" link={{ href: 'mailto:someone@example.com', text: 'Email link' }} />
      </>,
    );

    expect(screen.getByRole('link', { name: 'Web link' }).getAttribute('target')).toBe('_blank');
    expect(screen.getByRole('link', { name: 'Email link' }).getAttribute('target')).toBeNull();

    view.unmount();
  });
});
