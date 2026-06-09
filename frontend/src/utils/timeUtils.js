// utils/timeUtils.js
// Time-formatting helpers shared across multiple components.

/**
 * Converts a raw number of seconds (as returned by videoEl.currentTime)
 * into a "HH:MM:SS" string.
 *
 * @param {number} timestamp  Floating-point seconds
 * @returns {string}          e.g. "01:23:45"
 */
export function formatTime(timestamp) {
  const seconds = Math.floor(timestamp);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  return [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    String(remainingSeconds).padStart(2, "0"),
  ].join(":");
}

/**
 * Converts a "HH:MM:SS" string back to total seconds (integer).
 * Used to seek the video element: videoEl.currentTime = formatDecimalTime(str)
 *
 * @param {string} time  "HH:MM:SS"
 * @returns {number}     total seconds
 */
export function formatDecimalTime(time) {
  if (!time) return 0;
  const [h, m, s] = time.split(":").map(Number);
  return h * 3600 + m * 60 + s;
}
