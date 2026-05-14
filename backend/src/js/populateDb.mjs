import mongoose from "mongoose";
import fs from 'fs';
// import path from 'path';
import Video from '../models/video.js';
// import dotenv from 'dotenv';

// Connect to MongoDB
try {
  // mongoose.connect('mongodb://192.168.1.29:3010/videosMasterDb'); 
  // mongoose.connect('mongodb://localHost:27017/videosMasterDb'); 
  mongoose.connect('mongodb://localhost:27017/videosLocalDb');
  console.log("Connected to MongoDB");
} catch (error) {
  console.log("Could not connect to MongoDB");
}

// Load the video data from the JSON file
const videosData = JSON.parse(fs.readFileSync('../data/videosData.json', 'utf8'));

// Function to insert data into the database
async function populateDatabase(data) {
  try {
    // Create an instance of the Video model
    // const Video = require('../models/video.js'); // Assuming your video.js file is in the same directory
    const VideoModel = Video; // Assuming your video.js file is in the same directory

    // Iterate through the data and insert each video
    for (const video of data.current) {
      const newVideo = new VideoModel(video);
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
