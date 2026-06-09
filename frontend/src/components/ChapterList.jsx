// ChapterList.jsx
//
// Renders the scrollable chapter list in the right sidebar.
// Receives all chapter data via props and calls back to the parent
// (App.jsx) when the user seeks, edits, or deletes a chapter.
//
// Notice there is no local state here — this is a purely presentational
// component. Keeping it stateless makes it easy to test and reuse.

import _ from "lodash";

// Icon class → Bootstrap text-color class mapping
const ICON_COLOR = {
  "bi-bookmark":       "text-secondary",
  "bi-bookmark-check": "text-success",
  "bi-bookmark-heart": "text-danger",
  "bi-bookmark-star":  "text-warning",
  "bi-bookmark-plus":  "text-info",
  "bi-bookmark-x":     "text-primary",
  "bi-pause-circle":   "text-cyan",
};

/**
 * Props:
 *   video       {object}    The currently loaded video document
 *   onSeek      {function}  onSeek(timeString) — seeks the video
 *   onEdit      {function}  onEdit(chapter)   — opens the chapter form in edit mode
 *   onDelete    {function}  onDelete(chapter) — removes the chapter
 */
export default function ChapterList({ video, onSeek, onEdit, onDelete }) {
  if (!video) {
    return (
      <div className="text-secondary small ms-2 mt-2">No video loaded.</div>
    );
  }

  // Sort chapters by time before rendering (same behaviour as the original app)
  const sorted = _.sortBy(video.chapters, "time");

  return (
    <div
      id="divVideoChapters"
      className="list-group list-group-flush bg-transparent vh-custom py-0 overflow-y-auto"
    >
      {sorted.map((chapter) => {
        const iconClass = chapter.icon || "bi-bookmark";
        const color = ICON_COLOR[iconClass] || "text-secondary";

        return (
          <div key={chapter.id} className="row g-0">
            {/* Chapter title + timestamp — clicking seeks to that point */}
            <div className="col-sm-10dot5 hstack px-0">
              <div
                className="list-group-item border-0 py-0 px-1 bg-transparent text-secondary pe-0 small"
                style={{ cursor: "pointer" }}
                onClick={() => onSeek(chapter.time)}
              >
                <span className={`bi ${iconClass} me-1 ${color} fs-6`} />
                {chapter.title} — {chapter.time}
              </div>

              {/* Note indicator — clicking opens the chapter for editing */}
              {chapter.notes && (
                <span
                  className="bi bi-file-text text-warning mx-1"
                  style={{ cursor: "pointer" }}
                  onClick={() => onEdit(chapter)}
                />
              )}
            </div>

            {/* Edit and delete controls */}
            <div className="col-sm-1 d-inline-flex">
              <div
                className="list-group-item border-0 py-0 bg-transparent text-secondary bi bi-pencil-square small px-0 me-2"
                style={{ cursor: "pointer" }}
                data-bs-toggle="offcanvas"
                data-bs-target="#setChapter"
                onClick={() => onEdit(chapter)}
              />
              <div
                className="list-group-item border-0 py-0 bg-transparent text-danger bi bi-x-circle small px-0"
                style={{ cursor: "pointer" }}
                onClick={() => onDelete(chapter)}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
