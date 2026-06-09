// ChapterForm.jsx
//
// The offcanvas panel that slides down from the top for adding or editing
// a chapter bookmark.
//
// Key React concepts demonstrated here:
//   • useEffect with dependencies — runs whenever `editingChapter` changes to
//     pre-populate the form fields when the user switches to edit mode.
//   • Controlled inputs — <input value={...} onChange={...}> keeps the React
//     state as the single source of truth for the form.
//   • useRef — we need the Bootstrap Offcanvas JS object (not React state) to
//     programmatically close the panel after submission.

import { useState, useEffect, useRef } from "react";
import { nameToIcon, iconToName } from "../utils/videoUtils";

const ICON_OPTIONS = [
  { name: "default",   icon: "bi-bookmark",       color: "text-secondary", label: "Default"       },
  { name: "check",     icon: "bi-bookmark-check", color: "text-success",   label: "Check/Validate" },
  { name: "favorite",  icon: "bi-bookmark-heart", color: "text-danger",    label: "Favorite"       },
  { name: "important", icon: "bi-bookmark-star",  color: "text-warning",   label: "Important"      },
  { name: "install",   icon: "bi-bookmark-plus",  color: "text-info",      label: "Install/Setup"  },
  { name: "issue",     icon: "bi-bookmark-x",     color: "text-primary",   label: "Issue"          },
];

const EMPTY_FORM = { title: "", time: "00:00:00", notes: "", iconName: "default" };

/**
 * Props:
 *   editingChapter  {object|null}  null = add mode, chapter object = edit mode
 *   currentTime     {string}       "HH:MM:SS" from the video player (for new chapters)
 *   onSubmit        {function}     onSubmit(chapterData, mode)  — parent handles DB save
 */
export default function ChapterForm({ editingChapter, currentTime, onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);

  // A ref gives direct access to the Bootstrap Offcanvas instance so we can
  // call .hide() after the user submits — no need to manage an "isOpen" flag.
  const offcanvasRef = useRef(null);

  // Runs whenever editingChapter changes.
  // When editing: pre-fill from the existing chapter.
  // When adding:  reset the form and set the time from the player.
  useEffect(() => {
    if (editingChapter) {
      setForm({
        title:    editingChapter.title    || "",
        time:     editingChapter.time     || "00:00:00",
        notes:    editingChapter.notes    || "",
        iconName: iconToName(editingChapter.icon),
      });
    } else {
      setForm({ ...EMPTY_FORM, time: currentTime || "00:00:00" });
    }
  }, [editingChapter, currentTime]);

  // Generic change handler — works for any input whose name matches a form key.
  // This pattern avoids writing a separate onChange for every field.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const { icon, iconColor } = nameToIcon(form.iconName);
    const chapterData = {
      id:        editingChapter?.id ?? Date.now(),
      title:     form.title,
      time:      form.time,
      icon,
      iconColor,
      notes:     form.notes,
    };
    onSubmit(chapterData, editingChapter ? "edit" : "add");

    // Close the Bootstrap offcanvas programmatically
    if (offcanvasRef.current) {
      const bsOffcanvas = window.bootstrap?.Offcanvas.getInstance(offcanvasRef.current)
        || new window.bootstrap.Offcanvas(offcanvasRef.current);
      bsOffcanvas.hide();
    }
  };

  return (
    <div
      className="offcanvas offcanvas-top py-0 setChapter"
      data-bs-backdrop="static"
      tabIndex="-1"
      id="setChapter"
      aria-labelledby="h5SetChpter"
      ref={offcanvasRef}
    >
      <div className="offcanvas-header py-1">
        <div className="offcanvas-title fs-6" id="h5SetChpter">
          {editingChapter ? "Edit Chapter" : "Add Chapter"}
        </div>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>

      <div className="offcanvas-body py-1">
        {/* Chapter title */}
        <div className="input-group mb-2">
          <span className="input-group-text py-0">Chapter</span>
          <input
            name="title"
            type="text"
            className="form-control form-control-sm py-0"
            placeholder="Enter chapter name."
            value={form.title}
            onChange={handleChange}
            autoFocus
          />
        </div>

        {/* Icon radio buttons */}
        <div className="d-inline-flex flex-wrap mb-2 gap-3">
          {ICON_OPTIONS.map((opt) => (
            <div key={opt.name} className="custom-control custom-radio custom-control-inline">
              <input
                type="radio"
                id={`radio-${opt.name}`}
                name="iconName"
                className="custom-control-input"
                value={opt.name}
                checked={form.iconName === opt.name}
                onChange={handleChange}
              />
              <label
                className={`custom-control-label bi ${opt.icon} ${opt.color}`}
                htmlFor={`radio-${opt.name}`}
              >
                {" "}{opt.label}
              </label>
            </div>
          ))}
        </div>

        <div className="row w-100">
          <div className="col-10">
            <div className="input-group mb-2">
              <span className="input-group-text">Notes</span>
              <textarea
                name="notes"
                className="form-control form-control-sm py-0"
                rows="4"
                placeholder="...optional"
                value={form.notes}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="col-2">
            <div className="input-group mb-2 w-90">
              <span className="input-group-text py-0">Time</span>
              <input
                name="time"
                type="text"
                className="form-control form-control-sm py-0"
                value={form.time}
                onChange={handleChange}
              />
            </div>
            <button
              className="btn btn-secondary py-0"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
