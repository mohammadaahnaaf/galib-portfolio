// Run with: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { brickColumns, brickRows } from "./brick.ts";

const col = (area) => area.split(" / ")[1];

test("brick rows alternate n / n-1 and center every row", () => {
  // 6 columns, 3 per row: 3, then 2 shifted half a card, then a short row of 2 centered.
  assert.deepEqual(brickRows(7, 3).map(col), ["1", "3", "5", "2", "4", "2", "4"]);
  assert.deepEqual(brickRows(1, 4).map(col), ["4"]); // lone card centered on 8 columns
  assert.deepEqual(brickRows(2, 1), ["auto", "auto"]); // single column: no bricks
});

test("brick columns drop every other column by half a card", () => {
  // 2 columns: right column starts one half-row lower.
  assert.deepEqual(brickColumns(4, 2), ["1 / 1 / span 2 / span 2", "2 / 3 / span 2 / span 2", "3 / 1 / span 2 / span 2", "4 / 3 / span 2 / span 2"]);
  // 3 cards on a 5-column layout are centered: columns start at 3, 5, 7 of 10.
  assert.deepEqual(brickColumns(3, 5).map(col), ["3", "5", "7"]);
  // 8 cards on 5 columns: the short last row of 3 spreads to the outer and middle columns.
  assert.deepEqual(brickColumns(8, 5).slice(5), ["3 / 1 / span 2 / span 2", "3 / 5 / span 2 / span 2", "3 / 9 / span 2 / span 2"]);
});
