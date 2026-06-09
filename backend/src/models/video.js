import mongoose from "mongoose";

// Sub-schema for apps/modules (tools required to follow along with the video)
const AppModSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  videoVersion: { type: String, default: "" },
  versionAvailable: { type: Boolean, default: false },
}, { _id: false });

// Sub-schema for chapters (bookmarks inside the video)
const ChapterSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  title: { type: String, required: true },
  time: { type: String, default: "00:00:00" },
  icon: { type: String, default: "bi-bookmark" },
  iconColor: { type: String, default: "text-secondary" },
  notes: { type: String, default: "" },
}, { _id: false });

const VideoSchema = new mongoose.Schema(
  {
    // Numeric timestamp used as the legacy id across the frontend
    id: { type: Number, required: true, unique: true },

    file: { type: String, required: true },
    path: { type: String, required: true },
    extname: { type: String, required: true },
    size: { type: Number, required: true },
    length: { type: String, default: "00:00:00" },

    deprecated: { type: Boolean, default: true },
    date: { type: String, default: "unknown" },
    description: { type: String, default: "" },
    rating: { type: Number, default: 0 },
    notes: { type: String, default: "" },

    authors: { type: [String], default: [] },
    keywords: { type: [String], default: [] },

    apps: { type: [AppModSchema], default: [] },
    modules: { type: [AppModSchema], default: [] },
    needApps: { type: Boolean, default: false },
    needModules: { type: Boolean, default: false },

    chapters: { type: [ChapterSchema], default: [] },
  },
  { timestamps: true }
);

const Video = mongoose.model("Video", VideoSchema);

export default Video;
