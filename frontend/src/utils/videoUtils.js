// utils/videoUtils.js
// Pure utility functions for video data.  No React imports — these can be
// unit-tested independently of any component.

import _ from "lodash";

/**
 * Strips the YouTube ID and file extension from a raw filename to produce a
 * human-readable title.
 *
 * "Learn React JS - Full Course [x4rFhThSX04].webm"  →  "Learn React JS - Full Course"
 * "Learn Git In 15 Minutes-USjZcfj8yxE.mp4"           →  "Learn Git In 15 Minutes"
 */
export function filenameTitle(filename) {
  if (!filename) return "";
  if (filename.includes("[")) return filename.slice(0, filename.indexOf("[")).trim();
  if (filename.includes(".")) return filename.slice(0, filename.lastIndexOf(".")).trim();
  return filename;
}

/**
 * Builds the streaming URL for a video.
 * The backend serves C:/videos as the /videos static route.
 * video.path = "C:\\Videos\\subdir\\file.webm"
 * → "/videos/subdir/file.webm"
 */
export function getVideoSrc(video) {
  if (!video?.path) return "";
  const parts = video.path.split("\\");
  const afterVideos = parts.slice(parts.findIndex((p) => p.toLowerCase() === "videos") + 1);
  return `/videos/${afterVideos.join("/")}`;
}

/**
 * Returns true if the video matches the filter string.
 * Checks keywords[] and file name; handles camelCase spacing so "JavaScript"
 * searches also match "java script" and vice-versa.
 */
export function findVideoWords(video, str) {
  if (!str || str === "All") return true;

  str = spaceAfterCapitalized(str.trim()).toLowerCase();

  // Map display names that split differently from keywords
  const aliases = {
    "java script": ["javascript"],
    "type script": ["typescript"],
    "node .js": ["node", "node.js"],
    "visual studio code": ["visual studio code", "vsc", "vs code"],
    "material ui": ["material ui"],
  };

  const words = aliases[str] ?? [str];
  const keywords = video.keywords.map((k) => k.toLowerCase().trim()).filter(Boolean);

  return words.some(
    (word) =>
      video.file.toLowerCase().includes(word) ||
      keywords.some((kw) => kw.includes(word))
  );
}

/**
 * Inserts a space before each uppercase letter that follows a lowercase letter.
 * "VisualStudioCode" → "Visual Studio Code"
 */
export function spaceAfterCapitalized(str) {
  if (typeof str !== "string" || !str.trim()) return str;
  return str.replace(/([a-z])([A-Z])/g, "$1 $2");
}

// ---- Icon helpers (bookmark type ↔ CSS class) ----

const ICON_MAP = {
  default:   { icon: "bi-bookmark",       iconColor: "text-secondary" },
  check:     { icon: "bi-bookmark-check", iconColor: "text-success"   },
  favorite:  { icon: "bi-bookmark-heart", iconColor: "text-danger"    },
  important: { icon: "bi-bookmark-star",  iconColor: "text-warning"   },
  install:   { icon: "bi-bookmark-plus",  iconColor: "text-info"      },
  issue:     { icon: "bi-bookmark-x",     iconColor: "text-primary"   },
};

const ICON_REVERSE = Object.fromEntries(
  Object.entries(ICON_MAP).map(([name, val]) => [val.icon, name])
);

/** "check" → { icon: "bi-bookmark-check", iconColor: "text-success" } */
export function nameToIcon(name) {
  return ICON_MAP[name] ?? ICON_MAP.default;
}

/** "bi-bookmark-check" → "check" */
export function iconToName(iconClass) {
  return ICON_REVERSE[iconClass] ?? "default";
}

/**
 * Filters the video list according to search, tag filter, and deprecated setting.
 * Returns a new array — does not mutate the original.
 */
export function filterVideos(videos, filterTag, searchTerm, showDeprecated) {
  return videos.filter((v) => {
    if (!showDeprecated && v.deprecated) return false;
    if (filterTag && filterTag !== "All" && !findVideoWords(v, filterTag)) return false;
    if (searchTerm?.length >= 3 && !findVideoWords(v, searchTerm)) return false;
    return true;
  });
}

/**
 * Calculates average rating across all non-deprecated videos.
 */
export function averageRating(videos) {
  const rated = videos.filter((v) => !v.deprecated && Number(v.rating) > 0);
  if (!rated.length) return 0;
  const sum = rated.reduce((acc, v) => acc + Number(v.rating), 0);
  return (sum / rated.length).toFixed(1);
}

/**
 * Clamps n between [min, max].
 */
export function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

// Re-export lodash find/findIndex so callers only import from one place
export { _, _ as lodash };
