/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Step 1: sort by start time
  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [currStart, currEnd] = ranges[0];

  for (let i = 1; i < ranges.length; i++) {
    const [nextStart, nextEnd] = ranges[i];

    // if overlap or gap less than threshold
    if (nextStart <= currEnd || nextStart - currEnd <= threshold) {
      currEnd = Math.max(currEnd, nextEnd);
    } else {
      merged.push([currStart, currEnd]);
      [currStart, currEnd] = [nextStart, nextEnd];
    }
  }

  merged.push([currStart, currEnd]);
  return merged;
};

module.exports = {
  mergeTimeRanges,
};
