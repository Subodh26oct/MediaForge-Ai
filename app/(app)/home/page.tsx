"use client"
import React, {useState, useEffect, useCallback} from 'react'
import axios from 'axios'
import VideoCard from '@/components/VideoCard'
import { Video } from '@/types'
import { VideoIcon, UploadCloudIcon } from 'lucide-react'
import Link from 'next/link'

function Home() {
    const [videos, setVideos] = useState<Video[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchVideos = useCallback(async () => {
        try {
            const response = await axios.get("/api/videos")
            if(Array.isArray(response.data)) {
                setVideos(response.data)
            } else {
                throw new Error("Unexpected response format");
            }
        } catch (error) {
            console.log(error);
            setError("Failed to fetch videos")
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchVideos()
    }, [fetchVideos])

    const handleDownload = useCallback((url: string, title: string) => {
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${title}.mp4`);
        link.setAttribute("target", "_blank");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [])

    if(loading){
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <span className="loading loading-spinner loading-lg text-primary"></span>
                <p className="text-base-content/50 text-sm">Loading your videos…</p>
            </div>
        )
    }

    return (
        <div className="container mx-auto">
            {/* Page header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <VideoIcon className="w-6 h-6 text-primary" />
                        <h1 className="text-2xl font-bold">Video Library</h1>
                    </div>
                    <p className="text-base-content/50 text-sm ml-9">
                        {videos.length > 0
                            ? `${videos.length} video${videos.length !== 1 ? 's' : ''} · AI-compressed with Cloudinary`
                            : 'Upload your first video to get started'}
                    </p>
                </div>
                <Link href="/video-upload" className="btn btn-primary btn-sm gap-2">
                    <UploadCloudIcon className="w-4 h-4" />
                    Upload Video
                </Link>
            </div>

            {error && (
                <div className="alert alert-error mb-6">
                    <span>{error}</span>
                </div>
            )}

            {videos.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[50vh] gap-6 rounded-2xl border-2 border-dashed border-base-300 bg-base-200/30">
                    <VideoIcon className="w-16 h-16 text-base-content/20" />
                    <div className="text-center">
                        <p className="text-xl font-semibold text-base-content/50">No videos yet</p>
                        <p className="text-sm text-base-content/30 mt-1">
                            Upload a video to see AI-powered compression in action
                        </p>
                    </div>
                    <Link href="/video-upload" className="btn btn-primary gap-2">
                        <UploadCloudIcon className="w-4 h-4" />
                        Upload Your First Video
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {videos.map((video) => (
                        <VideoCard
                            key={video.id}
                            video={video}
                            onDownload={handleDownload}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home
