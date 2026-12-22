import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import { Collapse, CollapseContent, CollapseTrigger } from '../../src/components/Collapse';

describe('Collapse', () => {
  test('toggles from a button that reports its state', () => {
    const view = render(
      <Collapse>
        <CollapseTrigger>Toggle me</CollapseTrigger>
        <CollapseContent>Content</CollapseContent>
      </Collapse>,
    );
    const trigger = screen.getByRole('button', { name: 'Toggle me' });

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    view.unmount();
  });
});
