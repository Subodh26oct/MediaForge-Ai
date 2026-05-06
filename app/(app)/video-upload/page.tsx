"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

function VideoUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();
  //max file size of 60 mb

  const MAX_FILE_SIZE = 70 * 1024 * 1024;

  // Auto-hide success notification after 3 seconds
  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
        router.push("/");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess, router]);

  // Auto-hide error notification after 5 seconds
  useEffect(() => {
    if (showError) {
      const timer = setTimeout(() => {
        setShowError(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage("File size too large (max 70 MB)");
      setShowError(true);
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("originalSize", file.size.toString());

    try {
      const response = await axios.post("/api/video-upload", formData, {
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / (progressEvent.total || 1),
          );
          setUploadProgress(percentCompleted);
        },
      });
      setShowSuccess(true);
    } catch (error) {
      console.error("Upload error:", error);
      let errorMsg = "Upload failed. Please try again.";

      if (axios.isAxiosError(error)) {
        if (error.response?.data?.error) {
          errorMsg = error.response.data.error;
        } else if (error.message) {
          errorMsg = error.message;
        }
      } else if (error instanceof Error) {
        errorMsg = error.message;
      }

      setErrorMessage(errorMsg);
      setShowError(true);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold mb-8 text-center">Upload Video</h1>

        {/* Success Notification */}
        {showSuccess && (
          <div className="mb-6 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded animate-bounce">
            <p className="font-bold text-base">✓ Upload Successful!</p>
            <p className="text-sm">Redirecting...</p>
          </div>
        )}

        {/* Error Notification */}
        {showError && (
          <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
            <p className="font-bold text-base">✗ Upload Failed</p>
            <p className="text-sm">{errorMessage}</p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5 bg-base-200 p-8 rounded-lg"
        >
          <div>
            <label className="label py-2">
              <span className="label-text">Title</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input input-bordered w-full"
              placeholder="Enter video title"
              required
            />
          </div>
          <div>
            <label className="label py-2">
              <span className="label-text">Description</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="textarea textarea-bordered w-full"
              placeholder="Enter video description (optional)"
              rows={4}
            />
          </div>
          <div>
            <label className="label py-2">
              <span className="label-text">Video File</span>
            </label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="file-input file-input-bordered w-full"
              required
            />
          </div>

          {/* Upload Progress Bar */}
          {isUploading && (
            <div className="space-y-2 pt-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold">Uploading...</span>
                <span className="text-sm font-bold text-primary">
                  {uploadProgress}%
                </span>
              </div>
              <progress
                className="progress progress-primary w-full h-3"
                value={uploadProgress}
                max="100"
              ></progress>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary w-full mt-6"
            disabled={isUploading}
          >
            {isUploading ? (
              <span className="flex items-center gap-2">
                <span className="loading loading-spinner loading-sm"></span>
                {uploadProgress}%
              </span>
            ) : (
              "Upload Video"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default VideoUpload;
