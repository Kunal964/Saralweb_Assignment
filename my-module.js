/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];

  // Step 1: sort by start time
  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = ranges[0];

  for (let i = 1; i < ranges.length; i++) {
    const next = ranges[i];
    const [currStart, currEnd] = current;
    const [nextStart, nextEnd] = next;

    // Check if overlapping or within threshold
    if (nextStart <= currEnd + threshold) {
      // Merge
      current = [currStart, Math.max(currEnd, nextEnd)];
    } else {
      // Push current and move to next
      merged.push(current);
      current = next;
    }
  }

  // Push last range
  merged.push(current);
  return merged;
};

module.exports = {
  mergeTimeRanges
};
