# Video Viewer — Refactoring Analysis, Plan & Guide

## Project Overview

A personal video-learning tracker. You add locally stored `.mp4`/`.webm` video files, then as you watch them you add chapter bookmarks, ratings, notes, authors, keywords, and dependency info (apps/NPM modules shown in the video). The tool helps you resume where you left off, search your library, and revisit key moments.

---

## Architecture (Post-Refactor)

```
video-viewr/
├── backend/                Express + Mongoose API server
│   ├── src/
│   │   ├── server.js       Entry point (CORS, routes, static /videos)
│   │   ├── config/
│   │   │   ├── db.js       Local MongoDB connection
│   │   │   └── dbMaster.js Remote MongoDB connection (unused by default)
│   │   ├── models/
│   │   │   ├── video.js    Video catalog schema
│   │   │   └── userData.js User preferences schema (new)
│   │   ├── controllers/
│   │   │   ├── videoController.js    CRUD for videos
│   │   │   └── userDataController.js GET/PUT for user preferences (new)
│   │   └── routes/
│   │       ├── videoRoutes.js        /api/videos
│   │       └── userDataRoutes.js     /api/userdata (new)
│   └── package.json
│
└── frontend/               Vite + React SPA
    ├── index.html          React mount point (single <div id="root">)
    ├── vite.config.js      React plugin + dev-server proxy
    ├── src/
    │   ├── main.jsx        React entry (CSS imports, createRoot)
    │   ├── App.jsx         Root component — owns all shared state
    │   ├── services/
    │   │   └── api.js      Axios wrappers for /api/videos and /api/userdata
    │   ├── utils/
    │   │   ├── timeUtils.js    formatTime / formatDecimalTime
    │   │   └── videoUtils.js   filenameTitle, filterVideos, getVideoSrc, …
    │   └── components/
    │       ├── Navbar.jsx          Top nav with filters, search, selector
    │       ├── VideoPlayer.jsx     <video> element + VideoToolbar (forwardRef)
    │       ├── ChapterList.jsx     Right-panel scrollable chapter list
    │       ├── ChapterForm.jsx     Offcanvas add/edit chapter form
    │       ├── VideoEditModal.jsx  Edit video metadata + apps/modules
    │       ├── SettingsModal.jsx   Playback rate + admin/user settings
    │       ├── AppModModal.jsx     Add app or module dependency entry
    │       ├── StarRating.jsx      Reusable star-rating display
    │       └── WatchedDropdown.jsx Recently-watched navbar dropdown
    └── package.json
```

---

## What Changed and Why

### Problem 1 — Data stored only in localStorage
**Before:** All video metadata was hardcoded in `index.js` (`initialVideosData`) and then
written to `localStorage`. This means data is browser-specific, can be wiped by the user,
cannot be shared across devices, and is limited to ~5 MB.

**After:** Data lives in MongoDB. `videosApi.getAll()` fetches the catalog on load;
every mutation (chapter add/edit, rating, notes) calls `videosApi.update()` to persist
it immediately. User preferences (favorites, watch history, settings) are stored in a
separate `UserData` collection so they don't pollute the video catalog.

---

### Problem 2 — 4 000-line monolithic `index.js`
**Before:** All event listeners, DOM manipulation, business logic, and hardcoded seed data
lived in one file. Changes to one feature risked breaking another, and it was impossible
to test individual pieces.

**After:** Code is split into focused modules:
- **`services/api.js`** — the only place that knows about HTTP
- **`utils/`** — pure functions with no DOM/React dependencies (easily testable)
- **`components/`** — each component owns one UI concern
- **`App.jsx`** — the single source of truth for all shared state

---

### Problem 3 — Backend bugs fixed
| File | Bug | Fix |
|------|-----|-----|
| `models/video.js` | `id` field declared twice; chapters default was a schema object (invalid) | Removed duplicate; `id: Number`; `chapters: [ChapterSchema]` |
| `controllers/videoController.js` | `getSingleVideoById`, `updateVideo`, `deleteVideo` all sent 2 responses when the document was not found (missing `return` before the 404 reply) | Added `return` before every error response |
| `server.js` | No CORS headers — frontend at port 5173 was blocked by the browser | Added `cors` middleware whitelisting Vite's origin |

---

### Problem 4 — Frontend not a proper Vite/React app
**Before:** Vite was present in `package.json` but the app loaded scripts as `<script src="...">` tags — no bundling, no JSX, no hot reload.

**After:**
- `vite.config.js` added with `@vitejs/plugin-react` — enables JSX compilation and Fast Refresh
- `index.html` simplified to a single `<div id="root">` mount point
- All CSS imported via ES imports in `main.jsx` (Bootstrap 5, Bootstrap Icons, project styles)
- Dev server proxy forwards `/api` and `/videos` to Express — no CORS in development

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally on `mongodb://localhost:27017/videosLocalDb`
- Video files in `C:/videos/`

### Run backend
```bash
cd backend
npm install
npm run dev          # nodemon — auto-restarts on file changes
```

### Seed the database
The first time you run the app the database will be empty. Import the seed file:
```bash
cd backend
node src/js/populateDb.mjs
```

### Run frontend
```bash
cd frontend
npm install
npm run dev          # Vite dev server at http://localhost:5173
```

---

## API Reference

### Videos
| Method | Route              | Description          |
|--------|--------------------|----------------------|
| GET    | /api/videos        | All videos           |
| GET    | /api/videos/:id    | Single video by `_id`|
| POST   | /api/videos        | Create video         |
| PUT    | /api/videos/:id    | Update video         |
| DELETE | /api/videos/:id    | Delete video         |

### User Data
| Method | Route                    | Description                          |
|--------|--------------------------|--------------------------------------|
| GET    | /api/userdata/:userId    | Get user prefs (creates if missing)  |
| PUT    | /api/userdata/:userId    | Partial update user prefs (`$set`)   |

Default `userId` is `"default"` — extend for multi-user when auth is added.

---

## Post-Refactor Bug Fixes (Integration Testing)

After the initial refactor was committed, running the app end-to-end revealed five bugs. Each one is documented below with root cause and fix.

---

### Bug 1 — App showed "Failed to load data" on first run (empty database)

**Symptom:** The frontend displayed `Failed to load data: Request failed with status code 404` immediately on page load.

**Root cause:** `videoController.getAllVideos` returned HTTP 404 when `Video.find({})` returned an empty array:
```js
// BEFORE — treats "no videos yet" as an error
if (!allVideos.length) return res.status(404).json({ success: false, message: "No videos found" });
```
Axios throws an exception for any non-2xx response, so the frontend `catch` block fired before the app had a chance to render.

**Fix:** An empty catalog is a valid state, not an error. Changed to always return 200:
```js
// AFTER
return res.status(200).json({ success: true, message: `${allVideos.length} videos found`, data: allVideos });
```

---

### Bug 2 — Seed script crashed with `ENOENT: no such file or directory`

**Symptom:** Running `node backend/src/js/populateDb.mjs` from the project root threw:
```
Error: ENOENT: no such file or directory, open 'data/videosData.json'
```

**Root cause:** The script used a relative path `'../data/videosData.json'` which resolves relative to the *current working directory*, not the script's own location. ES modules have no `__dirname`.

**Fix:** Derive the script's own directory from `import.meta.url`:
```js
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, '../data/videosData.json');
```
The script now works regardless of which directory you run it from.

---

### Bug 3 — Re-seeding the database threw duplicate key errors

**Symptom:** Running `populateDb.mjs` a second time threw:
```
MongoServerError: E11000 duplicate key error collection: videosLocalDb.videos index: id_1
```

**Root cause:** The `id` field has a `unique: true` index. Re-inserting the same documents without clearing first violated the constraint.

**Fix:** Added `await Video.deleteMany({})` at the start of the seed function so every run starts with a clean slate:
```js
await Video.deleteMany({});  // clear before re-seeding
```

---

### Bug 4 — Video selector dropdown showed only 4 of 27 videos

**Symptom:** After seeding, the navbar dropdown listed just 4 videos even though 27 were in the database.

**Root cause:** `settings.showDeprecatedVideos` defaulted to `false` in the new `DEFAULT_USER_DATA` constant. In the original app it defaulted to `true`. 23 of the 27 seeded videos have `deprecated: true`, so the filter hid all of them.

**Fix:** Changed the default to `true` in both `App.jsx` and the `UserData` Mongoose schema, matching the original app's behaviour:
```js
settings: { playbackRate: 1, showDeprecatedVideos: true, bookmarkView: "all" }
```
The existing DB document also had `showDeprecatedVideos: false` from the first upsert, so it was patched via `PUT /api/userdata/default`.

---

### Bug 5 — Selected video did not play (wrong path and extension in DB)

**Symptom:** Selecting a video that exists at `C:\videos\` loaded nothing — the `<video>` element stayed blank.

**Root cause:** The seeded DB documents had stale paths from the old file location:
```
C:\Users\Public\Videos\2026\Node.js Crash Course [fBNz5xF-Kx4].webm
```
The actual files on disk were at:
```
C:\videos\Node.js Crash Course [fBNz5xF-Kx4].mp4
```
Both the directory and the file extension were wrong, so the backend's `express.static('/videos')` handler couldn't find the file.

**Fix:** Created `backend/src/js/syncFiles.mjs` — a one-shot utility script that:
1. Walks `C:/videos` recursively and builds a map of `filename-stem → { path, extension, size }`.
2. For every `Video` document in MongoDB, looks up a match by filename stem (ignoring extension).
3. Updates `path`, `file`, `extname`, and `size` in-place for every match.

```bash
node backend/src/js/syncFiles.mjs
# Found 6 files in C:/videos
# ✓ updated: Node.js Crash Course [fBNz5xF-Kx4].mp4
# ✓ updated: 200 - Canvas Overview for Students-74677642.mp4
# ✓ updated: VS Code - Debugging-6cOsxaNC06c.mp4
# ✗ no match for: ... (24 videos not yet copied to C:\videos)
# Done. Matched: 3  Skipped: 24
```

Re-run this script any time you add new video files to `C:\videos\` — it is safe to run repeatedly.

---

## Suggested Future Improvements

1. **Authentication** — Add JWT authentication so multiple users can each have their own watch history and favorites.

2. **Video file scanning** — Add a backend endpoint that reads the filesystem (`C:/videos`) and auto-imports new files, eliminating manual `POST /api/videos` calls.

3. **Keyboard shortcuts** — The original app used `accessKey` attributes. In React, these still work, but a proper `useKeyboard` hook would give you more control and avoid conflicts.

4. **Global state with Context API** — As the app grows, passing props through Navbar → WatchedDropdown becomes verbose. React's Context API lets you share state without prop-drilling. Redux Toolkit is the industrial alternative for very large apps.

5. **TypeScript** — Adding TypeScript would catch schema mismatches (e.g. `video.id` vs `video._id`) at compile time rather than at runtime.

6. **Testing** — Jest + React Testing Library for component tests; Vitest (Vite-native) for utils.

7. **Pagination / virtual scrolling** — Once the library grows past ~200 videos, the `<select>` dropdown becomes unwieldy. Consider `react-window` or a virtualized list.
