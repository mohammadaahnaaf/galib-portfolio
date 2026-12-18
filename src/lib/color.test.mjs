import { test } from "node:test";
import assert from "node:assert/strict";
import { textOn } from "./color.ts";

test("textOn picks the readable text color", () => {
  assert.equal(textOn("#ffffff"), "#000");
  assert.equal(textOn("#000000"), "#fff");
  assert.equal(textOn("#ff7a4d"), "#000"); // accent
  assert.equal(textOn("#317570"), "#fff"); // dark teal
  assert.equal(textOn("#01fdfd"), "#000"); // cyan
});
