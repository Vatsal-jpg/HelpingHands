// src/pages/dashboards/ngo/NGOProfile.tsx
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
import { TrendingUp, Calendar, Users, DollarSign, User, Plus, Building2 } from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";

const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/ngo", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Create Campaign", path: "/dashboard/ngo/create-campaign", icon: <Plus className="w-5 h-5" /> },
    { name: "Manage Campaigns", path: "/dashboard/ngo/campaigns", icon: <Calendar className="w-5 h-5" /> },
    { name: "Volunteers", path: "/dashboard/ngo/volunteers", icon: <Users className="w-5 h-5" /> },
    { name: "Organization Profile", path: "/dashboard/ngo/profile", icon: <Building2 className="w-5 h-5" /> },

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

const skillOptions = [
  "Event Management",
  "Marketing & Outreach",
  "Fundraising",
  "Teaching & Training",
  "Medical Services",
  "Counseling",
  "Technical Skills",
  "Logistics & Planning",
  "Photography/Videography",
  "Social Media Management",
];

const organizationTypes = [
  "Non-Profit",
  "Charity",
  "Community Organization",
  "Educational Institution",
  "Healthcare Provider",
  "Environmental Group",
  "Animal Welfare",
  "Arts Organization",
];

const NGOProfile = () => {
  const [ngo, setNGO] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const { uploadImage, uploading } = useCloudinaryUpload();

  // Fetch NGO profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5001/api/ngos/profile-ngo", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setNGO(res.data.ngo);
        setFormData(res.data.ngo);
      } catch (err) {
        console.error("NGO profile fetch failed:", err);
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

  // Handle profile update
  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        "http://localhost:5001/api/ngos/update-profile",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNGO(res.data.ngo);
      setEditMode(false);
      setPreviewImage(null);
    } catch (err) {
      console.error("NGO profile update failed:", err);
    }
  };

  if (!ngo) return <p className="text-center mt-10">Loading profile...</p>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <DashboardSidebar links={sidebarLinks} role="NGO" />

      {/* Main Profile Content */}
      <div className="flex-1 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto w-full"
        >
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">NGO Profile</CardTitle>
              <CardDescription>
                Manage your organization details and preferences
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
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
                      <p className="text-gray-700">{ngo.name || "Not added"}</p>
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
                      <p className="text-gray-700">{ngo.email || "Not added"}</p>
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
                      <p className="text-gray-700">{ngo.phone || "Not added"}</p>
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
                      <p className="text-gray-700">{ngo.bio || "No bio added yet"}</p>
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
                      <p className="text-gray-700">{ngo.location || "Not specified"}</p>
                    )}
                  </div>
                </div>

                {/* Right Column: Organization Name, Organization Type, Interests, Skills, Experience */}
                <div className="space-y-4">
                  {/* Organization Name */}
                  <div>
                    <label className="block text-sm font-medium">Organization Name</label>
                    {editMode ? (
                      <Input
                        value={formData.organizationName || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, organizationName: e.target.value })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{ngo.organizationName || "Not added"}</p>
                    )}
                  </div>

                  {/* Organization Type */}
                  <div>
                    <label className="block text-sm font-medium">Organization Type</label>
                    {editMode ? (
                      <Select
                        options={organizationTypes.map((type) => ({ value: type, label: type }))}
                        value={formData.organizationType || ""}
                        onChange={(selected) =>
                          setFormData({ ...formData, organizationType: selected })
                        }
                      />
                    ) : (
                      <p className="text-gray-700">{ngo.organizationType || "Not specified"}</p>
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
                        {ngo.interests?.length > 0
                          ? ngo.interests.join(", ")
                          : "No interests added"}
                      </p>
                    )}
                  </div>

                  {/* Skills */}
                  <div>
                    <label className="block text-sm font-medium">Skills</label>
                    {editMode ? (
                      <Select
                        isMulti
                        options={skillOptions.map((skill) => ({ value: skill, label: skill }))}
                        value={formData.skills || []}
                        onChange={(selected) => setFormData({ ...formData, skills: selected })}
                      />
                    ) : (
                      <p className="text-gray-700">
                        {ngo.skills?.length > 0 ? ngo.skills.join(", ") : "No skills added"}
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
                      <p className="text-gray-700">{ngo.experience || "No experience added"}</p>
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

export default NGOProfile;