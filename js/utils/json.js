/**
 * Recursively counts the total number of keys in a JSON object or array.
 * @param {any} obj - The JSON structure to count keys in.
 * @returns {number} The total count of keys.
 */
export function countKeys(obj) {
  if (typeof obj !== 'object' || obj === null) return 0;
  let count = 0;
  if (Array.isArray(obj)) {
    for (const item of obj) count += countKeys(item);
  } else {
    for (const key in obj) {
      count++;
      count += countKeys(obj[key]);
    }
  }
  return count;
}

/**
 * Calculates the maximum depth of a JSON object or array.
 * @param {any} obj - The JSON structure to analyze.
 * @returns {number} The maximum depth.
 */
export function getDepth(obj) {
  if (typeof obj !== 'object' || obj === null) return 0;
  let max = 0;
  const values = Array.isArray(obj) ? obj : Object.values(obj);
  for (const v of values) {
    const d = getDepth(v);
    if (d > max) max = d;
  }
  return max + 1;
}

/**
 * Formats a size in bytes to a human-readable string (B or KB).
 * @param {number} bytes - The size in bytes.
 * @returns {string} The formatted size string.
 */
export function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  return (bytes / 1024).toFixed(1) + ' KB';
}
