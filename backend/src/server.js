import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import videosRoutes from './routes/videoRoutes.js';
import userDataRoutes from './routes/userDataRoutes.js';
import { connectDB, closeDB } from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3210;

connectDB();

// Allow the Vite dev server (port 5173) and any other local origin
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(express.json());

app.use((req, _res, next) => {
  console.log({ method: req.method, path: req.path });
  next();
});

// Static video files served from C:/videos
app.use('/videos', express.static('C:/videos'));

// API routes
app.use('/api/videos', videosRoutes);
app.use('/api/userdata', userDataRoutes);

// 404 fallback
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

const server = app.listen(PORT, () => {
  console.log(`Backend Server listening at http://localhost:${PORT}`);
  process.on('SIGINT', closeServer);
  process.on('SIGTERM', closeServer);
});

const closeServer = () => {
  console.log('Gracefully shutting down the Video Viewer server');
  try {
    closeDB();
    server.close();
  } catch (e) {
    console.error(e);
  }
};
