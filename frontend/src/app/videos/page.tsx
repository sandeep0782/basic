"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import YouTube, { YouTubeProps } from "react-youtube";

type Video = {
    _id: string;
    title: string;
    youtubeUrl: string;
    videoId: string;
    createdAt: string;
};

const VideosPage = () => {
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentIndex, setCurrentIndex] = useState<number | null>(null);
    const [isVideoComplete, setIsVideoComplete] = useState(false);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const res = await axios.get("http://localhost:8000/api/videos");
                if (res.data.success) setVideos(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchVideos();
    }, []);

    if (loading) return <p>Loading videos...</p>;

    const opts: YouTubeProps["opts"] = {
        width: "100%",
        height: "100%",
        playerVars: {
            autoplay: 1,
        },
    };

    const onVideoEnd: YouTubeProps["onEnd"] = () => {
        // Show "Video Completed!" first
        setIsVideoComplete(true);

        // After 1.5s, close the modal
        setTimeout(() => {
            setCurrentIndex(null);
            setIsVideoComplete(false);
        }, 1000);
    };

    return (
        <div className="p-6">
            {/* Video Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {videos.map((video, index) => (
                    <div
                        key={video._id}
                        className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition cursor-pointer"
                        onClick={() => {
                            setCurrentIndex(index);
                            setIsVideoComplete(false);
                        }}
                    >
                        <img
                            src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                            alt={video.title}
                            className="w-full h-40 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="font-bold text-lg">{video.title}</h3>
                            <p className="text-xs text-gray-400 mt-1">
                                {new Date(video.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal Player */}
            {currentIndex !== null && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50 p-2"
                    onClick={() => setCurrentIndex(null)}
                >
                    <div
                        className="relative w-full h-full max-w-[95vw] max-h-[95vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="absolute top-2 right-2 text-white text-4xl font-bold z-50"
                            onClick={() => setCurrentIndex(null)}
                        >
                            &times;
                        </button>

                        <YouTube
                            videoId={videos[currentIndex].videoId}
                            opts={opts}
                            onEnd={onVideoEnd}
                            className="w-full h-full"
                        />

                        <h2 className="text-white text-2xl mt-4">
                            {videos[currentIndex].title}
                        </h2>

                        {isVideoComplete && (
                            <p className="text-green-400 mt-2 font-bold text-center text-xl">
                                ✅ Video Completed!
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default VideosPage;