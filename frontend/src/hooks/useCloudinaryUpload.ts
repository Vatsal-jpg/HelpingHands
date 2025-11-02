"use client";

import { useState } from "react";

interface UploadResult {
  secure_url: string;
  error?: { message: string };
}

export const useCloudinaryUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File): Promise<string | null> => {
    console.group("📤 Cloudinary Upload");
    console.log("🖼️ File selected:", file?.name, file?.size + " bytes", file?.type);

    setUploading(true);
    setError(null);

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      console.error("❌ Missing Cloudinary environment variables.");
      setError("Cloudinary config missing");
      console.groupEnd();
      return null;
    }

    console.log("🌩️ Cloud name:", cloudName);
    console.log("⚙️ Upload preset:", uploadPreset);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    try {
      console.log("🚀 Starting upload to Cloudinary...");
      const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
      console.log("🔗 Upload endpoint:", uploadUrl);

      const res = await fetch(uploadUrl, {
        method: "POST",
        body: formData,
      });

      console.log("📡 Response status:", res.status, res.statusText);

      const data: UploadResult = await res.json();
      console.log("📦 Cloudinary response:", data);

      if (!res.ok) {
        const errorMsg = data.error?.message || "Unknown Cloudinary upload error";
        console.error("❌ Upload failed:", errorMsg);
        throw new Error(errorMsg);
      }

      console.log("✅ Upload successful! URL:", data.secure_url);
      return data.secure_url;
    } catch (err: any) {
      console.error("🔥 Cloudinary upload error:", err);
      setError(err.message);
      return null;
    } finally {
      console.log("🏁 Upload process finished.");
      console.groupEnd();
      setUploading(false);
    }
  };

  return { uploadImage, uploading, error };
};
