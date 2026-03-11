# 📦 Smarter Technology — Package Sorter

> Robotic arm dispatch function for Smarter Technology's automation factory.

---

## 🧩 Problem

A robotic arm must dispatch packages to the correct stack based on their **volume** and **mass**.

### Stacks

| Stack | Condition |
|------------|--------------------------------------------------|
| `STANDARD` | Not bulky **and** not heavy |
| `SPECIAL` | Bulky **or** heavy (but not both) |
| `REJECTED` | Bulky **and** heavy |

### Definitions

| Term | Criteria |
|--------|--------------------------------------------------|
| **Bulky** | Volume ≥ 1,000,000 cm³ **or** any dimension ≥ 150 cm |
| **Heavy** | Mass ≥ 20 kg |

---

## 🚀 Usage

```js
const { sort } = require("./src/sort");

sort(10,  10,  10,  5);   // → "STANDARD"  (small & light)
sort(10,  10,  10, 20);   // → "SPECIAL"   (heavy only)
sort(100, 100, 100, 5);   // → "SPECIAL"   (bulky only — 1,000,000 cm³)
sort(150,  1,   1,  1);   // → "SPECIAL"   (bulky only — dimension ≥ 150)
sort(100, 100, 100, 20);  // → "REJECTED"  (bulky AND heavy)
```

---

## 🏃 Running Tests

No external dependencies needed — uses plain Node.js.

```bash
npm test
```

Expected output:

```
── STANDARD packages ──────────────────────────────────
  ✅  Small light package
  ✅  Just under volume threshold
  ...

══════════════════════════════════════════════════════
  Total : 27  |  ✅ Passed : 27  |  ❌ Failed : 0
══════════════════════════════════════════════════════
```

---

## 📁 Project Structure

```
smarter-tech-package-sorter/
├── src/
│   └── sort.js          # Core dispatch logic
├── tests/
│   └── sort.test.js     # 27 test cases (no dependencies)
├── package.json
└── README.md
```

---

## ⚙️ Function Signature

```js
sort(width, height, length, mass)
```

| Parameter | Type | Unit | Constraint |
|-----------|--------|------|------------|
| `width` | number | cm | > 0 |
| `height` | number | cm | > 0 |
| `length` | number | cm | > 0 |
| `mass` | number | kg | > 0 |

Throws `TypeError` or `RangeError` for invalid inputs.

---

## 🧪 Test Coverage

| Category | Cases |
|----------------------|-------|
| STANDARD packages | 4 |
| SPECIAL (heavy only) | 3 |
| SPECIAL (bulky/vol) | 2 |
| SPECIAL (bulky/dim) | 4 |
| REJECTED | 4 |
| Input validation | 9 |
| **Total** | **27** |
