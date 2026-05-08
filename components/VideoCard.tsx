import React, {useState, useEffect, useCallback} from 'react'
import {getCldVideoUrl, getCldImageUrl} from "next-cloudinary"
import { Download, Clock, FileDown, FileUp, TrendingDownIcon } from "lucide-react";
import dayjs from 'dayjs';
import relativeTime from "dayjs/plugin/relativeTime"
import {filesize} from "filesize"
import { Video } from '@/types';

dayjs.extend(relativeTime)

interface VideoCardProps {
    video: Video;
    onDownload: (url: string, title: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({video, onDownload}) => {
    const [isHovered, setIsHovered] = useState(false)
    const [previewError, setPreviewError] = useState(false)

    const getThumbnailUrl = useCallback((publicId: string) => {
        return getCldImageUrl({
            src: publicId,
            width: 400,
            height: 225,
            crop: "fill",
            gravity: "auto",
            format: "jpg",
            quality: "auto",
            assetType: "video"
        })
    }, [])

    const getFullVideoUrl = useCallback((publicId: string) => {
        return getCldVideoUrl({
            src: publicId,
            width: 1920,
            height: 1080,
        })
    }, [])

    const getPreviewVideoUrl = useCallback((publicId: string) => {
        return getCldVideoUrl({
            src: publicId,
            width: 400,
            height: 225,
            rawTransformations: ["so_0,eo_15,du_15"]
        })
    }, [])

    const formatSize = useCallback((size: number) => {
        return filesize(size)
    }, [])

    const formatDuration = useCallback((seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.round(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
    }, []);

    const compressionPercentage = Math.round(
        (1 - Number(video.compressedSize) / Number(video.originalSize)) * 100
    );

    useEffect(() => {
        setPreviewError(false);
    }, [isHovered]);

    const handlePreviewError = () => {
        setPreviewError(true);
    };

    return (
        <div
            className="group rounded-2xl bg-base-200 border border-base-300 hover:border-primary/40 shadow-md hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Thumbnail / Preview */}
            <div className="relative aspect-video overflow-hidden bg-base-300">
                {isHovered ? (
                    previewError ? (
                        <video
                            src={getFullVideoUrl(video.publicId)}
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <video
                            src={getPreviewVideoUrl(video.publicId)}
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-cover"
                            onError={handlePreviewError}
                        />
                    )
                ) : (
                    <img
                        src={getThumbnailUrl(video.publicId)}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                )}

                {/* Duration badge */}
                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg text-xs flex items-center gap-1 text-white">
                    <Clock size={12} />
                    {formatDuration(video.duration)}
                </div>

                {/* Compression badge */}
                {compressionPercentage > 0 && (
                    <div className="absolute top-2 left-2 bg-emerald-500/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs flex items-center gap-1 text-white font-semibold">
                        <TrendingDownIcon size={11} />
                        -{compressionPercentage}%
                    </div>
                )}
            </div>

            {/* Card body */}
            <div className="p-4">
                <h2 className="font-bold text-base leading-tight mb-1 truncate">{video.title}</h2>
                {video.description && (
                    <p className="text-xs text-base-content/50 mb-2 truncate">{video.description}</p>
                )}
                <p className="text-xs text-base-content/35 mb-4">
                    {dayjs(video.createdAt).fromNow()}
                </p>

                {/* Size comparison */}
                <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                    <div className="flex items-center gap-2 bg-base-300/50 rounded-lg px-3 py-2">
                        <FileUp size={14} className="text-primary shrink-0" />
                        <div>
                            <div className="font-semibold text-base-content/60">Original</div>
                            <div className="font-bold">{formatSize(Number(video.originalSize))}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">
                        <FileDown size={14} className="text-emerald-400 shrink-0" />
                        <div>
                            <div className="font-semibold text-emerald-400/70">Compressed</div>
                            <div className="font-bold text-emerald-400">{formatSize(Number(video.compressedSize))}</div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                    <span className="text-xs text-base-content/40">
                        Saved{" "}
                        <span className="font-bold text-emerald-400">
                            {formatSize(Number(video.originalSize) - Number(video.compressedSize))}
                        </span>
                    </span>
                    <button
                        className="btn btn-primary btn-sm gap-1.5"
                        onClick={() => onDownload(getFullVideoUrl(video.publicId), video.title)}
                    >
                        <Download size={14} />
                        Download
                    </button>
                </div>
            </div>
        </div>
    );
}

export default VideoCard
