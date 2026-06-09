// Navbar.jsx
//
// Top navigation bar with:
//   • Filter dropdowns (Apps, Frameworks, Languages, Libraries)
//   • "Watched" recently-viewed dropdown
//   • Search input
//   • Video selector <select>
//   • Settings button (opens SettingsModal)
//   • Theme toggle
//
// The navbar is a "smart" component in the sense that it receives data and
// callbacks from the parent, but all the presentation logic lives here.
// Think of it as the control panel — it tells App.jsx what the user wants,
// and App.jsx decides what to do with it.

import WatchedDropdown from "./WatchedDropdown";
import { filenameTitle, filterVideos } from "../utils/videoUtils";

// Filter tag definitions — "data-dropdown-name" maps to findVideoWords()
const FILTER_DROPDOWNS = [
  {
    label: "Apps",
    items: [
      { group: "Canvas Portal", items: [{ label: "Canvas", tag: "Canvas" }] },
      { group: "IDE",            items: [{ label: "Visual Studio Code", tag: "VisualStudioCode" }] },
      { group: "Server Env",     items: [{ label: "Node.js", tag: "Node.js" }] },
      { group: "Version Ctrl",   items: [{ label: "Git", tag: "Git" }] },
    ],
  },
  {
    label: "Frameworks",
    items: [
      { group: "Backend",  items: [{ label: "Express", tag: "Express" }, { label: "MongoDB", tag: "Mongodb" }] },
      { group: "Frontend", items: [{ label: "React",   tag: "React"   }] },
    ],
  },
  {
    label: "Languages",
    items: [
      { group: null, items: [
        { label: "CSS",        tag: "Css"        },
        { label: "HTML",       tag: "Html"       },
        { label: "JavaScript", tag: "JavaScript" },
        { label: "TypeScript", tag: "TypeScript" },
      ]},
    ],
  },
  {
    label: "Libraries",
    items: [
      { group: "Build Tool", items: [{ label: "Vite", tag: "Vite" }] },
      { group: "Style",      items: [
        { label: "Material UI", tag: "MaterialUi" },
        { label: "Tailwind",    tag: "Tailwind"   },
      ]},
    ],
  },
];

/**
 * Props:
 *   videos           {array}     full video catalog
 *   userData         {object}    { favorites, watched, ... }
 *   settings         {object}    { showDeprecatedVideos, ... }
 *   filterTag        {string}
 *   searchTerm       {string}
 *   selectedVideoId  {number|null}
 *   onFilter         {function}  onFilter(tag)
 *   onSearch         {function}  onSearch(term)
 *   onVideoSelect    {function}  onVideoSelect(numericId)
 *   onWatchedLoad    {function}  onWatchedLoad(numericId)
 *   onWatchedDelete  {function}  onWatchedDelete(numericId)
 *   onWatchedClear   {function}
 */
export default function Navbar({
  videos,
  userData,
  settings,
  filterTag,
  searchTerm,
  selectedVideoId,
  onFilter,
  onSearch,
  onVideoSelect,
  onWatchedLoad,
  onWatchedDelete,
  onWatchedClear,
}) {
  // Derive the visible video list for the <select> dropdown
  const visibleVideos = filterVideos(
    videos,
    filterTag,
    searchTerm,
    settings.showDeprecatedVideos
  );

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary p-0">
      <div className="container-fluid px-0 pt-0">
        <div className="row w-100 m-0 p-0">

          {/* Left half — filter buttons */}
          <div className="col-6 p-0">
            <div className="collapse navbar-collapse my-1" id="navbarSupportedContent">
              <span className="text-secondary ms-2 mt-1 fs-6 fw-bold">Videos</span>

              {/* "All" button */}
              <button
                className="btn btn-sm text-secondary py-0 border-0 mt-1 ms-3"
                onClick={() => onFilter("All")}
              >
                All
              </button>

              {/* Dynamic filter dropdowns */}
              {FILTER_DROPDOWNS.map((dd) => (
                <div key={dd.label} className="dropdown ms-2">
                  <button
                    className="btn btn-sm dropdown-toggle text-secondary py-0 border-0"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {dd.label}
                  </button>
                  <ul className="dropdown-menu">
                    {dd.items.map((section, si) => (
                      // React.Fragment lets us return multiple elements without a wrapper div.
                      // The key prop is required on any list item so React can efficiently
                      // re-render only the items that change.
                      <span key={si}>
                        {section.group && (
                          <li>
                            <div className="dropdown-header py-1 small">{section.group}</div>
                          </li>
                        )}
                        {section.items.map((item) => (
                          <li key={item.tag}>
                            <a
                              className="dropdown-item py-0 small"
                              href="#"
                              onClick={(e) => { e.preventDefault(); onFilter(item.tag); }}
                            >
                              {item.label}
                            </a>
                          </li>
                        ))}
                        <li><hr className="dropdown-divider my-1" /></li>
                      </span>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Recently Watched dropdown */}
              <WatchedDropdown
                videos={videos}
                watched={userData.watched}
                onLoad={onWatchedLoad}
                onDelete={onWatchedDelete}
                onClearAll={onWatchedClear}
              />
            </div>
          </div>

          {/* Right half — search, selector, settings */}
          <div className="col-6 d-flex justify-content-around p-0 flex-nowrap">
            {/* Search box */}
            <div className="input-group w-50 my-0 px-0 py-1">
              <input
                id="inpSearch"
                type="text"
                className="form-control form-control-sm"
                placeholder="Search (3+ characters)..."
                value={searchTerm}
                // React onChange fires on every keystroke — same as addEventListener('input')
                onChange={(e) => onSearch(e.target.value)}
              />
              <span className="input-group-text bi bi-search py-0" />
            </div>

            {/* Video selector */}
            <div className="input-group input-group-small my-0 px-0 py-1 flex-nowrap" style={{ width: "118px" }}>
              <span className="input-group-text my-0 py-1 small">Videos</span>
              <select
                className="form-select form-select-sm my-0 py-1"
                id="selVideo"
                value={selectedVideoId ?? ""}
                onChange={(e) => {
                  const id = Number(e.target.value);
                  if (!isNaN(id)) onVideoSelect(id);
                }}
              >
                <option value="">Select a video…</option>
                {visibleVideos.map((v) => {
                  const isFav = userData.favorites.includes(v.id);
                  return (
                    <option key={v.id} value={v.id}>
                      {isFav ? "💙 " : ""}{v.file} — {v.length} ⭐({v.rating})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Settings button */}
            <button
              id="btnSettings"
              className="btn text-secondary bi bi-sliders2 mx-0 py-0 px-1 fs-4"
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#divModalSettings"
            />

            {/* Theme toggle */}
            <ThemeToggle />

            <div className="bi bi-person fs-4 mt-0" />
          </div>
        </div>
      </div>
    </nav>
  );
}

// ThemeToggle — small isolated component; keeping it here avoids an extra file
function ThemeToggle() {
  const setTheme = (theme) => {
    document.documentElement.setAttribute("data-bs-theme", theme);
  };

  return (
    <div className="dropdown bd-mode-toggle">
      <button
        className="btn btn-bd-primary py-2 dropdown-toggle d-flex align-items-center"
        type="button"
        aria-expanded="false"
        data-bs-toggle="dropdown"
      >
        <span className="bi bi-moon-stars-fill my-1" style={{ width: "1em", height: "1em" }} />
        <span className="visually-hidden">Toggle theme</span>
      </button>
      <ul className="dropdown-menu dropdown-menu-end shadow">
        {[
          { value: "light", label: "Light",  icon: "bi-sun-fill"         },
          { value: "dark",  label: "Dark",   icon: "bi-moon-stars-fill"  },
          { value: "auto",  label: "Auto",   icon: "bi-circle-half"      },
        ].map(({ value, label, icon }) => (
          <li key={value}>
            <button
              type="button"
              className="dropdown-item d-flex align-items-center"
              onClick={() => setTheme(value)}
            >
              <span className={`bi ${icon} me-2 opacity-50`} />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
