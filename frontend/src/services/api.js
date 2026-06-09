// services/api.js
//
// Centralizes all HTTP communication with the Express backend.
// Using Axios (already a dependency) instead of the browser's native fetch()
// because Axios automatically parses JSON responses and provides cleaner
// error handling via its interceptors and status-code awareness.
//
// The base URL is empty so that all requests are relative to the current
// origin — in dev this means the Vite proxy forwards them to localhost:3210.

import axios from "axios";

// Create a reusable Axios instance so we only define defaults once.
// Any component that imports from this file shares the same configuration.
const api = axios.create({
  baseURL: "/",
  headers: { "Content-Type": "application/json" },
});

// ---------- Videos API ----------

export const videosApi = {
  // GET /api/videos  →  { success, message, data: Video[] }
  getAll: () => api.get("/api/videos"),

  // GET /api/videos/:mongoId  →  { success, message, data: Video }
  getById: (mongoId) => api.get(`/api/videos/${mongoId}`),

  // POST /api/videos  →  { success, message, data: Video }
  create: (videoData) => api.post("/api/videos", videoData),

  // PUT /api/videos/:mongoId  →  { success, message, data: Video }
  update: (mongoId, videoData) => api.put(`/api/videos/${mongoId}`, videoData),

  // DELETE /api/videos/:mongoId  →  { success, message, data: Video }
  remove: (mongoId) => api.delete(`/api/videos/${mongoId}`),
};

// ---------- User Data API ----------
// A single document per user. userId defaults to "default" for a
// single-user setup. Extend this when you add authentication.

export const userDataApi = {
  // GET /api/userdata/:userId  →  { success, message, data: UserData }
  get: (userId = "default") => api.get(`/api/userdata/${userId}`),

  // PUT /api/userdata/:userId  →  { success, message, data: UserData }
  // Sends only the fields you want to change; the backend uses $set.
  update: (changes, userId = "default") =>
    api.put(`/api/userdata/${userId}`, changes),
};
