/**
 * Smarter Technology — Robotic Arm Package Dispatcher
 *
 * Dispatches packages to the correct stack based on volume and mass.
 *
 * Stacks:
 *  - STANDARD : not bulky and not heavy
 *  - SPECIAL  : bulky OR heavy (but not both)
 *  - REJECTED : bulky AND heavy
 *
 * Definitions:
 *  - Bulky : volume >= 1,000,000 cm³  OR  any single dimension >= 150 cm
 *  - Heavy : mass >= 20 kg
 *
 * @param {number} width  - Width in cm  (must be > 0)
 * @param {number} height - Height in cm (must be > 0)
 * @param {number} length - Length in cm (must be > 0)
 * @param {number} mass   - Mass in kg   (must be > 0)
 * @returns {"STANDARD"|"SPECIAL"|"REJECTED"}
 */
function sort(width, height, length, mass) {
  // --- Input validation ---
  const dims = { width, height, length, mass };
  for (const [name, value] of Object.entries(dims)) {
    if (typeof value !== "number" || isNaN(value)) {
      throw new TypeError(`"${name}" must be a number, got: ${typeof value}`);
    }
    if (value <= 0) {
      throw new RangeError(`"${name}" must be greater than 0, got: ${value}`);
    }
  }

  // --- Classification ---
  const volume  = width * height * length;
  const isBulky = volume >= 1_000_000 || width >= 150 || height >= 150 || length >= 150;
  const isHeavy = mass >= 20;

  // --- Dispatch ---
  if (isBulky && isHeavy) return "REJECTED";
  if (isBulky || isHeavy) return "SPECIAL";
  return "STANDARD";
}

module.exports = { sort };
