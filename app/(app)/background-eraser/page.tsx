"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ImageIcon, UploadCloudIcon, Trash2Icon, DownloadIcon, Loader2Icon, ScissorsIcon } from "lucide-react";
import axios from "axios";

export default function BackgroundEraserPage() {
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [bgRemovedUrl, setBgRemovedUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Store file in state so it persists after the upload zone unmounts
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);

    setFileName(file.name);
    setOriginalUrl(null);
    setBgRemovedUrl(null);
    setError(null);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please drop an image file.");
      return;
    }
    // Store file in state so it persists after the upload zone unmounts
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
    setFileName(file.name);
    setOriginalUrl(null);
    setBgRemovedUrl(null);
    setError(null);
  };

  const handleRemove = async () => {
    if (!selectedFile) {
      setError("Please select an image first.");
      return;
    }
    const file = selectedFile;

    setError(null);
    setIsUploading(true);
    setIsProcessing(false);
    setBgRemovedUrl(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const { data } = await axios.post("/api/background-remove", formData);

      setOriginalUrl(data.originalUrl);
      setIsUploading(false);
      setIsProcessing(true);

      // Poll for the background-removed image (Cloudinary processes async)
      await pollForResult(data.bgRemovedUrl);
    } catch (err: any) {
      setError(
        err?.response?.data?.error ||
          "Failed to remove background. Please try again."
      );
    } finally {
      setIsUploading(false);
      setIsProcessing(false);
    }
  };

  // Cloudinary's e_background_removal is async; poll until it succeeds
  const pollForResult = async (url: string, retries = 12, delay = 3000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const res = await fetch(url, { method: "HEAD" });
        if (res.ok) {
          setBgRemovedUrl(url);
          setIsProcessing(false);
          return;
        }
      } catch (_) {}
      await new Promise((r) => setTimeout(r, delay));
    }
    // After polling, try setting it anyway (may show as error in <img> if not ready)
    setBgRemovedUrl(url);
    setIsProcessing(false);
  };

  const handleDownload = async () => {
    if (!bgRemovedUrl) return;
    const response = await fetch(bgRemovedUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bg-removed-${fileName.replace(/\.[^/.]+$/, "")}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setPreview(null);
    setOriginalUrl(null);
    setBgRemovedUrl(null);
    setError(null);
    setFileName("");
    setSelectedFile(null);
    setIsProcessing(false);
    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const isLoading = isUploading || isProcessing;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <ScissorsIcon className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Background Eraser</h1>
        </div>
        <p className="text-base-content/60 ml-11">
          Upload an image and Cloudinary AI will automatically remove the
          background.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-error mb-6">
          <span>{error}</span>
        </div>
      )}

      {/* Hidden file input — always in DOM so ref is always valid */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Upload Zone */}
      {!preview ? (
        <div
          className="border-2 border-dashed border-base-300 rounded-2xl p-12 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all duration-300"
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <UploadCloudIcon className="w-16 h-16 mx-auto mb-4 text-base-content/30" />
          <p className="text-xl font-semibold mb-2">
            Drag &amp; drop an image here
          </p>
          <p className="text-base-content/50 mb-6">
            or click to browse your files
          </p>
          <span className="btn btn-primary btn-wide">
            <ImageIcon className="w-4 h-4 mr-2" /> Choose Image
          </span>
        </div>
      ) : (
        <>
          {/* Before / After grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Original */}
            <div className="card bg-base-200 shadow-lg overflow-hidden">
              <div className="card-body p-0">
                <div className="flex items-center justify-between px-4 pt-4 pb-2">
                  <h2 className="font-semibold text-sm uppercase tracking-wider text-base-content/60">
                    Original
                  </h2>
                </div>
                <div className="relative w-full aspect-square bg-base-300">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={preview}
                    alt="Original"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Result */}
            <div className="card bg-base-200 shadow-lg overflow-hidden">
              <div className="card-body p-0">
                <div className="flex items-center justify-between px-4 pt-4 pb-2">
                  <h2 className="font-semibold text-sm uppercase tracking-wider text-base-content/60">
                    Background Removed
                  </h2>
                  {bgRemovedUrl && (
                    <button
                      onClick={handleDownload}
                      className="btn btn-success btn-xs gap-1"
                    >
                      <DownloadIcon className="w-3 h-3" /> Download
                    </button>
                  )}
                </div>
                <div
                  className="relative w-full aspect-square flex items-center justify-center"
                  style={{
                    background:
                      "repeating-conic-gradient(#808080 0% 25%, transparent 0% 50%) 0 0 / 20px 20px",
                  }}
                >
                  {isLoading ? (
                    <div className="flex flex-col items-center gap-3 bg-base-200/80 rounded-xl p-6">
                      <Loader2Icon className="w-10 h-10 text-primary animate-spin" />
                      <p className="text-sm font-medium">
                        {isUploading
                          ? "Uploading image…"
                          : "Removing background…"}
                      </p>
                    </div>
                  ) : bgRemovedUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={bgRemovedUrl}
                      alt="Background removed"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-base-content/40">
                      <ScissorsIcon className="w-12 h-12" />
                      <span className="text-sm">Result will appear here</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={handleRemove}
              className="btn btn-primary btn-wide"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2Icon className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <ScissorsIcon className="w-4 h-4 mr-2" />
              )}
              {isLoading ? "Processing…" : "Remove Background"}
            </button>
            <button
              onClick={handleReset}
              className="btn btn-outline btn-error"
              disabled={isLoading}
            >
              <Trash2Icon className="w-4 h-4 mr-2" /> Reset
            </button>
          </div>
        </>
      )}

      {/* Info note */}
      <div className="alert alert-info mt-8 text-sm">
        <ImageIcon className="w-5 h-5 shrink-0" />
        <span>
          Background removal is powered by Cloudinary AI (
          <code>e_background_removal</code>). Processing may take 10–30 seconds
          for large images.
        </span>
      </div>
    </div>
  );
}
