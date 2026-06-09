// vite.config.js
//
// Vite is the build tool and dev server for this project.
// The @vitejs/plugin-react plugin enables JSX compilation and React Fast Refresh
// (instant hot-module replacement for React components without losing state).
//
// The `server.proxy` section routes all /api and /videos requests from the
// Vite dev server (port 5173) to the Express backend (port 3210).
// This avoids CORS issues in development — both the frontend and API appear
// to live on the same origin from the browser's perspective.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:3210",
      "/videos": "http://localhost:3210",
    },
  },
});
