# Changelog

All notable changes to this project are documented here.

---

## [2.0.0] — 2026-06-08  `feature/mongodb-react-refactor`

### Added
- **`frontend/vite.config.js`** — Vite configuration with `@vitejs/plugin-react` (JSX compilation, Fast Refresh) and dev-server proxy routing `/api` and `/videos` to Express on port 3210.
- **`frontend/src/main.jsx`** — React 18 entry point; mounts `<App />` via `createRoot`; imports Bootstrap CSS, Bootstrap Icons CSS, and Bootstrap JS bundle.
- **`frontend/src/App.jsx`** — Root React component managing all shared state: video catalog, user data, filter/search, chapter form, modals. Replaces all localStorage operations with API calls.
- **`frontend/src/services/api.js`** — Centralised Axios service layer for `/api/videos` and `/api/userdata`.
- **`frontend/src/utils/timeUtils.js`** — `formatTime` (seconds → "HH:MM:SS") and `formatDecimalTime` ("HH:MM:SS" → seconds) pure functions.
- **`frontend/src/utils/videoUtils.js`** — `filenameTitle`, `getVideoSrc`, `filterVideos`, `findVideoWords`, `nameToIcon`, `iconToName`, `averageRating` pure utility functions.
- **`frontend/src/components/Navbar.jsx`** — React navbar with dynamic filter dropdowns, search input, video selector `<select>`, settings button, and theme toggle. Derived from `index.html` + vanilla JS event listeners.
- **`frontend/src/components/VideoPlayer.jsx`** — `<video>` element wrapped with `forwardRef`; `VideoToolbar` sub-component exported separately. Handles play/pause events and reports them to App.
- **`frontend/src/components/ChapterList.jsx`** — Right-panel chapter list; stateless/presentational.
- **`frontend/src/components/ChapterForm.jsx`** — Bootstrap offcanvas for add/edit chapter; uses controlled inputs and `useEffect` to pre-populate the form in edit mode.
- **`frontend/src/components/VideoEditModal.jsx`** — Full metadata editor (description, rating, date, keywords, authors, notes, apps, modules).
- **`frontend/src/components/SettingsModal.jsx`** — Playback rate slider + Admin/User settings tabs.
- **`frontend/src/components/AppModModal.jsx`** — Add a required App or NPM Module entry to a video.
- **`frontend/src/components/StarRating.jsx`** — Pure presentational component rendering 0–5 stars in 0.5 increments.
- **`frontend/src/components/WatchedDropdown.jsx`** — Recently-watched dropdown with progress meters and date stamps.
- **`backend/src/models/userData.js`** — Mongoose schema for user preferences (`favorites`, `history`, `watched`, `settings`).
- **`backend/src/controllers/userDataController.js`** — `getUserData` (upsert on first access) and `updateUserData` (`$set` partial update).
- **`backend/src/routes/userDataRoutes.js`** — `GET /api/userdata/:userId` and `PUT /api/userdata/:userId`.
- **`README.md`** — Architecture diagram, change rationale, API reference, getting-started guide, and future improvement suggestions.

### Changed
- **`frontend/package.json`** — Added `react@^18.3.1`, `react-dom@^18.3.1`, `bootstrap-icons@^1.11.3`; added `@vitejs/plugin-react@^4.3.4` to devDependencies; removed `jquery`, `@popperjs/core`, `sass` (Bootstrap bundle includes Popper; Sass no longer needed).
- **`frontend/index.html`** — Replaced multi-script HTML with a minimal React SPA template (`<div id="root">` + `<script type="module" src="/src/main.jsx">`). All Bootstrap/jQuery `<script>` tags removed.
- **`backend/src/models/video.js`** — Fixed: duplicate `id` field declaration removed; `id` type changed from `Date` to `Number` (timestamps are integers); `chapters` default changed from malformed schema syntax to `[]`; added typed sub-schemas `AppModSchema` and `ChapterSchema`.
- **`backend/src/controllers/videoController.js`** — Fixed: added `return` before all 404/500 `res.json()` calls to prevent "headers already sent" errors; `_req` prefix on unused `req` parameter in `getAllVideos`.
- **`backend/src/server.js`** — Added `cors` middleware whitelisting `localhost:5173` and `localhost:3000`; registered `/api/userdata` route; removed unused `connectMasterDB` call; cleaned up middleware signatures.
- **`backend/package.json`** — Added `cors@^2.8.5` dependency.

### Removed
- **`frontend/src/js/index.js`** — The 4 043-line vanilla JS monolith is superseded by the React component tree. The file is preserved for reference but is no longer loaded.
- **`frontend/src/js/jquery.js`**, **`lodash.js`**, **`moment.js`** local copies — now imported as npm packages via ES imports inside components.

---

## [1.x] — Pre-refactor (main branch)

- Vanilla JavaScript frontend with localStorage persistence
- Express backend with Mongoose schema (partial — model bugs present)
- Bootstrap 5 loaded via `<script>` tags in index.html
- jQuery used for DOM manipulation throughout index.js
- All video data and user preferences stored in browser localStorage
- Backend had no CORS headers; frontend loaded scripts in non-module mode
