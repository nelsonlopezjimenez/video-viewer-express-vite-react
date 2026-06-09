import mongoose from "mongoose";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Video from '../models/video.js';

// Resolve the data file path relative to this script's location,
// regardless of which directory the script is run from.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, '../data/videosData.json');

// Connect to MongoDB
try {
  mongoose.connect('mongodb://localhost:27017/videosLocalDb');
  console.log("Connected to MongoDB");
} catch (error) {
  console.log("Could not connect to MongoDB");
}

// Load the video data from the JSON file
const videosData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// Function to insert data into the database
async function populateDatabase(data) {
  try {
    // Clear existing documents so re-runs don't hit duplicate-key errors
    await Video.deleteMany({});
    console.log("Cleared existing videos collection.");

    for (const video of data.current) {
      const newVideo = new Video(video);
      await newVideo.save();
      console.log(`Inserted video: ${video.file}`);
    }

    // // Also insert request data
    // for (const request of data.requests) {
    //   const newRequest = new Video(request);
    //   await newRequest.save();
    //   console.log(`Inserted request: ${request.file}`);
    // }

    console.log("Database population complete!");
  } catch (error) {
    console.error("Error populating database:", error);
  } finally {
    mongoose.disconnect(); // Close the connection after completion
    console.log("Disconnected from MongoDB");
  }
}

// Call the function to populate the database
populateDatabase(videosData);
