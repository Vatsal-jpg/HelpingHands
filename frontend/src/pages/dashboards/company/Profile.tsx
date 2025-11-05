// src/pages/dashboards/company/CompanyProfile.tsx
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
import { TrendingUp, Briefcase, DollarSign, User, Award } from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { toast } from "react-toastify";

const sidebarLinks = [
  { name: "Dashboard", path: "/dashboard/company", icon: <TrendingUp className="w-5 h-5" /> },
  { name: "CSR Campaigns", path: "/dashboard/company/campaigns", icon: <Briefcase className="w-5 h-5" /> },
  { name: "Donations", path: "/dashboard/company/donations", icon: <DollarSign className="w-5 h-5" /> },
  { name: "Impact & Leaderboard", path: "/dashboard/company/impact", icon: <Award className="w-5 h-5" /> },
  { name: "Profile", path: "/dashboard/company/profile", icon: <User className="w-5 h-5" /> },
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

const companySizes = ["1-10", "11-50", "51-200", "201-500", "501+"];
const industries = [
  "Technology",
  "Finance",
  "Healthcare",
  "Education",
  "Manufacturing",
  "Retail",
  "Non-Profit",
  "Hospitality",
  "Consulting",
  "Other",
];

const CompanyProfile = () => {
  const [company, setCompany] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { uploadImage, uploading } = useCloudinaryUpload();

  // Fetch company profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("No authentication token found");
          toast.error("Please log in to view your profile");
          return;
        }
        const res = await axios.get("http://localhost:5000/api/companies/profile-company", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCompany(res.data.company);
        setFormData(res.data.company);
        setError(null);
      } catch (err: any) {
        console.error("Company profile fetch failed:", err);
        setError(err.response?.data?.message || "Failed to fetch profile");
        toast.error(err.response?.data?.message || "Failed to fetch profile");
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

    try {
      const url = await uploadImage(file);
      if (url) {
        setFormData((prev: any) => ({ ...prev, profileImage: url }));
      }
    } catch (err) {
      console.error("Image upload failed:", err);
      toast.error("Failed to upload image");
    }
  };

  // Handle profile update
  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No authentication token found");
        toast.error("Please log in to update your profile");
        return;
      }
      const payload = {
        ...formData,
        interests: formData.interests || [],
        companySize: formData.companySize || undefined,
        industry: formData.industry || undefined,
      };
      console.log("Sending payload:", payload); // Debug payload
      const res = await axios.put(
        "http://localhost:5000/api/companies/update-profile",
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCompany(res.data.company);
      setEditMode(false);
      setPreviewImage(null);
      setError(null);
      toast.success("Profile updated successfully");
    } catch (err: any) {
      console.error("Company profile update failed:", {
        message: err.message,
        response: err.response?.data,
        status: err.response?.status,
      });
      setError(err.response?.data?.message || "Failed to update profile");
      toast.error(err.response?.data?.message || "Failed to update profile");
    }
  };

  if (!company) return <p className="text-center mt-10">Loading profile...</p>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <DashboardSidebar links={sidebarLinks} role="Company" />

      {/* Main Profile Content */}
      <div className="flex-1 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto w-full"
        >
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">Company Profile</CardTitle>
              <CardDescription>
                Manage your company details and preferences
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}
              {/* Two-Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column: Profile Picture, Name, Email, Phone, Bio, Location */}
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
                    <label className="block text-sm font-medium">Contact Name</label>
                    {editMode ? (
                      <Input
                        value={formData.name || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{company.name || "Not added"}</p>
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
                      <p className="text-gray-700">{company.email || "Not added"}</p>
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
                      <p className="text-gray-700">{company.phone || "Not added"}</p>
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
                      <p className="text-gray-700">{company.bio || "No bio added yet"}</p>
                    )}
                  </div>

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
                      <p className="text-gray-700">{company.location || "Not specified"}</p>
                    )}
                  </div>
                </div>

                {/* Right Column: Company Size, Industry, Interests, Experience */}
                <div className="space-y-4">
                  {/* Company Size */}
                  <div>
                    <label className="block text-sm font-medium">Company Size</label>
                    {editMode ? (
                      <Select
                        options={companySizes.map((size) => ({ value: size, label: size }))}
                        value={formData.companySize || ""}
onChange={(selectedValue: string) =>
  setFormData({ ...formData, companySize: selectedValue })
}

                      />
                    ) : (
                      <p className="text-gray-700">{company.companySize || "Not specified"}</p>
                    )}
                  </div>

                  {/* Industry */}
                  <div>
                    <label className="block text-sm font-medium">Industry</label>
                    {editMode ? (
                      <Select
                        options={industries.map((industry) => ({ value: industry, label: industry }))}
                        value={formData.industry || ""}
onChange={(selectedValue: string) =>
  setFormData({ ...formData, industry: selectedValue })
}

                      />
                    ) : (
                      <p className="text-gray-700">{company.industry || "Not specified"}</p>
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
onChange={(selectedValues: string[]) =>
  setFormData({ ...formData, interests: selectedValues })
}

                      />
                    ) : (
                      <p className="text-gray-700">
                        {company.interests?.length > 0
                          ? company.interests.join(", ")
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
                      <p className="text-gray-700">{company.experience || "No experience added"}</p>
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
                        setError(null);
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

export default CompanyProfile;