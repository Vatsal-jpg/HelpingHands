// src/pages/dashboards/donor/DonorProfile.tsx
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCloudinaryUpload } from "@/hooks/useCloudinaryUpload";
import { Link, useLocation } from "react-router-dom";
import Select from "@/components/ui/Selects"; 
import { TrendingUp, Heart, DollarSign, Award, User, LogOut, BaggageClaim } from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";

const sidebarLinks = [
  { name: "Dashboard", path: "/dashboard/donor", icon: <TrendingUp className="w-5 h-5" /> },
  { name: "Browse Causes", path: "/dashboard/donor/causes", icon: <Heart className="w-5 h-5" /> },
  { name: "Donation History", path: "/dashboard/donor/history", icon: <BaggageClaim className="w-5 h-5" /> },
  { name: "Impact & Leaderboard", path: "/dashboard/donor/impact", icon: <Award className="w-5 h-5" /> },
  { name: "Profile", path: "/dashboard/donor/profile", icon: <User className="w-5 h-5" /> },
];

// Predefined options
const eventTypes = [
  "Food Distribution",
  "Educational Workshops",
  "Healthcare Camps",
  "Environmental Conservation",
  "Community Building",
  "Disaster Relief",
  "Animal Welfare",
  "Arts & Culture",
  "Sports & Recreation",
  "Technology & Innovation",
];

const DonorProfile = () => {
  const [donor, setDonor] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const { uploadImage, uploading } = useCloudinaryUpload();

  // Fetch donor profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5001/api/donors/profile-donor", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDonor(res.data.donor);
        setFormData(res.data.donor);
      } catch (err) {
        console.error("Donor profile fetch failed:", err);
      }
    };
    fetchProfile();
  }, []);

  // Handle image upload
  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setPreviewImage(preview);

    const url = await uploadImage(file);
    if (url) {
      setFormData((prev: any) => ({ ...prev, profileImage: url }));
    }
  };

  if (!donor) return <p className="text-center mt-10">Loading profile...</p>;

  // Handle profile update
  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        "http://localhost:5001/api/donors/update-profile",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setDonor(res.data.donor);
      setEditMode(false);
      setPreviewImage(null);
    } catch (err) {
      console.error("Donor profile update failed:", err);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <DashboardSidebar links={sidebarLinks} role="Donor" />

      {/* Main Profile Content */}
      <div className="flex-1 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto w-full"
        >
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">My Profile</CardTitle>
              <CardDescription>
                Manage your personal details and preferences
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Two-Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column: Profile Picture, Name, Email, Phone, Bio */}
                <div className="space-y-4">
                  {/* Profile Picture */}
                  <div>
                    <label className="block text-sm font-medium">Profile Picture</label>
                    <div className="mt-1 flex flex-col items-start space-y-3">
                      {previewImage || formData.profileImage ? (
                        <img
                          src={previewImage || formData.profileImage}
                          alt="profile"
                          className="w-28 h-28 rounded-full object-cover border-2 border-gray-300"
                        />
                      ) : (
                        <div className="w-28 h-28 rounded-full border-2 border-gray-300 flex items-center justify-center bg-gray-100">
                          <User className="w-16 h-16 text-gray-500" />
                        </div>
                      )}
                      {editMode && (
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="text-sm"
                        />
                      )}
                      {uploading && (
                        <p className="text-sm text-gray-500">Uploading image...</p>
                      )}
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium">Name</label>
                    {editMode ? (
                      <Input
                        value={formData.name || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{donor.name || "Not added"}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium">Email</label>
                    {editMode ? (
                      <Input
                        value={formData.email || ""}
                        disabled
                        className="bg-gray-100"
                      />
                    ) : (
                      <p className="text-gray-700">{donor.email || "Not added"}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium">Phone</label>
                    {editMode ? (
                      <Input
                        value={formData.phone || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{donor.phone || "Not added"}</p>
                    )}
                  </div>

                  {/* Bio */}
                  <div>
                    <label className="block text-sm font-medium">Bio</label>
                    {editMode ? (
                      <textarea
                        className="w-full border rounded-md p-2"
                        rows={3}
                        value={formData.bio || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, bio: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{donor.bio || "No bio added yet"}</p>
                    )}
                  </div>

                  
                </div>

                {/* Right Column: Location, Interests, Experience */}
                <div className="space-y-4">

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium">Location</label>
                    {editMode ? (
                      <Input
                        value={formData.location || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{donor.location || "Not specified"}</p>
                    )}
                  </div>

                  {/* Interests */}
                  <div>
                    <label className="block text-sm font-medium">Interests</label>
                    {editMode ? (
                      <Select
                        isMulti
                        options={eventTypes.map((type) => ({ value: type, label: type }))}
                        value={formData.interests || []}
                        onChange={(selected) => setFormData({ ...formData, interests: selected })}
                      />
                    ) : (
                      <p className="text-gray-700">
                        {donor.interests?.length > 0
                          ? donor.interests.join(", ")
                          : "No interests added"}
                      </p>
                    )}
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="block text-sm font-medium">Experience</label>
                    {editMode ? (
                      <textarea
                        className="w-full border rounded-md p-2"
                        rows={3}
                        value={formData.experience || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, experience: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{donor.experience || "No experience added"}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-6">
                {editMode ? (
                  <>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setEditMode(false);
                        setPreviewImage(null);
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="bg-green-600 hover:bg-green-700"
                      disabled={uploading}
                      onClick={handleSubmit}
                    >
                      {uploading ? "Uploading..." : "Save Changes"}
                    </Button>
                  </>
                ) : (
                  <Button
                    className="bg-green-600 hover:bg-blue-600"
                    onClick={() => setEditMode(true)}
                  >
                    Edit Profile
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default DonorProfile;