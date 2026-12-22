import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, setSystemTime, test } from 'bun:test';
import { Months } from '../../src/components/Months';

const countSquares = (path: Element) => path.getAttribute('d')!.split('M').length - 1;

const draw = (from: string, to?: string) => {
  const [calendar, worked] = render(<Months from={from} to={to} />).container.querySelectorAll('path');
  return { calendar: countSquares(calendar), worked: countSquares(worked), workedPath: worked.getAttribute('d')! };
};

describe('Months', () => {
  beforeEach(() => {
    setSystemTime(new Date(2026, 2, 15));
  });
  afterEach(() => {
    setSystemTime();
  });

  test('counts both the first and the last month', () => {
    const { calendar, worked } = draw('2023-10', '2025-01');

    expect(worked).toBe(16);
    // January 2021 to March 2026 is 63 months; later months are not drawn.
    expect(calendar).toBe(63);
  });

  test('runs an ongoing job up to the current month', () => {
    expect(draw('2025-01').worked).toBe(15);
  });

  test('puts years in rows and months in columns', () => {
    // October 2023: column 9, row 2, on a grid of 8 px steps.
    expect(draw('2023-10', '2023-10').workedPath.startsWith('M72 16')).toBe(true);
  });
});
