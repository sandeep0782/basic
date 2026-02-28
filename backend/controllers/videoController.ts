import Video from "../models/Videos";
import { Request, Response } from "express";

export const addVideo = async (req: Request, res: Response) => {
  try {
    const { title, youtubeUrl } = req.body;

    // Validate required fields
    if (!title || !youtubeUrl) {
      return res
        .status(400)
        .json({ success: false, message: "Title and URL are required" });
    }

    const url = youtubeUrl.trim();

    // Regex to extract YouTube video ID from multiple formats, including Shorts
    const regex =
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/;
    const match = url.match(regex);

    if (!match || !match[1]) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid YouTube URL" });
    }

    const videoId = match[1];

    // Save video to MongoDB
    const video = await Video.create({
      title: title.trim(),
      youtubeUrl: url,
      videoId,
    });

    // Return saved video
    res.json({ success: true, data: video });
  } catch (error: any) {
    console.error("Add video error:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// Optional: get all videos
export const getVideos = async (req: Request, res: Response) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json({ success: true, data: videos });
  } catch (error: any) {
    console.error("Get videos error:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// controllers/videoController.ts
import CompletedVideo from "../models/CompletedVideo";
import User from "../models/User";

const POINTS_FOR_WATCH = 10;

export const markVideoComplete = async (req: Request, res: Response) => {
  try {
    const { userId, videoId, watchTime } = req.body;

    if (!userId || !videoId) {
      return res
        .status(400)
        .json({ success: false, message: "Missing userId or videoId" });
    }

    // Check if already completed
    const alreadyCompleted = await CompletedVideo.findOne({ userId, videoId });
    if (alreadyCompleted) {
      return res
        .status(400)
        .json({ success: false, message: "Video already completed" });
    }

    // Save completed video
    const completed = await CompletedVideo.create({
      userId,
      videoId,
      watchTime,
      pointsEarned: POINTS_FOR_WATCH,
    });

    // Increment user's total points
    await User.findByIdAndUpdate(userId, {
      $inc: { points: POINTS_FOR_WATCH },
    });

    res.json({
      success: true,
      message: "Video marked complete",
      data: completed,
    });
  } catch (err: any) {
    console.error("markVideoComplete error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};


// controllers/videoController.ts
import SharedVideo from "../models/SharedVideo";
import Contact from "../models/Contact";

const POINTS_PER_SHARE = 5;

export const shareVideoToContacts = async (req: Request, res: Response) => {
  try {
    const { userId, videoId, contactIds } = req.body;

    if (!userId || !videoId || !contactIds || !contactIds.length) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const sharedVideos = contactIds.map((contactId: string) => ({
      videoId,
      sharedByUserId: userId,
      contactId,
      watched: false,
      watchTime: 0,
      pointsEarned: POINTS_PER_SHARE,
    }));

    await SharedVideo.insertMany(sharedVideos);

    // Increment user's points
    await User.findByIdAndUpdate(userId, { $inc: { points: POINTS_PER_SHARE * contactIds.length } });

    res.json({ success: true, message: "Video shared successfully", data: sharedVideos });
  } catch (err: any) {
    console.error("shareVideoToContacts error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};