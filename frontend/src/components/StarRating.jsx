// StarRating.jsx
//
// A "dumb" (presentational) component — it receives data via props and renders
// UI. It has no state of its own.  This is a common React pattern: keep
// components that only display data separate from components that manage state.

/**
 * Props:
 *   rating  {number|string}  0–5 in 0.5 increments
 *   small   {boolean}        renders at smaller font size (optional)
 */
export default function StarRating({ rating, small = false }) {
  const r = parseFloat(rating) || 0;
  const sizeClass = small ? "small" : "fs-6";

  // Build an array of 5 star icons based on the rating value
  const stars = [1, 2, 3, 4, 5].map((pos) => {
    let icon;
    if (r >= pos) {
      icon = "bi-star-fill";           // full star
    } else if (r >= pos - 0.5) {
      icon = "bi-star-half";           // half star
    } else {
      icon = "bi-star";                // empty star
    }
    // In JSX, className replaces the HTML attribute class
    return (
      <span key={pos} className={`bi ${icon} text-warning ${sizeClass} ps-1`} />
    );
  });

  return <span className="d-inline-flex">{stars}</span>;
}
