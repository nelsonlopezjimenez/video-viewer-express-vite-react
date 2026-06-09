// WatchedDropdown.jsx
//
// Renders the "Watched" navbar dropdown showing the 15 most-recently watched
// videos with a progress meter (last position / total duration).
//
// moment.js is used here for human-readable dates — the same library that was
// used in the original vanilla JS code.

import moment from "moment";
import { filenameTitle } from "../utils/videoUtils";
import { formatDecimalTime } from "../utils/timeUtils";

/**
 * Props:
 *   videos       {array}     full video catalog (to look up titles)
 *   watched      {array}     [{ id, lastPlayedTime, duration, dateTime }, ...]
 *   onLoad       {function}  onLoad(videoNumericId) — select + play
 *   onDelete     {function}  onDelete(videoNumericId)
 *   onClearAll   {function}  clears the watched list
 */
export default function WatchedDropdown({ videos, watched, onLoad, onDelete, onClearAll }) {
  // Show the most recent first (the array is append-only, so reverse it)
  const reversed = [...watched].reverse();

  return (
    <div className="dropdown ms-2">
      <button
        className="btn btn-sm dropdown-toggle text-secondary py-0 border-0"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        Watched
      </button>
      <ul id="ulRecentlyWatched" className="dropdown-menu">
        <li>
          <div className="dropdown-header py-1 small">Most Recently Watched</div>
        </li>

        {reversed.map((entry) => {
          const video = videos.find((v) => v.id === entry.id);
          if (!video) return null;
          const title = filenameTitle(video.file);

          // Build progress meter values (convert "HH:MM:SS" → seconds)
          const maxSec = entry.duration ? formatDecimalTime(entry.duration) : 0;
          const valSec = entry.lastPlayedTime ? formatDecimalTime(entry.lastPlayedTime) : 0;

          return (
            <li key={entry.id} className="hstack">
              {/* Click the title to load the video */}
              <a
                className="dropdown-item py-0 small bi bi-eye me-1"
                href="#"
                onClick={(e) => { e.preventDefault(); onLoad(entry.id); }}
              >
                {" "}{title}
              </a>

              {/* Progress meter */}
              {maxSec > 0 && (
                <>
                  <meter min="0" max={maxSec} value={valSec} />
                  <span className="ms-1 me-2 small">{entry.duration}</span>
                </>
              )}

              {/* Last-watched date */}
              {entry.dateTime && (
                <span className="text-success small fst-italic me-2">
                  {moment(entry.dateTime).format("MMM/D/YY")}
                </span>
              )}

              {/* Remove from list */}
              <span
                className="bi bi-x-circle text-danger small me-1"
                style={{ cursor: "pointer" }}
                onClick={() => onDelete(entry.id)}
              />
            </li>
          );
        })}

        <li><hr className="dropdown-divider my-1" /></li>
        <li>
          <div className="dropdown-header py-1 small">Reset Watched List</div>
        </li>
        <li>
          <a
            className="dropdown-item py-0 small bi bi-recycle ms-3"
            href="#"
            onClick={(e) => { e.preventDefault(); onClearAll(); }}
          >
            {" "}Recycle All
          </a>
        </li>
      </ul>
    </div>
  );
}
