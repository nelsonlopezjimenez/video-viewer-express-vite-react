import Video from "../models/video.js"

const getAllVideos = async (req, res) => {
  try {
    const  allVideos = await Video.find({});
    if(allVideos?.length > 0) {
      res.status(200).json({
        success: true,
        message: `${allVideos?.length} videos found`,
        data: allVideos
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'No videos found in collection'
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong, please try again'
    });
  }
};

const getSingleVideoById = async (req, res) => {
  try {
    const getCurrentVideoID =req.params.id;
    const  videoDetailsById = await Video.findById(getCurrentVideoID);
    if(!videoDetailsById) {
      res.status(404).json({
        success: false,
        message: 'Video with the current ID is not found! Please try with a different ID.'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Video fetched successfully',
      data: videoDetailsById
    });
    
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong, please try again'
    });
  }
};

const addNewVideo = async (req, res) => {
  try {
    const newVideoFormData = req.body;
    const newlyCreatedVideo = await Video.create(newVideoFormData);
    if(newVideoFormData) {
      res.status(201).json({
        success: true,
        message: 'Video added successfully',
        data: newlyCreatedVideo
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong, please try again'
    });
  }
};

const updateVideo = async (req, res) => {
  try {
    const updatedVideoFormData = req.body;
    const getCurrentVideoId = req.params.id;
    const updatedVideo = await Video.findByIdAndUpdate(getCurrentVideoId, updatedVideoFormData, {new: true,})
    if(!updatedVideo) {
      res.status(404).json({
        success: false,
        message: 'Video is not found with this ID! Please try with a different ID.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Video updated successfully',
      data: updatedVideo
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong, please try again'
    });
  }
};

const deleteVideo = async (req, res) => {
  try {
    const getCurrentVideoId = req.params.id;
    const deletedVideo = await Video.findByIdAndDelete(getCurrentVideoId);
    if(!deletedVideo) {
      res.status(404).json({
        success: false,
        message: 'Video is not found with this ID! Please try with a different ID.'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Video deleted successfully',
      data: deletedVideo
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong, please try again'
    });
  }
};

export { getAllVideos, getSingleVideoById, addNewVideo, updateVideo, deleteVideo };
