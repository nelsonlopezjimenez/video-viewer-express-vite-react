import mongoose from "mongoose";

const VideoSchema = new mongoose.Schema(
  {
    id: {
      type: Date,
      default: Date.now(),
      required: true,
    },
    apps: {
      type: Array,
      default:[],
      required: true,
    },
    authors: {
      type: Array,
      default:[],
      required: true,
    },
    chapters: {
      type: Array,
      default:[
        {
          id: {
            type: Date,
            required: true,
            default: Date.now(),
            icon: "bi-bookmark",
          }

        }
      ],
      required: true,
    },
    date: {
      type: String,
      default: "unknown",
      required: false,
    },
    description: {
      type: String,
      default: "",
      required: false,
    },
    extname: {
      type: String,
      required: true,
    },
    file: {
      type: String,
      required: true,
    },
    id: {
      type: Date,
      default: Date.now(),
      required: true,
    },
    deprecated: {
      type: Boolean,
      default: true,
      required: true,
    },
    keywords: {
      type: Array,
      required: true,
    },
    length: {
      type: String,
      default: "00:00:00",
      required: true,
    },
    modules: {
      type: Array,
      default:[],
      required: true,
    },
    needApps: {
      type: Boolean,
      default: false,
      required: true,
    },
    needModules: {
      type: Boolean,
      default: false,
      required: false,
    },
    notes:{
      type: String,
      required: false,
    },
    path: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true } // createdAt, updatedAt
);

const Video = mongoose.model("Video", VideoSchema);

export default Video;