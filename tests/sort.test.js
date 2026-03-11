const { sort } = require("../src/sort");

// ─── Tiny test runner ──────────────────────────────────────────────────────
let passed = 0;
let failed = 0;

function expect(label, actual, expected) {
  if (actual === expected) {
    console.log(`  ✅  ${label}`);
    passed++;
  } else {
    console.error(`  ❌  ${label}`);
    console.error(`       expected : ${expected}`);
    console.error(`       received : ${actual}`);
    failed++;
  }
}

function expectThrows(label, fn) {
  try {
    fn();
    console.error(`  ❌  ${label} — expected an error but none was thrown`);
    failed++;
  } catch {
    console.log(`  ✅  ${label} (threw as expected)`);
    passed++;
  }
}

function section(title) {
  console.log(`\n── ${title} ${"─".repeat(50 - title.length)}`);
}

// ─── Tests ─────────────────────────────────────────────────────────────────

section("STANDARD packages");
expect("Small light package",              sort(10,  10,  10,  5),  "STANDARD");
expect("Just under volume threshold",      sort(99,  99,  99,  19), "STANDARD");
expect("Dimension just under 150 cm",      sort(149,  1,   1,  1),  "STANDARD");
expect("All dimensions at 1 cm, 1 kg",     sort(1,    1,   1,  1),  "STANDARD");

section("SPECIAL — heavy only");
expect("Exactly 20 kg, tiny box",          sort(10, 10, 10, 20),    "SPECIAL");
expect("Very heavy, tiny box",             sort(10, 10, 10, 100),   "SPECIAL");
expect("19.999... kg rounds down (19 kg)", sort(10, 10, 10, 19),    "STANDARD");

section("SPECIAL — bulky only (volume)");
expect("Exactly 1,000,000 cm³, light",     sort(100, 100, 100, 5),  "SPECIAL");
expect("Over volume threshold, light",     sort(200, 100, 100, 5),  "SPECIAL");

section("SPECIAL — bulky only (dimension)");
expect("Width exactly 150 cm",             sort(150,  1,   1,  1),  "SPECIAL");
expect("Height exactly 150 cm",            sort(1,  150,   1,  1),  "SPECIAL");
expect("Length exactly 150 cm",            sort(1,    1, 150,  1),  "SPECIAL");
expect("One dimension > 150 cm",           sort(200,  1,   1,  1),  "SPECIAL");

section("REJECTED — bulky AND heavy");
expect("Exactly at both thresholds",       sort(100, 100, 100, 20), "REJECTED");
expect("Bulky by dimension + heavy",       sort(150,  1,   1, 20),  "REJECTED");
expect("Massively oversized + heavy",      sort(200, 200, 200, 50), "REJECTED");
expect("High volume + very heavy",         sort(500, 500, 500, 99), "REJECTED");

section("Input validation");
expectThrows("Negative width",          () => sort(-1,  10, 10, 5));
expectThrows("Negative height",         () => sort(10,  -1, 10, 5));
expectThrows("Negative length",         () => sort(10,  10, -1, 5));
expectThrows("Negative mass",           () => sort(10,  10, 10, -5));
expectThrows("Zero width",              () => sort(0,   10, 10, 5));
expectThrows("Zero mass",               () => sort(10,  10, 10, 0));
expectThrows("String width",            () => sort("a", 10, 10, 5));
expectThrows("Undefined height",        () => sort(10, undefined, 10, 5));
expectThrows("NaN length",              () => sort(10, 10, NaN, 5));

// ─── Summary ───────────────────────────────────────────────────────────────
console.log(`\n${"═".repeat(54)}`);
console.log(`  Total : ${passed + failed}  |  ✅ Passed : ${passed}  |  ❌ Failed : ${failed}`);
console.log(`${"═".repeat(54)}\n`);

if (failed > 0) process.exit(1);
