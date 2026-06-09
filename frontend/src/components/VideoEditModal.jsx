// VideoEditModal.jsx
//
// Large modal for editing all video metadata (description, rating, authors,
// keywords, notes, apps used, modules used).
//
// Pattern: The form is pre-populated via useEffect when `video` prop changes.
// On submit the updated data is sent to the parent via onSubmit callback.

import { useState, useEffect } from "react";
import { filenameTitle } from "../utils/videoUtils";

const EMPTY = {
  deprecated: false,
  description: "",
  date: "",
  length: "",
  keywords: "",
  authors: "",
  notes: "",
  rating: 0,
  needApps: false,
  needModules: false,
};

/**
 * Props:
 *   video         {object|null}  currently loaded video
 *   onSubmit      {function}     onSubmit(updatedFields)
 *   onAddApp      {function}     opens AppModModal in "app" mode
 *   onAddMod      {function}     opens AppModModal in "mod" mode
 *   onDeleteApp   {function}     onDeleteApp(appId)
 *   onDeleteMod   {function}     onDeleteMod(modId)
 */
export default function VideoEditModal({
  video,
  onSubmit,
  onAddApp,
  onAddMod,
  onDeleteApp,
  onDeleteMod,
}) {
  const [form, setForm] = useState(EMPTY);

  // When the video prop changes, populate the form
  useEffect(() => {
    if (!video) return;
    setForm({
      deprecated:   video.deprecated   ?? false,
      description:  video.description  ?? "",
      date:         video.date         ?? "",
      length:       video.length       ?? "",
      keywords:     (video.keywords ?? []).join(", "),
      authors:      (video.authors  ?? []).join(", "),
      notes:        video.notes        ?? "",
      rating:       video.rating       ?? 0,
      needApps:     (video.apps?.length ?? 0) > 0,
      needModules:  (video.modules?.length ?? 0) > 0,
    });
  }, [video]);

  if (!video) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = () => {
    onSubmit({
      deprecated:   form.deprecated,
      description:  form.description,
      date:         form.date,
      length:       form.length,
      keywords:     form.keywords.split(",").map((k) => k.trim()),
      authors:      form.authors.split(",").map((a) => a.trim()),
      notes:        form.notes,
      rating:       Number(form.rating),
      needApps:     form.needApps,
      needModules:  form.needModules,
    });
  };

  const availIcon = (ok) => (ok ? "bi-check-circle text-success" : "bi-x-circle text-danger");

  return (
    <div
      className="modal fade"
      id="editVideoData"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex="-1"
    >
      <div className="modal-dialog modal-xl">
        <div className="modal-content">
          <div className="modal-header py-0">
            <span className="modal-title fs-6">Edit Data:</span>
            <span className="ms-2 modal-title fs-6 fst-italic text-info">
              {filenameTitle(video.file)}
            </span>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
          </div>

          <div className="modal-body">
            {/* Deprecated toggle + rating slider */}
            <div className="d-inline-flex w-100 mb-2">
              <div className="form-check form-switch w-15">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="inpShowVideo"
                  name="deprecated"
                  checked={form.deprecated}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="inpShowVideo">Deprecated</label>
              </div>
              <div className="input-group">
                <span className="bi bi-star-fill text-warning py-0 me-1" />
                <span className="text-white me-2">{form.rating}</span>
                <input
                  type="range"
                  name="rating"
                  min="0"
                  max="5"
                  step="0.5"
                  className="form-range"
                  value={form.rating}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Text fields */}
            {[
              { name: "description", label: "Description", placeholder: "Short description..." },
              { name: "date",        label: "Date",        placeholder: "Year (e.g. 2025)"     },
              { name: "length",      label: "Length",      placeholder: "HH:MM:SS"             },
              { name: "keywords",    label: "Keywords",    placeholder: "Comma-separated"      },
              { name: "authors",     label: "Authors",     placeholder: "Comma-separated"      },
            ].map(({ name, label, placeholder }) => (
              <div key={name} className="input-group mb-1">
                <span className="input-group-text py-0">{label}</span>
                <input
                  name={name}
                  className="form-control form-control-sm py-0"
                  type="text"
                  placeholder={placeholder}
                  value={form[name]}
                  onChange={handleChange}
                />
              </div>
            ))}

            <div className="input-group mb-2">
              <span className="input-group-text">Notes</span>
              <textarea
                name="notes"
                className="form-control"
                value={form.notes}
                onChange={handleChange}
              />
            </div>

            {/* Apps & Modules tables */}
            <div className="row w-100 m-0 p-0">
              {/* Apps */}
              <div className="col-6 p-0">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="inpAppsRequired"
                    name="needApps"
                    checked={form.needApps}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="inpAppsRequired">Apps Used</label>
                  {form.needApps && (
                    <span
                      className="ps-1 bi bi-window-plus pointer"
                      style={{ cursor: "pointer" }}
                      data-bs-target="#addRequiredObject"
                      data-bs-toggle="modal"
                      onClick={() => onAddApp()}
                    />
                  )}
                </div>
                {form.needApps && video.apps?.length > 0 && (
                  <table className="table table-sm table-striped">
                    <thead>
                      <tr>
                        <th>App</th><th>#</th><th>OK?</th><th />
                      </tr>
                    </thead>
                    <tbody>
                      {video.apps.map((a) => (
                        <tr key={a.id}>
                          <td>{a.name}</td>
                          <td>{a.videoVersion}</td>
                          <td><span className={`bi ${availIcon(a.versionAvailable)}`} /></td>
                          <td>
                            <span
                              className="bi bi-x-square text-danger"
                              style={{ cursor: "pointer" }}
                              onClick={() => onDeleteApp(a.id)}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Modules */}
              <div className="col-6 p-0">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="inpModsRequired"
                    name="needModules"
                    checked={form.needModules}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="inpModsRequired">Mods Used</label>
                  {form.needModules && (
                    <span
                      className="ps-1 bi bi-plus-square pointer"
                      style={{ cursor: "pointer" }}
                      data-bs-target="#addRequiredObject"
                      data-bs-toggle="modal"
                      onClick={() => onAddMod()}
                    />
                  )}
                </div>
                {form.needModules && video.modules?.length > 0 && (
                  <table className="table table-sm table-striped">
                    <thead>
                      <tr>
                        <th>Module</th><th>#</th><th>Avail</th><th /></tr>
                    </thead>
                    <tbody>
                      {video.modules.map((m) => (
                        <tr key={m.id}>
                          <td>{m.name}</td>
                          <td>{m.videoVersion}</td>
                          <td><span className={`bi ${availIcon(m.versionAvailable)}`} /></td>
                          <td>
                            <span
                              className="bi bi-x-square text-danger"
                              style={{ cursor: "pointer" }}
                              onClick={() => onDeleteMod(m.id)}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <button
              type="button"
              className="btn btn-primary"
              data-bs-dismiss="modal"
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
