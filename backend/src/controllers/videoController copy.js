import Video from '../models/video.js';

export async function getAllVideos(req, res) {
  try {
    const videos = await Video.find().sort({ createdAt:-1 });  // show newest first
    res.status(200).json(videos);

  } catch (error) {
    console.error("Error in getAllVideos controller", error);
    res.status(500).json({message: "Internal server error"});
  }
}

export async function getSingleVideoById(req,res) {
  try {
    const video = await Video.findById(req.params.id);
    if(!video) return res.status(404).json({message: "Video not found"});
      res.json(video);
  } catch (error) {
    console.error("Error in getVideoById controller", error);
    res.status(500).json({message: "Internal server error"});
  }
  
}

export async function createVideo(req, res) {
  try {
    const {title, content } = req.body;
    // const newVideo = new Video({title:title,content:title});
    // Since the title and content key and value names are the same, the below is the same as the above
    const video = new Video({title,content});

    const savedVideo = await video.save();
    res.status(201).json(savedVideo);
  } catch (error) {
    console.error("Error in createVideo controller", error);
    res.status(500).json({message: "Internal server error"});
  }
}

export async function updateVideo(req, res) {
  try {
    const {title,content} = req.body;
    const updatedVideo = await Video.findByIdAndUpdate(
      req.params.id,
      { title,content },
      {
        new:true,
      }
    );

    if(!updatedVideo) return res.status(404).json({message:"Video not found"});

    res.status(201).json(updatedVideo);
  } catch (error) {
    console.error("Error in updateVideo controller", error);
    res.status(500).json({message: "Internal server error"});
  }
}

export async function deleteVideo(req, res) {
  try {
    const {title,content} = req.body;
    const deletedVideo = await Video.findByIdAndDelete(req.params.id);

    if(!deletedVideo) return res.status(404).json({message:"Video not found"});

    res.status(200).json(deletedVideo);
  } catch (error) {
    console.error("Error in updateVideo controller", error);
    res.status(500).json({message: "Internal server error"});
  }
}