const FIRST_YEAR = 2021;
const CELL = 6;
const STEP = 8;

const toIndex = (month: string) => {
  const [year, monthOfYear] = month.split('-').map(Number);
  return (year - FIRST_YEAR) * 12 + monthOfYear - 1;
};

const toPath = (indexes: number[]) =>
  indexes.map(i => `M${(i % 12) * STEP} ${Math.floor(i / 12) * STEP}h${CELL}v${CELL}h-${CELL}z`).join('');

/**
 * Draws the months of a job as pixels: one square per month, one row per year, up to the current month.
 *
 * @param {string} props.from - The first month, as YYYY-MM.
 * @param {string} [props.to] - The last month, as YYYY-MM. Defaults to the current month.
 */
export const Months = ({ from, to }: { from: string; to?: string }) => {
  const now = new Date();
  const current = (now.getFullYear() - FIRST_YEAR) * 12 + now.getMonth();
  const all = Array.from({ length: current + 1 }, (_, i) => i);
  const isWorked = (i: number) => i >= toIndex(from) && i <= (to ? toIndex(to) : current);
  const width = 12 * STEP - (STEP - CELL);
  const height = Math.ceil(all.length / 12) * STEP - (STEP - CELL);

  return (
    <svg
      aria-hidden
      className="shrink-0"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
    >
      <path className="fill-white/10" d={toPath(all.filter(i => !isWorked(i)))} />
      <path className="fill-shirt" d={toPath(all.filter(isWorked))} />
    </svg>
  );
};
