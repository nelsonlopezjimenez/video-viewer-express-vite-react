// main.jsx — Vite/React entry point
//
// This file is the bridge between the browser and React.
// Vite picks it up via the <script type="module" src="/src/main.jsx"> in
// index.html and handles all JSX → JS compilation, hot-module replacement,
// and code-splitting automatically.
//
// What each import does:
//   react         — the React core library (component model, hooks, virtual DOM)
//   react-dom     — the renderer that translates React's virtual DOM into real
//                   browser DOM nodes. (React itself is renderer-agnostic —
//                   react-native or react-three-fiber use the same React core.)
//   bootstrap/dist/css — Bootstrap 5 stylesheet; importing CSS here lets Vite
//                   bundle it instead of requiring a <link> tag in index.html.
//   bootstrap-icons/font — icon webfont stylesheet
//   ./src/css/style.css — project-specific overrides (kept from the original)
//   bootstrap/dist/js/bootstrap.bundle — Bootstrap's JS plugins
//                   (Modal, Offcanvas, Tooltip, etc.). Imported here so the
//                   `window.bootstrap` object is available to all components.

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// ---- CSS imports (order matters: Bootstrap first, then custom overrides) ----
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./css/style.css";

// ---- Bootstrap JS (needed for Modal, Offcanvas, Tooltip, Dropdown) ----
// The bundle variant includes Popper.js — required for dropdowns and tooltips.
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import App from "./App";

// createRoot() is the React 18 API for mounting the app.
// React 17 used ReactDOM.render() — createRoot() enables concurrent features
// like transitions and Suspense.
//
// document.getElementById("root") targets the <div id="root"> in index.html.
createRoot(document.getElementById("root")).render(
  // StrictMode renders each component twice in development to help catch
  // side-effects that shouldn't run on every render. Has no effect in prod.
  <StrictMode>
    <App />
  </StrictMode>
);
