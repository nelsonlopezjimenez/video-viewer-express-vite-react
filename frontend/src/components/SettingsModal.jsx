// SettingsModal.jsx
//
// Controlled modal for playback and display settings.
// All values are lifted to the parent (App.jsx) — this component only reads
// from props and fires callbacks.  That pattern ("lifting state up") is the
// standard React approach for sharing state between sibling components.

import { useState, useEffect } from "react";

/**
 * Props:
 *   settings    { playbackRate, showDeprecatedVideos, bookmarkView }
 *   onSubmit    {function}  called with the new settings object on save
 */
export default function SettingsModal({ settings, onSubmit }) {
  // Local copy of settings — only committed to the parent when Submit is clicked
  const [local, setLocal] = useState(settings);

  // Keep local state in sync if the parent's settings object changes externally
  useEffect(() => {
    setLocal(settings);
  }, [settings]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLocal((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div
      className="modal fade"
      id="divModalSettings"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex="-1"
      aria-labelledby="divModalSettingsLabel"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="divModalSettingsLabel">Settings</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
          </div>

          <div className="modal-body">
            {/* Playback rate slider */}
            <div className="input-group mb-3">
              <span className="bi bi-speedometer text-secondary py-0 me-2" />
              <span className="text-white me-2">{local.playbackRate}x</span>
              <input
                type="range"
                name="playbackRate"
                min="0.25"
                max="4"
                step="0.25"
                className="form-range"
                value={local.playbackRate}
                onChange={handleChange}
              />
              <label className="ms-2">Playback Rate</label>
            </div>

            {/* Tabbed settings — Admin vs User */}
            <nav>
              <div className="nav nav-tabs mb-3" role="tablist">
                <button className="nav-link" data-bs-toggle="tab" data-bs-target="#nav-settings-admin" type="button">Admin</button>
                <button className="nav-link active" data-bs-toggle="tab" data-bs-target="#nav-settings-user" type="button">User</button>
              </div>
            </nav>

            <div className="tab-content">
              {/* Admin tab */}
              <div className="tab-pane fade" id="nav-settings-admin" role="tabpanel">
                <div className="form-check form-switch mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="inpShowDeprecatedVideos"
                    name="showDeprecatedVideos"
                    checked={local.showDeprecatedVideos}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="inpShowDeprecatedVideos">
                    Show Deprecated Videos
                  </label>
                </div>
              </div>

              {/* User tab */}
              <div className="tab-pane fade show active" id="nav-settings-user" role="tabpanel">
                <div className="d-inline-flex w-50 mb-3">
                  <select
                    className="form-select form-select-sm w-40"
                    name="bookmarkView"
                    value={local.bookmarkView}
                    onChange={handleChange}
                  >
                    <option value="all">All</option>
                    <option value="default">Default</option>
                    <option value="user">User</option>
                  </select>
                  <label className="ms-2">Bookmarks Shown</label>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <button
              type="button"
              className="btn btn-primary"
              data-bs-dismiss="modal"
              onClick={() => onSubmit(local)}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
