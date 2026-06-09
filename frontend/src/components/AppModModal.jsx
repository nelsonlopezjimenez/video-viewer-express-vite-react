// AppModModal.jsx
//
// Modal for adding a new App or NPM Module dependency entry to a video.
// type prop controls all the label text variations.

import { useState, useEffect } from "react";

const EMPTY = { name: "", version: "", isAvailable: false };

/**
 * Props:
 *   type       {"app"|"mod"}  drives label text
 *   videoTitle {string}
 *   onSubmit   {function}     onSubmit({ name, videoVersion, versionAvailable })
 */
export default function AppModModal({ type, videoTitle, onSubmit }) {
  const [form, setForm] = useState(EMPTY);

  // Reset the form whenever this modal is opened for a new type
  useEffect(() => {
    setForm(EMPTY);
  }, [type]);

  const isApp = type === "app";
  const labels = {
    title:            isApp ? "App"    : "Module",
    namePlaceholder:  isApp ? "Enter the app's name..."    : "Enter the module's name...",
    verPlaceholder:   isApp ? "App version (e.g. 1.4.2)"  : "Module version (e.g. 3.1.8)",
    availLabel:       isApp ? "Our version is compatible"  : "Module is available",
  };

  const handleChange = (e) => {
    const { name, value, type: t, checked } = e.target;
    setForm((p) => ({ ...p, [name]: t === "checkbox" ? checked : value }));
  };

  const handleSubmit = () => {
    onSubmit({
      id: Date.now(),
      name: form.name,
      videoVersion: form.version,
      versionAvailable: form.isAvailable,
    });
    setForm(EMPTY);
  };

  return (
    <div
      className="modal fade"
      id="addRequiredObject"
      data-bs-backdrop="static"
      tabIndex="-1"
    >
      <div className="modal-dialog modal-xl">
        <div className="modal-content">
          <div className="modal-header py-0">
            <span className="modal-title fs-6">Add {labels.title}</span>
            <span className="ms-2 modal-title fs-6 fst-italic text-info">{videoTitle}</span>
            <button
              id="btnCancelAddAppMod1"
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>

          <div className="modal-body">
            <div className="input-group mb-1">
              <span className="input-group-text py-0">Name</span>
              <input
                name="name"
                className="form-control form-control-sm py-0"
                type="text"
                placeholder={labels.namePlaceholder}
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="input-group mb-1">
              <span className="input-group-text py-0">Version</span>
              <input
                name="version"
                className="form-control form-control-sm py-0"
                type="text"
                placeholder={labels.verPlaceholder}
                value={form.version}
                onChange={handleChange}
              />
            </div>
            <div className="form-check form-switch mb-1">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="inpIsAvailable"
                name="isAvailable"
                checked={form.isAvailable}
                onChange={handleChange}
              />
              <label className="form-check-label" htmlFor="inpIsAvailable">
                {labels.availLabel}
              </label>
            </div>
          </div>

          <div className="modal-footer">
            <button
              id="btnCancelAddAppMod2"
              type="button"
              className="btn btn-secondary"
              data-bs-target="#editVideoData"
              data-bs-toggle="modal"
            >
              Close
            </button>
            <button
              id="btnSubmitAddAppMod"
              type="button"
              className="btn btn-primary"
              data-bs-target="#editVideoData"
              data-bs-toggle="modal"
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
