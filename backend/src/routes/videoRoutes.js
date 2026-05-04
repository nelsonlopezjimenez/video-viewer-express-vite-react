import express from 'express';
import { addNewVideo, deleteVideo, getAllVideos, getSingleVideoById, updateVideo } from '../controllers/videoController.js';

const router = express.Router();

router.get("/", getAllVideos);
router.get("/:id", getSingleVideoById);
router.post("/", addNewVideo);
router.put("/:id", updateVideo);
router.delete("/:id", deleteVideo);

export default router;