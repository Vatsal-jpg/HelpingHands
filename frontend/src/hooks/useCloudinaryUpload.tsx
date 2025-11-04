"use client";
import { useState } from "react";

export const useCloudinaryUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File): Promise<string | null> => {
    setUploading(true);
    setError(null);

    try {
      // ✅ Use Vite environment variables
      const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME; 
      const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

      if (!cloudName || !uploadPreset)
        throw new Error("Missing Cloudinary environment variables");

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        { method: "POST", body: formData }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error?.message || "Cloudinary upload failed");
      }

      const data = await res.json();
      console.log("✅ Uploaded to Cloudinary:", data.secure_url);
      return data.secure_url;
    } catch (err: any) {
      console.error("🔥 Upload error:", err);
      setError(err.message);
      return null;
    } finally {
      setUploading(false);
    }
  };

  return { uploadImage, uploading, error };
};
