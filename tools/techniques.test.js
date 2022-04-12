var assert = require("assert");
var Tech = require("./techniques.js");

// --- rate() ---

// A solved grid should rate as null (no steps needed)
var solvedGrid = [
  5,3,4,6,7,8,9,1,2,
  6,7,2,1,9,5,3,4,8,
  1,9,8,3,4,2,5,6,7,
  8,5,9,7,6,1,4,2,3,
  4,2,6,8,5,3,7,9,1,
  7,1,3,9,2,4,8,5,6,
  9,6,1,5,3,7,2,8,4,
  2,8,7,4,1,9,6,3,5,
  3,4,5,2,8,6,1,7,9
];

var rSolved = Tech.rate(solvedGrid.slice(), solvedGrid.slice());
assert.strictEqual(rSolved, 0, "solved grid should rate as 0 (no steps needed)");

// --- rate() with blanks ---

// A trivial puzzle: one cell blanked out (naked single)
var trivial = solvedGrid.slice();
trivial[0] = 0; // blank top-left
var rTrivial = Tech.rate(trivial, solvedGrid.slice());
assert.ok(rTrivial !== null, "one-blank puzzle should have a rating");
assert.ok(rTrivial >= 1 && rTrivial <= 12, "rating should be between 1 and 12, got " + rTrivial);

// --- nextHint() ---

var hintResult = Tech.nextHint(trivial);
assert.ok(hintResult !== null, "nextHint should find a step for a trivial puzzle");
assert.strictEqual(hintResult.digit, 5, "hint should find digit 5 for top-left");
assert.strictEqual(hintResult.index, 0, "hint should target index 0");
assert.ok(hintResult.tech >= 1, "hint should identify the technique used");

// A harder puzzle: two blanks
var twoBlanks = solvedGrid.slice();
twoBlanks[0] = 0;
twoBlanks[1] = 0;
var rTwo = Tech.rate(twoBlanks, solvedGrid.slice());
assert.ok(rTwo !== null, "two-blank puzzle should have a rating");

var hint2 = Tech.nextHint(twoBlanks);
assert.ok(hint2 !== null, "nextHint should find a step for two-blank puzzle");
assert.ok(hint2.digit >= 1 && hint2.digit <= 9, "digit should be 1-9");

// --- edge: empty puzzle is too hard for human techniques, returns -1 ---
var empty = new Array(81).fill(0);
var rEmpty = Tech.rate(empty, solvedGrid.slice());
assert.strictEqual(rEmpty, -1, "empty puzzle should be rated -1 (beyond human techniques)");

console.log("All Sudoku technique tests passed.");
