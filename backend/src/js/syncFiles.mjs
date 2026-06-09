// syncFiles.mjs
//
// Scans C:/videos (recursively) and patches every Video document whose
// filename (without extension) matches a file found on disk.
//
// What it fixes:
//   • path  — updated to the real on-disk location
//   • file  — updated filename including the correct extension
//   • extname — updated to match the real file extension
//   • size  — updated to real file size in bytes
//
// Run from anywhere:
//   node backend/src/js/syncFiles.mjs
//   node backend/src/js/syncFiles.mjs C:/my-other-folder

import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Video from "../models/video.js";

const VIDEO_DIR = process.argv[2] ?? "C:/videos";

mongoose.connect("mongodb://localhost:27017/videosLocalDb");
console.log("Connected to MongoDB");

// ── helpers ──────────────────────────────────────────────────────────────────

/** Walk a directory tree and return all file paths */
function walkDir(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

/** Remove extension from a filename for fuzzy matching */
const stem = (filename) => path.basename(filename, path.extname(filename)).toLowerCase();

// ── main ─────────────────────────────────────────────────────────────────────

async function sync() {
  try {
    // Build a map: stem → { full absolute path, extension, size }
    const diskFiles = walkDir(VIDEO_DIR);
    const diskMap = new Map();
    for (const f of diskFiles) {
      diskMap.set(stem(f), {
        absPath: f.replaceAll("/", "\\"),  // normalise to Windows backslash
        ext:     path.extname(f).slice(1).toLowerCase(),
        size:    fs.statSync(f).size,
      });
    }
    console.log(`Found ${diskMap.size} files in ${VIDEO_DIR}`);

    const videos = await Video.find({});
    let matched = 0, skipped = 0;

    for (const video of videos) {
      const key = stem(video.file);
      const disk = diskMap.get(key);

      if (!disk) {
        console.log(`  ✗ no match for: ${video.file}`);
        skipped++;
        continue;
      }

      const newFile = path.basename(disk.absPath);
      video.path    = disk.absPath;
      video.file    = newFile;
      video.extname = disk.ext;
      video.size    = disk.size;
      await video.save();

      console.log(`  ✓ updated: ${newFile}`);
      matched++;
    }

    console.log(`\nDone. Matched: ${matched}  Skipped (file not found): ${skipped}`);
  } catch (err) {
    console.error("Sync failed:", err.message);
  } finally {
    mongoose.disconnect();
  }
}

sync();
