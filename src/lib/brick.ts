// Placement for the brick galleries. The grid has 2n columns and every card spans 2,
// so cards can sit half a card apart. Each function returns one CSS `grid-area` per card.

/** Horizontal brick: rows alternate n and n-1 cards; every row, including a short last one, is centered. */
export function brickRows(count: number, n: number): string[] {
  if (n === 1) return Array(count).fill("auto");
  const areas: string[] = [];
  for (let row = 0; areas.length < count; row++) {
    const inRow = Math.min(row % 2 ? n - 1 : n, count - areas.length);
    for (let k = 0; k < inRow; k++) areas.push(`auto / ${n - inRow + 1 + 2 * k} / auto / span 2`);
  }
  return areas;
}

/**
 * Vertical brick: n columns, every other column dropped by half a card.
 * Each card spans two half-height rows. Fewer than n cards are centered side by side;
 * a short last row is spread evenly over the columns, so it stays centered and on the column grid.
 */
export function brickColumns(count: number, n: number): string[] {
  const offset = Math.max(n - count, 0);
  const full = count > n ? count - (count % n) : count;
  const rest = count - full;
  return Array.from({ length: count }, (_, i) => {
    const k = i % n;
    const col = i < full ? k : rest === 1 ? Math.floor((n - 1) / 2) : Math.round((k * (n - 1)) / (rest - 1));
    const row = 2 * Math.floor(i / n) + 1 + (col % 2);
    return `${row} / ${2 * col + 1 + offset} / span 2 / span 2`;
  });
}
