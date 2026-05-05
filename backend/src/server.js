import express from 'express';
import path from 'path';
import videosRoutes from './routes/videoRoutes.js';
import connectDB from './config/db.js';
import connectMasterDB from './config/dbMaster.js';
import dotenv from 'dotenv';

dotenv.config()

const app = express();
const PORT = process.env.PORT || 3212

// connectMasterDB();
connectDB();

// middleware
app.use(express.json());
app.use((req, res, next) => {
console.log({PATH:req.path})
next()
})

app.use('/videos', express.static('C:/Users/public/videos'));
// app.use('/videos', express.static('C:/Users/public/videos/2026'));
app.use("/api/videos", videosRoutes);

// Optional: Handle 404 errors for non-existent files
app.use((req, res, next) => {
  res.status(404).send('File not found');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});