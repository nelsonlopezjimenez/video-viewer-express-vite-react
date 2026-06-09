import UserData from "../models/userData.js";

// GET /api/userdata/:userId
// Returns the user document, creating it with defaults if it doesn't exist yet
const getUserData = async (req, res) => {
  try {
    const { userId } = req.params;
    // findOneAndUpdate with upsert=true creates the doc on first access
    const userData = await UserData.findOneAndUpdate(
      { userId },
      { $setOnInsert: { userId } },
      { new: true, upsert: true }
    );
    return res.status(200).json({
      success: true,
      message: "User data fetched successfully",
      data: userData,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

// PUT /api/userdata/:userId
// Replaces the mutable fields (favorites, history, watched, settings)
const updateUserData = async (req, res) => {
  try {
    const { userId } = req.params;
    const updated = await UserData.findOneAndUpdate(
      { userId },
      { $set: req.body },
      { new: true, upsert: true }
    );
    return res.status(200).json({
      success: true,
      message: "User data updated successfully",
      data: updated,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export { getUserData, updateUserData };
