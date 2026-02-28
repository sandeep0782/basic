// controllers/analyticsController.ts
import CompletedVideo from "../models/CompletedVideo";
import SharedVideo from "../models/SharedVideo";
import User from "../models/User";

export const getUserAnalytics = async (req: any, res: any) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ success: false, message: "Missing userId" });

    const completedVideos = await CompletedVideo.find({ userId }).populate("videoId", "title videoId youtubeUrl");
    const sharedVideos = await SharedVideo.find({ sharedByUserId: userId }).populate("videoId", "title videoId youtubeUrl");

    const user = await User.findById(userId);

    res.json({
      success: true,
      data: {
        userPoints: user?.points || 0,
        completedVideos,
        sharedVideos,
      },
    });
  } catch (err: any) {
    console.error("getUserAnalytics error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};