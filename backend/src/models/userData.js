import mongoose from "mongoose";

// Tracks the last-watched state for a single video
const WatchedEntrySchema = new mongoose.Schema({
  id: { type: Number, required: true },          // numeric video id
  lastPlayedTime: { type: String, default: "" }, // "HH:MM:SS"
  duration: { type: String, default: "" },       // "HH:MM:SS"
  dateTime: { type: Number, default: null },     // Unix timestamp (ms)
}, { _id: false });

const UserDataSchema = new mongoose.Schema(
  {
    // Single-user setup defaults to "default"; extend later for multi-user
    userId: { type: String, required: true, unique: true, default: "default" },

    // Array of numeric video ids the user has favorited
    favorites: { type: [Number], default: [] },

    // Full watch history (all videos ever played, keeps last position)
    history: { type: [WatchedEntrySchema], default: [] },

    // Recently watched list shown in the navbar dropdown (capped at 15)
    watched: { type: [WatchedEntrySchema], default: [] },

    settings: {
      playbackRate: { type: Number, default: 1 },
      showDeprecatedVideos: { type: Boolean, default: false },
      bookmarkView: { type: String, default: "all" },
    },
  },
  { timestamps: true }
);

const UserData = mongoose.model("UserData", UserDataSchema);

export default UserData;
